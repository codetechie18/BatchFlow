import { useState, useMemo, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { X, Search, CheckCircle2, UserPlus } from "lucide-react";
import { useUsers } from "@/features/users/UserContext";
import API from "@/components/api/axios";

export function AddStudentModal({ open, batch, onClose, onAddStudent }) {
  const { students: allStudents } = useUsers();
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [successData, setSuccessData] = useState(null);

  useEffect(() => {
    if (open) {
      setSearch("");
      setSuccessData(null);
      setLoading(false);
    }
  }, [open, batch]);

  // Unassigned students or students not in this batch
  const availableStudents = useMemo(() => {
    return allStudents.filter(s => s.batchId !== batch?._id && s.batchId !== batch?.id);
  }, [allStudents, batch]);

  const filteredStudents = useMemo(() => {
    return availableStudents.filter(s => 
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      s.phone.includes(search)
    );
  }, [availableStudents, search]);

  const handleEnroll = async (studentId) => {
    try {
      setLoading(true);
      await API.post("/batches/enroll", { batchId: batch._id || batch.id, studentId });
      setSuccessData({ message: "Student enrolled successfully!" });
      // Tell parent to refresh
      if (onAddStudent) {
        await onAddStudent({ _id: studentId, skipCreation: true }); 
        // Note: we might need to adjust parent logic since onAddStudent currently expects creation
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-950/35 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      <Card className="relative z-10 w-full max-w-md border-0 bg-white shadow-2xl animate-in zoom-in-95 fade-in-0 duration-200 overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between border-b border-border bg-slate-50/50 p-5">
          <div>
            <CardTitle className="text-lg font-semibold text-foreground">
              Add Student to Batch
            </CardTitle>
            {batch && (
              <p className="text-sm text-muted-foreground mt-1">
                Select an existing student to enroll in <span className="font-medium text-primary">{batch.name}</span>
              </p>
            )}
          </div>
          <Button variant="ghost" size="icon" className="-mr-2 h-9 w-9 text-muted-foreground hover:bg-slate-200" onClick={onClose} disabled={loading}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          {successData ? (
            <div className="flex flex-col items-center justify-center text-center space-y-4 p-8">
              <div className="h-16 w-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mb-2 shadow-sm border border-emerald-200">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <div>
                <p className="text-xl font-bold text-foreground">Enrolled!</p>
                <p className="text-sm text-muted-foreground mt-1">The student has been added to the batch.</p>
              </div>
              <Button className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700" onClick={onClose}>
                Done
              </Button>
            </div>
          ) : (
            <div className="flex flex-col h-[400px]">
              <div className="p-4 border-b border-border bg-white">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search by name, email, or phone..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9 h-10 bg-slate-50 border-slate-200"
                    autoFocus
                  />
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-2">
                {filteredStudents.length > 0 ? (
                  <div className="space-y-1">
                    {filteredStudents.map(student => (
                      <div key={student._id || student.id} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors border border-transparent hover:border-slate-100">
                        <div>
                          <p className="font-medium text-sm text-foreground">{student.name}</p>
                          <p className="text-xs text-muted-foreground">{student.email}</p>
                        </div>
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="h-8 text-xs font-semibold"
                          onClick={() => handleEnroll(student._id || student.id)}
                          disabled={loading}
                        >
                          <UserPlus className="h-3 w-3 mr-1.5" />
                          Enroll
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-center px-4">
                    <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-3">
                      <Search className="h-6 w-6" />
                    </div>
                    <p className="text-sm font-medium text-slate-600">No students found</p>
                    <p className="text-xs text-slate-500 mt-1 max-w-[200px]">
                      {search ? "Try a different search term." : "All existing students are already enrolled in this batch."}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
