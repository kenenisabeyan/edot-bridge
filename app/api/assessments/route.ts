import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { mockAssessments } from "@/lib/mock-data/assessments";

export async function GET() {
  try {
    const assessments = await prisma.assessment.findMany({
      include: { questions: { orderBy: { order: "asc" } } },
    });
    if (assessments.length > 0) {
      return NextResponse.json(assessments);
    }
    return NextResponse.json(mockAssessments);
  } catch (err) {
    console.warn("[/api/assessments] DB unavailable, falling back to mock data:", err);
    return NextResponse.json(mockAssessments);
  }
}
