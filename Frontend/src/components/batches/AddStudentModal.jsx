import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X, CheckCircle2 } from "lucide-react";

export function AddStudentModal({ open, batch, onClose, onAddStudent }) {
  const [formData, setFormData] = useState({
    name: "",
    course: "",
    classLevel: "",
  });
  const [errors, setErrors] = useState({});
  const [successData, setSuccessData] = useState(null);

  useEffect(() => {
    if (open) {
      if (batch) {
        setFormData({
          name: "",
          course: batch.course || "",
          classLevel: batch.classLevel || "",
        });
      } else {
        setFormData({ name: "", course: "", classLevel: "" });
      }
      setErrors({});
      setSuccessData(null);
    }
  }, [open, batch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name) newErrors.name = "Student Name is required";
    if (!formData.classLevel) newErrors.classLevel = "Class is required";
    if (!formData.course) newErrors.course = "Course is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Call Context method via passed prop from parent
    const result = onAddStudent({
      name: formData.name,
      course: formData.course,
      classLevel: formData.classLevel,
    });

    setSuccessData({
      id: result.generatedId,
      password: result.password,
    });
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-950/35 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      <Card className="relative z-10 w-full max-w-md border-0 bg-white shadow-2xl animate-in zoom-in-95 fade-in-0 duration-200">
        <CardHeader className="flex flex-row items-center justify-between border-b border-border p-5">
          <div>
            <CardTitle className="text-lg font-semibold text-foreground">
              Add New Student
            </CardTitle>
            {batch && (
              <p className="text-sm text-muted-foreground mt-1">
                Adding to batch: <span className="font-medium text-foreground">{batch.name}</span>
              </p>
            )}
          </div>
          <Button variant="ghost" size="icon" className="-mr-2 h-9 w-9" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="p-6">
          {successData ? (
            <div className="flex flex-col items-center justify-center text-center space-y-4 py-4">
              <div className="h-12 w-12 rounded-full bg-success/20 flex items-center justify-center text-success mb-2">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <p className="text-lg font-semibold text-foreground">Student Added!</p>
              <div className="bg-slate-50 w-full p-4 rounded-xl border border-border space-y-2 text-left">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Student ID</p>
                  <p className="font-mono text-sm font-medium mt-1 select-all">{successData.id}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Default Password</p>
                  <p className="font-mono text-sm font-medium mt-1 select-all">{successData.password}</p>
                </div>
              </div>
              <Button className="w-full mt-4" onClick={onClose}>
                Done
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Student Name</Label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Rahul Sharma"
                />
                {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Class</Label>
                  <select
                    name="classLevel"
                    className="w-full h-10 px-3 py-2 rounded-md bg-transparent border border-input text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    value={formData.classLevel}
                    onChange={handleChange}
                  >
                    <option value="">Select Class</option>
                    <option value="11">11</option>
                    <option value="12">12</option>
                  </select>
                  {errors.classLevel && (
                    <p className="text-sm text-destructive">{errors.classLevel}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Course</Label>
                  <select
                    name="course"
                    className="w-full h-10 px-3 py-2 rounded-md bg-transparent border border-input text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    value={formData.course}
                    onChange={handleChange}
                  >
                    <option value="">Select Course</option>
                    <option value="JEE">JEE</option>
                    <option value="NEET">NEET</option>
                  </select>
                  {errors.course && (
                    <p className="text-sm text-destructive">{errors.course}</p>
                  )}
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={onClose}>
                  Cancel
                </Button>
                <Button type="submit">Add Student</Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
