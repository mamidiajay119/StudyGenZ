import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Check, X } from "lucide-react";

interface MCQQuestionProps {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  questionNumber: number;
}

export function MCQQuestion({
  question,
  options,
  correctAnswer,
  explanation,
  questionNumber,
}: MCQQuestionProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  const handleOptionClick = (index: number) => {
    setSelectedOption(index);
  };

  const handleShowAnswer = () => {
    setShowAnswer(!showAnswer);
  };

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <span className="font-semibold text-muted-foreground flex-shrink-0">Q{questionNumber}.</span>
          <p className="text-base leading-relaxed">{question}</p>
        </div>

        <div className="space-y-2 ml-8">
          {options.map((option, index) => {
            const isSelected = selectedOption === index;
            const isCorrect = index === correctAnswer;
            const showCorrectness = showAnswer && isSelected;

            return (
              <button
                key={index}
                onClick={() => handleOptionClick(index)}
                data-testid={`option-${questionNumber}-${index}`}
                className={`w-full text-left p-4 rounded-md border-2 transition-colors hover-elevate ${
                  isSelected
                    ? showAnswer
                      ? isCorrect
                        ? "border-green-500 bg-green-50 dark:bg-green-950/30"
                        : "border-destructive bg-destructive/10"
                      : "border-primary bg-primary/5"
                    : "border-border"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-medium text-muted-foreground">
                    {String.fromCharCode(65 + index)}.
                  </span>
                  <span className="flex-1">{option}</span>
                  {showCorrectness && (
                    <span className="flex-shrink-0">
                      {isCorrect ? (
                        <Check className="h-5 w-5 text-green-600" />
                      ) : (
                        <X className="h-5 w-5 text-destructive" />
                      )}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <div className="ml-8 flex flex-col gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={handleShowAnswer}
            disabled={selectedOption === null}
            data-testid={`button-show-answer-${questionNumber}`}
            className="w-fit"
          >
            {showAnswer ? "Hide Answer" : "Show Answer"}
          </Button>

          {showAnswer && (
            <div className="bg-muted/50 p-4 rounded-md border">
              <p className="text-sm font-medium mb-2 text-primary">
                Correct Answer: {String.fromCharCode(65 + correctAnswer)}
              </p>
              <div className="text-sm leading-relaxed text-muted-foreground space-y-2">
                {explanation.split('\n').map((paragraph, idx) => (
                  paragraph.trim() && (
                    <p key={idx}>{paragraph.trim()}</p>
                  )
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
