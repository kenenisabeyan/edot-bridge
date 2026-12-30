"use client";
import { mockCourses } from "@/lib/mock-data/courses";
import { Button } from "@/components/ui/button";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import Link from "next/link";

const BASELINE_PROGRESS: Record<string, number> = { "1": 45, "2": 10, "3": 0 };

export default function MyCoursesPage() {
  const [completedLessons] = useLocalStorage<string[]>("skillbridge_completed_lessons", []);

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto" }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ color: "#FFFFFF", fontSize: 32, fontWeight: 900, margin: "0 0 6px" }}>
          My Enrolled Courses
        </h1>
        <p style={{ color: "#F1F4F9", fontSize: 15, margin: 0, opacity: 0.8 }}>
          Track your live lesson completion across modules and launch the interactive coding playground.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {mockCourses.map((course) => {
          const totalLessons = course.lessons?.length || 1;
          const completedInCourse = (course.lessons || []).filter((l) =>
            completedLessons.includes(`${course.id}:${l.id}`)
          ).length;
          const livePct = Math.round((completedInCourse / totalLessons) * 100);
          const progress = completedInCourse > 0 ? livePct : BASELINE_PROGRESS[course.id] || 0;

          return (
            <div
              key={course.id}
              className="luxury-box"
              style={{
                padding: "26px 30px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 16,
                  marginBottom: 20,
                }}
              >
                <div>
                  <h3 style={{ color: "#FFFFFF", fontSize: 20, fontWeight: 800, margin: "0 0 4px" }}>
                    {course.title}
                  </h3>
                  <p style={{ color: "#0EA5E9", fontSize: 13, fontWeight: 700, margin: 0 }}>
                    {course.lessons?.length || 0} lessons
                    {completedInCourse > 0 ? ` • ${completedInCourse} completed live` : " • Verified curriculum"}
                  </p>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span
                    className="nested-box"
                    style={{
                      fontSize: 12,
                      fontWeight: 800,
                      padding: "4px 14px",
                      borderRadius: 999,
                      color: progress === 0 ? "#F1F4F9" : progress >= 100 ? "#0EA5E9" : "#F59E0B",
                      border: `1px solid ${progress === 0 ? "rgba(59,77,122,0.5)" : progress >= 100 ? "#0EA5E9" : "#F59E0B"}`,
                    }}
                  >
                    {progress === 0 ? "Not Started" : progress >= 100 ? "Completed" : "In Progress"}
                  </span>
                  <Button asChild className="btn-amber-cta rounded-xl font-bold px-6 py-2.5">
                    <Link href={`/courses/${course.id}`}>
                      {progress === 0 ? "Start Course →" : "Continue →"}
                    </Link>
                  </Button>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 700, marginBottom: 8 }}>
                <span style={{ color: "#F1F4F9", opacity: 0.75 }}>Curriculum Progress</span>
                <span style={{ color: "#0EA5E9" }}>{progress}%</span>
              </div>
              <div
                style={{
                  height: 8,
                  borderRadius: 999,
                  backgroundColor: "rgba(0,0,0,0.5)",
                  overflow: "hidden",
                  border: "1px solid rgba(59,77,122,0.4)",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${progress}%`,
                    backgroundColor: progress >= 80 ? "#F59E0B" : "#0EA5E9",
                    borderRadius: 999,
                    boxShadow:
                      progress >= 80
                        ? "0 0 10px rgba(245,158,11,0.7)"
                        : "0 0 10px rgba(14,165,233,0.7)",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
