import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { mockCourses } from "@/lib/mock-data/courses";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ courseId: string; lessonId: string }> }
) {
  const { courseId, lessonId } = await params;

  try {
    const lesson = await prisma.lesson.findUnique({
      where: { id: lessonId },
      include: { course: true },
    });
    if (lesson) return NextResponse.json(lesson);
  } catch (err) {
    console.warn("[/api/courses/.../lessons/[lessonId]] DB unavailable, checking mock data:", err);
  }

  const course = mockCourses.find((c) => c.id === courseId);
  const lesson = course?.lessons.find((l) => l.id === lessonId);
  if (!lesson || !course) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ ...lesson, course });
}
