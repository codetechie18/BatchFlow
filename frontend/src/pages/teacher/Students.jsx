import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useUsers } from "@/features/users/UserContext";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, GraduationCap } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Students() {
  const { user } = useAuth();
  const { students } = useUsers();
  const [searchQuery, setSearchQuery] = useState("");

  const assignedBatchId = user?.batchId;
  const myStudents = students.filter(s => s.batchId === assignedBatchId);

  const filteredStudents = myStudents.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 relative">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Students Progress</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Track performance, attendance, and fee status for your assigned students.
          </p>
        </div>
      </div>

      <Card className="border-0 shadow-sm overflow-hidden">
        <div className="p-4 bg-muted/20 border-b flex items-center gap-3">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search students by name or ID..."
              className="h-9 border-0 bg-background pl-9 shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                <th className="px-5 py-3 font-medium">Student Info</th>
                <th className="px-5 py-3 font-medium text-center">Attendance %</th>
                <th className="px-5 py-3 font-medium">Fees Status</th>
                <th className="px-5 py-3 font-medium text-right">Performance/Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredStudents.map(s => (
                <tr key={s.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-5 py-4 font-medium flex items-center gap-3">
                     <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs uppercase">
                        {s.name.substring(0,2)}
                     </div>
                     <div>
                       <p>{s.name}</p>
                       <p className="text-xs text-muted-foreground font-mono mt-0.5">{s.id}</p>
                     </div>
                  </td>
                  <td className="px-5 py-4">
                     <div className="flex flex-col items-center justify-center gap-1.5 w-full">
                        <span className="text-xs font-semibold">{s.attendance || 0}%</span>
                        <div className="w-full max-w-[80px] bg-secondary rounded-full h-1.5">
                           <div className={`h-1.5 rounded-full ${s.attendance < 75 ? 'bg-destructive' : 'bg-success'}`} style={{ width: `${s.attendance || 0}%` }}></div>
                        </div>
                     </div>
                  </td>
                  <td className="px-5 py-4">
                     <Badge variant={s.feesStatus === "Paid" ? "success" : "warning"} className={s.feesStatus === "Pending" ? "bg-warning text-warning-foreground" : "bg-success"}>
                        {s.feesStatus || "Pending"}
                     </Badge>
                  </td>
                  <td className="px-5 py-4 text-right">
                    {/* Placeholder action since real DB tracking isn't live */}
                    <button className="text-xs font-medium text-primary hover:underline">View Report</button>
                  </td>
                </tr>
              ))}
              {filteredStudents.length === 0 && (
                <tr><td colSpan="4" className="text-center py-10 text-muted-foreground">No students matched.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
