"use client";

import Link from "next/link";
import type { Course } from "@/lib/mock-data/courses";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import {
  IconArrowRight,
  IconBookOpen,
  IconCheck,
  IconClock,
  IconCode,
  IconCpu,
  IconGlobe,
  IconLayers,
  IconShieldCheck,
} from "@/components/ui/Icons";

function CourseTrackArtwork({ course }: { course: Course }) {
  const titleLower = course.title.toLowerCase();
  const isPython = titleLower.includes("python") || titleLower.includes("data");
  const isJs = titleLower.includes("javascript");

  const trackLabel = isPython
    ? "DATA & ANALYTICS"
    : isJs
      ? "CORE RUNTIME"
      : "FRONTEND ARCHITECTURE";

  return (
    <div className="relative h-28 w-full overflow-hidden border-b border-[#3B4D7A]/35 bg-gradient-to-br from-[#10162B] via-[#151D37] to-[#1A2444] px-5 pt-4 pb-3">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(59, 77, 122, 0.55) 1px, transparent 0)",
          backgroundSize: "16px 16px",
        }}
      />

      {isPython ? (
        <svg
          className="pointer-events-none absolute right-3 bottom-2 h-20 w-36 opacity-90"
          viewBox="0 0 180 96"
          fill="none"
          aria-hidden="true"
        >
          <rect x="18" y="54" width="16" height="28" rx="3" fill="#1E2640" stroke="#3B4D7A" />
          <rect x="44" y="38" width="16" height="44" rx="3" fill="#1E2640" stroke="#0EA5E9" />
          <rect
            x="70"
            y="24"
            width="16"
            height="58"
            rx="3"
            fill="#0EA5E9"
            fillOpacity="0.22"
            stroke="#0EA5E9"
          />
          <rect x="96" y="42" width="16" height="40" rx="3" fill="#1E2640" stroke="#3B4D7A" />
          <rect
            x="122"
            y="14"
            width="16"
            height="68"
            rx="3"
            fill="#F59E0B"
            fillOpacity="0.25"
            stroke="#F59E0B"
          />
          <path
            d="M26 48 L52 32 L78 20 L104 36 L130 12"
            stroke="#0EA5E9"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="130" cy="12" r="4" fill="#F59E0B" />
        </svg>
      ) : isJs ? (
        <svg
          className="pointer-events-none absolute right-3 bottom-2 h-20 w-36 opacity-90"
          viewBox="0 0 180 96"
          fill="none"
          aria-hidden="true"
        >
          <rect x="16" y="18" width="60" height="24" rx="5" fill="#1E2640" stroke="#3B4D7A" />
          <rect x="104" y="18" width="60" height="24" rx="5" fill="#1E2640" stroke="#0EA5E9" />
          <rect
            x="58"
            y="58"
            width="64"
            height="24"
            rx="5"
            fill="#F59E0B"
            fillOpacity="0.16"
            stroke="#F59E0B"
          />
          <path d="M76 30 H104" stroke="#0EA5E9" strokeWidth="1.75" strokeDasharray="3 3" />
          <path d="M134 42 V70 H122" stroke="#F59E0B" strokeWidth="1.75" />
          <path d="M46 42 V70 H58" stroke="#3B4D7A" strokeWidth="1.75" />
          <circle cx="46" cy="30" r="3.5" fill="#0EA5E9" />
          <circle cx="134" cy="30" r="3.5" fill="#F59E0B" />
        </svg>
      ) : (
        <svg
          className="pointer-events-none absolute right-3 bottom-2 h-20 w-36 opacity-90"
          viewBox="0 0 180 96"
          fill="none"
          aria-hidden="true"
        >
          <rect x="14" y="14" width="152" height="68" rx="8" fill="#192038" stroke="#3B4D7A" />
          <line x1="14" y1="30" x2="166" y2="30" stroke="#3B4D7A" />
          <circle cx="26" cy="22" r="2.5" fill="#F59E0B" />
          <circle cx="35" cy="22" r="2.5" fill="#0EA5E9" />
          <circle cx="44" cy="22" r="2.5" fill="#3B4D7A" />
          <rect
            x="24"
            y="39"
            width="44"
            height="33"
            rx="4"
            fill="#151B30"
            stroke="#0EA5E9"
            strokeOpacity="0.7"
          />
          <rect x="76" y="39" width="80" height="14" rx="3" fill="#0EA5E9" fillOpacity="0.18" />
          <rect
            x="76"
            y="58"
            width="54"
            height="14"
            rx="3"
            fill="#F59E0B"
            fillOpacity="0.2"
            stroke="#F59E0B"
            strokeOpacity="0.6"
          />
        </svg>
      )}

      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#3B4D7A]/35 bg-[#12182B]/90 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[#0EA5E9]">
          {isPython ? (
            <IconCpu className="h-3.5 w-3.5" />
          ) : isJs ? (
            <IconCode className="h-3.5 w-3.5" />
          ) : (
            <IconLayers className="h-3.5 w-3.5" />
          )}
          {trackLabel}
        </span>

        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#F1F4F9]/75">
          <IconGlobe className="h-3.5 w-3.5 text-[#0EA5E9]" />
          EN · AM · OM · SW
        </span>
      </div>
    </div>
  );
}

