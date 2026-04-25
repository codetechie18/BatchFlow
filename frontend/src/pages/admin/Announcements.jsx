import { useState, useMemo } from "react";
import toast from "react-hot-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Plus,
  Megaphone,
  Calendar,
  Pin,
  Users,
  Search,
  Pencil,
  Trash2,
  X,
  Save,
  Target
} from "lucide-react";

import { useAnnouncements } from "@/features/announcements/AnnouncementContext";
import { useBatches } from "@/features/batches/BatchContext";

const Announcements = () => {
  const { announcements, addAnnouncement, updateAnnouncement, deleteAnnouncement } = useAnnouncements();
  const { batches } = useBatches();

  const [searchQuery, setSearchQuery] = useState("");
  const [filterPriority, setFilterPriority] = useState("");
  const [filterClass, setFilterClass] = useState("");
  const [filterBatch, setFilterBatch] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const defaultForm = {
    title: "",
    message: "",
    class: "",
    course: "",
    batchId: "",
    priority: "Normal",
  };

  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});

  // Calculations for stats
  const totalCount = announcements.length;
  const urgentCount = announcements.filter(a => a.priority === "Urgent").length;
  
  const currentMonth = new Date().getMonth();
  const thisMonthCount = announcements.filter(a => {
    const d = new Date(a.createdAt);
    return !isNaN(d.getTime()) && d.getMonth() === currentMonth;
  }).length;

  const filteredAnnouncements = useMemo(() => {
    return announcements.filter((a) => {
      const matchSearch =
        a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.message.toLowerCase().includes(searchQuery.toLowerCase());

      const matchPriority = filterPriority ? a.priority === filterPriority : true;
      const matchClass = filterClass ? a.class === filterClass : true;
      const matchBatch = filterBatch ? a.batchId === filterBatch : true;

      return matchSearch && matchPriority && matchClass && matchBatch;
    });
  }, [announcements, searchQuery, filterPriority, filterClass, filterBatch]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: null });
  };

  const handleEditClick = (ann) => {
    setForm({
      title: ann.title || "",
      message: ann.message || "",
      class: ann.class || "",
      course: ann.course || "",
      batchId: ann.batchId || "",
      priority: ann.priority || "Normal",
    });
    setEditingId(ann.id);
    setIsModalOpen(true);
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!form.title) newErrors.title = "Required";
    if (!form.message) newErrors.message = "Required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (editingId) {
      updateAnnouncement(editingId, form);
      toast.success("Announcement updated!");
    } else {
      addAnnouncement(form);
      toast.success("Broadcast sent successfully!");
    }

    setIsModalOpen(false);
    setForm(defaultForm);
    setEditingId(null);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "Urgent":
        return "destructive";
      case "Important":
        return "warning";
      default:
        return "secondary";
    }
  };

  const getTargetLabel = (ann) => {
    if (ann.batchId) {
      const b = batches.find(x => x.id === ann.batchId);
      return b ? `Batch: ${b.name}` : `Batch: ${ann.batchId}`;
    }
    if (ann.class && ann.course) return `Class ${ann.class} - ${ann.course}`;
    if (ann.class) return `Class ${ann.class}`;
    if (ann.course) return `Course ${ann.course}`;
    return "All Students";
  };

  return (
    <div className="space-y-6 relative">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Announcements
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage and publish announcements for students and staff.
          </p>
        </div>
        <Button onClick={() => { setForm(defaultForm); setEditingId(null); setIsModalOpen(true); }} className="self-start gap-1.5">
          <Plus className="h-4 w-4" />
          New Announcement
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
              <Megaphone className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total</p>
              <p className="text-xl font-bold text-foreground">{totalCount}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="rounded-xl bg-destructive/10 p-2.5 text-destructive">
              <Pin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Urgent</p>
              <p className="text-xl font-bold text-foreground">{urgentCount}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="rounded-xl bg-success/10 p-2.5 text-success">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">This Month</p>
              <p className="text-xl font-bold text-foreground">{thisMonthCount}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-sm mb-4">
         <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
               <div className="relative w-full sm:w-64">
                 <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                 <Input
                   placeholder="Search announcements..."
                   className="h-9 border-0 bg-secondary pl-9"
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                 />
               </div>
               <select
                 className="w-full sm:w-auto rounded-md border border-input bg-background min-h-9 px-3 py-1.5 text-sm"
                 value={filterPriority}
                 onChange={(e) => setFilterPriority(e.target.value)}
               >
                  <option value="">All Priorities</option>
                  <option value="Normal">Normal</option>
                  <option value="Important">Important</option>
                  <option value="Urgent">Urgent</option>
               </select>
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
               {(filterClass || filterBatch || filterPriority || searchQuery) && (
                 <Button variant="ghost" size="sm" onClick={() => {
                   setFilterClass(""); setFilterBatch(""); setFilterPriority(""); setSearchQuery("");
                 }}>Clear</Button>
               )}
            </div>
         </CardContent>
      </Card>

      <div className="space-y-4">
        {filteredAnnouncements.map((a) => (
          <Card key={a.id} className="card-hover border-0 shadow-sm relative group">
            <CardContent className="p-5">
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-semibold text-foreground">
                      {a.title}
                    </h3>
                    <Badge variant={getPriorityColor(a.priority)} className={a.priority === "Important" ? "bg-warning text-warning-foreground" : ""}>
                      {a.priority}
                    </Badge>
                    {a.batchId && (
                      <Badge variant="outline" className="text-primary bg-primary/5 flex items-center gap-1">
                        <Target className="h-3 w-3" /> Targeted
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-wrap">
                    {a.message}
                  </p>
                  <div className="flex items-center gap-4 pt-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {a.createdAt}
                    </span>
                    <span className="flex items-center gap-1 font-medium">
                      <Users className="h-3.5 w-3.5" />
                      {getTargetLabel(a)}
                    </span>
                  </div>
                </div>
                {/* Actions */}
                <div className="flex flex-col gap-1 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleEditClick(a)}
                    className="h-8 w-8 text-muted-foreground hover:text-foreground"
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      deleteAnnouncement(a.id);
                      toast.success("Announcement deleted");
                    }}
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {filteredAnnouncements.length === 0 && (
          <div className="text-center py-10 text-muted-foreground">
             No announcements found matching the current criteria.
          </div>
        )}
      </div>

      {/* ANNOUNCEMENT MODAL */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && setIsModalOpen(false)}
        >
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-card shadow-2xl animate-in slide-in-from-bottom-4 relative">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card px-6 py-4">
              <h2 className="text-lg font-semibold text-foreground">
                {editingId ? "Edit Announcement" : "Create Broadcast"}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-6">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground uppercase">Title *</label>
                <Input name="title" value={form.title} onChange={handleChange} placeholder="e.g. Upcoming Holidays" className={errors.title ? "border-destructive w-full" : "w-full"} />
                {errors.title && <p className="text-xs text-destructive">{errors.title}</p>}
              </div>
              
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground uppercase">Message *</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  className={`w-full rounded-md border ${errors.message ? "border-destructive" : "border-input"} bg-background px-3 py-2 text-sm resize-none`}
                  placeholder="Enter the broadcast message..."
                />
                {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}
              </div>

              <div className="p-4 rounded-lg bg-secondary/50 border border-border space-y-4">
                 <h4 className="text-sm font-semibold flex items-center gap-2"><Target className="h-4 w-4" /> Target Audience (Optional)</h4>
                 <p className="text-xs text-muted-foreground">Leave all fields blank to broadcast to all students.</p>
                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground uppercase">Class</label>
                    <select
                      name="class"
                      value={form.class}
                      onChange={handleChange}
                      className="w-full rounded-md border border-input bg-background min-h-9 px-3 py-1.5 text-sm"
                    >
                      <option value="">Any</option>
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
                      <option value="">Any</option>
                      <option value="JEE">JEE</option>
                      <option value="NEET">NEET</option>
                      <option value="Foundation">Foundation</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground uppercase">Batch</label>
                    <select
                      name="batchId"
                      value={form.batchId}
                      onChange={handleChange}
                      className="w-full rounded-md border border-input bg-background min-h-9 px-3 py-1.5 text-sm"
                    >
                      <option value="">Any</option>
                      {batches.map((b) => (
                        <option key={b.id} value={b.id}>{b.name} ({b.course})</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 w-1/2">
                <label className="text-xs font-semibold text-muted-foreground uppercase">Priority</label>
                <select
                  name="priority"
                  value={form.priority}
                  onChange={handleChange}
                  className="w-full rounded-md border border-input bg-background min-h-9 px-3 py-1.5 text-sm"
                >
                  <option value="Normal">Normal</option>
                  <option value="Important">Important</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-border mt-2">
                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="gap-2">
                  <Megaphone className="h-4 w-4" /> {editingId ? "Save Changes" : "Broadcast"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Announcements;
