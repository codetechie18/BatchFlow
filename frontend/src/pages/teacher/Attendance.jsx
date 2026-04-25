import { useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "@/context/AuthContext";
import { useUsers } from "@/features/users/UserContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, CheckCircle2, XCircle } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Attendance() {
  const { user } = useAuth();
  const { students, updateStudent } = useUsers();
  const [searchQuery, setSearchQuery] = useState("");

  const assignedBatchId = user?.batchId;
  const myStudents = students.filter(s => s.batchId === assignedBatchId);

  const filteredStudents = myStudents.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleMark = (studentId, currentAttendance, status) => {
    // Simplified logic: Present boosts by 1, Absent drops by 3. Capped 0-100.
    let newAtt = currentAttendance || 0;
    if (status === 'present') newAtt = Math.min(100, newAtt + 1);
    if (status === 'absent') newAtt = Math.max(0, newAtt - 3);
    
    updateStudent(studentId, { attendance: newAtt });
    toast.success(`Marked as ${status === 'present' ? 'Present' : 'Absent'}`);
  };

  return (
    <div className="space-y-6 relative">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Attendance Mapping</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Quickly log present/absent data dynamically updating their global retention scores.
          </p>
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
              {filteredStudents.map(s => (
                <tr key={s.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-5 py-4 font-medium">{s.name}</td>
                  <td className="px-5 py-4 text-muted-foreground font-mono">{s.id}</td>
                  <td className="px-5 py-4 text-center">
                     <span className={`font-bold ${s.attendance < 75 ? 'text-destructive' : 'text-success'}`}>{s.attendance || 0}%</span>
                  </td>
                  <td className="px-5 py-4 text-right flex items-center justify-end gap-2">
                     <Button variant="outline" size="sm" onClick={() => handleMark(s.id, s.attendance, 'present')} className="gap-1.5 h-8 text-success hover:text-success hover:bg-success/10 border-success/20">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Present
                     </Button>
                     <Button variant="outline" size="sm" onClick={() => handleMark(s.id, s.attendance, 'absent')} className="gap-1.5 h-8 text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/20">
                        <XCircle className="h-3.5 w-3.5" /> Absent
                     </Button>
                  </td>
                </tr>
              ))}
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
