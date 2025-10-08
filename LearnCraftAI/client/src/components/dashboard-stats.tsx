import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Target, Calendar, Clock } from "lucide-react";

const stats = [
  {
    title: "Total Quiz Attempts",
    value: "47",
    icon: Trophy,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "Average Score",
    value: "84%",
    icon: Target,
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
  },
  {
    title: "Study Streak",
    value: "7 days",
    icon: Calendar,
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
  },
  {
    title: "Time Spent",
    value: "24.5h",
    icon: Clock,
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
  },
];

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.title} data-testid={`stat-${stat.title.toLowerCase().replace(/\s+/g, '-')}`}>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <div className={`w-8 h-8 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid={`value-${stat.title.toLowerCase().replace(/\s+/g, '-')}`}>
              {stat.value}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
