import { useAuth } from "@/context/AuthContext";
import { useAnnouncements } from "@/features/announcements/AnnouncementContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Megaphone, Calendar, Filter } from "lucide-react";
import { useState, useEffect } from "react";

export default function Announcements() {
  const { user } = useAuth();
  const { announcements, fetchAnnouncements } = useAnnouncements();
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchAnnouncements();
  }, [fetchAnnouncements]);

  const relevantAnnouncements = announcements.filter(
    (a) => !a.batchId || a.batchId === user?.batchId
  );

  const filteredAnnouncements = relevantAnnouncements.filter((a) => {
    if (filter === "all") return true;
    if (filter === "urgent") return a.priority === "Urgent";
    if (filter === "important") return a.priority === "Important";
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Announcements</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Stay updated with notices from your teachers and administration.
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="text-sm bg-background border rounded-md px-2 py-1.5 focus:ring-primary focus:border-primary"
          >
            <option value="all">All Announcements</option>
            <option value="urgent">Urgent Only</option>
            <option value="important">Important Only</option>
          </select>
        </div>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-3 border-b">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Megaphone className="h-5 w-5 text-primary" />
            Notice Board
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {filteredAnnouncements.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
               <div className="h-16 w-16 bg-muted/50 rounded-full flex items-center justify-center mb-4">
                  <Megaphone className="h-8 w-8 text-muted-foreground/50" />
               </div>
               <h3 className="text-lg font-medium text-foreground">All caught up!</h3>
               <p className="text-sm text-muted-foreground mt-1 max-w-sm">
                 There are no announcements matching your current filters. Check back later for updates.
               </p>
            </div>
          ) : (
            <div className="divide-y">
              {filteredAnnouncements.map((a) => (
                <div key={a.id} className="p-5 hover:bg-muted/30 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-base font-semibold text-foreground">{a.title}</h3>
                        {a.priority === "Urgent" && <Badge variant="destructive" className="px-2 py-0.5 text-[10px]">Urgent</Badge>}
                        {a.priority === "Important" && <Badge variant="warning" className="px-2 py-0.5 text-[10px] bg-warning text-warning-foreground">Important</Badge>}
                        {!a.batchId && <Badge variant="secondary" className="px-2 py-0.5 text-[10px]">Global</Badge>}
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">{a.message}</p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground bg-muted/50 px-2.5 py-1 rounded-md whitespace-nowrap">
                      <Calendar className="h-3.5 w-3.5" />
                      {a.createdAt}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
