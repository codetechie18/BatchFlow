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
import { useUsers } from "@/features/users/UserContext";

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
  const { students: allStudents } = useUsers();
  const recentStudents = allStudents.slice(0, 6);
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
            {recentStudents.map((s) => (
              <TableRow key={s._id} className="hover:bg-muted/50">
                <TableCell className="font-medium">{s.name}</TableCell>
                <TableCell className="text-muted-foreground">{s._id}</TableCell>
                <TableCell>{s.role || 'student'}</TableCell>
                <TableCell>
                  <span
                    className={
                      (s.attendance || 100) < 75 ? "font-medium text-destructive" : ""
                    }
                  >
                    {s.attendance || 100}%
                  </span>
                </TableCell>
                <TableCell>
                  <StatusBadge status={s.feesStatus || s.feeStatus || "Paid"} />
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
