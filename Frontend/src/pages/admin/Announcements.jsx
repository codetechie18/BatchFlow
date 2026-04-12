import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Megaphone, Calendar, Pin, Users } from "lucide-react";

const announcements = [
  {
    id: 1,
    title: "Winter Break Schedule",
    content:
      "Classes will be suspended from December 22 to January 5. All students are expected to complete pending assignments before the break.",
    date: "Dec 10, 2025",
    author: "Admin Office",
    audience: "All Students",
    pinned: true,
    priority: "High",
  },
  {
    id: 2,
    title: "Annual Sports Day Registration",
    content:
      "Registration for the annual sports day is now open. Students can register for up to 3 events. Last date for registration is December 18.",
    date: "Dec 8, 2025",
    author: "Sports Dept.",
    audience: "All Students",
    pinned: true,
    priority: "Medium",
  },
  {
    id: 3,
    title: "Library Extended Hours",
    content:
      "The library will remain open until 10 PM during the exam preparation week (Dec 10-20). Additional study rooms have been made available.",
    date: "Dec 5, 2025",
    author: "Library",
    audience: "All Students",
    pinned: false,
    priority: "Low",
  },
  {
    id: 4,
    title: "Fee Payment Deadline",
    content:
      "All pending fees must be cleared by December 15 to avoid late payment surcharges. Contact the accounts office for payment plan options.",
    date: "Dec 3, 2025",
    author: "Accounts Dept.",
    audience: "Students with Pending Fees",
    pinned: false,
    priority: "High",
  },
  {
    id: 5,
    title: "Guest Lecture: AI in Education",
    content:
      "Prof. Sarah Adams from MIT will deliver a guest lecture on 'AI in Modern Education' on December 12 at the Main Auditorium. All CS and Engineering students are encouraged to attend.",
    date: "Dec 1, 2025",
    author: "CS Department",
    audience: "CS & Engineering",
    pinned: false,
    priority: "Medium",
  },
  {
    id: 6,
    title: "Campus Maintenance Notice",
    content:
      "Building B will undergo maintenance work on December 14-15. Classes for Commerce and Arts students will be relocated to Building D.",
    date: "Nov 28, 2025",
    author: "Facilities",
    audience: "Commerce & Arts",
    pinned: false,
    priority: "Medium",
  },
];

const Announcements = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Announcements
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage and publish announcements for students and staff.
          </p>
        </div>
        <Button className="self-start gap-1.5">
          <Plus className="h-4 w-4" />
          New Announcement
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
              <Megaphone className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total</p>
              <p className="text-xl font-bold text-foreground">48</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="rounded-xl bg-warning/10 p-2.5 text-warning">
              <Pin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Pinned</p>
              <p className="text-xl font-bold text-foreground">2</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="rounded-xl bg-success/10 p-2.5 text-success">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">This Month</p>
              <p className="text-xl font-bold text-foreground">6</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        {announcements.map((a) => (
          <Card key={a.id} className="card-hover border-0 shadow-sm">
            <CardContent className="p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-semibold text-foreground">
                      {a.title}
                    </h3>
                    {a.pinned && <Pin className="h-4 w-4 text-warning" />}
                    <Badge
                      variant={
                        a.priority === "High"
                          ? "destructive"
                          : a.priority === "Medium"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {a.priority}
                    </Badge>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {a.content}
                  </p>
                  <div className="flex items-center gap-4 pt-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {a.date}
                    </span>
                    <span>By {a.author}</span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" />
                      {a.audience}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Announcements;
