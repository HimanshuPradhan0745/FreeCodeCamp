import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";

const questionTypes = [
  { id: "mcq", label: "MCQ", description: "Multiple Choice" },
  { id: "saq", label: "SAQ", description: "Short Answer" },
  { id: "laq", label: "LAQ", description: "Long Answer" },
];

export function QuizGeneratorForm() {
  const [selectedType, setSelectedType] = useState("mcq");
  const [questionCount, setQuestionCount] = useState([5]);

  const handleGenerateQuiz = () => {
    console.log("Generating quiz:", { type: selectedType, count: questionCount[0] });
  };

  return (
    <Card className="bg-accent/30">
      <CardHeader>
        <div className="flex items-center gap-2 mb-2">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <div>
            <CardTitle>Create New Quiz</CardTitle>
            <CardDescription>Generate AI-powered quizzes from your uploaded PDFs</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <label className="text-sm font-medium">Question Type</label>
          <div className="grid grid-cols-3 gap-3">
            {questionTypes.map((type) => (
              <button
                key={type.id}
                className={`p-3 rounded-lg border-2 text-left transition-all hover-elevate ${
                  selectedType === type.id
                    ? "border-primary bg-primary/5"
                    : "border-border"
                }`}
                onClick={() => setSelectedType(type.id)}
                data-testid={`button-type-${type.id}`}
              >
                <div className="font-semibold text-sm">{type.label}</div>
                <div className="text-xs text-muted-foreground">{type.description}</div>
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            MCQ = Multiple Choice; SAQ = Short Answer; LAQ = Long Answer
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Number of Questions: {questionCount[0]}</label>
          </div>
          <Slider
            value={questionCount}
            onValueChange={setQuestionCount}
            min={5}
            max={10}
            step={1}
            className="w-full"
            data-testid="slider-question-count"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>5</span>
            <span>10</span>
          </div>
        </div>

        <Button
          className="w-full"
          size="lg"
          onClick={handleGenerateQuiz}
          data-testid="button-generate-quiz"
        >
          <Sparkles className="w-4 h-4 mr-2" />
          Generate Quiz
        </Button>

        <p className="text-xs text-destructive text-center" data-testid="text-upload-warning">
          Please upload PDFs first to generate quizzes
        </p>
      </CardContent>
    </Card>
  );
}
