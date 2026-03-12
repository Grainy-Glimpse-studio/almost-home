"use client";

import { useState } from "react";
import { Button, Card, CardContent, CardHeader, CardTitle, Badge } from "@/components/ui";
import { QuestionCard } from "./question-card";
import {
  Question,
  QuestionCategory,
  TemplateQuestion,
  CATEGORY_LABELS,
  CATEGORY_ICONS,
} from "./types";
import { TEMPLATES_BY_CATEGORY } from "./templates";

interface QuestionnaireBuilderProps {
  initialQuestions?: Question[];
  onSave?: (questions: Question[]) => void;
}

function generateId() {
  return Math.random().toString(36).substring(2, 9);
}

function createQuestionFromTemplate(template: TemplateQuestion, order: number): Question {
  return {
    id: generateId(),
    category: template.category,
    questionText: template.questionText,
    type: template.type,
    preferredAnswer: template.suggestedPreferredAnswer,
    direction: template.suggestedDirection,
    weight: template.suggestedWeight,
    order,
  };
}

export function QuestionnaireBuilder({ initialQuestions = [], onSave }: QuestionnaireBuilderProps) {
  const [questions, setQuestions] = useState<Question[]>(initialQuestions);
  const [activeCategory, setActiveCategory] = useState<QuestionCategory | null>(null);

  const addQuestion = (template: TemplateQuestion) => {
    const newQuestion = createQuestionFromTemplate(template, questions.length);
    setQuestions([...questions, newQuestion]);
  };

  const addBlankQuestion = (category: QuestionCategory) => {
    const newQuestion: Question = {
      id: generateId(),
      category,
      questionText: "",
      type: "yes_no",
      preferredAnswer: true,
      weight: "normal",
      order: questions.length,
    };
    setQuestions([...questions, newQuestion]);
  };

  const updateQuestion = (index: number, updated: Question) => {
    const newQuestions = [...questions];
    newQuestions[index] = updated;
    setQuestions(newQuestions);
  };

  const deleteQuestion = (index: number) => {
    const newQuestions = questions.filter((_, i) => i !== index);
    // Update order
    newQuestions.forEach((q, i) => (q.order = i));
    setQuestions(newQuestions);
  };

  const moveQuestion = (index: number, direction: "up" | "down") => {
    if (direction === "up" && index === 0) return;
    if (direction === "down" && index === questions.length - 1) return;

    const newQuestions = [...questions];
    const swapIndex = direction === "up" ? index - 1 : index + 1;
    [newQuestions[index], newQuestions[swapIndex]] = [newQuestions[swapIndex], newQuestions[index]];
    // Update order
    newQuestions.forEach((q, i) => (q.order = i));
    setQuestions(newQuestions);
  };

  const handleSave = () => {
    onSave?.(questions);
  };

  const categories = Object.keys(CATEGORY_LABELS) as QuestionCategory[];

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Template Sidebar */}
      <div className="lg:w-80 flex-shrink-0">
        <Card>
          <CardHeader>
            <CardTitle>Add Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-body text-sm text-gray-500 mb-4">
              Click a category to see template questions, or add your own.
            </p>

            {/* Category Buttons */}
            <div className="flex flex-wrap gap-2 mb-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(activeCategory === cat ? null : cat)}
                  className={`
                    px-3 py-2 border-2 border-gray-600 font-pixel text-xs
                    transition-colors cursor-pointer
                    ${activeCategory === cat ? "bg-pink-300" : "bg-cream-100 hover:bg-cream-200"}
                  `}
                >
                  {CATEGORY_ICONS[cat]} {CATEGORY_LABELS[cat]}
                </button>
              ))}
            </div>

            {/* Template Questions */}
            {activeCategory && (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-pixel text-xs text-gray-600">
                    {CATEGORY_ICONS[activeCategory]} {CATEGORY_LABELS[activeCategory]}
                  </span>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => addBlankQuestion(activeCategory)}
                  >
                    + Custom
                  </Button>
                </div>

                {TEMPLATES_BY_CATEGORY[activeCategory]?.map((template, idx) => (
                  <button
                    key={idx}
                    onClick={() => addQuestion(template)}
                    className="w-full text-left p-3 bg-cream-200 border-2 border-gray-400 hover:border-gray-600 hover:bg-cream-300 transition-colors cursor-pointer"
                  >
                    <p className="font-body text-sm text-gray-600 mb-1">
                      {template.questionText}
                    </p>
                    <div className="flex gap-1">
                      <Badge variant={template.suggestedWeight === "hard_requirement" ? "error" : template.suggestedWeight === "important" ? "warning" : "default"}>
                        {template.suggestedWeight}
                      </Badge>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {!activeCategory && (
              <p className="font-body text-sm text-gray-400 text-center py-8">
                Select a category above to see template questions
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Questions List */}
      <div className="flex-1">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-pixel text-lg text-gray-600">
            Your Questions ({questions.length})
          </h2>
          <Button onClick={handleSave} disabled={questions.length === 0}>
            Save Questionnaire
          </Button>
        </div>

        {questions.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <div className="text-4xl mb-4">📋</div>
              <p className="font-body text-gray-500">
                No questions yet. Add questions from the templates on the left.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {questions.map((question, index) => (
              <QuestionCard
                key={question.id}
                question={question}
                index={index}
                onUpdate={(updated) => updateQuestion(index, updated)}
                onDelete={() => deleteQuestion(index)}
                onMoveUp={() => moveQuestion(index, "up")}
                onMoveDown={() => moveQuestion(index, "down")}
                isFirst={index === 0}
                isLast={index === questions.length - 1}
              />
            ))}
          </div>
        )}

        {/* Summary */}
        {questions.length > 0 && (
          <Card className="mt-6">
            <CardContent>
              <h3 className="font-pixel text-sm text-gray-600 mb-3">Summary</h3>
              <div className="flex flex-wrap gap-4">
                {categories.map((cat) => {
                  const count = questions.filter((q) => q.category === cat).length;
                  if (count === 0) return null;
                  return (
                    <div key={cat} className="flex items-center gap-2">
                      <span>{CATEGORY_ICONS[cat]}</span>
                      <span className="font-body text-sm text-gray-600">
                        {CATEGORY_LABELS[cat]}: {count}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-3 pt-3 border-t-2 border-gray-300">
                <div className="flex gap-4 text-sm font-body text-gray-500">
                  <span>Hard requirements: {questions.filter((q) => q.weight === "hard_requirement").length}</span>
                  <span>Important: {questions.filter((q) => q.weight === "important").length}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
