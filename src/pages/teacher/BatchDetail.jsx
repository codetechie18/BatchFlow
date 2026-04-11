import { useState, useDeferredValue } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Users, Clock, GraduationCap, Search, UserPlus, Eye, UserMinus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useBatches } from "@/features/batches/BatchContext";
import { AddStudentModal } from "@/components/batches/AddStudentModal";
import { FEE_STATUS_OPTIONS, ATTENDANCE_OPTIONS, CLASS_OPTIONS, COURSE_OPTIONS } from "@/features/batches/mockData";

export default function BatchDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getBatchById, getStudentsByBatch, removeStudent, addStudentToBatch } = useBatches();
  
  const batch = getBatchById(id);
  const students = getStudentsByBatch(id);
  
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false);
  
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);
  
  const [classFilter, setClassFilter] = useState("All");
  const [courseFilter, setCourseFilter] = useState("All");
  const [feeFilter, setFeeFilter] = useState("All");
  const [attendanceFilter, setAttendanceFilter] = useState("All");

  if (!batch) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
        <h2 className="text-2xl font-bold text-foreground">Batch Not Found</h2>
        <p className="text-muted-foreground mt-2">This batch may have been removed or the URL is incorrect.</p>
        <Button onClick={() => navigate("/batches")} className="mt-6">Return to Batches</Button>
      </div>
    );
  }

  const filteredStudents = students.filter(s => {
    const query = deferredSearch.toLowerCase();
    const matchesSearch = s.name.toLowerCase().includes(query) || s.id.toLowerCase().includes(query);
    const matchesClass = classFilter === "All" || s.classLevel === classFilter;
    const matchesCourse = courseFilter === "All" || s.course === courseFilter;
    const matchesFee = feeFilter === "All" || s.feesStatus === feeFilter;
    
    let matchesAttendance = true;
    if (attendanceFilter === "<75") matchesAttendance = s.attendance < 75;
    if (attendanceFilter === ">75") matchesAttendance = s.attendance >= 75;

    return matchesSearch && matchesClass && matchesCourse && matchesFee && matchesAttendance;
  });

  const handleAddStudent = (studentData) => {
    return addStudentToBatch(batch.id, studentData);
  };

  const handleRemoveStudent = (studentId, studentName) => {
    if (window.confirm(`Are you sure you want to remove ${studentName} from this batch?`)) {
      removeStudent(studentId);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button variant="outline" size="icon" onClick={() => navigate("/batches")} className="shrink-0">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-foreground">{batch.name}</h1>
              <Badge variant="secondary">{batch.classLevel}</Badge>
              <Badge variant="outline">{batch.course}</Badge>
            </div>
            <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {batch.timing}
            </p>
          </div>
        </div>
        <Button onClick={() => setIsAddStudentOpen(true)} className="gap-2 shrink-0">
          <UserPlus className="h-4 w-4" />
          Add Student
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-0 shadow-sm col-span-1 lg:col-span-2 bg-gradient-to-br from-primary/10 to-primary/5">
          <CardContent className="p-6">
            <h3 className="font-semibold text-lg text-foreground mb-1">Batch Description</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {batch.description || "No specific description has been provided for this batch. Click edit on the batches page to add one."}
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm flex items-center justify-center p-6">
          <div className="text-center">
            <div className="mx-auto h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mb-3">
              <Users className="h-6 w-6" />
            </div>
            <p className="text-sm text-muted-foreground font-medium">Enrolled Students</p>
            <p className="text-3xl font-bold text-foreground">{students.length}</p>
          </div>
        </Card>

        <Card className="border-0 shadow-sm flex items-center justify-center p-6">
          <div className="text-center">
            <div className="mx-auto h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mb-3">
              <GraduationCap className="h-6 w-6" />
            </div>
            <p className="text-sm text-muted-foreground font-medium">Avg Attendance</p>
            <p className="text-3xl font-bold text-foreground">
              {students.length > 0 ? Math.round(students.reduce((acc, curr) => acc + curr.attendance, 0) / students.length) : 0}%
            </p>
          </div>
        </Card>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-3 border-b border-border/50">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <CardTitle className="text-base font-semibold">Students Roster</CardTitle>
            <div className="flex flex-wrap gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search name or ID..."
                  className="h-9 border-0 bg-secondary/50 pl-9 w-full sm:w-[200px]"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <select className="h-9 px-3 py-1 rounded-md bg-secondary/50 border-0 text-sm focus:ring-2 focus:ring-ring focus:outline-none"
                value={classFilter} onChange={(e) => setClassFilter(e.target.value)}>
                <option value="All">Class</option>
                {CLASS_OPTIONS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select className="h-9 px-3 py-1 rounded-md bg-secondary/50 border-0 text-sm focus:ring-2 focus:ring-ring focus:outline-none"
                value={courseFilter} onChange={(e) => setCourseFilter(e.target.value)}>
                <option value="All">Course</option>
                {COURSE_OPTIONS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select className="h-9 px-3 py-1 rounded-md bg-secondary/50 border-0 text-sm focus:ring-2 focus:ring-ring focus:outline-none"
                value={feeFilter} onChange={(e) => setFeeFilter(e.target.value)}>
                <option value="All">Fees</option>
                {FEE_STATUS_OPTIONS.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
              <select className="h-9 px-3 py-1 rounded-md bg-secondary/50 border-0 text-sm focus:ring-2 focus:ring-ring focus:outline-none"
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
                  <TableRow className="hover:bg-transparent bg-muted/30">
                    <TableHead className="pl-6">Student</TableHead>
                    <TableHead>Student ID</TableHead>
                    <TableHead>Class</TableHead>
                    <TableHead>Course</TableHead>
                    <TableHead>Attendance</TableHead>
                    <TableHead>Fees Status</TableHead>
                    <TableHead className="text-right pr-6">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStudents.map((s) => (
                    <TableRow key={s.id} className="hover:bg-muted/30 transition-colors">
                      <TableCell className="font-medium pl-6">{s.name}</TableCell>
                      <TableCell className="text-muted-foreground font-mono text-xs">{s.id}</TableCell>
                      <TableCell>{s.classLevel}</TableCell>
                      <TableCell>{s.course}</TableCell>
                      <TableCell>
                        <span className={`font-semibold ${s.attendance < 75 ? "text-destructive" : "text-success"}`}>
                          {s.attendance}%
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge variant={s.feesStatus === "Paid" ? "default" : "secondary"}>
                          {s.feesStatus}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right pr-6">
                        <div className="flex justify-end gap-1">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                            onClick={() => handleRemoveStudent(s.id, s.name)}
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
            <div className="py-16 text-center">
              <Users className="h-12 w-12 text-slate-200 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground">No students found</h3>
              <p className="text-muted-foreground mt-1 text-sm">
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
