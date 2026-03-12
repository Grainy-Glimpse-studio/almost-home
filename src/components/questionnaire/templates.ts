import { TemplateQuestion } from "./types";

export const TEMPLATE_QUESTIONS: TemplateQuestion[] = [
  // Housing
  {
    category: "housing",
    questionText: "Do you own or rent your home?",
    type: "yes_no",
    suggestedPreferredAnswer: true,
    suggestedWeight: "normal",
  },
  {
    category: "housing",
    questionText: "Does your landlord allow pets?",
    type: "yes_no",
    suggestedPreferredAnswer: true,
    suggestedWeight: "hard_requirement",
  },
  {
    category: "housing",
    questionText: "Do you have a secure yard or outdoor space?",
    type: "yes_no",
    suggestedPreferredAnswer: true,
    suggestedWeight: "normal",
  },
  {
    category: "housing",
    questionText: "How stable is your living situation? (1=moving soon, 5=very stable)",
    type: "rating",
    suggestedDirection: "higher",
    suggestedWeight: "important",
  },

  // Family
  {
    category: "family",
    questionText: "Do all family members agree to adopt this pet?",
    type: "yes_no",
    suggestedPreferredAnswer: true,
    suggestedWeight: "hard_requirement",
  },
  {
    category: "family",
    questionText: "Do you have children under 10 years old?",
    type: "yes_no",
    suggestedPreferredAnswer: false,
    suggestedWeight: "normal",
  },
  {
    category: "family",
    questionText: "Do you have other pets at home?",
    type: "yes_no",
    suggestedWeight: "normal",
  },
  {
    category: "family",
    questionText: "Does anyone in your household have pet allergies?",
    type: "yes_no",
    suggestedPreferredAnswer: false,
    suggestedWeight: "hard_requirement",
  },

  // Experience
  {
    category: "experience",
    questionText: "How many years of pet ownership experience do you have? (1=none, 5=10+ years)",
    type: "rating",
    suggestedDirection: "higher",
    suggestedWeight: "normal",
  },
  {
    category: "experience",
    questionText: "Have you owned this type of pet before?",
    type: "yes_no",
    suggestedPreferredAnswer: true,
    suggestedWeight: "normal",
  },
  {
    category: "experience",
    questionText: "How familiar are you with this breed? (1=not at all, 5=very familiar)",
    type: "rating",
    suggestedDirection: "higher",
    suggestedWeight: "normal",
  },
  {
    category: "experience",
    questionText: "What happened to your previous pets?",
    type: "text",
    suggestedWeight: "normal",
  },

  // Time
  {
    category: "time",
    questionText: "How many hours per day can you spend with your pet? (1=<1hr, 5=8+ hrs)",
    type: "rating",
    suggestedDirection: "higher",
    suggestedWeight: "important",
  },
  {
    category: "time",
    questionText: "Do you work from home?",
    type: "yes_no",
    suggestedPreferredAnswer: true,
    suggestedWeight: "normal",
  },
  {
    category: "time",
    questionText: "How often do you travel? (1=weekly, 5=rarely)",
    type: "rating",
    suggestedDirection: "higher",
    suggestedWeight: "normal",
  },
  {
    category: "time",
    questionText: "Who will care for the pet when you're away?",
    type: "text",
    suggestedWeight: "normal",
  },

  // Financial
  {
    category: "financial",
    questionText: "Do you have stable income to support a pet?",
    type: "yes_no",
    suggestedPreferredAnswer: true,
    suggestedWeight: "hard_requirement",
  },
  {
    category: "financial",
    questionText: "Are you prepared to pay for unexpected vet bills?",
    type: "yes_no",
    suggestedPreferredAnswer: true,
    suggestedWeight: "important",
  },
  {
    category: "financial",
    questionText: "How much can you budget monthly for pet care? (1=<$50, 5=$200+)",
    type: "rating",
    suggestedDirection: "higher",
    suggestedWeight: "normal",
  },

  // Commitment
  {
    category: "commitment",
    questionText: "Are you willing to sign an adoption agreement?",
    type: "yes_no",
    suggestedPreferredAnswer: true,
    suggestedWeight: "hard_requirement",
  },
  {
    category: "commitment",
    questionText: "Are you open to follow-up visits?",
    type: "yes_no",
    suggestedPreferredAnswer: true,
    suggestedWeight: "important",
  },
  {
    category: "commitment",
    questionText: "What would you do if you could no longer keep the pet?",
    type: "text",
    suggestedWeight: "normal",
  },
  {
    category: "commitment",
    questionText: "Why do you want to adopt this pet?",
    type: "text",
    suggestedWeight: "normal",
  },
];

// Group templates by category
export const TEMPLATES_BY_CATEGORY = TEMPLATE_QUESTIONS.reduce((acc, q) => {
  if (!acc[q.category]) {
    acc[q.category] = [];
  }
  acc[q.category].push(q);
  return acc;
}, {} as Record<string, TemplateQuestion[]>);
