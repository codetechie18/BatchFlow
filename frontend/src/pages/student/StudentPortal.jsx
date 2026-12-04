import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useExams } from "@/features/exams/ExamContext";
import { useBatches } from "@/features/batches/BatchContext";
import { useAnnouncements } from "@/features/announcements/AnnouncementContext";
import { Calendar, BookOpen, Clock, Megaphone } from "lucide-react";

export default function StudentPortal() {
  const { exams, upcomingExams } = useExams();
  const { batches } = useBatches();
  const { announcements } = useAnnouncements();
  const [selectedBatchId, setSelectedBatchId] = useState("");

  const batchExams = useMemo(() => {
    if (!selectedBatchId) return [];
    return exams
      .filter((e) => e.batchId === selectedBatchId)
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [exams, selectedBatchId]);

  const relevantAnnouncements = useMemo(() => {
    if (!selectedBatchId) {
      // If no batch selected, show only global broadcasts
      return announcements.filter(a => !a.batchId && !a.class && !a.course);
    }
    
    const selectedBatch = batches.find(b => b.id === selectedBatchId);
    
    return announcements.filter(a => {
      // Global broadcast
      if (!a.batchId && !a.class && !a.course) return true;
      
      // Targeted explicitly by Batch ID
      if (a.batchId && a.batchId === selectedBatchId) return true;
      
      // Targeted by Class / Course combination
      if (selectedBatch) {
        let matches = true;
        
        // Let's assume the batch defines a .classLevel and .course
        // Note: we should loosely match these if they are set
        if (a.class) {
           matches = matches && String(selectedBatch.classLevel) === String(a.class);
        }
        if (a.course) {
           matches = matches && selectedBatch.course === a.course;
        }
        
        // If it was targeted by class/course and it matched
        if (matches && (a.class || a.course)) return true;
      }
      
      return false;
    });
  }, [announcements, selectedBatchId, batches]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Student Portal</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          View your announcements, upcoming exams, and schedule.
        </p>
      </div>

      <Card className="border-0 shadow-sm mb-6">
        <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center gap-4">
          <label className="font-semibold text-sm">Select Your Batch to Simulate:</label>
          <select
            className="rounded-md border border-input bg-background min-h-9 px-3 py-1.5 text-sm w-full sm:w-64"
            value={selectedBatchId}
            onChange={(e) => setSelectedBatchId(e.target.value)}
          >
            <option value="" disabled>Select Batch</option>
            {batches.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name} ({b.course})
              </option>
            ))}
          </select>
        </CardContent>
      </Card>

      {/* Announcements Section */}
      <Card className="border-0 shadow-sm mb-6">
        <CardHeader className="pb-3 border-b">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Megaphone className="h-5 w-5 text-primary" />
            Important Announcements
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {relevantAnnouncements.length === 0 ? (
            <div className="p-6 text-center text-sm text-muted-foreground">
              No new announcements right now.
            </div>
          ) : (
            <div className="flex flex-col">
              {relevantAnnouncements.map((a) => (
                <div key={a.id} className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b p-4 last:border-0 hover:bg-muted/30 transition-colors">
                  <div className="space-y-1.5 max-w-[80%]">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-medium text-foreground">{a.title}</h4>
                      {a.priority === "Urgent" && <Badge variant="destructive" className="px-1.5 py-0 text-[10px]">Urgent</Badge>}
                      {a.priority === "Important" && <Badge variant="warning" className="px-1.5 py-0 text-[10px] bg-warning text-warning-foreground">Important</Badge>}
                    </div>
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">{a.message}</p>
                  </div>
                  <div className="text-xs text-muted-foreground whitespace-nowrap mt-2 sm:mt-0 flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {a.createdAt}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Exams (Global) */}
        <Card className="border-0 shadow-sm h-full">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              All Upcoming Exams
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingExams.length === 0 ? (
              <p className="text-sm text-muted-foreground">No upcoming exams scheduled.</p>
            ) : (
              upcomingExams.slice(0, 5).map((e) => (
                <div key={e.id} className="flex justify-between items-center rounded-lg border p-3 bg-card hover:bg-muted/50 transition-colors">
                  <div>
                    <h3 className="font-medium text-foreground">{e.examName}</h3>
                    <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1.5">
                      <BookOpen className="h-3 w-3" /> {e.subject} | <Clock className="h-3 w-3" /> {e.time}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-semibold block text-primary">{e.date}</span>
                    <span className="text-xs font-medium text-muted-foreground">{e.duration}</span>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Batch Specific Exams */}
        <Card className="border-0 shadow-sm h-full">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-warning" />
              My Batch Exams
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {!selectedBatchId ? (
              <div className="flex h-32 items-center justify-center rounded-lg border border-dashed border-border bg-muted/50">
                <p className="text-sm text-muted-foreground">Please select a batch above to view your exams.</p>
              </div>
            ) : batchExams.length === 0 ? (
              <div className="flex h-32 items-center justify-center rounded-lg border border-dashed border-border bg-muted/50">
                <p className="text-sm text-muted-foreground">No exams scheduled for this batch.</p>
              </div>
            ) : (
              batchExams.map((e) => (
                <div key={e.id} className="flex justify-between items-center rounded-lg border p-3 bg-card hover:bg-muted/50 transition-colors">
                  <div>
                    <h3 className="font-medium text-foreground">{e.examName}</h3>
                    <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1.5">
                      <BookOpen className="h-3 w-3" /> {e.subject} | <Clock className="h-3 w-3" /> {e.time}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-semibold block text-primary">{e.date}</span>
                    <span className="text-xs font-medium text-muted-foreground">Marks: {e.totalMarks}</span>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


// git commit issues fixed
