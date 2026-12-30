import Link from "next/link";
import { notFound } from "next/navigation";
import { mockCourses } from "@/lib/mock-data/courses";
import {
  IconArrowLeft,
  IconArrowRight,
  IconAward,
  IconBookOpen,
  IconClock,
  IconGlobe,
  IconTerminal,
  IconShieldCheck,
} from "@/components/ui/Icons";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  const course = mockCourses.find((c) => c.id === courseId);

  if (!course) {
    notFound();
  }

  const firstLesson = course.lessons[0];
  const totalMinutes = course.lessons.reduce((sum, l) => sum + l.durationMinutes, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/courses"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#0EA5E9] transition-colors hover:text-white"
      >
        <IconArrowLeft className="h-4 w-4" />
        Back to Engineering Catalog
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Main Syllabus Dossier */}
        <div className="space-y-6 lg:col-span-8">
          <section className="luxury-box p-7 sm:p-9">
            <div className="mb-3 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#3B4D7A] bg-[#151B30] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
                <IconBookOpen className="h-3.5 w-3.5" />
                {course.category} · {course.level}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#3B4D7A] bg-[#151B30] px-3 py-1 text-xs font-medium text-[#F1F4F9]/80">
                <IconGlobe className="h-3.5 w-3.5 text-[#0EA5E9]" />
                Multilingual Translation Ready
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {course.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#F1F4F9]/85">
              {course.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {course.skillsUnlocked.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-[#3B4D7A] bg-[#151B30] px-3 py-1 text-xs font-semibold text-[#0EA5E9]"
                >
                  Unlocks Job Skill: {skill}
                </span>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#3B4D7A]/60 pt-5 sm:grid-cols-3">
              <div>
                <div className="text-xs text-[#F1F4F9]/65">Interactive Modules</div>
                <div className="mt-1 text-base font-semibold tabular-nums text-white">
                  {course.lessons.length} Coding Labs
                </div>
              </div>
              <div>
                <div className="text-xs text-[#F1F4F9]/65">Guided Effort</div>
                <div className="mt-1 text-base font-semibold tabular-nums text-white">
                  {totalMinutes} Minutes Active
                </div>
              </div>
              <div>
                <div className="text-xs text-[#F1F4F9]/65">Verification Link</div>
                <div className="mt-1 text-base font-semibold text-[#0EA5E9]">
                  Direct Exam Synced
                </div>
              </div>
            </div>
          </section>

          <section className="luxury-box p-7 sm:p-9">
            <div className="flex items-center justify-between border-b border-[#3B4D7A]/60 pb-4">
              <h2 className="text-xl font-semibold text-white">Curriculum Modules &amp; Labs</h2>
              <span className="text-xs font-medium tabular-nums text-[#F1F4F9]/65">
                {course.lessons.length} modules
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {course.lessons.map((lesson, idx) => (
                <Link
                  key={lesson.id}
                  href={`/courses/${course.id}/learn/${lesson.id}`}
                  className="nested-box group flex items-center justify-between gap-4 p-4 transition-colors hover:border-[#0EA5E9]"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#3B4D7A] bg-[#151B30] text-xs font-bold tabular-nums text-[#0EA5E9]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <div className="font-semibold text-white transition-colors group-hover:text-[#0EA5E9]">
                        {lesson.title}
                      </div>
                      <p className="mt-1 line-clamp-1 text-sm text-[#F1F4F9]/70">
                        {lesson.content}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <span className="hidden items-center gap-1 rounded-md border border-[#3B4D7A] bg-[#151B30] px-2.5 py-1 text-xs font-medium text-[#F1F4F9]/80 sm:inline-flex">
                      <IconTerminal className="h-3 w-3 text-[#0EA5E9]" />
                      {lesson.durationMinutes}m Lab
                    </span>
                    <IconArrowRight className="h-4 w-4 text-[#F1F4F9]/60 transition-transform group-hover:translate-x-0.5 group-hover:text-[#0EA5E9]" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Sticky Track Control Sidebar */}
        <aside className="lg:col-span-4">
          <div className="luxury-box sticky top-24 p-6 sm:p-7">
            <h2 className="text-lg font-semibold text-white">Launch Workspace</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#F1F4F9]/75">
              Solve in-browser coding exercises, switch explanations into native languages, and
              sync unlocked skills directly to job matching.
            </p>

            {firstLesson ? (
              <Link
                href={`/courses/${course.id}/learn/${firstLesson.id}`}
                className="btn-amber-cta mt-6 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              >
                Start Module 01 Lab
                <IconArrowRight className="h-4 w-4" />
              </Link>
            ) : null}

            <div className="mt-6 space-y-3 border-t border-[#3B4D7A]/60 pt-5 text-sm">
              <div className="flex items-center justify-between text-[#F1F4F9]/80">
                <span className="inline-flex items-center gap-2 text-[#F1F4F9]/65">
                  <IconClock className="h-4 w-4 text-[#0EA5E9]" />
                  Runtime
                </span>
                <span className="font-medium text-white">Live Browser Tests</span>
              </div>
              <div className="flex items-center justify-between text-[#F1F4F9]/80">
                <span className="inline-flex items-center gap-2 text-[#F1F4F9]/65">
                  <IconGlobe className="h-4 w-4 text-[#0EA5E9]" />
                  Translation
                </span>
                <span className="font-medium text-white">EN / AM / OM / SW</span>
              </div>
              <div className="flex items-center justify-between text-[#F1F4F9]/80">
                <span className="inline-flex items-center gap-2 text-[#F1F4F9]/65">
                  <IconShieldCheck className="h-4 w-4 text-[#0EA5E9]" />
                  Verification
                </span>
                <span className="font-medium text-white">Public Registry ID</span>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-[#3B4D7A]/70 bg-[#151B30] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
                <IconAward className="h-4 w-4" />
                Track Credential Exam
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#F1F4F9]/75">
                Validate mastery once modules pass to boost your match score across verified jobs.
              </p>
              <Link
                href={`/assessments/${course.assessmentId}`}
                className="btn-cyan-outline mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold"
              >
                Open Track Exam
                <IconArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