export function CourseCard({ course }: { course: Course }) {
  const [completedLessons] = useLocalStorage<string[]>("skillbridge_completed_lessons", []);

  const lessonsList = Array.isArray(course.lessons) ? course.lessons : [];
  const lessonCount = lessonsList.length;
  const completedCount = lessonsList.filter((l) =>
    completedLessons.includes(`${course.id}:${l.id}`)
  ).length;
  const progressPct = lessonCount > 0 ? Math.round((completedCount / lessonCount) * 100) : 0;

  const totalMinutes = lessonsList.reduce(
    (sum, l) => sum + (typeof l.durationMinutes === "number" ? l.durationMinutes : 20),
    0
  );

  return (
    <article className="sb-card group flex h-full flex-col overflow-hidden p-0">
      <CourseTrackArtwork course={course} />

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center justify-between gap-2 text-xs font-medium text-[#F1F4F9]/65">
          <span className="inline-flex items-center gap-1.5">
            <IconBookOpen className="h-3.5 w-3.5 text-[#0EA5E9]" />
            <span className="tabular-nums">{lessonCount} Coding Labs</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <IconClock className="h-3.5 w-3.5 text-[#F59E0B]" />
            <span className="tabular-nums">{totalMinutes} min</span>
          </span>
        </div>

        <h3 className="sb-card-title text-lg transition-colors group-hover:text-[#0EA5E9]">
          {course.title}
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#F1F4F9]/75">
          {course.description}
        </p>

        {Array.isArray(course.skillsUnlocked) && course.skillsUnlocked.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {course.skillsUnlocked.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-[#3B4D7A]/42 bg-[#0E1325] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#F1F4F9]/90"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        <div className="mt-4 space-y-1.5">
          <div className="flex justify-between text-[11px] font-semibold">
            <span
              className={`inline-flex items-center gap-1 ${
                completedCount > 0 ? "text-[#0EA5E9]" : "text-[#F1F4F9]/55"
              }`}
            >
              <IconCheck className="h-3 w-3" />
              {completedCount}/{lessonCount} labs completed
            </span>
            <span className="font-mono tabular-nums text-white">{progressPct}%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full border border-[#3B4D7A]/28 bg-[#0E1325]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] transition-all"
              style={{ width: `${Math.max(progressPct, completedCount > 0 ? 8 : 0)}%` }}
            />
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#3B4D7A]/22 pt-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F1F4F9]/70">
            <IconShieldCheck className="h-3.5 w-3.5 text-[#0EA5E9]" />
            Browser Sandbox
          </span>

          <Link
            href={`/courses/${course.id}`}
            className="btn-cyan-outline h-8 px-3.5 text-xs"
          >
            {completedCount > 0 && completedCount < lessonCount ? "Resume Track" : "Inspect Track"}
            <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
