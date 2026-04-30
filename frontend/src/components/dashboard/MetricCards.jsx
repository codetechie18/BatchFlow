import { Users, CalendarCheck, DollarSign, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";


import { useUsers } from "@/features/users/UserContext";

export function MetricCards() {
  const { students: allStudents } = useUsers();
  
  const metrics = [
    {
      title: "Total Students",
      value: allStudents.length.toString(),
      trend: "+12%",
      trendUp: true,
      icon: Users,
      color: "bg-primary/10 text-primary",
    },
    {
      title: "Attendance Rate",
      value: "94.2%",
      trend: "+2.1%",
      trendUp: true,
      icon: CalendarCheck,
      color: "bg-success/10 text-success",
    },
    {
      title: "Fees Collected",
      value: "₹184,500",
      trend: "+8.3%",
      trendUp: true,
      icon: DollarSign,
      color: "bg-info/10 text-info",
    },
    {
      title: "Pending Fees",
      value: "₹23,400",
      trend: "-3.2%",
      trendUp: false,
      icon: AlertCircle,
      color: "bg-warning/10 text-warning",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((m, i) => (
        <Card
          key={m.title}
          className="card-hover border-0 shadow-sm"
          style={{ animationDelay: `${i * 100}ms` }}
        >
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">
                  {m.title}
                </p>
                <p className="text-2xl font-bold text-foreground">{m.value}</p>
                <p
                  className={`text-xs font-medium ${
                    m.trendUp ? "text-success" : "text-destructive"
                  }`}
                >
                  {m.trendUp ? "↑" : "↓"} {m.trend} vs last month
                </p>
              </div>
              <div className={`rounded-xl p-2.5 ${m.color}`}>
                <m.icon className="h-5 w-5" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
