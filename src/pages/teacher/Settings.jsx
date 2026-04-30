import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useSettings } from "@/context/SettingsContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Save, User, Bell, Shield, Palette } from "lucide-react";

const Settings = () => {
  const { settings, updateSetting } = useSettings();

  const handleProfileChange = (e) => {
    updateSetting(e.target.name, e.target.value);
  };

  const handleToggleChange = (key) => (checked) => {
    updateSetting(key, checked);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your account and application preferences.
        </p>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <User className="h-5 w-5 text-primary" />
            Profile
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="bg-primary text-xl font-bold text-primary-foreground">
                JD
              </AvatarFallback>
            </Avatar>
            <div>
              <Button variant="outline" size="sm">
                Change Photo
              </Button>
            </div>
          </div>
          <Separator />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>First Name</Label>
              <Input name="firstName" value={settings.firstName} onChange={handleProfileChange} />
            </div>
            <div className="space-y-2">
              <Label>Last Name</Label>
              <Input name="lastName" value={settings.lastName} onChange={handleProfileChange} />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input name="email" value={settings.email} onChange={handleProfileChange} type="email" />
            </div>
            <div className="space-y-2">
              <Label>Phone</Label>
              <Input name="phone" value={settings.phone} onChange={handleProfileChange} type="tel" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Role</Label>
            <Input defaultValue="Administrator" disabled className="bg-muted" />
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <Bell className="h-5 w-5 text-primary" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            {
              id: "emailNotifications",
              label: "Email Notifications",
              desc: "Receive email alerts for important updates",
              value: settings.emailNotifications,
            },
            {
              id: "attendanceAlerts",
              label: "Attendance Alerts",
              desc: "Get notified when students have low attendance",
              value: settings.attendanceAlerts,
            },
            {
              id: "feeReminders",
              label: "Fee Reminders",
              desc: "Send automatic fee payment reminders",
              value: settings.feeReminders,
            },
            {
              id: "examNotifications",
              label: "Exam Notifications",
              desc: "Alerts for upcoming exams and results",
              value: settings.examNotifications,
            },
          ].map((item) => (
            <div key={item.id} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">
                  {item.label}
                </p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <Switch checked={item.value} onCheckedChange={handleToggleChange(item.id)} />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <Shield className="h-5 w-5 text-primary" />
            Security
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Current Password</Label>
              <Input type="password" placeholder="••••••••" />
            </div>
            <div className="space-y-2">
              <Label>New Password</Label>
              <Input type="password" placeholder="••••••••" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">
                Two-Factor Authentication
              </p>
              <p className="text-xs text-muted-foreground">
                Add extra security to your account
              </p>
            </div>
            <Switch />
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <Palette className="h-5 w-5 text-primary" />
            Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            {
              id: "compactMode",
              label: "Compact Mode",
              desc: "Use smaller spacing and font sizes",
              value: settings.compactMode,
            },
            {
              id: "showWelcomeBanner",
              label: "Show Welcome Banner",
              desc: "Display welcome message on dashboard",
              value: settings.showWelcomeBanner,
            },
            {
              id: "autoRefreshData",
              label: "Auto-refresh Data",
              desc: "Automatically refresh dashboard data every 5 minutes",
              value: settings.autoRefreshData,
            },
          ].map((item) => (
            <div key={item.id} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">
                  {item.label}
                </p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <Switch checked={item.value} onCheckedChange={handleToggleChange(item.id)} />
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button className="gap-1.5">
          <Save className="h-4 w-4" />
          Save Changes
        </Button>
      </div>
    </div>
  );
};

export default Settings;
