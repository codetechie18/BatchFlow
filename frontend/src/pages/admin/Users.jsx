import { useState } from "react";
import toast from "react-hot-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, Search, Pencil, Trash2, X, Copy, BookOpen, Users as UsersIcon 
} from "lucide-react";
import { useUsers } from "@/features/users/UserContext";
import { useBatches } from "@/features/batches/BatchContext";

export default function Users() {
  const { 
    teachers, students, 
    addTeacher, updateTeacher, deleteTeacher, 
    addStudent, updateStudent, deleteStudent 
  } = useUsers();
  
  const { batches } = useBatches();

  const [activeTab, setActiveTab] = useState("teachers");
  
  // Modal states
  const [isTeacherModalOpen, setIsTeacherModalOpen] = useState(false);
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [credentialsModal, setCredentialsModal] = useState({ isOpen: false, id: "", password: "", role: "" });
  
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [copied, setCopied] = useState(false);

  // Forms
  const teacherDefault = { name: "", email: "", phone: "", batchId: "", subject: "", password: "" };
  const studentDefault = { name: "", email: "", phone: "", classLevel: "11", course: "JEE", batchId: "", address: "", password: "" };
  
  const [teacherForm, setTeacherForm] = useState(teacherDefault);
  const [studentForm, setStudentForm] = useState(studentDefault);

  const handleCopy = () => {
    navigator.clipboard.writeText(`ID: ${credentialsModal.id}\nPassword: ${credentialsModal.password}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // --- TEACHER handlers ---
  const handleTeacherSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await updateTeacher(editingId, teacherForm);
      toast.success("Teacher updated successfully!");
      setIsTeacherModalOpen(false);
    } else {
      try {
        const creds = await addTeacher(teacherForm);
        setIsTeacherModalOpen(false);
        setCredentialsModal({ isOpen: true, id: creds.generatedId, password: creds.password, role: "Teacher" });
        toast.success("Teacher added successfully!");
      } catch (err) {
        toast.error(err.response?.data?.message || err.message || "Failed to add teacher");
        return;
      }
    }
    setTeacherForm(teacherDefault);
    setEditingId(null);
  };

  const openEditTeacher = (t) => {
    setTeacherForm({ name: t.name, email: t.email, phone: t.phone, batchId: t.batchId, subject: t.subject || "" });
    setEditingId(t._id);
    setIsTeacherModalOpen(true);
  };

  // --- STUDENT handlers ---
  const handleStudentSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await updateStudent(editingId, studentForm);
      toast.success("Student updated successfully!");
      setIsStudentModalOpen(false);
    } else {
      try {
        const { batchId, ...rest } = studentForm;
        const creds = await addStudent(batchId, rest);
        setIsStudentModalOpen(false);
        setCredentialsModal({ isOpen: true, id: creds.generatedId, password: creds.password, role: "Student" });
        toast.success("Student registered successfully!");
      } catch (err) {
        toast.error(err.response?.data?.message || err.message || "Failed to add student");
        return;
      }
    }
    setStudentForm(studentDefault);
    setEditingId(null);
  };

  const openEditStudent = (s) => {
    setStudentForm({ name: s.name, email: s.email, phone: s.phone, classLevel: s.classLevel, course: s.course, batchId: s.batchId, address: s.address || "" });
    setEditingId(s._id);
    setIsStudentModalOpen(true);
  };

  const filteredTeachers = teachers.filter(t => t.name.toLowerCase().includes(searchQuery.toLowerCase()) || (t._id && t._id.toLowerCase().includes(searchQuery.toLowerCase())));
  const filteredStudents = students.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()) || (s._id && s._id.toLowerCase().includes(searchQuery.toLowerCase())));

  const getBatchName = (batchId) => {
    const b = batches.find(x => x._id === batchId);
    return b ? b.batchName || b.name : "Unassigned";
  };

  return (
    <div className="space-y-6 relative">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">User Management</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage teacher and student accounts, assign batches, and generate credentials.
          </p>
        </div>
        <Button 
          onClick={() => {
            if (activeTab === "teachers") {
              setTeacherForm(teacherDefault);
              setEditingId(null);
              setIsTeacherModalOpen(true);
            } else {
              setStudentForm(studentDefault);
              setEditingId(null);
              setIsStudentModalOpen(true);
            }
          }} 
          className="self-start gap-1.5"
        >
          <Plus className="h-4 w-4" />
          {activeTab === "teachers" ? "Add Teacher" : "Add Student"}
        </Button>
      </div>

      <Card className="border-0 shadow-sm overflow-hidden">
        <div className="flex border-b">
          <button
            onClick={() => setActiveTab("teachers")}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${activeTab === "teachers" ? "border-b-2 border-primary text-primary" : "text-muted-foreground hover:bg-muted/50"}`}
          >
            Teachers
          </button>
          <button
            onClick={() => setActiveTab("students")}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${activeTab === "students" ? "border-b-2 border-primary text-primary" : "text-muted-foreground hover:bg-muted/50"}`}
          >
            Students
          </button>
        </div>

        <div className="p-4 bg-muted/20 border-b flex items-center gap-3">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder={`Search ${activeTab}...`}
              className="h-9 border-0 bg-background pl-9 shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto min-h-[400px]">
          {activeTab === "teachers" && (
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">Teacher</th>
                  <th className="px-4 py-3 font-medium">ID</th>
                  <th className="px-4 py-3 font-medium">Contact</th>
                  <th className="px-4 py-3 font-medium">Subject</th>
                  <th className="px-4 py-3 font-medium">Assigned Batch</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredTeachers.map(t => (
                  <tr key={t._id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 font-medium flex items-center gap-2">
                       <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs uppercase">{t.name.substring(0,2)}</div>
                       {t.name}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{t._id}</td>
                    <td className="px-4 py-3 text-muted-foreground">{t.email}<br/><span className="text-xs">{t.phone}</span></td>
                    <td className="px-4 py-3"><Badge variant="outline">{t.subject || "N/A"}</Badge></td>
                    <td className="px-4 py-3">{getBatchName(t.batchId)}</td>
                    <td className="px-4 py-3 text-right">
                      <Button variant="ghost" size="icon" onClick={() => openEditTeacher(t)} className="h-8 w-8 text-muted-foreground hover:text-foreground">
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => deleteTeacher(t._id)} className="h-8 w-8 text-muted-foreground hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
                {filteredTeachers.length === 0 && (
                  <tr><td colSpan="6" className="text-center py-10 text-muted-foreground">No teachers found.</td></tr>
                )}
              </tbody>
            </table>
          )}

          {activeTab === "students" && (
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">Student</th>
                  <th className="px-4 py-3 font-medium">ID</th>
                  <th className="px-4 py-3 font-medium">Batch</th>
                  <th className="px-4 py-3 font-medium">Class/Course</th>
                  <th className="px-4 py-3 font-medium">Fees Status</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredStudents.map(s => (
                  <tr key={s._id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 font-medium flex items-center gap-2">
                       <div className="h-8 w-8 rounded-full bg-success/10 flex items-center justify-center text-success font-bold text-xs uppercase">{s.name.substring(0,2)}</div>
                       {s.name}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{s._id}</td>
                    <td className="px-4 py-3">{getBatchName(s.batchId)}</td>
                    <td className="px-4 py-3 text-muted-foreground">{s.classLevel} - {s.course}</td>
                    <td className="px-4 py-3">
                       <Badge variant={s.feesStatus === "Paid" ? "success" : "warning"} className={s.feesStatus === "Pending" ? "bg-warning text-warning-foreground" : "bg-success"}>
                          {s.feesStatus || "Pending"}
                       </Badge>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button variant="ghost" size="icon" onClick={() => openEditStudent(s)} className="h-8 w-8 text-muted-foreground hover:text-foreground">
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => deleteStudent(s._id)} className="h-8 w-8 text-muted-foreground hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
                {filteredStudents.length === 0 && (
                  <tr><td colSpan="6" className="text-center py-10 text-muted-foreground">No students found.</td></tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </Card>

      {/* TEACHER MODAL */}
      {isTeacherModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-card shadow-2xl animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-border p-4">
              <h2 className="text-lg font-semibold">{editingId ? "Edit Teacher" : "Add New Teacher"}</h2>
              <button onClick={() => setIsTeacherModalOpen(false)} className="text-muted-foreground hover:text-foreground"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={handleTeacherSubmit} className="p-4 space-y-4">
              <Input placeholder="Full Name *" required value={teacherForm.name} onChange={e => setTeacherForm({...teacherForm, name: e.target.value})} />
              <Input placeholder="Email Address *" type="email" required value={teacherForm.email} onChange={e => setTeacherForm({...teacherForm, email: e.target.value})} />
              <Input placeholder="Phone Number *" required value={teacherForm.phone} onChange={e => setTeacherForm({...teacherForm, phone: e.target.value})} />
              <div className="space-y-1.5">
                <label className="text-xs text-muted-foreground">Assigned Batch</label>
                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={teacherForm.batchId} onChange={e => setTeacherForm({...teacherForm, batchId: e.target.value})}>
                  <option value="" disabled>Select a Batch (Optional)</option>
                  {batches.map(b => <option key={b._id} value={b._id}>{b.batchName}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input placeholder="Subject (Optional)" value={teacherForm.subject} onChange={e => setTeacherForm({...teacherForm, subject: e.target.value})} />
                <Input placeholder="Password *" type="text" required value={teacherForm.password} onChange={e => setTeacherForm({...teacherForm, password: e.target.value})} />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                 <Button type="button" variant="ghost" onClick={() => setIsTeacherModalOpen(false)}>Cancel</Button>
                 <Button type="submit">Save Teacher</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* STUDENT MODAL */}
      {isStudentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-xl rounded-2xl bg-card shadow-2xl animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-border p-4">
              <h2 className="text-lg font-semibold">{editingId ? "Edit Student" : "Register Student"}</h2>
              <button onClick={() => setIsStudentModalOpen(false)} className="text-muted-foreground hover:text-foreground"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={handleStudentSubmit} className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input placeholder="Full Name *" required value={studentForm.name} onChange={e => setStudentForm({...studentForm, name: e.target.value})} />
                <Input placeholder="Phone Number *" required value={studentForm.phone} onChange={e => setStudentForm({...studentForm, phone: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input placeholder="Email Address *" type="email" required value={studentForm.email} onChange={e => setStudentForm({...studentForm, email: e.target.value})} />
                <Input placeholder="Password *" type="text" required value={studentForm.password} onChange={e => setStudentForm({...studentForm, password: e.target.value})} />
              </div>
              <Input placeholder="Home Address (Optional)" value={studentForm.address} onChange={e => setStudentForm({...studentForm, address: e.target.value})} />
              
              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="space-y-1.5">
                  <label className="text-xs text-muted-foreground">Class *</label>
                  <select required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={studentForm.classLevel} onChange={e => setStudentForm({...studentForm, classLevel: e.target.value})}>
                    <option value="11">11th</option>
                    <option value="12">12th</option>
                    <option value="Repeater">Repeater</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-muted-foreground">Course *</label>
                  <select required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={studentForm.course} onChange={e => setStudentForm({...studentForm, course: e.target.value})}>
                    <option value="JEE">JEE</option>
                    <option value="NEET">NEET</option>
                    <option value="Foundation">Foundation</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-muted-foreground">Assign Batch *</label>
                  <select required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={studentForm.batchId} onChange={e => setStudentForm({...studentForm, batchId: e.target.value})}>
                    <option value="" disabled>Select Batch</option>
                    {batches.map(b => <option key={b._id} value={b._id}>{b.batchName}</option>)}
                  </select>
                </div>
              </div>
              
              <div className="pt-4 flex justify-end gap-2">
                 <Button type="button" variant="ghost" onClick={() => setIsStudentModalOpen(false)}>Cancel</Button>
                 <Button type="submit">Submit Registration</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREDENTIALS DIALOG */}
      {credentialsModal.isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
          <div className="w-full max-w-sm rounded-2xl bg-card shadow-2xl p-6 text-center animate-in zoom-in-95">
             <div className="mx-auto w-12 h-12 rounded-full bg-success/20 text-success flex items-center justify-center mb-4">
                <UsersIcon className="h-6 w-6" />
             </div>
             <h3 className="text-xl font-bold mb-1">{credentialsModal.role} Created!</h3>
             <p className="text-sm text-muted-foreground mb-6">Store these credentials safely. They are required for the user to log in.</p>
             
             <div className="bg-muted rounded-xl p-4 mb-6 space-y-3 text-left">
                <div>
                   <p className="text-xs text-muted-foreground uppercase font-semibold mb-0.5">Login ID (Username)</p>
                   <p className="font-mono font-medium text-foreground">{credentialsModal.id}</p>
                </div>
                <div>
                   <p className="text-xs text-muted-foreground uppercase font-semibold mb-0.5">Password</p>
                   <p className="font-mono font-medium text-foreground">{credentialsModal.password}</p>
                </div>
             </div>

             <div className="flex gap-3">
                <Button variant="outline" className="flex-1" onClick={() => setCredentialsModal({ ...credentialsModal, isOpen: false })}>Close</Button>
                <Button className="flex-1 gap-2" onClick={handleCopy}>
                  {copied ? "Copied!" : <><Copy className="h-4 w-4" /> Copy Access</>}
                </Button>
             </div>
          </div>
        </div>
      )}

    </div>
  );
}
