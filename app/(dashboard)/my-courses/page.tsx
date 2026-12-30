"use client";

import Link from "next/link";
import { mockCourses } from "@/lib/mock-data/courses";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { IconArrowRight, IconBookOpen, IconCheck, IconClock } from "@/components/ui/Icons";

export default function MyCoursesPage() {
  const [completedLessons] = useLocalStorage<string[]>("skillbridge_completed_lessons", []);

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 border-b border-[#3B4D7A]/24 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="sb-kicker">
            <IconBookOpen className="h-3.5 w-3.5" />
            <span>Enrolled Curriculum</span>
          </div>
          <h1 className="sb-page-title mt-2 text-2xl sm:text-3xl">My Course Progress</h1>
          <p className="mt-1 text-sm text-[#F1F4F9]/70">
            Track coding lab completions cleanly across desktop and mobile sessions.
          </p>
        </div>

        <Link href="/courses" className="btn-cyan-outline h-9 shrink-0 px-4 text-xs">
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
            <article key={course.id} className="sb-card flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between text-xs text-[#F1F4F9]/65">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#0EA5E9]">
                    <IconClock className="h-3.5 w-3.5" />
                    {course.lessons.length} Coding Labs
                  </span>
                  <span className="font-mono font-bold tabular-nums text-white">{pct}%</span>
                </div>

                <h2 className="sb-card-title mt-3 text-xl">{course.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#F1F4F9]/72">
                  {course.description}
                </p>

                <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-[#12182B]">
                  <div
                    className="h-full rounded-full bg-[#0EA5E9] transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="mt-5 divide-y divide-[#3B4D7A]/20 rounded-xl border border-[#3B4D7A]/26 bg-[#12182B]">
                  {course.lessons.map((lesson) => {
                    const done = completedLessons.includes(`${course.id}:${lesson.id}`);
                    return (
                      <Link
                        key={lesson.id}
                        href={`/courses/${course.id}/learn/${lesson.id}`}
                        className="flex items-center justify-between px-3.5 py-2.5 text-xs transition-colors hover:bg-[#192038]/70"
                      >
                        <span className="truncate font-medium text-[#F1F4F9]">{lesson.title}</span>
                        {done ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0EA5E9]">
                            <IconCheck className="h-3.5 w-3.5" />
                            Done
                          </span>
                        ) : (
                          <span className="text-[#F1F4F9]/45">Open</span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 border-t border-[#3B4D7A]/22 pt-4">
                <Link
                  href={`/courses/${course.id}/learn/${nextLesson.id}`}
                  className="btn-amber-cta h-10 w-full px-4 text-xs"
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
