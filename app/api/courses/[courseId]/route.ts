import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { mockCourses } from "@/lib/mock-data/courses";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ courseId: string }> }
) {
  const { courseId } = await params;

  try {
    const course = await prisma.course.findUnique({
      where: { id: courseId },
      include: { lessons: { orderBy: { order: "asc" } } },
    });
    if (course) return NextResponse.json(course);
  } catch (err) {
    console.warn("[/api/courses/[courseId]] DB unavailable, checking mock data:", err);
  }

  const mockCourse = mockCourses.find((c) => c.id === courseId);
  if (!mockCourse) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(mockCourse);
}
