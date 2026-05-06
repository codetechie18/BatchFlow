import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ idOrEmail: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!formData.idOrEmail || !formData.password) {
      setError("Please fill in both fields.");
      return;
    }

    const { success, user, message } = login(formData.idOrEmail, formData.password);
    
    if (success) {
      if (user.role === "admin") navigate("/");
      else if (user.role === "teacher") navigate("/teacher/dashboard");
      else if (user.role === "student") navigate("/student/dashboard");
      else navigate("/student-portal"); // Default generic redirect fallback
    } else {
      setError(message || "Invalid credentials.");
    }
  };

  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center p-4">
      <Card className="w-full max-w-sm rounded-[24px] border-0 shadow-2xl p-2 sm:p-4">
        <CardContent className="p-6">
          <div className="flex flex-col items-center mb-8">
             <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 mb-4">
                <GraduationCap className="w-7 h-7 text-primary-foreground" />
             </div>
             <h1 className="text-2xl font-bold tracking-tight text-foreground">Welcome Back</h1>
             <p className="text-sm text-muted-foreground mt-1">Sign in to ClassMate to continue.</p>
          </div>

          {error && (
            <div className="bg-destructive/10 text-destructive text-sm font-medium p-3 rounded-lg text-center mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase text-muted-foreground ml-1">Login ID</label>
              <Input 
                placeholder="Enter ID or Email (e.g. TCH001)" 
                className="h-11 rounded-xl bg-background border-input"
                value={formData.idOrEmail}
                onChange={e => setFormData({ ...formData, idOrEmail: e.target.value })}
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase text-muted-foreground ml-1">Password</label>
              <Input 
                type="password" 
                placeholder="ΓÇóΓÇóΓÇóΓÇóΓÇóΓÇóΓÇóΓÇó" 
                className="h-11 rounded-xl bg-background border-input"
                value={formData.password}
                onChange={e => setFormData({ ...formData, password: e.target.value })}
              />
            </div>

            <Button type="submit" className="w-full h-11 rounded-xl mt-2 text-sm font-medium shadow-md shadow-primary/20">
               Sign In
            </Button>
          </form>

          <div className="mt-8 pt-4 border-t border-border flex flex-col items-center text-xs text-muted-foreground">
             <p>Admin Login: admin / admin</p>
             <p>Or use credentials from User Management</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
