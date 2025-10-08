import { useState } from "react";
import { QuizGeneratorForm } from "@/components/quiz-generator-form";
import { QuizQuestionCard } from "@/components/quiz-question-card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const sampleQuestions = [
  {
    question: "What is the primary function of a neural network's activation function?",
    options: [
      "To normalize input data",
      "To introduce non-linearity into the model",
      "To reduce dimensionality",
      "To prevent overfitting",
    ],
    correctAnswer: 1,
    explanation: "Activation functions introduce non-linearity, allowing neural networks to learn complex patterns and relationships in data.",
  },
  {
    question: "Which optimization algorithm adapts the learning rate for each parameter?",
    options: [
      "Stochastic Gradient Descent",
      "Adam",
      "Batch Gradient Descent",
      "Linear Regression",
    ],
    correctAnswer: 1,
    explanation: "Adam (Adaptive Moment Estimation) adapts the learning rate for each parameter individually, making it efficient for training deep networks.",
  },
];

export default function QuizPage() {
  const [currentQuiz, setCurrentQuiz] = useState<typeof sampleQuestions | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const handleStartQuiz = () => {
    setCurrentQuiz(sampleQuestions);
    setCurrentQuestion(0);
  };

  const nextQuestion = () => {
    if (currentQuiz && currentQuestion < currentQuiz.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold mb-2">Quiz Generator</h1>
        <p className="text-sm text-muted-foreground">
          Generate AI-powered quizzes from your uploaded PDFs
        </p>
      </div>

      {!currentQuiz ? (
        <div onClick={handleStartQuiz}>
          <QuizGeneratorForm />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Question {currentQuestion + 1} of {currentQuiz.length}
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentQuiz(null)}
              data-testid="button-new-quiz"
            >
              Generate New Quiz
            </Button>
          </div>

          <QuizQuestionCard
            questionNumber={currentQuestion + 1}
            question={currentQuiz[currentQuestion].question}
            options={currentQuiz[currentQuestion].options}
            correctAnswer={currentQuiz[currentQuestion].correctAnswer}
            explanation={currentQuiz[currentQuestion].explanation}
          />

          <div className="flex justify-between gap-4">
            <Button
              variant="outline"
              onClick={prevQuestion}
              disabled={currentQuestion === 0}
              data-testid="button-previous"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Previous
            </Button>
            <Button
              variant="outline"
              onClick={nextQuestion}
              disabled={currentQuestion === currentQuiz.length - 1}
              data-testid="button-next"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
