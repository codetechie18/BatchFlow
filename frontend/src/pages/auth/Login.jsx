import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { GraduationCap, Loader2, Mail, Lock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import API from "../../components/api/axios";
 // Axios instance use karein

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    // 1. Pehle clear kar do agar kuch purana bacha ho
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("classmate_user");

    const response = await API.post("/auth/login", {
      email: formData.email,
      password: formData.password
    });

    if (response.data.status === "success") {
      const { token, data } = response.data;
      
      // 2. Naya data save karo
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(data));
      localStorage.setItem("classmate_user", JSON.stringify(data));

      // 3. Sabse important: Navigate karne se pehle state update 
      toast.success("Login successful!");
      window.location.href = "/"; // Ye redirect bhi karega aur state bhi fresh kar dega
    }
  } catch (err) {
    const msg = err.response?.data?.message || "Invalid credentials.";
    setError(msg);
    toast.error(msg);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-secondary/30 flex items-center justify-center p-4">
      <Card className="w-full max-w-sm rounded-[24px] border-0 shadow-2xl overflow-hidden">
        <CardContent className="p-8">
          <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 mb-4 animate-in zoom-in duration-300">
              <GraduationCap className="w-7 h-7 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">Welcome Back</h1>
            <p className="text-sm text-muted-foreground mt-1 text-center">Login to your ClassMate account</p>
          </div>

          {error && (
            <div className="bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium p-3 rounded-lg text-center mb-6 animate-in fade-in slide-in-from-top-1">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase text-muted-foreground ml-1 flex items-center gap-1.5">
                <Mail className="w-3 h-3" /> Email Address
              </label>
              <Input 
                type="email"
                placeholder="admin@example.com" 
                className="h-11 rounded-xl bg-background border-input focus:ring-2 focus:ring-primary/20 transition-all"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase text-muted-foreground ml-1 flex items-center gap-1.5">
                <Lock className="w-3 h-3" /> Password
              </label>
              <Input 
                type="password" 
                placeholder="••••••••" 
                className="h-11 rounded-xl bg-background border-input focus:ring-2 focus:ring-primary/20 transition-all"
                value={formData.password}
                onChange={e => setFormData({ ...formData, password: e.target.value })}
                required
              />
            </div>

            <Button 
              type="submit" 
              disabled={loading}
              className="w-full h-11 rounded-xl mt-2 text-sm font-bold shadow-md shadow-primary/20 transition-all hover:opacity-90 active:scale-[0.98]"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Sign In"
              )}
            </Button>
          </form>

          <div className="mt-8 pt-4 border-t border-border flex flex-col items-center text-[11px] text-muted-foreground space-y-1">
              <p>Forgot password? Contact your administrator.</p>
              <p>Don't have an account? <span onClick={() => navigate('/register')} className="text-primary font-bold cursor-pointer hover:underline">Register Here</span></p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}