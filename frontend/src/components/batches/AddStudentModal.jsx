import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X, CheckCircle2 } from "lucide-react";

export function AddStudentModal({ open, batch, onClose, onAddStudent }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [errors, setErrors] = useState({});
  const [successData, setSuccessData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) {
      setFormData({ name: "", email: "", phone: "" });
      setErrors({});
      setSuccessData(null);
      setLoading(false);
    }
  }, [open, batch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name) newErrors.name = "Student Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.phone) newErrors.phone = "Phone is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setLoading(true);
      // Generate standard random password
      const generatedPassword = formData.name.split(" ")[0].toLowerCase() + "@123";
      
      const result = await onAddStudent({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: generatedPassword
      });

      setSuccessData({
        id: result.generatedId,
        password: result.password,
      });
    } catch (err) {
      setErrors({ name: err.response?.data?.message || "Failed to create student. Maybe email exists?" });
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
          <Button variant="ghost" size="icon" className="-mr-2 h-9 w-9" onClick={onClose} disabled={loading}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="p-6">
          {successData ? (
            <div className="flex flex-col items-center justify-center text-center space-y-4 py-4">
              <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mb-2">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <p className="text-lg font-semibold text-foreground">Student Created & Enrolled!</p>
              <div className="bg-slate-50 w-full p-4 rounded-xl border border-border space-y-2 text-left">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">User Login Email</p>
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
                <Label>Student Full Name</Label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Rahul Sharma"
                  disabled={loading}
                />
                {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
              </div>

              <div className="space-y-2">
                  <Label>Email</Label>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="student@example.com"
                    disabled={loading}
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive">{errors.email}</p>
                  )}
              </div>
              <div className="space-y-2">
                  <Label>Phone Number</Label>
                  <Input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit number"
                    disabled={loading}
                  />
                  {errors.phone && (
                    <p className="text-sm text-destructive">{errors.phone}</p>
                  )}
              </div>

              <div className="pt-4 flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
                  Cancel
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? "Creating..." : "Add Student"}
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
