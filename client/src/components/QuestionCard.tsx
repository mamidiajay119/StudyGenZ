import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface QuestionCardProps {
  question: string;
  answer: string;
  questionNumber: number;
  type?: "short" | "medium" | "long";
}

export function QuestionCard({
  question,
  answer,
  questionNumber,
  type = "short",
}: QuestionCardProps) {
  const [showAnswer, setShowAnswer] = useState(false);

  const marks = type === "short" ? "2-3" : type === "medium" ? "4-6" : "8+";

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <span className="font-semibold text-muted-foreground flex-shrink-0">
            Q{questionNumber}.
          </span>
          <div className="flex-1">
            <p className="text-base leading-relaxed">{question}</p>
            <p className="text-xs text-muted-foreground mt-1">({marks} marks)</p>
          </div>
        </div>

        <div className="ml-8">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowAnswer(!showAnswer)}
            data-testid={`button-show-answer-${questionNumber}`}
            className="w-fit"
          >
            {showAnswer ? "Hide Answer" : "Show Answer"}
          </Button>

          {showAnswer && (
            <div className="mt-3 bg-muted/50 p-4 rounded-md border">
              <p className="text-sm font-medium mb-2 text-primary">Answer:</p>
              <div className="text-sm leading-relaxed space-y-2">
                {answer.split('\n').map((paragraph, idx) => (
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
