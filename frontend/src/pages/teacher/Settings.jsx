import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Settings as SettingsIcon, Bell, Lock, Key } from "lucide-react";

export default function Settings() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Account Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your panel preferences and security settings.
        </p>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-3 border-b">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
             <Bell className="h-4 w-4 text-primary" /> Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
           <div className="flex items-center justify-between">
              <div>
                 <p className="font-medium text-sm">Email Alerts</p>
                 <p className="text-xs text-muted-foreground mt-0.5">Receive daily digests of student attendance anomalies.</p>
              </div>
              <input type="checkbox" defaultChecked className="h-4 w-4 rounded" />
           </div>
           <div className="flex items-center justify-between">
              <div>
                 <p className="font-medium text-sm">Exam Scheduling Updates</p>
                 <p className="text-xs text-muted-foreground mt-0.5">Notify me when the global admin overrides my exams.</p>
              </div>
              <input type="checkbox" defaultChecked className="h-4 w-4 rounded" />
           </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm border-destructive/20">
        <CardHeader className="pb-3 border-b">
          <CardTitle className="text-base font-semibold flex items-center gap-2 text-destructive">
             <Lock className="h-4 w-4" /> Security
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
           <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                 <p className="font-medium text-sm">Change Password</p>
                 <p className="text-xs text-muted-foreground mt-0.5">It is highly recommended to change your password from the default generated credential.</p>
              </div>
              <Button variant="outline" className="gap-2 shrink-0"><Key className="h-4 w-4" /> Reset Password</Button>
           </div>
        </CardContent>
      </Card>
      
      <div className="flex justify-end pt-2">
         <Button onClick={() => toast.success("Settings saved successfully!")}>Save Settings</Button>
      </div>
    </div>
  );
}
