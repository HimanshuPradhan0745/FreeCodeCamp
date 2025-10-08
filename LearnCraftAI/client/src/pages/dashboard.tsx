import { DashboardStats } from "@/components/dashboard-stats";
import { PerformanceChart } from "@/components/performance-chart";
import { LearningProgress } from "@/components/learning-progress";
import { TopicStrengths } from "@/components/topic-strengths";
import { RecommendationsCard } from "@/components/recommendations-card";

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold mb-2">Progress Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Track your learning progress and performance
        </p>
      </div>

      <DashboardStats />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PerformanceChart />
        <LearningProgress />
      </div>

      <TopicStrengths />

      <RecommendationsCard />
    </div>
  );
}
