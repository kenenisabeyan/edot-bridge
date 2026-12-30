"use client";

import { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { mockCourses } from "@/lib/mock-data/courses";
import { useLanguage } from "@/lib/language-context";
import { TranslationButton } from "@/components/courses/TranslationButton";
import { LessonCodePlayground } from "@/components/courses/LessonCodePlayground";
import { VideoLesson } from "@/components/courses/VideoLesson";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import {
  IconArrowLeft,
  IconArrowRight,
  IconAward,
  IconBookOpen,
  IconCheck,
  IconClock,
  IconCode,
  IconPlay,
} from "@/components/ui/Icons";

export default function LessonPlayerPage({
  params,
}: {
  params: Promise<{ courseId: string; lessonId: string }>;
}) {
  const { courseId, lessonId } = use(params);
  const { lang, ui } = useLanguage();

  const course = mockCourses.find((c) => c.id === courseId);
  const currentIndex = course ? course.lessons.findIndex((l) => l.id === lessonId) : -1;
  const lesson = course && currentIndex >= 0 ? course.lessons[currentIndex] : null;

  const [completedLessons, setCompletedLessons] = useLocalStorage<string[]>(
    "skillbridge_completed_lessons",
    []
  );
  const [translatedText, setTranslatedText] = useState<string | null>(null);

  if (!course || !lesson) {
    notFound();
  }

  const lessonKey = `${course.id}:${lesson.id}`;
  const isCompleted = completedLessons.includes(lessonKey);

  const prevLesson = currentIndex > 0 ? course.lessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex < course.lessons.length - 1 ? course.lessons[currentIndex + 1] : null;

  const completedInTrack = course.lessons.filter((l) =>
    completedLessons.includes(`${course.id}:${l.id}`)
  ).length;
  const trackProgress = Math.round((completedInTrack / course.lessons.length) * 100);

  function markComplete() {
    setCompletedLessons((prev) => (prev.includes(lessonKey) ? prev : [...prev, lessonKey]));
  }

  function toggleCompletion() {
    if (isCompleted) {
      setCompletedLessons((prev) => prev.filter((k) => k !== lessonKey));
    } else {
      markComplete();
    }
  }

  // Respect either explicit lesson translation toggle OR global Header language when available
  const globalPreload =
    lang === "om" || lang === "am" || lang === "sw" ? lesson.translations?.[lang] : undefined;
  const activeContent = translatedText ?? globalPreload ?? lesson.content;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top IDE Control Bar */}
      <div className="luxury-box mb-8 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1.5">
          <Link
            href={`/courses/${course.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0EA5E9] hover:text-white"
          >
            <IconArrowLeft className="h-3.5 w-3.5" />
            {course.title}
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-md border border-[#3B4D7A] bg-[#151B30] px-2.5 py-0.5 text-xs font-bold tabular-nums text-[#0EA5E9]">
              Module {String(currentIndex + 1).padStart(2, "0")} /{" "}
              {String(course.lessons.length).padStart(2, "0")}
            </span>
            <h1 className="text-xl font-bold text-white sm:text-2xl">{lesson.title}</h1>
            <span className="inline-flex items-center gap-1 text-xs text-[#F1F4F9]/60">
              <IconClock className="h-3.5 w-3.5 text-[#0EA5E9]" />
              {lesson.durationMinutes} min
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="hidden items-center gap-2.5 rounded-lg border border-[#3B4D7A]/70 bg-[#151B30] px-3.5 py-2 sm:flex">
            <span className="text-xs text-[#F1F4F9]/70">Track Progress</span>
            <div className="h-2 w-24 overflow-hidden rounded-full bg-[#3B4D7A]/50">
              <div
                className="h-full rounded-full bg-[#0EA5E9] transition-all"
                style={{ width: `${trackProgress}%` }}
              />
            </div>
            <span className="text-xs font-bold tabular-nums text-white">{trackProgress}%</span>
          </div>

          <button
            type="button"
            onClick={toggleCompletion}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
              isCompleted
                ? "border border-[#0EA5E9] bg-[#0EA5E9]/15 text-[#0EA5E9]"
                : "btn-amber-cta"
            }`}
          >
            <IconCheck className="h-4 w-4" />
            {isCompleted ? ui.lesson.completed : ui.lesson.markComplete}
          </button>
        </div>
      </div>

      {/* Main Responsive 12-Col IDE Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <VideoLesson videoUrl={lesson.videoUrl} title={lesson.title} />

          <TranslationButton
            text={lesson.content}
            preloadedTranslations={lesson.translations}
            onTranslated={(translated) =>
              setTranslatedText(translated === lesson.content ? null : translated)
            }
          />

          {/* Lesson Conceptual Brief + Takeaways */}
          <article className="luxury-box p-6 sm:p-8">
            <div className="mb-4 flex items-center gap-2 border-b border-[#3B4D7A]/60 pb-3 text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
              <IconBookOpen className="h-4 w-4" />
              {ui.lesson.conceptsTitle}
            </div>

            <p className="text-base leading-relaxed text-[#F1F4F9]">{activeContent}</p>

            {/* Key Architectural Takeaways */}
            <div className="mt-6 space-y-2 border-t border-[#3B4D7A]/60 pt-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#F1F4F9]/65">
                Engineering Takeaways
              </div>
              <ul className="space-y-2">
                {lesson.keyTakeaways.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F1F4F9]/85"
                  >
                    <IconCheck className="mt-1 h-3.5 w-3.5 shrink-0 text-[#0EA5E9]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Syntax Pattern Example */}
            <div className="mt-6 rounded-xl border border-[#3B4D7A] bg-[#151B30] p-4">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#F1F4F9]/80">
                <IconCode className="h-4 w-4 text-[#F59E0B]" />
                Reference Pattern
              </div>
              <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-[#0EA5E9]">
                <code>{lesson.codeExample}</code>
              </pre>
            </div>
          </article>

          {/* Interactive Runnable Browser Code Playground */}
          {lesson.playground && (
            <LessonCodePlayground
              key={lessonKey}
              playground={lesson.playground}
              headingLabel={ui.lesson.playgroundTitle}
              runLabel={ui.lesson.runTests}
              onAllPassed={markComplete}
            />
          )}

          {/* Bottom Lesson Pagination */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {prevLesson ? (
              <Link
                href={`/courses/${course.id}/learn/${prevLesson.id}`}
                className="btn-cyan-outline inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              >
                <IconArrowLeft className="h-4 w-4" />
                Previous: {prevLesson.title}
              </Link>
            ) : (
              <div />
            )}

            {nextLesson ? (
              <Link
                href={`/courses/${course.id}/learn/${nextLesson.id}`}
                className="btn-amber-cta inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              >
                Next: {nextLesson.title}
                <IconArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <Link
                href={`/assessments/${course.assessmentId}`}
                className="btn-amber-cta inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              >
                Sit Track Exam &amp; Mint Certificate
                <IconAward className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>

        {/* Sticky Module Outline Sidebar */}
        <aside className="lg:col-span-4">
          <div className="luxury-box sticky top-24 p-6">
            <div className="flex items-center justify-between border-b border-[#3B4D7A]/60 pb-3.5">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
                Module Outline
              </h2>
              <span className="text-xs font-medium tabular-nums text-[#0EA5E9]">
                {completedInTrack}/{course.lessons.length} Done
              </span>
            </div>

            <nav className="mt-4 space-y-2">
              {course.lessons.map((item, idx) => {
                const active = item.id === lesson.id;
                const done = completedLessons.includes(`${course.id}:${item.id}`);
                return (
                  <Link
                    key={item.id}
                    href={`/courses/${course.id}/learn/${item.id}`}
                    className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 transition-colors ${
                      active
                        ? "border-[#0EA5E9] bg-[#0EA5E9]/10 text-white"
                        : "border-[#3B4D7A]/60 bg-[#151B30]/75 text-[#F1F4F9]/80 hover:border-[#0EA5E9]/60 hover:text-white"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-bold tabular-nums ${
                          done
                            ? "bg-[#0EA5E9] text-[#151B30]"
                            : active
                              ? "border border-[#0EA5E9] text-[#0EA5E9]"
                              : "border border-[#3B4D7A] text-[#F1F4F9]/65"
                        }`}
                      >
                        {done ? <IconCheck className="h-3.5 w-3.5" /> : idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium">{item.title}</div>
                        <div className="text-[11px] text-[#F1F4F9]/55">
                          {item.durationMinutes} min · Browser Lab
                        </div>
                      </div>
                    </div>

                    {item.videoUrl && (
                      <IconPlay className="h-3.5 w-3.5 shrink-0 text-[#F1F4F9]/55" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-6 border-t border-[#3B4D7A]/60 pt-4">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#F1F4F9]/60">
                Skills Verified by Track Exam
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {course.skillsUnlocked.map((s) => (
                  <span
                    key={s}
                    className="rounded border border-[#3B4D7A] bg-[#151B30] px-2 py-0.5 text-[11px] font-medium text-[#0EA5E9]"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <Link
                href={`/assessments/${course.assessmentId}`}
                className="btn-cyan-outline mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold"
              >
                <IconAward className="h-3.5 w-3.5 text-[#F59E0B]" />
                Go to Track Exam
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
