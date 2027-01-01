"use client";

import Link from "next/link";
import type { Lesson } from "@/lib/mock-data/courses";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { IconArrowRight, IconCheck, IconTerminal } from "@/components/ui/Icons";

interface CourseSyllabusListProps {
  courseId: string;
  lessons: Lesson[];
}

export function CourseSyllabusList({ courseId, lessons }: CourseSyllabusListProps) {
  const [completedLessons] = useLocalStorage<string[]>("skillbridge_completed_lessons", []);

  const completedCount = lessons.filter((l) =>
    completedLessons.includes(`${courseId}:${l.id}`)
  ).length;

  return (
    <section className="sb-workbench">
      <div className="flex items-center justify-between border-b border-[#3B4D7A]/28 bg-[#0E1325] px-6 py-4">
        <h2 className="text-base font-semibold text-white">Curriculum Modules &amp; Labs</h2>
        <div className="flex items-center gap-3">
          {completedCount > 0 && (
            <span className="rounded bg-[#0EA5E9]/14 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0EA5E9]">
              {completedCount}/{lessons.length} Completed
            </span>
          )}
          <span className="font-mono text-xs tabular-nums text-[#F1F4F9]/60">
            {lessons.length} modules
          </span>
        </div>
      </div>

      <div className="divide-y divide-[#3B4D7A]/26">
        {lessons.map((lesson, idx) => {
          const isDone = completedLessons.includes(`${courseId}:${lesson.id}`);
          return (
            <Link
              key={lesson.id}
              href={`/courses/${courseId}/learn/${lesson.id}`}
              className="group flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-[#1E2747]/45"
            >
              <div className="flex min-w-0 items-start gap-4">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold tabular-nums transition-colors ${
                    isDone
                      ? "border-[#0EA5E9] bg-[#0EA5E9] text-[#151B30]"
                      : "border-[#3B4D7A]/42 bg-[#0E1325] text-[#0EA5E9] group-hover:border-[#0EA5E9]/70"
                  }`}
                >
                  {isDone ? <IconCheck className="h-4 w-4" /> : String(idx + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <div className="font-semibold text-white transition-colors group-hover:text-[#0EA5E9]">
                    {lesson.title}
                  </div>
                  <p className="mt-1 line-clamp-1 text-xs text-[#F1F4F9]/65">{lesson.content}</p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <span className="hidden items-center gap-1 rounded border border-[#3B4D7A]/34 bg-[#0E1325] px-2.5 py-1 font-mono text-[11px] font-medium text-[#F1F4F9]/75 sm:inline-flex">
                  <IconTerminal className="h-3 w-3 text-[#0EA5E9]" />
                  {lesson.durationMinutes}m Lab
                </span>
                <IconArrowRight className="h-4 w-4 text-[#F1F4F9]/55 transition-transform group-hover:translate-x-0.5 group-hover:text-[#0EA5E9]" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
