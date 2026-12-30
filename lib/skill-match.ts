import { mockCourses } from "@/lib/mock-data/courses";
import { mockAssessments } from "@/lib/mock-data/assessments";
import type { Certificate } from "@/lib/mock-data/certificates";
import type { Job } from "@/lib/mock-data/jobs";

export interface JobMatchAnalysis {
  score: number;
  matchedSkills: string[];
  missingSkills: string[];
  hasCandidateData: boolean;
  recommendedCourseId: string | null;
  recommendedAssessmentId: string | null;
}

export function extractCandidateSkills(
  completedLessons: string[],
  earnedCerts: Certificate[],
  portfolioSkillsCsv?: string
): string[] {
  const skills = new Set<string>();

  for (const course of mockCourses) {
    const completedInCourse = course.lessons.filter((l) =>
      completedLessons.includes(`${course.id}:${l.id}`)
    ).length;
    if (completedInCourse > 0) {
      for (const s of course.skillsUnlocked) {
        skills.add(s.toLowerCase());
      }
    }
  }

  for (const cert of earnedCerts) {
    const matchedAssess = mockAssessments.find((a) => a.id === cert.assessmentId);
    if (matchedAssess) {
      skills.add(matchedAssess.skillTag.toLowerCase());
      if (matchedAssess.skillTag === "React") {
        skills.add("typescript");
      }
      if (matchedAssess.skillTag === "Python") {
        skills.add("pandas");
        skills.add("sql");
      }
    }
    const lowerName = cert.skillName.toLowerCase();
    for (const token of ["react", "typescript", "tailwind", "python", "pandas", "sql", "javascript", "node.js", "next.js", "postgresql"]) {
      if (lowerName.includes(token)) {
        skills.add(token);
      }
    }
  }

  if (portfolioSkillsCsv) {
    for (const raw of portfolioSkillsCsv.split(",")) {
      const clean = raw.trim().toLowerCase();
      if (clean) skills.add(clean);
    }
  }

  return Array.from(skills);
}

export function computeJobSkillMatch(
  job: Job,
  completedLessons: string[],
  earnedCerts: Certificate[],
  portfolioSkillsCsv?: string
): JobMatchAnalysis {
  const candidateSkills = extractCandidateSkills(
    completedLessons,
    earnedCerts,
    portfolioSkillsCsv
  );
  const candidateSet = new Set(candidateSkills);

  const matchedSkills: string[] = [];
  const missingSkills: string[] = [];

  for (const reqSkill of job.requiredSkills) {
    const normalized = reqSkill.trim().toLowerCase();
    if (candidateSet.has(normalized)) {
      matchedSkills.push(reqSkill);
    } else {
      missingSkills.push(reqSkill);
    }
  }

  const total = job.requiredSkills.length;
  const score = total > 0 ? Math.round((matchedSkills.length / total) * 100) : 100;

  // Recommend first matching course/exam for the primary missing skill
  let recommendedCourseId: string | null = null;
  let recommendedAssessmentId: string | null = null;

  if (missingSkills.length > 0) {
    const gapLower = missingSkills[0].toLowerCase();
    const courseMatch = mockCourses.find((c) =>
      c.skillsUnlocked.some((s) => s.toLowerCase() === gapLower)
    );
    if (courseMatch) {
      recommendedCourseId = courseMatch.id;
      recommendedAssessmentId = courseMatch.assessmentId;
    } else {
      const assessMatch = mockAssessments.find(
        (a) =>
          a.skillTag.toLowerCase() === gapLower ||
          a.title.toLowerCase().includes(gapLower)
      );
      if (assessMatch) {
        recommendedAssessmentId = assessMatch.id;
      }
    }
  }

  return {
    score,
    matchedSkills,
    missingSkills,
    hasCandidateData: candidateSkills.length > 0,
    recommendedCourseId,
    recommendedAssessmentId,
  };
}
