import { useAuth } from "@/context/AuthContext";
import { useExams } from "@/features/exams/ExamContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Clock, Calendar } from "lucide-react";
import { useEffect } from "react";

export default function Exams() {
  const { user } = useAuth();
  const { upcomingExams, fetchExams } = useExams();

  useEffect(() => {
    fetchExams();
  }, [fetchExams]);

  const studentExams = upcomingExams.filter((e) => !e.batchId || e.batchId === user?.batchId);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Upcoming Exams</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          View your scheduled exams and syllabus.
        </p>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-3 border-b">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Exam Schedule
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {studentExams.length === 0 ? (
            <div className="flex h-40 flex-col items-center justify-center text-muted-foreground">
              <Calendar className="h-10 w-10 mb-2 opacity-20" />
              <p className="text-sm">No upcoming exams scheduled for your batch.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
              {studentExams.map((e) => (
                <div key={e.id} className="rounded-xl border bg-card p-4 hover:shadow-md transition-all">
                  <div className="mb-4">
                    <h3 className="font-bold text-lg text-foreground">{e.examName}</h3>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-primary/10 text-primary text-xs font-semibold mt-2">
                      <BookOpen className="h-3.5 w-3.5" />
                      {e.subject}
                    </div>
                  </div>
                  
                  <div className="space-y-2 mt-4 pt-4 border-t border-dashed">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground flex items-center gap-2"><Calendar className="h-4 w-4"/> Date</span>
                      <span className="font-medium">{e.date}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground flex items-center gap-2"><Clock className="h-4 w-4"/> Time</span>
                      <span className="font-medium">{e.time}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Duration</span>
                      <span className="font-medium">{e.duration}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Total Marks</span>
                      <span className="font-medium">{e.totalMarks}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
