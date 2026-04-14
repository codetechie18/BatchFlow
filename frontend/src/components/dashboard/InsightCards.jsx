import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, AlertTriangle, Calendar } from "lucide-react";
import { useExams } from "@/features/exams/ExamContext";

export function InsightCards() {
  const { upcomingExams } = useExams();

  const insights = useMemo(() => {
    const nextExams = upcomingExams.slice(0, 3).map((e) => ({
      label: e.examName,
      detail: `${e.date} — ${e.subject}`,
    }));

    return [
      {
        title: "Top Performing Students",
        icon: Trophy,
        color: "text-warning",
        items: [
          { label: "Emma Wilson", detail: "GPA 3.95 — Computer Science" },
          { label: "Liam Johnson", detail: "GPA 3.91 — Science" },
          { label: "James Chen", detail: "GPA 3.87 — Engineering" },
        ],
      },
      {
        title: "Low Attendance Alerts",
        icon: AlertTriangle,
        color: "text-destructive",
        items: [
          { label: "Olivia Davis", detail: "65% — Medical" },
          { label: "Sarah Miller", detail: "78% — Arts" },
          { label: "Arjun Patel", detail: "72% — Commerce" },
        ],
      },
      {
        title: "Upcoming Exams",
        icon: Calendar,
        color: "text-primary",
        items: nextExams.length > 0 
          ? nextExams 
          : [{ label: "No upcoming exams", detail: "Schedule one from the Exams page" }],
      },
    ];
  }, [upcomingExams]);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {insights.map((insight) => (
        <Card key={insight.title} className="card-hover border-0 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base font-semibold">
              <insight.icon className={`h-5 w-5 ${insight.color}`} />
              {insight.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {insight.items.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                {insight.title !== "Upcoming Exams" || upcomingExams.length > 0 ? (
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground">
                    {i + 1}
                  </span>
                ) : null}
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {item.label}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
