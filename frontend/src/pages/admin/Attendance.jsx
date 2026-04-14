import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  CalendarCheck,
  Users,
  AlertTriangle,
  TrendingUp,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const weeklyData = [
  { day: "Mon", present: 92, absent: 8 },
  { day: "Tue", present: 95, absent: 5 },
  { day: "Wed", present: 89, absent: 11 },
  { day: "Thu", present: 93, absent: 7 },
  { day: "Fri", present: 88, absent: 12 },
];

const attendanceRecords = [
  {
    name: "Emma Wilson",
    id: "STU-001",
    course: "Computer Science",
    present: 48,
    total: 50,
    status: "Good",
  },
  {
    name: "James Chen",
    id: "STU-002",
    course: "Engineering",
    present: 45,
    total: 50,
    status: "Good",
  },
  {
    name: "Sarah Miller",
    id: "STU-003",
    course: "Arts",
    present: 39,
    total: 50,
    status: "Warning",
  },
  {
    name: "Michael Brown",
    id: "STU-004",
    course: "Commerce",
    present: 44,
    total: 50,
    status: "Good",
  },
  {
    name: "Olivia Davis",
    id: "STU-005",
    course: "Medical",
    present: 32,
    total: 50,
    status: "Critical",
  },
  {
    name: "Liam Johnson",
    id: "STU-006",
    course: "Science",
    present: 46,
    total: 50,
    status: "Good",
  },
  {
    name: "Noah Garcia",
    id: "STU-008",
    course: "Computer Science",
    present: 36,
    total: 50,
    status: "Warning",
  },
  {
    name: "Ethan White",
    id: "STU-010",
    course: "Commerce",
    present: 42,
    total: 50,
    status: "Good",
  },
];

const Attendance = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Attendance</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Track and manage student attendance across all classes.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            title: "Today's Attendance",
            value: "94.2%",
            icon: CalendarCheck,
            color: "bg-primary/10 text-primary",
          },
          {
            title: "Total Present",
            value: "2,682",
            icon: Users,
            color: "bg-success/10 text-success",
          },
          {
            title: "Total Absent",
            value: "165",
            icon: AlertTriangle,
            color: "bg-destructive/10 text-destructive",
          },
          {
            title: "Weekly Average",
            value: "91.4%",
            icon: TrendingUp,
            color: "bg-info/10 text-info",
          },
        ].map((m) => (
          <Card key={m.title} className="border-0 shadow-sm">
            <CardContent className="flex items-center gap-3 p-4">
              <div className={`rounded-xl p-2.5 ${m.color}`}>
                <m.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{m.title}</p>
                <p className="text-xl font-bold text-foreground">{m.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">
            Weekly Attendance Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={weeklyData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="hsl(220,13%,91%)"
              />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 12 }}
                stroke="hsl(220,9%,46%)"
              />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(220,9%,46%)" />
              <Tooltip />
              <Bar
                dataKey="present"
                fill="hsl(142,71%,45%)"
                radius={[6, 6, 0, 0]}
                name="Present %"
              />
              <Bar
                dataKey="absent"
                fill="hsl(0,84%,60%)"
                radius={[6, 6, 0, 0]}
                name="Absent %"
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">
            Student Attendance Records
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Name</TableHead>
                <TableHead>ID</TableHead>
                <TableHead className="hidden md:table-cell">Course</TableHead>
                <TableHead>Present / Total</TableHead>
                <TableHead>Rate</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attendanceRecords.map((r) => {
                const rate = Math.round((r.present / r.total) * 100);

                return (
                  <TableRow key={r.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium">{r.name}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {r.id}
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {r.course}
                    </TableCell>
                    <TableCell>
                      {r.present} / {r.total}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={rate} className="h-2 w-16" />
                        <span className="text-sm">{rate}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          r.status === "Good"
                            ? "default"
                            : r.status === "Warning"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {r.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Attendance;
