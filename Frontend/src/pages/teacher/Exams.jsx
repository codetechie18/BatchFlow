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
import { Button } from "@/components/ui/button";
import {
  FileText,
  Calendar,
  Clock,
  CheckCircle,
  Plus,
} from "lucide-react";

const examStats = [
  {
    title: "Total Exams",
    value: "24",
    icon: FileText,
    color: "bg-primary/10 text-primary",
  },
  {
    title: "Upcoming",
    value: "8",
    icon: Calendar,
    color: "bg-warning/10 text-warning",
  },
  {
    title: "In Progress",
    value: "2",
    icon: Clock,
    color: "bg-info/10 text-info",
  },
  {
    title: "Completed",
    value: "14",
    icon: CheckCircle,
    color: "bg-success/10 text-success",
  },
];

const exams = [
  {
    id: "EXM-001",
    name: "Mathematics Final",
    course: "All Departments",
    date: "2025-12-15",
    time: "9:00 AM",
    duration: "3 hrs",
    students: 620,
    status: "Upcoming",
  },
  {
    id: "EXM-002",
    name: "Physics Midterm",
    course: "Engineering",
    date: "2025-12-18",
    time: "10:00 AM",
    duration: "2 hrs",
    students: 180,
    status: "Upcoming",
  },
  {
    id: "EXM-003",
    name: "English Assessment",
    course: "Arts",
    date: "2025-12-20",
    time: "11:00 AM",
    duration: "1.5 hrs",
    students: 150,
    status: "Upcoming",
  },
  {
    id: "EXM-004",
    name: "Data Structures",
    course: "Computer Science",
    date: "2025-12-10",
    time: "9:00 AM",
    duration: "2.5 hrs",
    students: 210,
    status: "In Progress",
  },
  {
    id: "EXM-005",
    name: "Organic Chemistry",
    course: "Medical",
    date: "2025-12-08",
    time: "2:00 PM",
    duration: "3 hrs",
    students: 140,
    status: "In Progress",
  },
  {
    id: "EXM-006",
    name: "Accounting Basics",
    course: "Commerce",
    date: "2025-11-28",
    time: "9:00 AM",
    duration: "2 hrs",
    students: 195,
    status: "Completed",
  },
  {
    id: "EXM-007",
    name: "Art History",
    course: "Arts",
    date: "2025-11-25",
    time: "10:00 AM",
    duration: "1.5 hrs",
    students: 120,
    status: "Completed",
  },
  {
    id: "EXM-008",
    name: "Biology Lab Practical",
    course: "Science",
    date: "2025-11-20",
    time: "1:00 PM",
    duration: "2 hrs",
    students: 160,
    status: "Completed",
  },
];

const Exams = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Exams</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Schedule, manage, and track all examinations.
          </p>
        </div>
        <Button className="self-start gap-1.5">
          <Plus className="h-4 w-4" />
          Schedule Exam
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {examStats.map((m) => (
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
            Exam Schedule
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Exam Name</TableHead>
                <TableHead className="hidden md:table-cell">Course</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="hidden lg:table-cell">Time</TableHead>
                <TableHead className="hidden lg:table-cell">Duration</TableHead>
                <TableHead>Students</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {exams.map((e) => (
                <TableRow key={e.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium">{e.name}</TableCell>
                  <TableCell className="hidden md:table-cell">
                    {e.course}
                  </TableCell>
                  <TableCell>{e.date}</TableCell>
                  <TableCell className="hidden text-muted-foreground lg:table-cell">
                    {e.time}
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground lg:table-cell">
                    {e.duration}
                  </TableCell>
                  <TableCell>{e.students}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        e.status === "Completed"
                          ? "default"
                          : e.status === "Upcoming"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {e.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Exams;
