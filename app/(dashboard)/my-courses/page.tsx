"use client";

import Link from "next/link";
import { mockCourses } from "@/lib/mock-data/courses";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { IconArrowRight, IconBookOpen, IconCheck, IconClock } from "@/components/ui/Icons";

export default function MyCoursesPage() {
  const [completedLessons] = useLocalStorage<string[]>("skillbridge_completed_lessons", []);

  return (
    <div className="space-y-6">
      <header className="luxury-box flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-md border border-[#3B4D7A] bg-[#151B30] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0EA5E9]">
            <IconBookOpen className="h-3.5 w-3.5" />
            Enrolled Curriculum
          </div>
          <h1 className="mt-2.5 text-2xl font-bold text-white sm:text-3xl">My Course Progress</h1>
          <p className="mt-1 text-sm text-[#F1F4F9]/75">
            Track lesson completions cleanly across desktop and mobile sessions.
          </p>
        </div>

        <Link
          href="/courses"
          className="btn-cyan-outline inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
        >
          Explore Full Catalog
          <IconArrowRight className="h-3.5 w-3.5" />
        </Link>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {mockCourses.map((course) => {
          const completedInCourse = course.lessons.filter((l) =>
            completedLessons.includes(`${course.id}:${l.id}`)
          ).length;
          const pct = Math.round((completedInCourse / course.lessons.length) * 100);
          const nextLesson =
            course.lessons.find((l) => !completedLessons.includes(`${course.id}:${l.id}`)) ||
            course.lessons[0];

          return (
            <article key={course.id} className="luxury-box flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between text-xs text-[#F1F4F9]/70">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#0EA5E9]">
                    <IconClock className="h-3.5 w-3.5" />
                    {course.lessons.length} Modules
                  </span>
                  <span className="font-mono font-bold tabular-nums text-white">{pct}%</span>
                </div>

                <h2 className="mt-3 text-xl font-semibold text-white">{course.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#F1F4F9]/75">
                  {course.description}
                </p>

                <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-[#151B30]">
                  <div
                    className="h-full rounded-full bg-[#0EA5E9] transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="mt-4 space-y-2">
                  {course.lessons.map((lesson) => {
                    const done = completedLessons.includes(`${course.id}:${lesson.id}`);
                    return (
                      <Link
                        key={lesson.id}
                        href={`/courses/${course.id}/learn/${lesson.id}`}
                        className="flex items-center justify-between rounded-lg border border-[#3B4D7A]/60 bg-[#151B30] px-3 py-2 text-xs transition-colors hover:border-[#0EA5E9]"
                      >
                        <span className="truncate font-medium text-[#F1F4F9]">{lesson.title}</span>
                        {done ? (
                          <span className="inline-flex items-center gap-1 text-[#0EA5E9]">
                            <IconCheck className="h-3.5 w-3.5" />
                            Done
                          </span>
                        ) : (
                          <span className="text-[#F1F4F9]/50">Open</span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 border-t border-[#3B4D7A]/60 pt-4">
                <Link
                  href={`/courses/${course.id}/learn/${nextLesson.id}`}
                  className="btn-amber-cta flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
                >
                  {pct === 100 ? "Review Completed Modules" : `Continue: ${nextLesson.title}`}
                  <IconArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
