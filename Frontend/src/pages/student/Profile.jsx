import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Mail, Phone, MapPin, BookOpen, Calendar, GraduationCap } from "lucide-react";

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">My Profile</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your personal information and account settings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Profile Card */}
        <Card className="border-0 shadow-sm lg:col-span-1">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <div className="h-32 w-32 rounded-full bg-primary/10 flex items-center justify-center mb-6 border-4 border-background shadow-xl">
               <User className="h-16 w-16 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">{user?.name}</h2>
            <p className="text-sm text-muted-foreground mt-1 mb-4 flex items-center justify-center gap-1">
               <GraduationCap className="h-4 w-4" /> {user?.id}
            </p>
            <Badge variant="secondary" className="text-sm px-4 py-1 rounded-full">
              {user?.course || "Student"}
            </Badge>

            <div className="w-full mt-8 space-y-4 text-sm">
              <div className="flex items-center gap-3 text-muted-foreground">
                 <Mail className="h-4 w-4" />
                 <span>{user?.email || "No email provided"}</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                 <Phone className="h-4 w-4" />
                 <span>{user?.phone || "No phone provided"}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Right Column - Details */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3 border-b">
              <CardTitle className="text-base font-semibold">Academic Details</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                     <BookOpen className="h-4 w-4" /> Course
                  </p>
                  <p className="text-base font-medium">{user?.course || "N/A"}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                     <Calendar className="h-4 w-4" /> Class Level
                  </p>
                  <p className="text-base font-medium">{user?.classLevel || "N/A"}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                     <GraduationCap className="h-4 w-4" /> Batch ID
                  </p>
                  <p className="text-base font-medium">{user?.batchId || "N/A"}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                     <Calendar className="h-4 w-4" /> Academic Year
                  </p>
                  <p className="text-base font-medium">2024-2025</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3 border-b">
              <CardTitle className="text-base font-semibold flex items-center justify-between">
                <span>Personal Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">Full Name</p>
                  <p className="text-base font-medium">{user?.name}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">Student ID</p>
                  <p className="text-base font-medium">{user?.id}</p>
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <p className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <MapPin className="h-4 w-4" /> Address
                  </p>
                  <p className="text-base font-medium">
                     123 Student Avenue, Education City, 400001
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
