import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import type { QuestionOptionPayload } from "@/types";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ assessmentId: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { assessmentId } = await params;

  let body: { answers?: Record<string, string> };
  try {
    body = (await req.json()) as { answers?: Record<string, string> };
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const answers = body.answers;
  if (!answers || typeof answers !== "object") {
    return NextResponse.json({ error: "Answers object is required" }, { status: 400 });
  }

  const assessment = await prisma.assessment.findUnique({
    where: { id: assessmentId },
    include: { questions: true },
  });
  if (!assessment) {
    return NextResponse.json({ error: "Assessment not found" }, { status: 404 });
  }

  let totalPoints = 0;
  let earnedPoints = 0;

  for (const q of assessment.questions) {
    totalPoints += q.points;
    const userAnswer = answers[q.id];
    const options = Array.isArray(q.options) ? (q.options as unknown as QuestionOptionPayload[]) : [];
    const correctOption = options.find((opt) => opt.isCorrect);
    if (correctOption && userAnswer === correctOption.text) {
      earnedPoints += q.points;
    }
  }

  const score = totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 0;
  const passed = score >= assessment.passingScore;

  const result = await prisma.assessmentResult.create({
    data: {
      userId: session.user.id,
      assessmentId,
      score,
      passed,
      skillsTagged: [],
    },
  });

  let verificationId: string | null = null;
  if (passed) {
    verificationId = `SB-${assessmentId.slice(0, 6).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`;
    await prisma.certificate.create({
      data: {
        userId: session.user.id,
        assessmentId,
        certificateUrl: `/api/certificates/${verificationId}`,
        verificationId,
      },
    });
  }

  return NextResponse.json({ score, passed, resultId: result.id, verificationId });
}
