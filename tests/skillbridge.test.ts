import test from "node:test";
import assert from "node:assert/strict";
import { mockCourses } from "@/lib/mock-data/courses";
import { mockAssessments } from "@/lib/mock-data/assessments";
import { mockJobs } from "@/lib/mock-data/jobs";
import { mockCertificates } from "@/lib/mock-data/certificates";
import { blogPosts } from "@/lib/mock-data/blog";
import { computeJobSkillMatch, extractCandidateSkills } from "@/lib/skill-match";

test("Every course track links to a valid assessment and has runnable passing coding solutions", () => {
  assert.ok(mockCourses.length >= 3, "Expected at least 3 curriculum tracks");

  for (const course of mockCourses) {
    const linkedAssessment = mockAssessments.find((a) => a.id === course.assessmentId);
    assert.ok(linkedAssessment, `Course ${course.id} references missing assessment ${course.assessmentId}`);
    assert.ok(course.lessons.length > 0, `Course ${course.id} has no lessons`);

    for (const lesson of course.lessons) {
      assert.ok(lesson.translations?.om, `${lesson.id} missing Afaan Oromo translation`);
      assert.ok(lesson.translations?.am, `${lesson.id} missing Amharic translation`);
      assert.ok(lesson.translations?.sw, `${lesson.id} missing Swahili translation`);

      if (lesson.playground) {
        assert.ok(lesson.playground.tests.length > 0, `${lesson.id} playground must have tests`);
        for (const t of lesson.playground.tests) {
          const evaluator = new Function(
            `"use strict";\n${lesson.playground.solutionCode}\nreturn (${t.callExpression});`
          ) as () => unknown;
          const actual: string | undefined = JSON.stringify(evaluator());
          assert.equal(
            actual,
            t.expectedJson,
            `Solution failure in ${course.id}:${lesson.id} (${t.id})`
          );
        }
      }
    }
  }
});

test("Every assessment question has valid points and at least one correct option", () => {
  assert.ok(mockAssessments.length >= 4, "Expected at least 4 domain exams");
  for (const assess of mockAssessments) {
    const seenIds = new Set<string>();
    for (const q of assess.questions) {
      assert.equal(seenIds.has(q.id), false, `Duplicate question id ${q.id} in ${assess.id}`);
      seenIds.add(q.id);
      assert.ok(q.points > 0, `${assess.id}:${q.id} points must be positive`);
      const correctCount = q.options.filter((o) => o.isCorrect).length;
      assert.ok(correctCount >= 1, `${assess.id}:${q.id} must have a correct option`);
    }
  }
});

test("computeJobSkillMatch accurately scores cold-start, lab completions, and assessments", () => {
  const frontendJob = mockJobs.find((j) => j.id === "job1");
  const dataJob = mockJobs.find((j) => j.id === "job2");
  assert.ok(frontendJob && dataJob, "Expected seeded job1 and job2");

  // Cold start: zero lessons, zero certs, zero portfolio skills
  const cold = computeJobSkillMatch(frontendJob, [], [], "");
  assert.equal(cold.hasCandidateData, false);
  assert.equal(cold.score, 0);
  assert.equal(cold.missingSkills.length, frontendJob.requiredSkills.length);
  assert.equal(cold.recommendedCourseId, "1");

  // Passing Python assessment unlocks Python, Pandas, SQL via track expansion
  const certSkills = extractCandidateSkills([], [
    {
      id: "c-py",
      userId: "u1",
      assessmentId: "assess-2",
      skillName: "Python & Pandas Data Analytics",
      score: 92,
      issuedAt: "2026-06-01",
      verificationId: "SB-PY-TEST",
    },
  ]);
  assert.ok(certSkills.includes("python"));
  assert.ok(certSkills.includes("pandas"));
  assert.ok(certSkills.includes("sql"));

  const dataMatch = computeJobSkillMatch(
    dataJob,
    [],
    [
      {
        id: "c-py",
        userId: "u1",
        assessmentId: "assess-2",
        skillName: "Python & Pandas Data Analytics",
        score: 92,
        issuedAt: "2026-06-01",
        verificationId: "SB-PY-TEST",
      },
    ],
    ""
  );
  assert.equal(dataMatch.hasCandidateData, true);
  assert.equal(dataMatch.score, 100);
  assert.equal(dataMatch.missingSkills.length, 0);

  // Portfolio CSV case-insensitive normalization
  const partialFrontend = computeJobSkillMatch(frontendJob, [], [], " react , TAILWIND ");
  assert.equal(partialFrontend.score, 67);
  assert.deepEqual(partialFrontend.missingSkills, ["TypeScript"]);
});

test("Seeded certificates and blog slugs remain unique and well-formed", () => {
  const certIds = new Set(mockCertificates.map((c) => c.verificationId));
  assert.equal(certIds.size, mockCertificates.length);

  const blogSlugs = new Set(blogPosts.map((b) => b.slug));
  assert.equal(blogSlugs.size, blogPosts.length);
  assert.ok(blogPosts.length >= 3);
});
