import { useAuth } from "@/context/AuthContext";
import { useExams } from "@/features/exams/ExamContext";
import { useAnnouncements } from "@/features/announcements/AnnouncementContext";
import { useAttendance } from "@/features/attendance/AttendanceContext";
import { useFees } from "@/features/fees/FeeContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarCheck, CreditCard, BookOpen, Megaphone, Clock } from "lucide-react";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const { user } = useAuth();
  const { upcomingExams, fetchExams } = useExams();
  const { announcements, fetchAnnouncements } = useAnnouncements();
  const { getStudentAttendance } = useAttendance();
  const { getStudentFees } = useFees();

  const [attendanceRate, setAttendanceRate] = useState(0);
  const [feesStatus, setFeesStatus] = useState("Pending");

  useEffect(() => {
    fetchExams();
    fetchAnnouncements();
    if (user?.id || user?._id) {
      const studentId = user.id || user._id;
      getStudentAttendance(studentId).then(data => {
         const total = data.length;
         const present = data.filter(d => d.status === 'present').length;
         setAttendanceRate(total > 0 ? Math.round((present / total) * 100) : 0);
      });
      getStudentFees().then(data => {
         if (data.length > 0) setFeesStatus(data[0].status);
      });
    }
  }, [fetchExams, fetchAnnouncements, getStudentAttendance, getStudentFees, user]);

  // Filter announcements (global + specific batch)
  const relevantAnnouncements = announcements
    .filter((a) => !a.batchId || a.batchId === user?.batchId)
    .slice(0, 3);

  // Filter exams for student's batch
  const studentExams = upcomingExams.filter((e) => !e.batchId || e.batchId === user?.batchId).slice(0, 3);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Here's what's happening with your classes today.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="border-0 shadow-sm bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-primary/20 p-3 text-primary">
                <CalendarCheck className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Overall Attendance</p>
                <div className="flex items-center gap-2">
                  <h3 className="text-2xl font-bold text-foreground">{attendanceRate}%</h3>
                  <Badge variant={attendanceRate >= 75 ? "default" : "destructive"} className="text-[10px] px-1.5 py-0">
                    {attendanceRate >= 75 ? "Good" : "Low"}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm bg-gradient-to-br from-warning/5 to-warning/10 border-warning/20">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-warning/20 p-3 text-warning">
                <CreditCard className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Fees Status</p>
                <div className="flex items-center gap-2">
                  <h3 className="text-2xl font-bold text-foreground">{feesStatus}</h3>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm sm:col-span-2 lg:col-span-1 bg-gradient-to-br from-info/5 to-info/10 border-info/20">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-info/20 p-3 text-info">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Course & Batch</p>
                <div className="flex flex-col">
                  <h3 className="text-xl font-bold text-foreground">{user?.course}</h3>
                  <p className="text-xs text-muted-foreground">{user?.batchId}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-0 shadow-sm h-full">
          <CardHeader className="pb-3 border-b">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              Upcoming Exams
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-3">
            {studentExams.length === 0 ? (
              <div className="text-center py-6 text-sm text-muted-foreground">
                No upcoming exams scheduled.
              </div>
            ) : (
              studentExams.map((e) => (
                <div key={e.id} className="flex justify-between items-center rounded-lg border p-3 bg-background hover:bg-muted/50 transition-colors">
                  <div>
                    <h3 className="font-medium text-sm text-foreground">{e.examName}</h3>
                    <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1.5">
                       {e.subject}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-semibold block text-primary">{e.date}</span>
                    <span className="text-xs font-medium flex items-center justify-end gap-1 text-muted-foreground">
                       <Clock className="h-3 w-3" /> {e.time}
                    </span>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm h-full">
          <CardHeader className="pb-3 border-b">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Megaphone className="h-5 w-5 text-warning" />
              Recent Announcements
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
                  <div key={a.id} className="flex flex-col border-b p-4 last:border-0 hover:bg-muted/30 transition-colors">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-sm text-foreground">{a.title}</h4>
                      {a.priority === "Urgent" && <Badge variant="destructive" className="px-1.5 py-0 text-[10px]">Urgent</Badge>}
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">{a.message}</p>
                    <span className="text-[10px] text-muted-foreground mt-2 block">{a.createdAt}</span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// git commit issues fixed
