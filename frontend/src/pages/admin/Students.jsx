import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, Pencil, Trash2, Users, X, Save } from "lucide-react";
import { useState, useMemo } from "react";
import { useBatches } from "@/features/batches/BatchContext";
import { useUsers } from "@/features/users/UserContext";
import toast from "react-hot-toast";

const Students = () => {
  const { batches, removeStudent: removeFromBatch } = useBatches();
  const { students: allStudents, addStudent, updateStudent, deleteStudent } = useUsers();
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudentId, setEditingStudentId] = useState(null);

  const defaultForm = {
    name: "",
    classLevel: "11",
    course: "JEE",
    batchId: "",
    phone: "",
    email: "",
    address: "",
    attendance: 100,
    feesStatus: "Pending",
    password: "",
  };

  // Form state
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});

  const filtered = useMemo(() => {
    return allStudents.filter(
      (s) =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.id.toLowerCase().includes(search.toLowerCase()) ||
        s.course.toLowerCase().includes(search.toLowerCase())
    );
  }, [allStudents, search]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: null });
  };

  const handleEditClick = (student) => {
    setForm({
      name: student.name || "",
      classLevel: student.classLevel || "11",
      course: student.course || "JEE",
      batchId: student.batchId || "",
      phone: student.phone || "",
      email: student.email || "",
      address: student.address || "",
      attendance: student.attendance !== undefined ? student.attendance : 100,
      feesStatus: student.feesStatus || student.feeStatus || "Pending",
      password: "", // Leave blank on edit unless we want to reset
    });
    setEditingStudentId(student.id);
    setIsModalOpen(true);
    setErrors({});
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!form.name) newErrors.name = "Required";
    if (!form.batchId) newErrors.batchId = "Required";
    if (!form.phone) newErrors.phone = "Required";
    if (!form.email) newErrors.email = "Required";
    if (!editingStudentId && !form.password) newErrors.password = "Required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (editingStudentId) {
      updateStudent(editingStudentId, {
        name: form.name,
        classLevel: form.classLevel,
        course: form.course,
        phone: form.phone,
        email: form.email,
        address: form.address,
        batchId: form.batchId,
        attendance: Number(form.attendance),
        feesStatus: form.feesStatus,
      });
      toast.success("Student details updated!");
    } else {
      addStudent(form.batchId, {
        name: form.name,
        classLevel: form.classLevel,
        course: form.course,
        phone: form.phone,
        email: form.email,
        address: form.address,
        attendance: Number(form.attendance),
        feesStatus: form.feesStatus,
        password: form.password,
      });
      toast.success("Student added successfully!");
    }

    setIsModalOpen(false);
    setForm(defaultForm);
    setEditingStudentId(null);
  };

  return (
    <div className="space-y-6 relative">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Students</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage and view all student records.
          </p>
        </div>
        <Button onClick={() => { setForm(defaultForm); setEditingStudentId(null); setIsModalOpen(true); }} className="self-start gap-1.5">
          <Plus className="h-4 w-4" />
          Add Student
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Students</p>
              <p className="text-xl font-bold text-foreground">{allStudents.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="rounded-xl bg-success/10 p-2.5 text-success">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Paid Fees</p>
              <p className="text-xl font-bold text-foreground">
                {allStudents.filter((s) => s.feesStatus === "Paid" || s.feeStatus === "Paid").length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="rounded-xl bg-warning/10 p-2.5 text-warning">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Pending Fees</p>
              <p className="text-xl font-bold text-foreground">
                {allStudents.filter((s) => s.feesStatus === "Pending" || s.feeStatus === "Pending").length}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="text-base font-semibold">
              All Students
            </CardTitle>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search students..."
                className="h-9 border-0 bg-secondary pl-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Student Name</TableHead>
                <TableHead>System ID</TableHead>
                <TableHead className="hidden md:table-cell">Contact</TableHead>
                <TableHead>Course</TableHead>
                <TableHead>Batch</TableHead>
                <TableHead>Attendance</TableHead>
                <TableHead>Fees</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((s) => {
                const batch = batches.find((b) => b.id === s.batchId);
                const feeSt = s.feesStatus || s.feeStatus || "Pending";
                return (
                  <TableRow key={s._id || s.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium whitespace-nowrap">{s.name}</TableCell>
                    <TableCell className="text-muted-foreground whitespace-nowrap">{s.id}</TableCell>
                    <TableCell className="hidden text-muted-foreground md:table-cell">
                      <div className="text-sm">{s.email}</div>
                      <div className="text-xs">{s.phone}</div>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      {s.course} {s.classLevel && `(Class ${s.classLevel})`}
                    </TableCell>
                    <TableCell className="whitespace-nowrap">{batch?.name || "Unassigned"}</TableCell>
                    <TableCell>{s.attendance || 0}%</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          feeSt === "Paid"
                            ? "default"
                            : feeSt === "Pending"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {feeSt}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right whitespace-nowrap">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEditClick(s)}
                          className="h-8 w-8 text-muted-foreground hover:text-foreground"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            deleteStudent(s._id || s.id);
                            toast.success("Student removed successfully!");
                          }}
                          className="h-8 w-8 text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="h-24 text-center text-muted-foreground">
                    No students found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* ADD STUDENT MODAL */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && setIsModalOpen(false)}
        >
          <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-card shadow-2xl animate-in slide-in-from-bottom-4 relative">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card px-6 py-4">
              <h2 className="text-lg font-semibold text-foreground">
                {editingStudentId ? "Edit Student Details" : "Add New Student"}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <form onSubmit={handleAddSubmit} className="flex flex-col gap-5 p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Full Name *</label>
                  <Input name="name" value={form.name} onChange={handleChange} placeholder="John Doe" className={errors.name ? "border-destructive w-full" : "w-full"} />
                  {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Phone *</label>
                  <Input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 9876543210" className={errors.phone ? "border-destructive w-full" : "w-full"} />
                  {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Email *</label>
                  <Input name="email" value={form.email} onChange={handleChange} placeholder="student@example.com" type="email" className={errors.email ? "border-destructive w-full" : "w-full"} />
                  {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                </div>
                {!editingStudentId && (
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground uppercase">Password *</label>
                    <Input name="password" value={form.password} onChange={handleChange} placeholder="Enter temporary password" type="text" className={errors.password ? "border-destructive w-full" : "w-full"} />
                    {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
                  </div>
                )}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Batch *</label>
                  <select
                    name="batchId"
                    value={form.batchId}
                    onChange={handleChange}
                    className={`w-full rounded-md border min-h-9 px-3 py-1.5 text-sm ${errors.batchId ? "border-destructive" : "border-input"} bg-background`}
                  >
                    <option value="" disabled>Select Batch</option>
                    {batches.map((b) => (
                      <option key={b.id} value={b.id}>{b.name} ({b.course})</option>
                    ))}
                  </select>
                  {errors.batchId && <p className="text-xs text-destructive">{errors.batchId}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Course</label>
                  <select
                    name="course"
                    value={form.course}
                    onChange={handleChange}
                    className="w-full rounded-md border border-input bg-background min-h-9 px-3 py-1.5 text-sm"
                  >
                    <option value="JEE">JEE</option>
                    <option value="NEET">NEET</option>
                    <option value="MHT-CET">MHT-CET</option>
                    <option value="Foundation">Foundation</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Class Level</label>
                  <select
                    name="classLevel"
                    value={form.classLevel}
                    onChange={handleChange}
                    className="w-full rounded-md border border-input bg-background min-h-9 px-3 py-1.5 text-sm"
                  >
                    <option value="11">Class 11</option>
                    <option value="12">Class 12</option>
                    <option value="Repeater">Repeater</option>
                    <option value="10">Class 10 (Foundation)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Attendance (%)</label>
                  <Input 
                    type="number" 
                    min="0" 
                    max="100" 
                    name="attendance" 
                    value={form.attendance} 
                    onChange={handleChange} 
                    className="w-full" 
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Fees Status</label>
                  <select
                    name="feesStatus"
                    value={form.feesStatus}
                    onChange={handleChange}
                    className="w-full rounded-md border border-input bg-background min-h-9 px-3 py-1.5 text-sm"
                  >
                    <option value="Paid">Paid</option>
                    <option value="Pending">Pending</option>
                    <option value="Overdue">Overdue</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground uppercase">Address</label>
                <textarea
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  rows={2}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm resize-none"
                  placeholder="Enter full address..."
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-border mt-2">
                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="gap-2">
                  <Save className="h-4 w-4" /> Save Student
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Students;
