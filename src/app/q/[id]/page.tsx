"use client";

import { useState, use } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Button,
  Input,
  Textarea,
  RadioGroup,
  Progress,
} from "@/components/ui";

// Mock questionnaire data
const mockQuestionnaire = {
  id: "q1",
  pet: {
    name: "Luna",
    species: "cat",
  },
  questions: [
    {
      id: "1",
      category: "housing",
      questionText: "Do you live in a house or apartment?",
      type: "yes_no" as const,
      preferredAnswer: true,
      weight: "normal" as const,
    },
    {
      id: "2",
      category: "housing",
      questionText: "Do you have a secure outdoor space?",
      type: "yes_no" as const,
      preferredAnswer: false,
      weight: "normal" as const,
    },
    {
      id: "3",
      category: "experience",
      questionText: "Rate your experience with cats (1-5)",
      type: "rating" as const,
      direction: "higher" as const,
      weight: "important" as const,
    },
    {
      id: "4",
      category: "commitment",
      questionText: "Why do you want to adopt this pet?",
      type: "text" as const,
      weight: "normal" as const,
    },
  ],
};

type Answer = {
  questionId: string;
  value: boolean | number | string;
};

export default function PublicQuestionnairePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [step, setStep] = useState<"contact" | "questions" | "submitted">("contact");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [contactType, setContactType] = useState("email");
  const [contactValue, setContactValue] = useState("");
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState<boolean | number | string | null>(null);

  const questionnaire = mockQuestionnaire;
  const question = questionnaire.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questionnaire.questions.length) * 100;

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactValue) {
      setStep("questions");
    }
  };

  const handleAnswerSubmit = () => {
    if (currentAnswer === null) return;

    const newAnswers = [
      ...answers,
      { questionId: question.id, value: currentAnswer },
    ];
    setAnswers(newAnswers);
    setCurrentAnswer(null);

    if (currentQuestion < questionnaire.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Submit questionnaire
      console.log("Submitting:", {
        questionnaireId: id,
        contactType,
        contactValue,
        answers: newAnswers,
      });
      setStep("submitted");
    }
  };

  // Contact info step
  if (step === "contact") {
    return (
      <div className="min-h-screen bg-cream-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <div className="text-center mb-4">
              <span className="text-6xl">
                {questionnaire.pet.species === "dog" ? "🐕" : "🐈"}
              </span>
            </div>
            <CardTitle className="text-center">
              Apply to Adopt {questionnaire.pet.name}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-body text-gray-500 text-center mb-6">
              Please provide your contact information so the rescuer can reach you.
            </p>

            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div>
                <span className="font-pixel text-sm text-gray-600 uppercase block mb-2">
                  Contact Method
                </span>
                <RadioGroup
                  name="contactType"
                  value={contactType}
                  onChange={setContactType}
                  direction="horizontal"
                  options={[
                    { value: "email", label: "Email" },
                    { value: "phone", label: "Phone" },
                    { value: "wechat", label: "WeChat" },
                  ]}
                />
              </div>

              <Input
                label={contactType === "email" ? "Email Address" : contactType === "phone" ? "Phone Number" : "WeChat ID"}
                placeholder={
                  contactType === "email"
                    ? "your@email.com"
                    : contactType === "phone"
                    ? "+1 234 567 8900"
                    : "your_wechat_id"
                }
                value={contactValue}
                onChange={(e) => setContactValue(e.target.value)}
                required
              />

              <Button type="submit" className="w-full">
                Start Questionnaire
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Submitted step
  if (step === "submitted") {
    return (
      <div className="min-h-screen bg-cream-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center">
          <CardContent className="py-8">
            <div className="text-6xl mb-4 animate-pixel-bounce">🎉</div>
            <h2 className="font-pixel text-2xl text-gray-600 mb-4">
              Application Submitted!
            </h2>
            <p className="font-body text-gray-500 mb-6">
              Thank you for your interest in adopting {questionnaire.pet.name}.
              The rescuer will review your application and contact you soon.
            </p>
            <Button variant="secondary" onClick={() => window.close()}>
              Close
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Questions step
  return (
    <div className="min-h-screen bg-cream-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex justify-between items-center mb-2">
            <span className="font-pixel text-xs text-gray-400 uppercase">
              {question.category}
            </span>
            <span className="font-pixel text-xs text-gray-400">
              {currentQuestion + 1} / {questionnaire.questions.length}
            </span>
          </div>
          <Progress value={progress} className="mb-4" />
          <CardTitle className="text-lg">{question.questionText}</CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Yes/No Question */}
          {question.type === "yes_no" && (
            <RadioGroup
              name="answer"
              value={currentAnswer === true ? "yes" : currentAnswer === false ? "no" : ""}
              onChange={(val) => setCurrentAnswer(val === "yes")}
              options={[
                { value: "yes", label: "Yes" },
                { value: "no", label: "No" },
              ]}
            />
          )}

          {/* Rating Question */}
          {question.type === "rating" && (
            <div className="flex justify-between gap-2">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => setCurrentAnswer(rating)}
                  className={`
                    w-12 h-12 border-4 border-gray-600 font-pixel text-lg
                    transition-all
                    ${currentAnswer === rating
                      ? "bg-pink-300 transform -translate-y-1"
                      : "bg-white hover:bg-pink-100"
                    }
                  `}
                >
                  {rating}
                </button>
              ))}
            </div>
          )}

          {/* Text Question */}
          {question.type === "text" && (
            <Textarea
              placeholder="Your answer..."
              value={(currentAnswer as string) || ""}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              rows={4}
            />
          )}

          <Button
            onClick={handleAnswerSubmit}
            disabled={currentAnswer === null}
            className="w-full"
          >
            {currentQuestion < questionnaire.questions.length - 1 ? "Next" : "Submit"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
