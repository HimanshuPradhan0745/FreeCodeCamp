import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface QuizQuestionProps {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  questionNumber: number;
}

export function QuizQuestionCard({
  question,
  options,
  correctAnswer,
  explanation,
  questionNumber,
}: QuizQuestionProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleSubmit = () => {
    setShowResult(true);
    console.log("Answer submitted:", selectedAnswer);
  };

  const isCorrect = selectedAnswer === correctAnswer;

  return (
    <Card data-testid={`question-card-${questionNumber}`}>
      <CardHeader>
        <CardTitle className="text-base">Question {questionNumber}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm font-medium" data-testid="question-text">{question}</p>

        <div className="space-y-2">
          {options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrectOption = index === correctAnswer;
            const showCorrect = showResult && isCorrectOption;
            const showIncorrect = showResult && isSelected && !isCorrect;

            return (
              <button
                key={index}
                className={`w-full p-3 text-left rounded-lg border-2 text-sm transition-all hover-elevate ${
                  showCorrect
                    ? "border-chart-2 bg-chart-2/10"
                    : showIncorrect
                    ? "border-destructive bg-destructive/10"
                    : isSelected
                    ? "border-primary bg-primary/5"
                    : "border-border"
                }`}
                onClick={() => !showResult && setSelectedAnswer(index)}
                disabled={showResult}
                data-testid={`option-${index}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span>{option}</span>
                  {showCorrect && <CheckCircle2 className="w-4 h-4 text-chart-2" />}
                  {showIncorrect && <XCircle className="w-4 h-4 text-destructive" />}
                </div>
              </button>
            );
          })}
        </div>

        {!showResult && (
          <Button
            className="w-full"
            onClick={handleSubmit}
            disabled={selectedAnswer === null}
            data-testid="button-submit-answer"
          >
            Submit Answer
          </Button>
        )}

        {showResult && (
          <div
            className={`p-4 rounded-lg ${
              isCorrect ? "bg-chart-2/10" : "bg-destructive/10"
            }`}
            data-testid="answer-result"
          >
            <p className="font-semibold text-sm mb-2">
              {isCorrect ? "Correct!" : "Incorrect"}
            </p>
            <p className="text-sm text-muted-foreground">{explanation}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
