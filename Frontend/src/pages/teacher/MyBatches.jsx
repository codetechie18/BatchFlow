import { useAuth } from "@/context/AuthContext";
import { useUsers } from "@/features/users/UserContext";
import { useBatches } from "@/features/batches/BatchContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Layers, Users } from "lucide-react";

export default function MyBatches() {
  const { user } = useAuth();
  const { students } = useUsers();
  const { batches } = useBatches();

  const assignedBatchId = user?.batchId;
  const myBatch = batches.find(b => b.id === assignedBatchId);
  const myStudents = students.filter(s => s.batchId === assignedBatchId);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">My Batches</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          View details and students belonging to your assigned batch.
        </p>
      </div>

      {!myBatch ? (
        <div className="border border-dashed p-10 text-center rounded-xl bg-muted/20">
          <Layers className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
          <h2 className="text-lg font-semibold">No Batch Assigned</h2>
          <p className="text-sm text-muted-foreground">Please wait for administration to assign you a batch.</p>
        </div>
      ) : (
        <div className="space-y-6">
          <Card className="border-primary/20 shadow-sm bg-primary/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-bold text-primary flex items-center gap-2">
                 <Layers className="h-5 w-5" /> Batch Overview: {myBatch.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4 mt-2">
                <Badge variant="outline" className="bg-background text-sm py-1 px-3">Class {myBatch.classLevel}</Badge>
                <Badge variant="outline" className="bg-background text-sm py-1 px-3">Course: {myBatch.course}</Badge>
                <Badge variant="outline" className="bg-background text-sm py-1 px-3 border-primary text-primary flex items-center gap-1.5"><Users className="h-4 w-4"/> {myStudents.length} Students</Badge>
              </div>
            </CardContent>
          </Card>

          <h2 className="text-lg font-semibold mt-4">Enrolled Students</h2>
          <Card className="border-0 shadow-sm overflow-hidden">
             <table className="w-full text-left text-sm">
                <thead className="bg-muted/50 text-muted-foreground">
                  <tr>
                    <th className="px-5 py-3 font-medium">Student Name</th>
                    <th className="px-5 py-3 font-medium">Registration ID</th>
                    <th className="px-5 py-3 font-medium">Contact</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {myStudents.map(s => (
                    <tr key={s.id} className="hover:bg-muted/30 transition-colors">
                      <td className="px-5 py-3 font-medium">{s.name}</td>
                      <td className="px-5 py-3 text-muted-foreground font-mono">{s.id}</td>
                      <td className="px-5 py-3 text-muted-foreground">{s.email || "N/A"} | {s.phone || "N/A"}</td>
                    </tr>
                  ))}
                  {myStudents.length === 0 && (
                    <tr><td colSpan="3" className="text-center py-10 text-muted-foreground">No students enrolled yet.</td></tr>
                  )}
                </tbody>
             </table>
          </Card>
        </div>
      )}
    </div>
  );
}
