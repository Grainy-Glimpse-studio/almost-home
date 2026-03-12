"use client";

import { useState } from "react";
import { Button, Input, Select, Badge } from "@/components/ui";
import {
  Question,
  QuestionType,
  QuestionCategory,
  Weight,
  CATEGORY_LABELS,
  CATEGORY_ICONS,
  QUESTION_TYPE_LABELS,
  WEIGHT_LABELS,
} from "./types";

interface QuestionCardProps {
  question: Question;
  index: number;
  onUpdate: (question: Question) => void;
  onDelete: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  isFirst: boolean;
  isLast: boolean;
}

export function QuestionCard({
  question,
  index,
  onUpdate,
  onDelete,
  onMoveUp,
  onMoveDown,
  isFirst,
  isLast,
}: QuestionCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const categoryOptions = Object.entries(CATEGORY_LABELS).map(([value, label]) => ({
    value,
    label: `${CATEGORY_ICONS[value as QuestionCategory]} ${label}`,
  }));

  const typeOptions = Object.entries(QUESTION_TYPE_LABELS).map(([value, label]) => ({
    value,
    label,
  }));

  const weightOptions = Object.entries(WEIGHT_LABELS).map(([value, label]) => ({
    value,
    label,
  }));

  return (
    <div className="pixel-card">
      {/* Header */}
      <div className="flex items-start gap-4">
        {/* Question Number */}
        <div className="w-8 h-8 bg-pink-200 border-2 border-gray-600 flex items-center justify-center font-pixel text-sm flex-shrink-0">
          {index + 1}
        </div>

        {/* Question Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <Badge>{CATEGORY_ICONS[question.category]} {CATEGORY_LABELS[question.category]}</Badge>
            <Badge variant="info">{QUESTION_TYPE_LABELS[question.type]}</Badge>
            {question.weight === "hard_requirement" && (
              <Badge variant="error">Required</Badge>
            )}
            {question.weight === "important" && (
              <Badge variant="warning">Important</Badge>
            )}
          </div>

          {isExpanded ? (
            <Input
              value={question.questionText}
              onChange={(e) => onUpdate({ ...question, questionText: e.target.value })}
              placeholder="Enter your question..."
              className="mb-3"
            />
          ) : (
            <p className="font-body text-gray-600 mb-2">{question.questionText}</p>
          )}

          {/* Expanded Settings */}
          {isExpanded && (
            <div className="space-y-4 mt-4 p-4 bg-cream-200 border-2 border-gray-400">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Select
                  label="Category"
                  options={categoryOptions}
                  value={question.category}
                  onChange={(e) => onUpdate({ ...question, category: e.target.value as QuestionCategory })}
                />
                <Select
                  label="Type"
                  options={typeOptions}
                  value={question.type}
                  onChange={(e) => onUpdate({ ...question, type: e.target.value as QuestionType })}
                />
                <Select
                  label="Weight"
                  options={weightOptions}
                  value={question.weight}
                  onChange={(e) => onUpdate({ ...question, weight: e.target.value as Weight })}
                />
              </div>

              {/* Type-specific settings */}
              {question.type === "yes_no" && (
                <div className="flex items-center gap-4">
                  <span className="font-pixel text-xs text-gray-600 uppercase">Preferred Answer:</span>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name={`preferred-${question.id}`}
                      checked={question.preferredAnswer === true}
                      onChange={() => onUpdate({ ...question, preferredAnswer: true })}
                      className="w-4 h-4"
                    />
                    <span className="font-body">Yes</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name={`preferred-${question.id}`}
                      checked={question.preferredAnswer === false}
                      onChange={() => onUpdate({ ...question, preferredAnswer: false })}
                      className="w-4 h-4"
                    />
                    <span className="font-body">No</span>
                  </label>
                </div>
              )}

              {question.type === "rating" && (
                <div className="flex items-center gap-4">
                  <span className="font-pixel text-xs text-gray-600 uppercase">Better Score:</span>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name={`direction-${question.id}`}
                      checked={question.direction === "higher"}
                      onChange={() => onUpdate({ ...question, direction: "higher" })}
                      className="w-4 h-4"
                    />
                    <span className="font-body">Higher (5 is best)</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name={`direction-${question.id}`}
                      checked={question.direction === "lower"}
                      onChange={() => onUpdate({ ...question, direction: "lower" })}
                      className="w-4 h-4"
                    />
                    <span className="font-body">Lower (1 is best)</span>
                  </label>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-1 flex-shrink-0">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            title={isExpanded ? "Collapse" : "Expand"}
          >
            {isExpanded ? "▲" : "▼"}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onMoveUp}
            disabled={isFirst}
            title="Move Up"
          >
            ↑
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onMoveDown}
            disabled={isLast}
            title="Move Down"
          >
            ↓
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onDelete}
            title="Delete"
            className="text-error"
          >
            ✕
          </Button>
        </div>
      </div>
    </div>
  );
}
