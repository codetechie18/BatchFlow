import { useState, useMemo } from "react";
import toast from "react-hot-toast";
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
import {
  FileText,
  Calendar,
  Clock,
  CheckCircle,
  Plus,
  Pencil,
  Trash2,
  Search,
  X,
  Save,
} from "lucide-react";

import { useExams } from "@/features/exams/ExamContext";
import { useBatches } from "@/features/batches/BatchContext"; // To get batches for the form dropdown and filter

const Exams = () => {
  const { exams, addExam, updateExam, deleteExam } = useExams();
  const { batches } = useBatches();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [filterClass, setFilterClass] = useState("");
  const [filterBatch, setFilterBatch] = useState("");
  const [filterDate, setFilterDate] = useState("");
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExamId, setEditingExamId] = useState(null);
  
  const defaultForm = {
    examName: "",
    subject: "",
    class: "11",
    course: "JEE",
    batchId: "",
    date: "",
    time: "",
    duration: "2 hrs",
    totalMarks: "100",
    description: ""
  };
  
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});

  // Calculations for stats
  const today = new Date();
  today.setHours(0,0,0,0);
  
  const upcomingCount = exams.filter(e => new Date(e.date) > today).length;
  // Let's assume 'in progress' is today's exams for simplicity
  const inProgressCount = exams.filter(e => {
    const d = new Date(e.date);
    d.setHours(0,0,0,0);
    return d.getTime() === today.getTime();
  }).length;
  const completedCount = exams.filter(e => new Date(e.date) < today).length;

  const examStats = [
    {
      title: "Total Exams",
      value: exams.length,
      icon: FileText,
      color: "bg-primary/10 text-primary",
    },
    {
      title: "Upcoming",
      value: upcomingCount,
      icon: Calendar,
      color: "bg-warning/10 text-warning",
    },
    {
      title: "Today / In Progress",
      value: inProgressCount,
      icon: Clock,
      color: "bg-info/10 text-info",
    },
    {
      title: "Completed",
      value: completedCount,
      icon: CheckCircle,
      color: "bg-success/10 text-success",
    },
  ];

  const filteredExams = useMemo(() => {
    return exams.filter(e => {
      const matchesSearch = 
        e.examName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.subject.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesClass = filterClass ? e.class === filterClass : true;
      const matchesBatch = filterBatch ? e.batchId === filterBatch : true;
      const matchesDate = filterDate ? e.date === filterDate : true;
      
      return matchesSearch && matchesClass && matchesBatch && matchesDate;
    });
  }, [exams, searchQuery, filterClass, filterBatch, filterDate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: null });
  };

  const handleEditClick = (exam) => {
    setForm({
      examName: exam.examName || "",
      subject: exam.subject || "",
      class: exam.class || "11",
      course: exam.course || "JEE",
      batchId: exam.batchId || "",
      date: exam.date || "",
      time: exam.time || "",
      duration: exam.duration || "",
      totalMarks: exam.totalMarks || "",
      description: exam.description || ""
    });
    setEditingExamId(exam.id);
    setIsModalOpen(true);
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!form.examName) newErrors.examName = "Required";
    if (!form.subject) newErrors.subject = "Required";
    if (!form.batchId) newErrors.batchId = "Required";
    if (!form.date) newErrors.date = "Required";
    if (!form.time) newErrors.time = "Required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (editingExamId) {
      updateExam(editingExamId, form);
      toast.success("Exam schedule updated!");
    } else {
      addExam(form);
      toast.success("Exam scheduled successfully!");
    }

    setIsModalOpen(false);
    setForm(defaultForm);
    setEditingExamId(null);
  };

  const getStatus = (dateString) => {
    const d = new Date(dateString);
    d.setHours(0,0,0,0);
    if (d > today) return "Upcoming";
    if (d.getTime() === today.getTime()) return "Today";
    return "Completed";
  };

  return (
    <div className="space-y-6 relative">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Exams</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Schedule, manage, and track all examinations.
          </p>
        </div>
        <Button onClick={() => { setForm(defaultForm); setEditingExamId(null); setIsModalOpen(true); }} className="self-start gap-1.5">
          <Plus className="h-4 w-4" />
          Schedule Exam
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {examStats.map((m) => (
          <Card key={m.title} className="border-0 shadow-sm">
            <CardContent className="flex items-center gap-3 p-4">
              <div className={`rounded-xl p-2.5 ${m.color}`}>
                <m.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{m.title}</p>
                <p className="text-xl font-bold text-foreground">{m.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <CardTitle className="text-base font-semibold">
              Exam Schedule
            </CardTitle>
            
            {/* Filters */}
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
               <div className="relative w-full sm:w-48">
                 <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                 <Input
                   placeholder="Search exams..."
                   className="h-9 border-0 bg-secondary pl-9"
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                 />
               </div>
               <select
                 className="w-full sm:w-auto rounded-md border border-input bg-background min-h-9 px-3 py-1.5 text-sm"
                 value={filterClass}
                 onChange={(e) => setFilterClass(e.target.value)}
               >
                  <option value="">All Classes</option>
                  <option value="11">Class 11</option>
                  <option value="12">Class 12</option>
               </select>
               <select
                 className="w-full sm:w-auto rounded-md border border-input bg-background min-h-9 px-3 py-1.5 text-sm"
                 value={filterBatch}
                 onChange={(e) => setFilterBatch(e.target.value)}
               >
                  <option value="">All Batches</option>
                  {batches.map(b => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
               </select>
               <Input 
                 type="date"
                 className="w-full sm:w-auto h-9"
                 value={filterDate}
                 onChange={(e) => setFilterDate(e.target.value)}
               />
               {(filterClass || filterBatch || filterDate || searchQuery) && (
                 <Button variant="ghost" size="sm" onClick={() => {
                   setFilterClass(""); setFilterBatch(""); setFilterDate(""); setSearchQuery("");
                 }}>Clear</Button>
               )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Exam Name</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Batch</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="hidden lg:table-cell">Time</TableHead>
                <TableHead className="hidden lg:table-cell">Duration</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredExams.map((e) => {
                const batch = batches.find(b => b.id === e.batchId);
                const status = getStatus(e.date);
                return (
                <TableRow key={e.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium whitespace-nowrap">{e.examName}</TableCell>
                  <TableCell className="whitespace-nowrap">{e.subject}</TableCell>
                  <TableCell className="whitespace-nowrap">{batch?.name || e.batchId}</TableCell>
                  <TableCell className="whitespace-nowrap">{e.date}</TableCell>
                  <TableCell className="hidden text-muted-foreground lg:table-cell whitespace-nowrap">
                    {e.time}
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground lg:table-cell whitespace-nowrap">
                    {e.duration}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        status === "Completed"
                          ? "default"
                          : status === "Upcoming"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right whitespace-nowrap">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEditClick(e)}
                          className="h-8 w-8 text-muted-foreground hover:text-foreground"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            deleteExam(e.id);
                            toast.success("Exam record deleted");
                          }}
                          className="h-8 w-8 text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                  </TableCell>
                </TableRow>
              )})}
              {filteredExams.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="h-24 text-center text-muted-foreground">
                    No exams found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      {/* EXAM MODAL */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && setIsModalOpen(false)}
        >
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-card shadow-2xl animate-in slide-in-from-bottom-4 relative">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card px-6 py-4">
              <h2 className="text-lg font-semibold text-foreground">
                {editingExamId ? "Edit Exam Schedule" : "Schedule New Exam"}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Exam Name *</label>
                  <Input name="examName" value={form.examName} onChange={handleChange} placeholder="e.g. Mathematics Final" className={errors.examName ? "border-destructive w-full" : "w-full"} />
                  {errors.examName && <p className="text-xs text-destructive">{errors.examName}</p>}
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Subject *</label>
                  <Input name="subject" value={form.subject} onChange={handleChange} placeholder="e.g. Physics" className={errors.subject ? "border-destructive w-full" : "w-full"} />
                  {errors.subject && <p className="text-xs text-destructive">{errors.subject}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Class</label>
                  <select
                    name="class"
                    value={form.class}
                    onChange={handleChange}
                    className="w-full rounded-md border border-input bg-background min-h-9 px-3 py-1.5 text-sm"
                  >
                    <option value="11">Class 11</option>
                    <option value="12">Class 12</option>
                    <option value="Repeater">Repeater</option>
                  </select>
                </div>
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
                    <option value="Foundation">Foundation</option>
                  </select>
                </div>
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

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Date *</label>
                  <Input type="date" name="date" value={form.date} onChange={handleChange} className={errors.date ? "border-destructive w-full" : "w-full"} />
                  {errors.date && <p className="text-xs text-destructive">{errors.date}</p>}
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Time *</label>
                  <Input type="time" name="time" value={form.time} onChange={handleChange} className={errors.time ? "border-destructive w-full" : "w-full"} />
                  {errors.time && <p className="text-xs text-destructive">{errors.time}</p>}
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Duration</label>
                  <Input name="duration" value={form.duration} onChange={handleChange} placeholder="e.g. 2 hrs" className="w-full" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Total Marks</label>
                  <Input name="totalMarks" type="number" value={form.totalMarks} onChange={handleChange} placeholder="100" className="w-full" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground uppercase">Description</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={2}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm resize-none"
                  placeholder="Additional details about the exam..."
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-border mt-2">
                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="gap-2">
                  <Save className="h-4 w-4" /> {editingExamId ? "Save Changes" : "Schedule Exam"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Exams;
