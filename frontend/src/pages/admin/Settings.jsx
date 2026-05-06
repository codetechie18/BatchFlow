import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Save, User, Bell, Shield, Palette, Loader2 , X} from "lucide-react";
import { useCoaching } from "@/context/CoachingContext";
import { useRef, useState, useEffect } from "react";
import API from "../../components/api/axios"

const Settings = () => {
  const { profile, updateProfile, loading } = useCoaching();
  const fileRef = useRef(null);
  const [isSaving, setIsSaving] = useState(false);

  // Form state to handle edits before saving
  const [form, setForm] = useState({
    name: "",
    owner: "",
    email: "",
    phone: "",
    logo: "",
  });

  const [passwordModal, setPasswordModal] = useState(false);
  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // 2. Password Change handle karne ka function
  const handlePasswordUpdate = async (e) => {
  e.preventDefault();
  
  if (passwords.newPassword !== passwords.confirmPassword) {
    return toast.error("New passwords do not match!");
  }

  setIsSaving(true);
  try {
    // URL mein '/auth' jodd diya aur keys ko backend ke hisaab se map kiya
    const response = await API.patch("/auth/update-password", {
      passwordCurrent: passwords.currentPassword,
      password: passwords.newPassword,
      passwordConfirm: passwords.confirmPassword
    });

    if (response.data.status === "success") {
      toast.success("Password updated successfully!");
      setPasswordModal(false);
      setPasswords({ currentPassword: "", newPassword: "", confirmPassword: "" });
    }
  } catch (err) {
    toast.error(err.response?.data?.message || "Error updating password");
  } finally {
    setIsSaving(false);
  }
};

  // Sync form with profile data when it loads
  useEffect(() => {
    if (profile) {
      setForm({
        name: profile.name || "",
        owner: profile.owner || "",
        email: profile.contact?.email || "",
        phone: profile.contact?.phone || "",
        logo: profile.branding?.logoUrl || "",
      });
    }
  }, [profile]);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast.error("Logo size should be less than 2MB");
      return;
    }

    const reader = new FileReader();
    reader.onload = async (ev) => {
      const base64Logo = ev.target.result;
      setForm((prev) => ({ ...prev, logo: base64Logo }));
      // Directly update logo for instant feedback or wait for Save button
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    setIsSaving(true);
    const result = await updateProfile(form);
    if (result.success) {
      toast.success("Settings saved successfully!");
    } else {
      toast.error(result.message || "Failed to save settings");
    }
    setIsSaving(false);
  };

  const initials = form.name
    ? form.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "CP";

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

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
            Profile Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="relative group">
              {form.logo ? (
                <img
                  src={form.logo}
                  alt="Coaching Logo"
                  className="h-16 w-16 rounded-full object-cover ring-2 ring-primary/20"
                />
              ) : (
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="bg-primary text-xl font-bold text-primary-foreground">
                    {initials}
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
            <div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => fileRef.current?.click()}
              >
                Change Logo
              </Button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleLogoUpload}
              />
              <p className="mt-1 text-[10px] text-muted-foreground">
                JPG, PNG or SVG. Max 2MB.
              </p>
            </div>
          </div>
          <Separator />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Coaching Name</Label>
              <Input
                id="name"
                value={form.name}
                onChange={handleInputChange}
                placeholder="e.g. Lakshya Academy"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="owner">Owner Name</Label>
              <Input
                id="owner"
                value={form.owner}
                onChange={handleInputChange}
                placeholder="e.g. Dr. Ramesh Sharma"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Public Email</Label>
              <Input
                id="email"
                value={form.email}
                onChange={handleInputChange}
                placeholder="contact@coaching.com"
                type="email"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                value={form.phone}
                onChange={handleInputChange}
                placeholder="+91 98765 43210"
                type="tel"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Access Role</Label>
            <Input
              defaultValue="Institute Administrator"
              disabled
              className="bg-muted"
            />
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
              label: "Email Notifications",
              desc: "Receive email alerts for important updates",
            },
            {
              label: "Attendance Alerts",
              desc: "Get notified for low student attendance",
            },
            {
              label: "Fee Reminders",
              desc: "Automatic fee payment reminders to parents",
            },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">
                  {item.label}
                </p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <Switch defaultChecked />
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
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">
                Password Management
              </p>
              <p className="text-xs text-muted-foreground">
                Change your login password regularly
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={() => setPasswordModal(true)}>
              Update Password
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button className="gap-1.5" onClick={handleSave} disabled={isSaving}>
          {isSaving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          {isSaving ? "Saving..." : "Save Changes"}
        </Button>
      </div>

      {/* ══ PASSWORD UPDATE MODAL ══ */}
{passwordModal && (
  <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
    <div className="relative w-full max-w-md rounded-2xl bg-card p-6 shadow-2xl border border-border animate-in zoom-in-95 duration-200">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-bold text-foreground">Change Password</h2>
        </div>
        <button 
          onClick={() => setPasswordModal(false)} 
          className="p-1 hover:bg-secondary rounded-lg transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <form onSubmit={handlePasswordUpdate} className="space-y-4">
        <div className="space-y-2">
          <Label>Current Password</Label>
          <Input 
            type="password" 
            placeholder="••••••••"
            required
            value={passwords.currentPassword}
            onChange={(e) => setPasswords({...passwords, currentPassword: e.target.value})}
          />
        </div>

        <Separator className="my-2" />

        <div className="space-y-2">
          <Label>New Password</Label>
          <Input 
            type="password" 
            placeholder="••••••••"
            required
            value={passwords.newPassword}
            onChange={(e) => setPasswords({...passwords, newPassword: e.target.value})}
          />
        </div>

        <div className="space-y-2">
          <Label>Confirm New Password</Label>
          <Input 
            type="password" 
            placeholder="••••••••"
            required
            value={passwords.confirmPassword}
            onChange={(e) => setPasswords({...passwords, confirmPassword: e.target.value})}
          />
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button 
            type="button" 
            variant="ghost" 
            onClick={() => setPasswordModal(false)}
            disabled={isSaving}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isSaving}>
            {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Shield className="mr-2 h-4 w-4" />}
            {isSaving ? "Updating..." : "Update Password"}
          </Button>
        </div>
      </form>
    </div>
  </div>
)}
    </div>
  );
};

export default Settings;
