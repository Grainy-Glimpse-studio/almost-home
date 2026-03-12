"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui";
import { QuestionnaireBuilder, Question } from "@/components/questionnaire";

export default function QuestionnaireDemoPage() {
  const [savedQuestions, setSavedQuestions] = useState<Question[] | null>(null);

  const handleSave = (questions: Question[]) => {
    setSavedQuestions(questions);
    console.log("Saved questions:", questions);
    alert(`Saved ${questions.length} questions! (Check console for data)`);
  };

  return (
    <div className="min-h-screen bg-cream-100">
      {/* Header */}
      <header className="p-4 border-b-4 border-gray-600 flex justify-between items-center">
        <Link href="/" className="font-pixel text-xl text-gray-600 hover:text-pink-400">
          Almost Home
        </Link>
        <div className="flex items-center gap-4">
          <span className="font-body text-sm text-gray-500">Demo: Questionnaire Builder</span>
          <Link href="/demo">
            <Button variant="ghost" size="sm">All Demos</Button>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="p-6 max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="font-pixel text-2xl text-gray-600 mb-2">
            Questionnaire Builder
          </h1>
          <p className="font-body text-gray-500">
            Create custom questionnaires to evaluate potential adopters.
            Add questions from templates or create your own.
          </p>
        </div>

        <QuestionnaireBuilder onSave={handleSave} />

        {/* Debug Output */}
        {savedQuestions && (
          <div className="mt-8 p-4 bg-gray-100 border-2 border-gray-400 overflow-auto">
            <h3 className="font-pixel text-sm text-gray-600 mb-2">Saved Data (Debug)</h3>
            <pre className="font-mono text-xs text-gray-600">
              {JSON.stringify(savedQuestions, null, 2)}
            </pre>
          </div>
        )}
      </main>
    </div>
  );
}
