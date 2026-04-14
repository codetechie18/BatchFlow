import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useExams } from "@/features/exams/ExamContext";
import { useBatches } from "@/features/batches/BatchContext";
import { Calendar, BookOpen, Clock } from "lucide-react";

export default function StudentPortal() {
  const { exams, upcomingExams } = useExams();
  const { batches } = useBatches();
  const [selectedBatchId, setSelectedBatchId] = useState("");

  const batchExams = useMemo(() => {
    if (!selectedBatchId) return [];
    return exams
      .filter((e) => e.batchId === selectedBatchId)
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [exams, selectedBatchId]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Student Portal</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          View your upcoming and batch-specific exams.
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
