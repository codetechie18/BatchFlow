import { Card, CardContent } from "@/components/ui/card";

export function BatchSummaryCard({ title, value, description, icon: Icon, tone }) {
  return (
    <Card className="border-0 shadow-sm relative overflow-hidden group">
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${tone.split(' ')[0]}`} />
      <CardContent className="flex items-start gap-4 p-5 z-10 relative">
        <div className={`rounded-2xl p-3 ${tone}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold text-foreground">{value}</p>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}
