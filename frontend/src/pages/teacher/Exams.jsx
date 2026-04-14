import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useExams } from "@/features/exams/ExamContext";
import { useBatches } from "@/features/batches/BatchContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar, Plus, X, Pencil, Trash2 } from "lucide-react";

export default function Exams() {
  const { user } = useAuth();
  const { exams, addExam, updateExam, deleteExam } = useExams();
  const { batches } = useBatches();

  const assignedBatchId = user?.batchId;
  const myExams = exams.filter(e => e.batchId === assignedBatchId);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const defaultForm = {
    examName: "", subject: "",
    date: "", time: "", duration: "", totalMarks: "", description: ""
  };
  const [form, setForm] = useState(defaultForm);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateExam(editingId, { ...form, batchId: assignedBatchId });
    } else {
      addExam({ ...form, batchId: assignedBatchId });
    }
    setIsModalOpen(false);
    setForm(defaultForm);
    setEditingId(null);
  };

  const handleEdit = (exam) => {
    setForm({
      examName: exam.examName, subject: exam.subject, date: exam.date,
      time: exam.time, duration: exam.duration, totalMarks: exam.totalMarks,
      description: exam.description || ""
    });
    setEditingId(exam.id);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6 relative">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Exam Management</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Schedule and manage tests exclusively for your assigned batch.
          </p>
        </div>
        <Button onClick={() => { setForm(defaultForm); setEditingId(null); setIsModalOpen(true); }} className="gap-1.5" disabled={!assignedBatchId}>
          <Plus className="h-4 w-4" /> New Exam
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {myExams.length === 0 ? (
           <Card className="border-0 shadow-sm bg-muted/20"><CardContent className="p-10 text-center text-muted-foreground">No exams scheduled currently.</CardContent></Card>
        ) : myExams.map(e => (
          <Card key={e.id} className="border-0 shadow-sm relative group">
            <CardContent className="p-5 flex justify-between items-start">
               <div>
                 <h3 className="text-lg font-semibold">{e.examName}</h3>
                 <p className="text-sm font-medium text-primary mt-0.5">{e.subject} • {e.totalMarks} Marks</p>
                 <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {e.date} at {e.time}</span>
                    <span>Duration: {e.duration}</span>
                 </div>
                 {e.description && <p className="text-xs text-muted-foreground mt-2 border-t pt-2">{e.description}</p>}
               </div>
               <div className="flex flex-col gap-1 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="icon" onClick={() => handleEdit(e)} className="h-8 w-8 text-muted-foreground hover:text-foreground">
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => deleteExam(e.id)} className="h-8 w-8 text-muted-foreground hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
               </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-card shadow-2xl p-6 relative">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-muted-foreground"><X className="h-5 w-5" /></button>
            <h2 className="text-lg font-bold mb-4">{editingId ? "Edit Exam" : "Schedule Exam"}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                 <Input placeholder="Exam Name *" required value={form.examName} onChange={e => setForm({...form, examName: e.target.value})} />
                 <Input placeholder="Subject *" required value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} />
                 <Input type="date" required value={form.date} onChange={e => setForm({...form, date: e.target.value})} />
                 <Input type="time" required value={form.time} onChange={e => setForm({...form, time: e.target.value})} />
                 <Input placeholder="Duration (e.g. 2h) *" required value={form.duration} onChange={e => setForm({...form, duration: e.target.value})} />
                 <Input placeholder="Total Marks *" type="number" required value={form.totalMarks} onChange={e => setForm({...form, totalMarks: e.target.value})} />
              </div>
              <textarea placeholder="Description (Optional)" className="w-full h-20 rounded-md border border-input bg-background p-3 text-sm resize-none" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
              <div className="pt-2 flex justify-end">
                 <Button type="submit">Save Exam</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
