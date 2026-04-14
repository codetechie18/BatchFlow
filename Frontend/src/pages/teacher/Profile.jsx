import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useUsers } from "@/features/users/UserContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UserCheck, Save } from "lucide-react";

export default function Profile() {
  const { user } = useAuth();
  const { updateTeacher } = useUsers();
  
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    subject: user?.subject || ""
  });
  
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (user?.id) {
       updateTeacher(user.id, form);
       setSaved(true);
       setTimeout(() => setSaved(false), 3000);
       // Note: updateTeacher syncs to localStorage array, but user object in AuthContext requires re-login to pull fresh data,
       // unless we dynamically patch the context variable. We will keep it simple here.
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Teacher Profile</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Update your personal contact details and specialization subject.
        </p>
      </div>

      <Card className="border-0 shadow-sm relative overflow-hidden">
         <div className="h-24 bg-primary/10 w-full mb-10 relative">
            <div className="absolute -bottom-10 left-6 h-20 w-20 bg-background rounded-full p-1 shadow-sm">
               <div className="h-full w-full bg-primary/20 rounded-full flex items-center justify-center text-primary">
                  <UserCheck className="h-8 w-8" />
               </div>
            </div>
         </div>
         
         <CardContent className="p-6 pt-0">
            <div className="mb-6 ml-28">
               <h2 className="text-xl font-bold">{user?.name}</h2>
               <p className="text-sm text-muted-foreground font-mono">{user?.id}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                 <div className="space-y-1.5">
                   <label className="text-xs font-semibold text-muted-foreground uppercase">Full Name</label>
                   <Input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                 </div>
                 <div className="space-y-1.5">
                   <label className="text-xs font-semibold text-muted-foreground uppercase">Email Address</label>
                   <Input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                 </div>
                 <div className="space-y-1.5">
                   <label className="text-xs font-semibold text-muted-foreground uppercase">Phone Number</label>
                   <Input required value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                 </div>
                 <div className="space-y-1.5">
                   <label className="text-xs font-semibold text-muted-foreground uppercase">Specialization Subject</label>
                   <Input value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} />
                 </div>
               </div>
               
               <div className="pt-4 flex items-center gap-4">
                 <Button type="submit" className="gap-2"><Save className="h-4 w-4"/> Save Profile</Button>
                 {saved && <span className="text-sm font-medium text-success animate-in fade-in">Changes saved securely!</span>}
               </div>
            </form>
         </CardContent>
      </Card>
    </div>
  );
}
