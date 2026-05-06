import { useState, useDeferredValue, useMemo } from "react";
import toast from "react-hot-toast";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Users, Clock, GraduationCap, Search, UserPlus, Eye, UserMinus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useBatches } from "@/features/batches/BatchContext";
import { useUsers } from "@/features/users/UserContext";
import { AddStudentModal } from "@/components/batches/AddStudentModal";
import { FEE_STATUS_OPTIONS, ATTENDANCE_OPTIONS, CLASS_OPTIONS, COURSE_OPTIONS } from "@/features/batches/mockData";

export default function BatchDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Destructure exactly what is provided by BatchProvider and UserProvider
  const { batches, allStudents, removeStudent, fetchBatches, loading } = useBatches();
  const { addStudent } = useUsers();
  
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false);
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);
  
  const [classFilter, setClassFilter] = useState("All");
  const [courseFilter, setCourseFilter] = useState("All");
  const [feeFilter, setFeeFilter] = useState("All");
  const [attendanceFilter, setAttendanceFilter] = useState("All");

  // 1. Find the specific batch using MongoDB _id
  const batch = useMemo(() => batches.find((b) => b._id === id), [batches, id]);

  // 2. Get students assigned to this batch
  const studentsInBatch = useMemo(() => 
    allStudents.filter((s) => s.batchId === id), 
    [allStudents, id]
  );

  if (loading) {
    return <div className="flex justify-center items-center min-h-[50vh]">Loading Batch Details...</div>;
  }

  if (!batch) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
        <h2 className="text-2xl font-bold text-foreground">Batch Not Found</h2>
        <p className="text-muted-foreground mt-2">This batch may have been removed or the URL is incorrect.</p>
        <Button onClick={() => navigate("/batches")} className="mt-6">Return to Batches</Button>
      </div>
    );
  }

  // 3. Filter Logic
  const filteredStudents = studentsInBatch.filter(s => {
    const query = deferredSearch.toLowerCase();
    // Using s._id and s.name (matching MongoDB schema)
    const matchesSearch = 
      (s.name?.toLowerCase().includes(query)) || 
      (s._id?.toLowerCase().includes(query));
      
    const matchesClass = classFilter === "All" || s.classLevel === classFilter;
    const matchesCourse = courseFilter === "All" || s.course === courseFilter;
    const matchesFee = feeFilter === "All" || s.feesStatus === feeFilter;
    
    let matchesAttendance = true;
    if (attendanceFilter === "<75") matchesAttendance = (s.attendance || 0) < 75;
    if (attendanceFilter === ">75") matchesAttendance = (s.attendance || 0) >= 75;

    return matchesSearch && matchesClass && matchesCourse && matchesFee && matchesAttendance;
  });

  const handleAddStudent = async (studentData) => {
    try {
      const result = await addStudent(batch._id, studentData);
      await fetchBatches(); // Re-fetch to update allStudents with the new enrollment
      toast.success("Student added successfully!");
      return result;
    } catch (err) {
      toast.error("Failed to add student. Please try again.");
      throw err;
    }
  };

  const handleRemoveStudent = (studentId, studentName) => {
    if (window.confirm(`Are you sure you want to remove ${studentName} from this batch?`)) {
      removeStudent(batch._id, studentId);
      toast.success("Student removed from batch");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => navigate("/batches")} className="shrink-0 bg-white hover:bg-slate-50 border-slate-200 text-slate-700 rounded-full shadow-sm">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <div className="flex items-center gap-3 flex-wrap mb-1">
              <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">{batch.name}</h1>
              <Badge variant="secondary" className="bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200">{batch.classLevel || "N/A"}</Badge>
              <Badge variant="outline" className="border-indigo-200 text-indigo-700 bg-indigo-50">{batch.course}</Badge>
            </div>
            <p className="text-sm text-slate-500 flex items-center gap-2 font-medium">
              <Clock className="h-4 w-4 text-slate-400" />
              {batch.timing}
              <span className="mx-1 text-slate-300">&middot;</span>
              <span className="flex items-center gap-1.5">
                Teacher: <span className="text-slate-700 font-semibold">{batch.teacher?.name || "Unassigned"}</span>
              </span>
            </p>
          </div>
        </div>
        <Button onClick={() => setIsAddStudentOpen(true)} className="gap-2 shrink-0 shadow-sm font-semibold transition-transform hover:scale-105">
          <UserPlus className="h-5 w-5" />
          Add Student
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border border-slate-100 shadow-sm col-span-1 lg:col-span-2 bg-gradient-to-br from-indigo-50/50 to-white rounded-2xl overflow-hidden relative group">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-indigo-100 rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
          <CardContent className="p-6 relative z-10">
            <h3 className="font-bold text-lg text-slate-800 mb-2 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-indigo-500"></div>
              Batch Description
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              {batch.description || "No specific description has been provided for this batch."}
            </p>
          </CardContent>
        </Card>

        <Card className="border border-slate-100 shadow-sm flex flex-col justify-center p-6 rounded-2xl bg-white hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 shadow-sm border border-blue-100 rotate-3">
              <Users className="h-7 w-7" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Enrolled</p>
              <p className="text-3xl font-extrabold text-slate-800 mt-1">{studentsInBatch.length}</p>
            </div>
          </div>
        </Card>

        <Card className="border border-slate-100 shadow-sm flex flex-col justify-center p-6 rounded-2xl bg-white hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 shadow-sm border border-emerald-100 -rotate-3">
              <GraduationCap className="h-7 w-7" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Avg Attend</p>
              <p className="text-3xl font-extrabold text-slate-800 mt-1">
                {studentsInBatch.length > 0 
                  ? Math.round(studentsInBatch.reduce((acc, curr) => acc + (curr.attendance || 0), 0) / studentsInBatch.length) 
                  : 0}%
              </p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="border-0 shadow-md bg-white rounded-2xl overflow-hidden">
        <CardHeader className="p-5 border-b border-slate-100 bg-slate-50/50">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <CardTitle className="text-lg font-bold text-slate-800">Students Roster</CardTitle>
            <div className="flex flex-wrap gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  placeholder="Search name or ID..."
                  className="h-10 border-slate-200 bg-white pl-10 w-full sm:w-[220px] rounded-xl focus:ring-2 focus:ring-indigo-100 shadow-sm"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              {/* Filters */}
              <select className="h-10 px-3 py-1 rounded-xl bg-white border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-100 shadow-sm"
                value={classFilter} onChange={(e) => setClassFilter(e.target.value)}>
                <option value="All">Class</option>
                {CLASS_OPTIONS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select className="h-10 px-3 py-1 rounded-xl bg-white border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-100 shadow-sm"
                value={courseFilter} onChange={(e) => setCourseFilter(e.target.value)}>
                <option value="All">Course</option>
                {COURSE_OPTIONS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select className="h-10 px-3 py-1 rounded-xl bg-white border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-100 shadow-sm"
                value={feeFilter} onChange={(e) => setFeeFilter(e.target.value)}>
                <option value="All">Fees</option>
                {FEE_STATUS_OPTIONS.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
              <select className="h-10 px-3 py-1 rounded-xl bg-white border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-100 shadow-sm"
                value={attendanceFilter} onChange={(e) => setAttendanceFilter(e.target.value)}>
                {ATTENDANCE_OPTIONS.map(a => <option key={a.value} value={a.value}>{a.label}</option>)}
              </select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {filteredStudents.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent bg-slate-50/80 border-b border-slate-100">
                    <TableHead className="pl-6 text-slate-500 font-semibold h-12">Student</TableHead>
                    <TableHead className="text-slate-500 font-semibold">Student ID</TableHead>
                    <TableHead className="text-slate-500 font-semibold">Class</TableHead>
                    <TableHead className="text-slate-500 font-semibold">Course</TableHead>
                    <TableHead className="text-slate-500 font-semibold">Attendance</TableHead>
                    <TableHead className="text-slate-500 font-semibold">Fees Status</TableHead>
                    <TableHead className="text-right pr-6 text-slate-500 font-semibold">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStudents.map((s) => (
                    <TableRow key={s._id} className="hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0 group">
                      <TableCell className="font-semibold text-slate-800 pl-6">{s.name}</TableCell>
                      <TableCell className="text-slate-400 font-mono text-xs">
                        {s._id.slice(-6).toUpperCase()}
                      </TableCell>
                      <TableCell className="text-slate-600 font-medium">{s.classLevel || "N/A"}</TableCell>
                      <TableCell className="text-slate-600 font-medium">{s.course || batch.course}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-16 bg-slate-100 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${(s.attendance || 0) < 75 ? "bg-red-500" : "bg-emerald-500"}`} style={{ width: `${s.attendance || 0}%` }}></div>
                          </div>
                          <span className={`text-xs font-bold ${(s.attendance || 0) < 75 ? "text-red-600" : "text-emerald-700"}`}>
                            {s.attendance || 0}%
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className="shadow-sm" variant={s.feesStatus === "Paid" ? "default" : "secondary"}>
                          {s.feesStatus || "Pending"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right pr-6">
                        <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-full"
                            onClick={() => handleRemoveStudent(s._id, s.name)}
                          >
                            <UserMinus className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="py-20 text-center">
              <div className="h-16 w-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-slate-300" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">No students found</h3>
              <p className="text-slate-500 mt-1 text-sm max-w-sm mx-auto">
                Try adjusting your filters or search terms.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <AddStudentModal
        open={isAddStudentOpen}
        batch={batch}
        onClose={() => setIsAddStudentOpen(false)}
        onAddStudent={handleAddStudent}
      />
    </div>
  );
}