// Question Categories
export type QuestionCategory =
  | "housing"
  | "family"
  | "experience"
  | "time"
  | "financial"
  | "commitment";

export const CATEGORY_LABELS: Record<QuestionCategory, string> = {
  housing: "Housing",
  family: "Family",
  experience: "Experience",
  time: "Time",
  financial: "Financial",
  commitment: "Commitment",
};

export const CATEGORY_ICONS: Record<QuestionCategory, string> = {
  housing: "🏠",
  family: "👨‍👩‍👧",
  experience: "⭐",
  time: "⏰",
  financial: "💰",
  commitment: "💖",
};

// Question Types
export type QuestionType = "yes_no" | "rating" | "text" | "attachment";

export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  yes_no: "Yes / No",
  rating: "Rating (1-5)",
  text: "Text Answer",
  attachment: "File Upload",
};

// Weight Types
export type Weight = "normal" | "important" | "hard_requirement";

export const WEIGHT_LABELS: Record<Weight, string> = {
  normal: "Normal",
  important: "Important",
  hard_requirement: "Hard Requirement",
};

export const WEIGHT_DESCRIPTIONS: Record<Weight, string> = {
  normal: "+1 point if correct",
  important: "+2 points if correct, -1 if wrong",
  hard_requirement: "Must match or auto-reject",
};

// Question Definition
export interface Question {
  id: string;
  category: QuestionCategory;
  questionText: string;
  type: QuestionType;
  preferredAnswer?: boolean; // For yes_no
  direction?: "higher" | "lower"; // For rating
  weight: Weight;
  order: number;
}

// Template Question (for presets)
export interface TemplateQuestion {
  category: QuestionCategory;
  questionText: string;
  type: QuestionType;
  suggestedPreferredAnswer?: boolean;
  suggestedDirection?: "higher" | "lower";
  suggestedWeight: Weight;
}
