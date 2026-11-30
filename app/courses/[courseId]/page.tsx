import { notFound } from "next/navigation";
import { mockCourses } from "@/lib/mock-data/courses";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function CourseDetailPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params;
  const course = mockCourses.find(c => c.id === courseId);
  if (!course) return notFound();

  return (
    <div className="bg-[#151B30] min-h-screen text-[#F1F4F9]">
      {/* Hero header */}
      <section className="bg-gradient-to-b from-[#192038] to-[#151B30] border-b border-[#3B4D7A]/40 py-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0EA5E9] hover:underline transition-colors mb-6"
          >
            ← Back to All Courses
          </Link>
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="text-xs font-black px-3 py-1 rounded-full bg-[#0EA5E9]/15 border border-[#0EA5E9]/40 text-[#0EA5E9] shadow-sm">
              {course.lessons?.length || 0} Interactive Lessons
            </span>
            <span className="text-xs font-black px-3 py-1 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/40 text-[#F59E0B] shadow-sm">
              Beginner to Pro
            </span>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/40 text-[#10B981]">
              Verified Certificate Included
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            {course.title}
          </h1>
          <p className="text-sm sm:text-base text-[#F1F4F9]/85 font-medium max-w-2xl leading-relaxed">
            {course.description}
          </p>
        </div>
      </section>

      {/* Content */}
      <div className="container mx-auto max-w-5xl px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Lessons list */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-2xl font-black text-white mb-6">Course Modules & Lessons</h2>
            <ul className="space-y-3.5">
              {course.lessons.map((lesson, idx) => (
                <li
                  key={lesson.id}
                  className="luxury-box p-5 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs bg-[#151B30] border border-[#3B4D7A]/60 text-[#0EA5E9] shadow-inner shrink-0 group-hover:scale-105 transition-transform">
                      {String(idx + 1).padStart(2, "0")}
                    </div>
                    <div>
                      <span className="font-extrabold text-white text-sm group-hover:text-[#0EA5E9] transition-colors block leading-snug">
                        {lesson.title}
                      </span>
                      <span className="text-[11px] text-[#F1F4F9]/60 font-semibold mt-0.5 block">
                        Interactive sandbox + AI Voiceover
                      </span>
                    </div>
                  </div>
                  <Button
                    asChild
                    className="btn-amber-cta text-xs px-4 py-2 rounded-xl font-black shrink-0 border-none shadow-md"
                    size="sm"
                  >
                    <Link href={`/courses/${courseId}/learn/${lesson.id}`}>
                      Start Lesson →
                    </Link>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Sidebar Overview Box */}
          <div>
            <div className="luxury-box p-7 sticky top-24 shadow-2xl space-y-6">
              <h3 className="font-black text-white text-xl">Curriculum Spec</h3>
              
              <div className="space-y-3.5 text-xs">
                <div className="flex justify-between items-center py-2 border-b border-[#3B4D7A]/30">
                  <span className="text-[#F1F4F9]/70 font-semibold">Total Modules</span>
                  <span className="font-black text-white">{course.lessons?.length || 0} Lessons</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-[#3B4D7A]/30">
                  <span className="text-[#F1F4F9]/70 font-semibold">Difficulty</span>
                  <span className="font-black text-[#10B981]">Beginner Friendly</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-[#3B4D7A]/30">
                  <span className="text-[#F1F4F9]/70 font-semibold">Milestone Credential</span>
                  <span className="font-black text-[#F59E0B]">Verified ID Included ✓</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-[#3B4D7A]/30">
                  <span className="text-[#F1F4F9]/70 font-semibold">AI Multilingual Voice</span>
                  <span className="font-black text-[#0EA5E9]">Oromoo, Amharic & more</span>
                </div>
              </div>

              <div className="nested-box p-4 text-xs font-semibold text-[#F1F4F9]/80 leading-relaxed">
                🛡️ Complete all code exercises and pass the proctored quiz to publish an authenticated certificate.
              </div>

              <Button
                asChild
                className="btn-amber-cta w-full py-4 rounded-xl text-xs font-black shadow-lg border-none"
              >
                <Link href={`/courses/${courseId}/learn/${course.lessons[0]?.id}`} className="flex items-center justify-center gap-2">
                  <span>Start Course Free</span>
                  <span>→</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
