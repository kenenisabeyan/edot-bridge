export type { Course, Lesson } from "@/lib/mock-data/courses";
export type { Job } from "@/lib/mock-data/jobs";
export type { Assessment, Question } from "@/lib/mock-data/assessments";
export type { Certificate } from "@/lib/mock-data/certificates";
export type { User } from "@/lib/mock-data/users";

export type TranslationLanguage = "om" | "am" | "sw" | "so" | "en";

export interface QuizReviewItem {
  question: string;
  chosen: string;
  correct: string;
  isCorrect: boolean;
}

export interface QuestionOptionPayload {
  text: string;
  isCorrect: boolean;
}
