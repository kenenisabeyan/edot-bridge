import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { mockJobs } from "@/lib/mock-data/jobs";

export async function GET(req: NextRequest) {
  const skillsParam = req.nextUrl.searchParams.get("skills");

  // Support public stateless skill-matching calculation via query parameters (?skills=React,TypeScript)
  if (skillsParam !== null) {
    const candidateSkills = new Set(
      skillsParam
        .split(",")
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean)
    );

    const matched = mockJobs
      .map((job) => {
        const matchedSkills = job.requiredSkills.filter((reqSkill) =>
          candidateSkills.has(reqSkill.trim().toLowerCase())
        );
        const matchScore = job.requiredSkills.length
          ? Math.round((matchedSkills.length / job.requiredSkills.length) * 100)
          : 100;
        return { ...job, matchScore, matchedSkills };
      })
      .sort((a, b) => b.matchScore - a.matchScore);

    return NextResponse.json(matched);
  }

  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: { studentProfile: true, certificates: true },
    });
    if (!user?.studentProfile) return NextResponse.json([]);

    const userSkills = new Set(user.studentProfile.skills.map((s) => s.toLowerCase()));
    const jobs = await prisma.job.findMany({ where: { isActive: true } });

    const matched = jobs
      .map((job) => {
        const required = job.requiredSkills;
        const matchedCount = required.filter((skill) =>
          userSkills.has(skill.toLowerCase())
        ).length;
        const score = required.length ? Math.round((matchedCount / required.length) * 100) : 0;
        return { ...job, matchScore: score };
      })
      .sort((a, b) => b.matchScore - a.matchScore);

    return NextResponse.json(matched);
  } catch (err) {
    console.warn("[/api/match-jobs] Prisma unavailable, returning error:", err);
    return NextResponse.json({ error: "Match database unavailable" }, { status: 503 });
  }
}
