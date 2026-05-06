import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X } from "lucide-react";
import { useUsers } from "@/features/users/UserContext";

export function CreateBatchModal({ open, initialData, onClose, onSubmit }) {
  const { teachers } = useUsers();
  
  const [formData, setFormData] = useState({
    name: "",
    classLevel: "",
    course: "",
    timing: "",
    teacherId: "",
    description: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (open) {
      if (initialData) {
        setFormData({
          name: initialData.batchName || initialData.name,
          classLevel: initialData.classLevel || "",
          course: initialData.course || "",
          timing: initialData.timing || "",
          teacherId: initialData.teacherId || "",
          description: initialData.description || "",
        });
      } else {
        setFormData({
          name: "",
          classLevel: "",
          course: "",
          timing: "",
          teacherId: "",
          description: "",
        });
      }
      setErrors({});
    }
  }, [open, initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name) newErrors.name = "Batch Name is required";
    if (!formData.classLevel || formData.classLevel === "All")
      newErrors.classLevel = "Class is required";
    if (!formData.course || formData.course === "All")
      newErrors.course = "Course is required";
    if (!formData.timing) newErrors.timing = "Timing is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit(formData);
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-950/35 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      <Card className="relative z-10 w-full max-w-lg border-0 bg-white shadow-2xl animate-in zoom-in-95 fade-in-0 duration-200">
        <CardHeader className="flex flex-row items-center justify-between border-b border-border p-5">
          <CardTitle className="text-lg font-semibold text-foreground">
            {initialData ? "Edit Batch" : "Create New Batch"}
          </CardTitle>
          <Button variant="ghost" size="icon" className="-mr-2 h-9 w-9" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Batch Name</Label>
              <Input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Morning Spark"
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

            <div className="grid grid-cols-2 gap-4 space-y-0">
              <div className="space-y-2">
                <Label>Timing</Label>
                <Input
                  name="timing"
                  value={formData.timing}
                  onChange={handleChange}
                  placeholder="e.g. 08:00 AM - 10:00 AM"
                />
                {errors.timing && <p className="text-sm text-destructive">{errors.timing}</p>}
              </div>

              <div className="space-y-2">
                <Label>Assign Teacher (Optional)</Label>
                <select
                  name="teacherId"
                  className="w-full h-10 px-3 py-2 rounded-md bg-transparent border border-input text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  value={formData.teacherId}
                  onChange={handleChange}
                >
                  <option value="">Select Teacher</option>
                  {teachers && teachers.map(t => (
                    <option key={t._id} value={t._id}>{t.name}</option>
                  ))}
                </select>
                {errors.teacherId && <p className="text-sm text-destructive">{errors.teacherId}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Description</Label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full min-h-[80px] p-3 text-sm rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-ring bg-transparent"
                placeholder="Short description about the batch..."
              />
            </div>

            <div className="pt-4 flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit">{initialData ? "Save Changes" : "Create Batch"}</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
