/**
 * Scoring Logic for Almost Home Questionnaires
 *
 * This module handles the automated scoring of adoption applications.
 */

// Question Categories
export type QuestionCategory =
  | "housing"
  | "family"
  | "experience"
  | "time"
  | "financial"
  | "commitment";

// Question Types
export type QuestionType = "yes_no" | "rating" | "text" | "attachment";

// Weight Types
export type Weight = "normal" | "important" | "hard_requirement";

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

// Answer
export interface Answer {
  questionId: string;
  value: boolean | number | string;
}

// Scoring Result
export interface ScoreResult {
  score: number;
  hardFail: boolean;
  failReason?: string;
}

// Category Score
export interface CategoryScore {
  category: QuestionCategory;
  score: number;
  maxScore: number;
  percentage: number;
}

// Full Application Score
export interface ApplicationScore {
  totalScore: number;
  maxScore: number;
  percentage: number;
  categoryScores: CategoryScore[];
  hardRequirementsMet: boolean;
  hardFailReasons: string[];
}

// Weight scoring values
const WEIGHTS = {
  normal: { correct: 1, wrong: 0 },
  important: { correct: 2, wrong: -1 },
  hard_requirement: { correct: 0, wrong: 0 }, // Hard requirements don't add points
};

/**
 * Score a Yes/No question
 */
export function scoreYesNo(
  answer: boolean,
  preferredAnswer: boolean,
  weight: Weight,
  questionText: string
): ScoreResult {
  const isCorrect = answer === preferredAnswer;

  if (weight === "hard_requirement" && !isCorrect) {
    return {
      score: 0,
      hardFail: true,
      failReason: questionText,
    };
  }

  return {
    score: isCorrect ? WEIGHTS[weight].correct : WEIGHTS[weight].wrong,
    hardFail: false,
  };
}

/**
 * Score a Rating question (1-5)
 */
export function scoreRating(
  answer: number,
  direction: "higher" | "lower",
  weight: Weight
): ScoreResult {
  // Normalize to 0-1 scale
  const normalized =
    direction === "higher" ? (answer - 1) / 4 : (5 - answer) / 4;

  // Apply weight multiplier
  const multiplier = weight === "important" ? 2 : 1;

  return {
    score: normalized * multiplier,
    hardFail: false,
  };
}

/**
 * Calculate the maximum possible score for a question
 */
export function getMaxScore(question: Question): number {
  if (question.type === "text" || question.type === "attachment") {
    return 0; // Text and attachment questions don't contribute to score
  }

  if (question.type === "rating") {
    return question.weight === "important" ? 2 : 1;
  }

  // yes_no
  return question.weight === "hard_requirement"
    ? 0
    : WEIGHTS[question.weight].correct;
}

/**
 * Score a single question
 */
export function scoreQuestion(
  question: Question,
  answer: Answer
): ScoreResult {
  if (question.type === "text" || question.type === "attachment") {
    // Text and attachment questions don't have automated scoring
    return { score: 0, hardFail: false };
  }

  if (question.type === "yes_no") {
    if (typeof answer.value !== "boolean") {
      return { score: 0, hardFail: false };
    }
    return scoreYesNo(
      answer.value,
      question.preferredAnswer ?? true,
      question.weight,
      question.questionText
    );
  }

  if (question.type === "rating") {
    if (typeof answer.value !== "number") {
      return { score: 0, hardFail: false };
    }
    return scoreRating(
      answer.value,
      question.direction ?? "higher",
      question.weight
    );
  }

  return { score: 0, hardFail: false };
}

/**
 * Calculate the full application score
 */
export function calculateApplicationScore(
  questions: Question[],
  answers: Answer[]
): ApplicationScore {
  const answerMap = new Map(answers.map((a) => [a.questionId, a]));
  const categoryScores = new Map<
    QuestionCategory,
    { score: number; maxScore: number }
  >();
  const hardFailReasons: string[] = [];

  let totalScore = 0;
  let maxScore = 0;

  for (const question of questions) {
    const answer = answerMap.get(question.id);
    if (!answer) continue;

    const result = scoreQuestion(question, answer);
    const questionMaxScore = getMaxScore(question);

    // Update totals
    totalScore += result.score;
    maxScore += questionMaxScore;

    // Update category scores
    const existing = categoryScores.get(question.category) || {
      score: 0,
      maxScore: 0,
    };
    categoryScores.set(question.category, {
      score: existing.score + result.score,
      maxScore: existing.maxScore + questionMaxScore,
    });

    // Track hard failures
    if (result.hardFail && result.failReason) {
      hardFailReasons.push(result.failReason);
    }
  }

  // Convert category scores to array
  const categoryScoreArray: CategoryScore[] = Array.from(
    categoryScores.entries()
  ).map(([category, { score, maxScore }]) => ({
    category,
    score,
    maxScore,
    percentage: maxScore > 0 ? Math.round((score / maxScore) * 100) : 0,
  }));

  return {
    totalScore,
    maxScore,
    percentage: maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0,
    categoryScores: categoryScoreArray,
    hardRequirementsMet: hardFailReasons.length === 0,
    hardFailReasons,
  };
}

/**
 * Pet special requirements that create automatic hard-fail conditions
 */
export interface PetRequirements {
  needsYard?: boolean;
  needsQuietEnvironment?: boolean;
  noYoungChildren?: boolean;
  noOtherPets?: boolean;
  needsOtherPets?: boolean;
  needsExperiencedOwner?: boolean;
}

/**
 * Applicant info extracted from questionnaire answers
 */
export interface ApplicantInfo {
  hasYard?: boolean;
  hasQuietHome?: boolean;
  hasYoungChildren?: boolean;
  hasOtherPets?: boolean;
  hasExperience?: boolean;
}

/**
 * Check if applicant meets pet's special requirements
 */
export function checkPetRequirements(
  requirements: PetRequirements,
  applicantInfo: ApplicantInfo
): { met: boolean; failReasons: string[] } {
  const failReasons: string[] = [];

  if (requirements.needsYard && !applicantInfo.hasYard) {
    failReasons.push("Pet needs a yard");
  }

  if (requirements.needsQuietEnvironment && !applicantInfo.hasQuietHome) {
    failReasons.push("Pet needs a quiet environment");
  }

  if (requirements.noYoungChildren && applicantInfo.hasYoungChildren) {
    failReasons.push("Pet cannot live with young children");
  }

  if (requirements.noOtherPets && applicantInfo.hasOtherPets) {
    failReasons.push("Pet must be the only pet");
  }

  if (requirements.needsOtherPets && !applicantInfo.hasOtherPets) {
    failReasons.push("Pet needs companionship from other pets");
  }

  if (requirements.needsExperiencedOwner && !applicantInfo.hasExperience) {
    failReasons.push("Pet needs an experienced owner");
  }

  return {
    met: failReasons.length === 0,
    failReasons,
  };
}
