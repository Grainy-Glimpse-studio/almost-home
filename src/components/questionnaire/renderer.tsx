"use client";

import { useState } from "react";
import { Button, Card, CardContent, Progress, Textarea, Input } from "@/components/ui";
import { Question, CATEGORY_LABELS, CATEGORY_ICONS } from "./types";

export interface QuestionnaireAnswer {
  questionId: string;
  value: boolean | number | string;
}

interface QuestionnaireRendererProps {
  questions: Question[];
  onSubmit: (answers: QuestionnaireAnswer[]) => void;
  petName?: string;
}

export function QuestionnaireRenderer({
  questions,
  onSubmit,
  petName = "this pet",
}: QuestionnaireRendererProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<QuestionnaireAnswer[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState<boolean | number | string | null>(null);

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;
  const isLastQuestion = currentIndex === questions.length - 1;

  const handleNext = () => {
    if (currentAnswer === null && currentQuestion.type !== "text") return;

    // Save answer
    const newAnswers = [
      ...answers.filter((a) => a.questionId !== currentQuestion.id),
      { questionId: currentQuestion.id, value: currentAnswer ?? "" },
    ];
    setAnswers(newAnswers);

    if (isLastQuestion) {
      onSubmit(newAnswers);
    } else {
      setCurrentIndex(currentIndex + 1);
      setCurrentAnswer(null);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      // Restore previous answer
      const prevAnswer = answers.find((a) => a.questionId === questions[currentIndex - 1].id);
      setCurrentAnswer(prevAnswer?.value ?? null);
    }
  };

  if (!currentQuestion) {
    return (
      <Card>
        <CardContent className="text-center py-8">
          <p className="font-body text-gray-500">No questions available.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      <Card>
        {/* Progress Header */}
        <div className="p-4 border-b-2 border-gray-300">
          <div className="flex justify-between items-center mb-2">
            <span className="font-pixel text-xs text-gray-500 uppercase">
              {CATEGORY_ICONS[currentQuestion.category]} {CATEGORY_LABELS[currentQuestion.category]}
            </span>
            <span className="font-pixel text-xs text-gray-500">
              {currentIndex + 1} / {questions.length}
            </span>
          </div>
          <Progress value={progress} />
        </div>

        <CardContent className="py-6">
          {/* Question */}
          <h2 className="font-body text-lg text-gray-600 mb-6">
            {currentQuestion.questionText}
          </h2>

          {/* Answer Input */}
          <div className="space-y-4">
            {/* Yes/No */}
            {currentQuestion.type === "yes_no" && (
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setCurrentAnswer(true)}
                  className={`
                    flex-1 py-4 border-4 border-gray-600 font-pixel text-lg
                    transition-all
                    ${currentAnswer === true
                      ? "bg-mint-300 transform -translate-y-1"
                      : "bg-cream-100 hover:bg-cream-200"
                    }
                  `}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentAnswer(false)}
                  className={`
                    flex-1 py-4 border-4 border-gray-600 font-pixel text-lg
                    transition-all
                    ${currentAnswer === false
                      ? "bg-pink-300 transform -translate-y-1"
                      : "bg-cream-100 hover:bg-cream-200"
                    }
                  `}
                >
                  No
                </button>
              </div>
            )}

            {/* Rating */}
            {currentQuestion.type === "rating" && (
              <div className="flex justify-between gap-2">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button
                    key={rating}
                    type="button"
                    onClick={() => setCurrentAnswer(rating)}
                    className={`
                      flex-1 aspect-square border-4 border-gray-600 font-pixel text-xl
                      transition-all max-w-[60px]
                      ${currentAnswer === rating
                        ? "bg-pink-300 transform -translate-y-1"
                        : "bg-cream-100 hover:bg-cream-200"
                      }
                    `}
                  >
                    {rating}
                  </button>
                ))}
              </div>
            )}

            {/* Text */}
            {currentQuestion.type === "text" && (
              <Textarea
                placeholder="Type your answer here..."
                value={(currentAnswer as string) || ""}
                onChange={(e) => setCurrentAnswer(e.target.value)}
                rows={4}
              />
            )}

            {/* Attachment */}
            {currentQuestion.type === "attachment" && (
              <div className="border-4 border-dashed border-gray-400 p-8 text-center">
                <Input
                  type="file"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setCurrentAnswer(file.name);
                    }
                  }}
                  className="border-none shadow-none"
                />
                <p className="font-body text-sm text-gray-500 mt-2">
                  Upload a file (optional)
                </p>
              </div>
            )}
          </div>
        </CardContent>

        {/* Navigation */}
        <div className="p-4 border-t-2 border-gray-300 flex justify-between">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={currentIndex === 0}
          >
            Back
          </Button>
          <Button
            onClick={handleNext}
            disabled={currentAnswer === null && currentQuestion.type !== "text" && currentQuestion.type !== "attachment"}
          >
            {isLastQuestion ? "Submit" : "Next"}
          </Button>
        </div>
      </Card>

      {/* Pet reminder */}
      <p className="font-body text-sm text-gray-400 text-center mt-4">
        Applying to adopt {petName}
      </p>
    </div>
  );
}
