import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";

const data = [
  { topic: "Topic A", score: 95 },
  { topic: "Topic B", score: 72 },
  { topic: "Topic C", score: 88 },
  { topic: "Topic D", score: 65 },
  { topic: "Topic E", score: 91 },
];

export function TopicStrengths() {
  return (
    <Card data-testid="chart-topic-strengths">
      <CardHeader>
        <CardTitle className="text-base">Strengths & Weaknesses by Topic</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="topic" 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
            />
            <Bar 
              dataKey="score" 
              fill="hsl(var(--chart-2))" 
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
