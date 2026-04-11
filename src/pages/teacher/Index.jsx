import { MetricCards } from "@/components/dashboard/MetricCards";
import { ChartsSection } from "@/components/dashboard/ChartsSection";
import { StudentTable } from "@/components/dashboard/StudentTable";
import { InsightCards } from "@/components/dashboard/InsightCards";

const Index = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Welcome back, John. Here's your classroom overview.
        </p>
      </div>
      <MetricCards />
      <ChartsSection />
      <StudentTable />
      <InsightCards />
    </div>
  );
};

export default Index;
