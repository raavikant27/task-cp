import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FlashcardProps {
  question: string;
  options: string[];
  correctAnswer: number;
  onAnswer: (selectedAnswer: number, isCorrect: boolean) => void;
  isAnswered: boolean;
  selectedAnswer?: number;
  showResult: boolean;
}

export default function Flashcard({
  question,
  options,
  correctAnswer,
  onAnswer,
  isAnswered,
  selectedAnswer,
  showResult
}: FlashcardProps) {
  const [isFlipping, setIsFlipping] = useState(false);

  const handleAnswer = (answerIndex: number) => {
    if (isAnswered) return;
    
    setIsFlipping(true);
    const isCorrect = answerIndex === correctAnswer;
    
    setTimeout(() => {
      onAnswer(answerIndex, isCorrect);
      setIsFlipping(false);
    }, 300);
  };

  return (
    <div className="flex justify-center">
      <Card className={cn(
        "w-full max-w-2xl p-8 bg-gradient-card border-electric/30 shadow-card transition-all duration-300",
        isFlipping && "animate-card-flip",
        showResult && selectedAnswer === correctAnswer && "shadow-success border-success-green/50",
        showResult && selectedAnswer !== correctAnswer && "border-danger-red/50"
      )}>
        <div className="text-center space-y-6">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            {question}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {options.map((option, index) => (
              <Button
                key={index}
                variant="outline"
                size="lg"
                className={cn(
                  "h-auto p-4 text-left justify-start transition-all duration-200",
                  "hover:bg-primary/10 hover:border-primary/50 hover:shadow-glow",
                  !isAnswered && "hover:scale-105",
                  isAnswered && selectedAnswer === index && index === correctAnswer && 
                    "bg-success-green/20 border-success-green text-success-green shadow-success",
                  isAnswered && selectedAnswer === index && index !== correctAnswer && 
                    "bg-danger-red/20 border-danger-red text-danger-red",
                  isAnswered && index === correctAnswer && selectedAnswer !== index &&
                    "bg-success-green/10 border-success-green/50 text-success-green",
                  isAnswered && "cursor-not-allowed"
                )}
                onClick={() => handleAnswer(index)}
                disabled={isAnswered}
              >
                <span className="font-semibold mr-2">
                  {String.fromCharCode(65 + index)}.
                </span>
                {option}
              </Button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}