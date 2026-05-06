import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Megaphone, Calendar } from "lucide-react";
import { useAnnouncements } from "@/features/announcements/AnnouncementContext";

export function AnnouncementsWidget() {
  const { announcements } = useAnnouncements();
  const recent = announcements.slice(0, 3);

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-3 border-b">
        <CardTitle className="text-base font-semibold flex items-center gap-2">
          <Megaphone className="h-5 w-5 text-primary" />
          Recent Broadcasts
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {recent.length === 0 ? (
          <div className="flex h-24 items-center justify-center">
             <p className="text-sm text-muted-foreground">No announcements published yet.</p>
          </div>
        ) : (
          <div className="flex flex-col">
            {recent.map(a => (
              <div key={a.id} className="flex flex-col sm:flex-row justify-between sm:items-center p-4 border-b last:border-0 hover:bg-muted/30 transition-colors">
                <div className="space-y-1 max-w-[70%]">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium text-sm text-foreground">{a.title}</h4>
                    {a.priority === "Urgent" && <Badge variant="destructive" className="text-[10px] px-1.5 py-0">Urgent</Badge>}
                    {a.priority === "Important" && <Badge variant="warning" className="text-[10px] px-1.5 py-0 bg-warning text-warning-foreground">Important</Badge>}
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-1">{a.message}</p>
                </div>
                <div className="text-xs flex items-center gap-1.5 text-muted-foreground whitespace-nowrap mt-2 sm:mt-0">
                  <Calendar className="h-3.5 w-3.5" /> {a.createdAt}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
