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
import { Pencil, Trash2 } from "lucide-react";

const students = [
  {
    name: "Emma Wilson",
    id: "STU-001",
    course: "Computer Science",
    attendance: 96,
    feeStatus: "Paid",
  },
  {
    name: "James Chen",
    id: "STU-002",
    course: "Engineering",
    attendance: 91,
    feeStatus: "Paid",
  },
  {
    name: "Sarah Miller",
    id: "STU-003",
    course: "Arts",
    attendance: 78,
    feeStatus: "Pending",
  },
  {
    name: "Michael Brown",
    id: "STU-004",
    course: "Commerce",
    attendance: 88,
    feeStatus: "Paid",
  },
  {
    name: "Olivia Davis",
    id: "STU-005",
    course: "Medical",
    attendance: 65,
    feeStatus: "Overdue",
  },
  {
    name: "Liam Johnson",
    id: "STU-006",
    course: "Science",
    attendance: 93,
    feeStatus: "Paid",
  },
];

function StatusBadge({ status }) {
  const variant =
    status === "Paid"
      ? "default"
      : status === "Pending"
        ? "secondary"
        : "destructive";

  return <Badge variant={variant}>{status}</Badge>;
}

export function StudentTable() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">
          Recent Students
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Name</TableHead>
              <TableHead>ID</TableHead>
              <TableHead>Course</TableHead>
              <TableHead>Attendance</TableHead>
              <TableHead>Fees</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.map((s) => (
              <TableRow key={s.id} className="hover:bg-muted/50">
                <TableCell className="font-medium">{s.name}</TableCell>
                <TableCell className="text-muted-foreground">{s.id}</TableCell>
                <TableCell>{s.course}</TableCell>
                <TableCell>
                  <span
                    className={
                      s.attendance < 75 ? "font-medium text-destructive" : ""
                    }
                  >
                    {s.attendance}%
                  </span>
                </TableCell>
                <TableCell>
                  <StatusBadge status={s.feeStatus} />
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
  );
}
