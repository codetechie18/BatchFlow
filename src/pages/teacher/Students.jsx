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
import { Input } from "@/components/ui/input";
import { Search, Plus, Pencil, Trash2, Users } from "lucide-react";
import { useState } from "react";

const allStudents = [
  {
    id: "STU-001",
    name: "Emma Wilson",
    email: "emma@school.com",
    phone: "+1 234-567-8901",
    course: "Computer Science",
    year: "3rd",
    attendance: 96,
    feeStatus: "Paid",
    gpa: 3.95,
  },
  {
    id: "STU-002",
    name: "James Chen",
    email: "james@school.com",
    phone: "+1 234-567-8902",
    course: "Engineering",
    year: "2nd",
    attendance: 91,
    feeStatus: "Paid",
    gpa: 3.87,
  },
  {
    id: "STU-003",
    name: "Sarah Miller",
    email: "sarah@school.com",
    phone: "+1 234-567-8903",
    course: "Arts",
    year: "1st",
    attendance: 78,
    feeStatus: "Pending",
    gpa: 3.42,
  },
  {
    id: "STU-004",
    name: "Michael Brown",
    email: "michael@school.com",
    phone: "+1 234-567-8904",
    course: "Commerce",
    year: "4th",
    attendance: 88,
    feeStatus: "Paid",
    gpa: 3.65,
  },
  {
    id: "STU-005",
    name: "Olivia Davis",
    email: "olivia@school.com",
    phone: "+1 234-567-8905",
    course: "Medical",
    year: "2nd",
    attendance: 65,
    feeStatus: "Overdue",
    gpa: 3.1,
  },
  {
    id: "STU-006",
    name: "Liam Johnson",
    email: "liam@school.com",
    phone: "+1 234-567-8906",
    course: "Science",
    year: "3rd",
    attendance: 93,
    feeStatus: "Paid",
    gpa: 3.91,
  },
  {
    id: "STU-007",
    name: "Sophia Martinez",
    email: "sophia@school.com",
    phone: "+1 234-567-8907",
    course: "Engineering",
    year: "1st",
    attendance: 89,
    feeStatus: "Paid",
    gpa: 3.78,
  },
  {
    id: "STU-008",
    name: "Noah Garcia",
    email: "noah@school.com",
    phone: "+1 234-567-8908",
    course: "Computer Science",
    year: "2nd",
    attendance: 72,
    feeStatus: "Pending",
    gpa: 3.3,
  },
  {
    id: "STU-009",
    name: "Ava Thompson",
    email: "ava@school.com",
    phone: "+1 234-567-8909",
    course: "Arts",
    year: "3rd",
    attendance: 95,
    feeStatus: "Paid",
    gpa: 3.88,
  },
  {
    id: "STU-010",
    name: "Ethan White",
    email: "ethan@school.com",
    phone: "+1 234-567-8910",
    course: "Commerce",
    year: "4th",
    attendance: 84,
    feeStatus: "Overdue",
    gpa: 3.55,
  },
];

const Students = () => {
  const [search, setSearch] = useState("");

  const filtered = allStudents.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.id.toLowerCase().includes(search.toLowerCase()) ||
      s.course.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Students</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage and view all student records.
          </p>
        </div>
        <Button className="self-start gap-1.5">
          <Plus className="h-4 w-4" />
          Add Student
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Students</p>
              <p className="text-xl font-bold text-foreground">2,847</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="rounded-xl bg-success/10 p-2.5 text-success">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active</p>
              <p className="text-xl font-bold text-foreground">2,614</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="rounded-xl bg-warning/10 p-2.5 text-warning">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Inactive</p>
              <p className="text-xl font-bold text-foreground">233</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="text-base font-semibold">
              All Students
            </CardTitle>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search students..."
                className="h-9 border-0 bg-secondary pl-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Name</TableHead>
                <TableHead>ID</TableHead>
                <TableHead className="hidden md:table-cell">Email</TableHead>
                <TableHead>Course</TableHead>
                <TableHead className="hidden lg:table-cell">Year</TableHead>
                <TableHead>GPA</TableHead>
                <TableHead>Fees</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((s) => (
                <TableRow key={s.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium">{s.name}</TableCell>
                  <TableCell className="text-muted-foreground">{s.id}</TableCell>
                  <TableCell className="hidden text-muted-foreground md:table-cell">
                    {s.email}
                  </TableCell>
                  <TableCell>{s.course}</TableCell>
                  <TableCell className="hidden lg:table-cell">{s.year}</TableCell>
                  <TableCell className="font-medium">{s.gpa}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        s.feeStatus === "Paid"
                          ? "default"
                          : s.feeStatus === "Pending"
                            ? "secondary"
                            : "destructive"
                      }
                    >
                      {s.feeStatus}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-foreground"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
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

export default Students;
