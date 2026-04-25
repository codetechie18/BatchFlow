import { MetricCards } from "@/components/dashboard/MetricCards";
import { ChartsSection } from "@/components/dashboard/ChartsSection";
import { StudentTable } from "@/components/dashboard/StudentTable";
import { InsightCards } from "@/components/dashboard/InsightCards";
import { CoachingCard } from "@/components/dashboard/CoachingCard";
import { AnnouncementsWidget } from "@/components/dashboard/AnnouncementsWidget";
import { useCoaching } from "@/context/CoachingContext";

const Index = () => {
  const { profile } = useCoaching();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {profile.name
            ? `Welcome to ${profile.name}. Here's your classroom overview.`
            : "Welcome back. Here's your classroom overview."}
        </p>
      </div>

      {/* Coaching summary card + metric cards in a responsive grid */}
      <div className="grid gap-6 xl:grid-cols-4">
        <div className="xl:col-span-3">
          <MetricCards />
        </div>
        <div className="xl:col-span-1">
          <CoachingCard />
        </div>
        
      </div>

      <ChartsSection />
      <div className="grid gap-6 xl:grid-cols-2 mt-6 mb-6">
        <InsightCards />
        <AnnouncementsWidget />
      </div>
      <StudentTable />
    </div>
  );
};

export default Index;
