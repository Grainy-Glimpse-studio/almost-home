// Re-export database types
export type {
  Profile,
  Pet,
  Questionnaire,
  Application,
  Like,
  Match,
} from "@/lib/supabase/types";

// Re-export scoring types
export type {
  QuestionCategory,
  QuestionType,
  Weight,
  Question,
  Answer,
  ScoreResult,
  CategoryScore,
  ApplicationScore,
  PetRequirements,
  ApplicantInfo,
} from "@/lib/scoring";

// Pet species
export type Species = "dog" | "cat" | "other";

// Pet age
export type PetAge = "puppy" | "young" | "adult" | "senior";

// Pet gender
export type PetGender = "male" | "female" | "unknown";

// Pet status
export type PetStatus = "available" | "pending" | "adopted";

// Application status
export type ApplicationStatus = "pending" | "matched" | "rejected";

// Contact type
export type ContactType = "email" | "phone" | "wechat";

// User type
export type UserType = "adopter" | "rescuer";
