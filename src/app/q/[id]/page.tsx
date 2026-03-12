"use client";

import { useState, use } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Button,
  Input,
  RadioGroup,
} from "@/components/ui";
import { QuestionnaireRenderer, QuestionnaireAnswer, Question } from "@/components/questionnaire";

// Mock questionnaire data
const mockQuestionnaire = {
  id: "q1",
  pet: {
    name: "Luna",
    species: "cat" as "dog" | "cat" | "other",
  },
  questions: [
    {
      id: "1",
      category: "housing" as const,
      questionText: "Do you own your home?",
      type: "yes_no" as const,
      preferredAnswer: true,
      weight: "normal" as const,
      order: 0,
    },
    {
      id: "2",
      category: "housing" as const,
      questionText: "Does your landlord allow pets?",
      type: "yes_no" as const,
      preferredAnswer: true,
      weight: "hard_requirement" as const,
      order: 1,
    },
    {
      id: "3",
      category: "family" as const,
      questionText: "Do all family members agree to adopt?",
      type: "yes_no" as const,
      preferredAnswer: true,
      weight: "hard_requirement" as const,
      order: 2,
    },
    {
      id: "4",
      category: "experience" as const,
      questionText: "How many years of pet ownership experience do you have? (1=none, 5=10+ years)",
      type: "rating" as const,
      direction: "higher" as const,
      weight: "important" as const,
      order: 3,
    },
    {
      id: "5",
      category: "time" as const,
      questionText: "How many hours per day can you spend with your pet? (1=<1hr, 5=8+ hrs)",
      type: "rating" as const,
      direction: "higher" as const,
      weight: "important" as const,
      order: 4,
    },
    {
      id: "6",
      category: "commitment" as const,
      questionText: "Why do you want to adopt this pet?",
      type: "text" as const,
      weight: "normal" as const,
      order: 5,
    },
  ] as Question[],
};

type Step = "contact" | "questions" | "submitted";

export default function PublicQuestionnairePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [step, setStep] = useState<Step>("contact");
  const [contactType, setContactType] = useState("email");
  const [contactValue, setContactValue] = useState("");

  const questionnaire = mockQuestionnaire;

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactValue) {
      setStep("questions");
    }
  };

  const handleQuestionnaireSubmit = (answers: QuestionnaireAnswer[]) => {
    // Submit questionnaire
    console.log("Submitting:", {
      questionnaireId: id,
      contactType,
      contactValue,
      answers,
    });
    setStep("submitted");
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
    <div className="min-h-screen bg-cream-100 py-8 px-4">
      <QuestionnaireRenderer
        questions={questionnaire.questions}
        onSubmit={handleQuestionnaireSubmit}
        petName={questionnaire.pet.name}
      />
    </div>
  );
}
