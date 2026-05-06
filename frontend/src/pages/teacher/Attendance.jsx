import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useAuth } from "@/context/AuthContext";
import { useAttendance } from "@/features/attendance/AttendanceContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Attendance() {
  const { user } = useAuth();
  const { loading, getBatchStudents, submitAttendance, getStudentAttendance } = useAttendance();
  const [searchQuery, setSearchQuery] = useState("");
  const [myStudents, setMyStudents] = useState([]);
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [records, setRecords] = useState([]); // { studentId: status }

  const assignedBatchId = user?.batchId;

  // Load students for this batch when component mounts
  useEffect(() => {
    if (assignedBatchId) {
      getBatchStudents(assignedBatchId).then(data => {
        setMyStudents(data);
        // Initialize records map
        const initialRecords = {};
        data.forEach(s => { initialRecords[s._id || s.id] = 'present'; }); // Default present
        setRecords(initialRecords);
      });
    }
  }, [assignedBatchId, getBatchStudents]);

  const filteredStudents = myStudents.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    (s._id || s.id).toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleMark = (studentId, status) => {
    setRecords(prev => ({ ...prev, [studentId]: status }));
  };

  const handleSaveAll = async () => {
    if (!assignedBatchId) return toast.error("No batch assigned");
    const payload = Object.keys(records).map(studentId => ({
      studentId,
      status: records[studentId]
    }));
    
    try {
      await submitAttendance(assignedBatchId, attendanceDate, payload);
      toast.success("Attendance saved successfully!");
    } catch (err) {
      toast.error("Failed to save attendance.");
    }
  };

  return (
    <div className="space-y-6 relative">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Attendance Mapping</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Log present/absent data for your active batch and save entries.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Input type="date" value={attendanceDate} onChange={(e) => setAttendanceDate(e.target.value)} className="w-auto h-10" />
          <Button onClick={handleSaveAll} disabled={loading || myStudents.length === 0}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Save Attendance"}
          </Button>
        </div>
      </div>

      <Card className="border-0 shadow-sm overflow-hidden">
        <div className="p-4 bg-muted/20 border-b flex items-center gap-3">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search students..."
              className="h-9 border-0 bg-background pl-9 shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                <th className="px-5 py-3 font-medium">Student Name</th>
                <th className="px-5 py-3 font-medium">Registration ID</th>
                <th className="px-5 py-3 font-medium text-center">Score %</th>
                <th className="px-5 py-3 font-medium text-right">Log Today's Entry</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredStudents.map(s => {
                const sId = s._id || s.id;
                const status = records[sId];
                return (
                <tr key={sId} className="hover:bg-muted/30 transition-colors">
                  <td className="px-5 py-4 font-medium">{s.name}</td>
                  <td className="px-5 py-4 text-muted-foreground font-mono">{sId.substring(0,8)}</td>
                  <td className="px-5 py-4 text-center">
                     <span className={`font-bold ${status === 'present' ? 'text-success' : 'text-destructive'}`}>{status.toUpperCase()}</span>
                  </td>
                  <td className="px-5 py-4 text-right flex items-center justify-end gap-2">
                     <Button variant={status === 'present' ? 'default' : 'outline'} size="sm" onClick={() => handleMark(sId, 'present')} className={`gap-1.5 h-8 ${status === 'present' ? 'bg-success text-white hover:bg-success/90' : 'text-success border-success/20 hover:bg-success/10'}`}>
                        <CheckCircle2 className="h-3.5 w-3.5" /> Present
                     </Button>
                     <Button variant={status === 'absent' ? 'default' : 'outline'} size="sm" onClick={() => handleMark(sId, 'absent')} className={`gap-1.5 h-8 ${status === 'absent' ? 'bg-destructive text-white hover:bg-destructive/90' : 'text-destructive border-destructive/20 hover:bg-destructive/10'}`}>
                        <XCircle className="h-3.5 w-3.5" /> Absent
                     </Button>
                  </td>
                </tr>
              )})}
              {filteredStudents.length === 0 && (
                <tr><td colSpan="4" className="text-center py-10 text-muted-foreground">No students matched.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
