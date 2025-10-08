import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";

const recommendations = [
  "Focus on Topic D where you performed at 65%. Consider revisiting the related PDFs and generating targeted quizzes.",
  "Great job maintaining your 7-day study streak! Keep up the learning momentum to build strong habits.",
  "You're performing trending upward! Continue practicing with varied question types (SAQ, LAQ) for comprehensive understanding.",
];

export function RecommendationsCard() {
  return (
    <Card data-testid="card-recommendations">
      <CardHeader>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-chart-4/10 flex items-center justify-center">
            <Lightbulb className="w-4 h-4 text-chart-4" />
          </div>
          <CardTitle className="text-base">Personalized Recommendations</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {recommendations.map((rec, index) => (
            <li
              key={index}
              className="text-sm text-muted-foreground flex gap-2"
              data-testid={`recommendation-${index}`}
            >
              <span className="text-primary">•</span>
              <span>{rec}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
