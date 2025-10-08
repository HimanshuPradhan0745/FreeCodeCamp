import { QuizQuestionCard } from "../quiz-question-card";

export default function QuizQuestionCardExample() {
  return (
    <div className="max-w-2xl">
      <QuizQuestionCard
        questionNumber={1}
        question="What is the primary function of a neural network's activation function?"
        options={[
          "To normalize input data",
          "To introduce non-linearity into the model",
          "To reduce dimensionality",
          "To prevent overfitting",
        ]}
        correctAnswer={1}
        explanation="Activation functions introduce non-linearity, allowing neural networks to learn complex patterns and relationships in data."
      />
    </div>
  );
}
