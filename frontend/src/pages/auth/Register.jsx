import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";
import { GraduationCap, User, Mail, Lock, Phone, ArrowRight, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import API from "../../components/api/axios";

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // API call to the new simplified endpoint
      const response = await API.post("/auth/signup-owner", formData);
      
      if (response.data.status === "success") {
        toast.success("Account created! Redirecting to login...");
        navigate("/login");
      }
    } catch (err) {
      const msg = err.response?.data?.message || "Registration failed. Try a different email.";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center p-4">
      <Card className="w-full max-w-sm rounded-[24px] border-0 shadow-2xl p-2">
        <CardContent className="p-6">
          <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center shadow-lg mb-4">
              <GraduationCap className="w-7 h-7 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Admin Sign Up</h1>
            <p className="text-sm text-muted-foreground mt-1 text-center">Start managing your institute today.</p>
          </div>

          {error && (
            <div className="bg-destructive/10 text-destructive text-xs font-medium p-3 rounded-lg text-center mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase text-muted-foreground ml-1">Your Name</label>
              <Input 
                placeholder="Full Name" 
                className="h-11 rounded-xl"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase text-muted-foreground ml-1">Email Address</label>
              <Input 
                type="email" 
                placeholder="admin@email.com" 
                className="h-11 rounded-xl"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase text-muted-foreground ml-1">Phone Number</label>
              <Input 
                placeholder="98765 43210" 
                className="h-11 rounded-xl"
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase text-muted-foreground ml-1">Password</label>
              <Input 
                type="password" 
                placeholder="••••••••" 
                className="h-11 rounded-xl"
                value={formData.password}
                onChange={e => setFormData({ ...formData, password: e.target.value })}
                required
              />
            </div>

            <Button type="submit" disabled={loading} className="w-full h-11 rounded-xl mt-2 text-sm font-medium">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Create Account <ArrowRight className="w-4 h-4 ml-1" /></>}
            </Button>
          </form>

          <div className="mt-8 pt-4 border-t border-border text-center">
             <p className="text-xs text-muted-foreground">
               Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Sign In</Link>
             </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}