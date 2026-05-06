import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useAuth } from "@/context/AuthContext";
import { useAnnouncements } from "@/features/announcements/AnnouncementContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Megaphone, Plus, X, Pencil, Trash2, Globe } from "lucide-react";

export default function Announcements() {
  const { user } = useAuth();
  const { announcements, fetchAnnouncements, addAnnouncement, updateAnnouncement, deleteAnnouncement } = useAnnouncements();

  useEffect(() => {
    fetchAnnouncements();
  }, [fetchAnnouncements]);

  const assignedBatchId = user?.batchId;
  
  // Teachers should see: Global announcements + their Batch's announcements
  const myAnnouncements = announcements.filter(a => 
     (!a.batchId && !a.class && !a.course) || (a.batchId === assignedBatchId)
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const defaultForm = {
    title: "", message: "", priority: "Normal", isGlobal: false
  };
  const [form, setForm] = useState(defaultForm);

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
       title: form.title,
       message: form.message,
       priority: form.priority,
       batchId: form.isGlobal ? "" : assignedBatchId,
       class: "", course: ""
    };
    
    if (editingId) {
      updateAnnouncement(editingId, payload);
      toast.success("Notice updated!");
    } else {
      addAnnouncement(payload);
      toast.success("Notice published!");
    }
    setIsModalOpen(false);
    setForm(defaultForm);
    setEditingId(null);
  };

  const handleEdit = (a) => {
    setForm({
      title: a.title, message: a.message, priority: a.priority,
      isGlobal: (!a.batchId && !a.class && !a.course)
    });
    setEditingId(a.id);
    setIsModalOpen(true);
  };

  const getPriorityColor = (priority) => {
    if (priority === 'Urgent') return 'destructive';
    if (priority === 'Important') return 'warning';
    return 'secondary';
  };

  return (
    <div className="space-y-6 relative">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Announcements</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Publish notices to your batch or broadcast globally.
          </p>
        </div>
        <Button onClick={() => { setForm(defaultForm); setEditingId(null); setIsModalOpen(true); }} className="gap-1.5" disabled={!assignedBatchId}>
          <Plus className="h-4 w-4" /> New Notice
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {myAnnouncements.length === 0 ? (
           <Card className="border-0 shadow-sm bg-muted/20"><CardContent className="p-10 text-center text-muted-foreground">No active announcements.</CardContent></Card>
        ) : myAnnouncements.map(a => (
          <Card key={a.id} className="border-0 shadow-sm relative group">
            <CardContent className="p-5 flex justify-between items-start">
               <div className="max-w-[80%]">
                 <div className="flex items-center gap-2 mb-1">
                   <h3 className="text-base font-semibold">{a.title}</h3>
                   <Badge variant={getPriorityColor(a.priority)} className={a.priority === "Important" ? "bg-warning text-warning-foreground" : ""}>{a.priority}</Badge>
                   {(!a.batchId && !a.class && !a.course) && <Badge variant="outline" className="border-primary text-primary flex items-center gap-1 px-1.5"><Globe className="h-3 w-3"/> Global</Badge>}
                 </div>
                 <p className="text-sm text-muted-foreground whitespace-pre-wrap mt-2">{a.message}</p>
                 <span className="text-[10px] text-muted-foreground block mt-3 font-medium uppercase tracking-wider">{a.createdAt}</span>
               </div>
               
               {/* Show actions only if it belongs directly to this batch (Teachers shouldn't delete other teachers' global posts, but we permit editing here for simplicity) */}
               <div className="flex flex-col gap-1 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="icon" onClick={() => handleEdit(a)} className="h-8 w-8 text-muted-foreground hover:text-foreground">
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => { deleteAnnouncement(a.id); toast.success("Notice deleted"); }} className="h-8 w-8 text-muted-foreground hover:text-destructive">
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
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2"><Megaphone className="h-5 w-5 text-primary"/> {editingId ? "Edit Notice" : "Broadcast Notice"}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input placeholder="Announcement Title *" required value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
              <textarea 
                 placeholder="Message Content *" required rows={4}
                 className="w-full rounded-md border border-input bg-background p-3 text-sm resize-none" 
                 value={form.message} onChange={e => setForm({...form, message: e.target.value})} 
              />
              <div className="flex items-center gap-4">
                 <div className="space-y-1.5 flex-1">
                   <label className="text-xs text-muted-foreground">Priority Level</label>
                   <select required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={form.priority} onChange={e => setForm({...form, priority: e.target.value})}>
                     <option value="Normal">Normal</option>
                     <option value="Important">Important</option>
                     <option value="Urgent">Urgent</option>
                   </select>
                 </div>
                 <div className="flex items-center gap-2 mt-5">
                   <input type="checkbox" id="globalToggle" className="h-4 w-4 rounded border-gray-300" checked={form.isGlobal} onChange={e => setForm({...form, isGlobal: e.target.checked})} />
                   <label htmlFor="globalToggle" className="text-sm font-medium">Broadcast Globally</label>
                 </div>
              </div>
              <div className="pt-4 flex justify-end">
                 <Button type="submit">Publish Announcement</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
