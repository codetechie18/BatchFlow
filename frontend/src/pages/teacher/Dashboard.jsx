import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";
import { useAttendance } from "@/features/attendance/AttendanceContext";
import { useExams } from "@/features/exams/ExamContext";
import { useAnnouncements } from "@/features/announcements/AnnouncementContext";
import { Users, CalendarCheck, FileText, Megaphone } from "lucide-react";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const { user } = useAuth();
  const { getBatchStudents } = useAttendance();
  const { upcomingExams, fetchExams } = useExams();
  const { announcements, fetchAnnouncements } = useAnnouncements();
  
  const [totalStudents, setTotalStudents] = useState(0);

  const assignedBatchId = user?.batchId;

  useEffect(() => {
    fetchExams();
    fetchAnnouncements();
    if (assignedBatchId) {
      getBatchStudents(assignedBatchId).then(data => setTotalStudents(data.length));
    }
  }, [fetchExams, fetchAnnouncements, getBatchStudents, assignedBatchId]);
  
  // Average attendance calculation is deferred as it requires fetching all student attendance records
  // For now we will display a placeholder or hide it, or we can fetch batch attendance stats if backend supports it.
  const avgAttendance = 0; // Requires backend aggregation endpoint for accurate percentage

  // Track Upcoming Exams restricted specifically to my assigned batchId
  const myExams = upcomingExams.filter(e => e.batchId === assignedBatchId).slice(0, 3);
  
  // Retrieve global announcements and targeted ones mapping precisely back to my active scope
  const myAnnouncements = announcements.filter(a => {
      // It's technically my global view if the Broadcast lacked limits
      if (!a.batchId && !a.class && !a.course) return true;
      if (a.batchId === assignedBatchId) return true;
      // Note: Assuming a teacher represents a pure Batch map for simplicity unless we lookup class specific logic via batches context!
      return false;
  }).slice(0, 3);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Welcome back, {user?.name}. Here's an overview of your assigned batch.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* Metric Cards */}
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Students</p>
              <p className="text-2xl font-bold text-foreground">{totalStudents}</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="rounded-xl bg-success/10 p-2.5 text-success">
              <CalendarCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Avg. Attendance</p>
              <p className="text-2xl font-bold text-foreground">{avgAttendance}%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5 space-y-4">
            <h3 className="font-semibold flex items-center gap-2"><FileText className="h-4 w-4 text-primary" /> Upcoming Exams</h3>
            {myExams.length === 0 ? (
               <p className="text-sm text-muted-foreground py-2 border-dashed border rounded-lg text-center p-4">No upcoming exams assigned to your batch.</p>
            ) : myExams.map(e => (
               <div key={e.id} className="flex justify-between items-center border-b pb-3 last:border-0">
                  <div>
                    <p className="font-medium text-sm">{e.examName} ({e.subject})</p>
                    <p className="text-xs text-muted-foreground">{e.date} at {e.time}</p>
                  </div>
                  <span className="text-xs font-semibold text-primary">{e.duration}</span>
               </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-5 space-y-4">
            <h3 className="font-semibold flex items-center gap-2"><Megaphone className="h-4 w-4 text-warning" /> Recent Announcements</h3>
            {myAnnouncements.length === 0 ? (
               <p className="text-sm text-muted-foreground py-2 border-dashed border rounded-lg text-center p-4">No recent announcements active.</p>
            ) : myAnnouncements.map(a => (
               <div key={a.id} className="flex flex-col gap-1 border-b pb-3 last:border-0">
                  <div className="flex justify-between items-start">
                    <p className="font-medium text-sm">{a.title}</p>
                    <span className="text-[10px] bg-secondary px-1 py-0.5 rounded text-muted-foreground">{a.createdAt}</span>
                  </div>
                  <p className="text-xs font-medium text-muted-foreground line-clamp-1">{a.message}</p>
               </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
