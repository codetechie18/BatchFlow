import { useAuth } from "@/context/AuthContext";
import { useAttendance } from "@/features/attendance/AttendanceContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CalendarCheck, AlertTriangle, Info, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function Attendance() {
  const { user } = useAuth();
  const { getStudentAttendance, loading } = useAttendance();
  const [records, setRecords] = useState([]);
  
  useEffect(() => {
    if (user?.id || user?._id) {
      getStudentAttendance(user.id || user._id).then(data => setRecords(data));
    }
  }, [user, getStudentAttendance]);

  const totalDays = records.length;
  const presentDays = records.filter(r => r.status === 'present').length;
  const absentDays = totalDays - presentDays;
  const attendanceRate = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">My Attendance</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          View your attendance summary and history.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-0 shadow-sm md:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Attendance Overview</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? <div className="py-10 flex justify-center"><Loader2 className="animate-spin text-muted-foreground" /></div> : (
            <div className="flex flex-col items-center justify-center py-6">
              <div className="relative h-40 w-40 flex items-center justify-center mb-6">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    className="text-muted/30 stroke-current"
                    strokeWidth="10"
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                  ></circle>
                  <circle
                    className={`${attendanceRate >= 75 ? "text-primary" : "text-destructive"} stroke-current`}
                    strokeWidth="10"
                    strokeLinecap="round"
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                    strokeDasharray={`${attendanceRate * 2.51} 251.2`}
                  ></circle>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold">{attendanceRate}%</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Present</span>
                </div>
              </div>

              <div className="w-full max-w-sm space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Total Classes Held</span>
                  <span className="text-sm font-bold">{totalDays}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-primary">Classes Attended</span>
                  <span className="text-sm font-bold text-primary">{presentDays}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-destructive">Classes Missed</span>
                  <span className="text-sm font-bold text-destructive">{absentDays}</span>
                </div>
              </div>
            </div>
            )}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold">Status</CardTitle>
            </CardHeader>
            <CardContent>
              {attendanceRate >= 75 ? (
                <div className="flex gap-3 bg-primary/10 text-primary p-4 rounded-xl items-start">
                  <CalendarCheck className="h-5 w-5 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-sm">Good Standing</h4>
                    <p className="text-xs mt-1 opacity-90">You are above the 75% minimum requirement. Keep it up!</p>
                  </div>
                </div>
              ) : (
                <div className="flex gap-3 bg-destructive/10 text-destructive p-4 rounded-xl items-start">
                  <AlertTriangle className="h-5 w-5 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-sm">Warning</h4>
                    <p className="text-xs mt-1 opacity-90">Your attendance is below the 75% requirement. Please attend classes regularly.</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <Info className="h-4 w-4 text-muted-foreground" />
                Information
              </CardTitle>
            </CardHeader>
            <CardContent>
               <p className="text-xs text-muted-foreground leading-relaxed">
                 Attendance is updated daily by your teachers. If you find any discrepancies, please contact your batch coordinator. Minimum required attendance to appear for final exams is 75%.
               </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
