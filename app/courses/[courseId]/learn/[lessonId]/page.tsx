"use client";
import { useState, use } from "react";
import { notFound } from "next/navigation";
import { mockCourses } from "@/lib/mock-data/courses";
import { VideoLesson } from "@/components/courses/VideoLesson";
import { TranslationButton } from "@/components/courses/TranslationButton";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import Link from "next/link";

const DEFAULT_PLAYGROUND_CODE = `// Interactive Lesson Playground
// Try modifying the component below:
function WelcomeGreeting({ name }) {
  return (
    <div className="card">
      <h3>Welcome to SkillBridge, {name}!</h3>
      <p>Verified skill learning in your language.</p>
    </div>
  );
}

console.log("Component initialized successfully!");`;

export default function LessonPage({
  params,
}: {
  params: Promise<{ courseId: string; lessonId: string }>;
}) {
  const { courseId, lessonId } = use(params);

  const [code, setCode] = useState(DEFAULT_PLAYGROUND_CODE);
  const [consoleOutput, setConsoleOutput] = useState<string>("Ready to execute code.");
  const [completedLessons, setCompletedLessons] = useLocalStorage<string[]>(
    "skillbridge_completed_lessons",
    []
  );

  const course = mockCourses.find((c) => c.id === courseId);
  if (!course) return notFound();

  const lessonIndex = course.lessons.findIndex((l) => l.id === lessonId);
  if (lessonIndex === -1) return notFound();
  const lesson = course.lessons[lessonIndex];
  const prevLesson = course.lessons[lessonIndex - 1];
  const nextLesson = course.lessons[lessonIndex + 1];

  const lessonKey = `${courseId}:${lessonId}`;
  const completed = completedLessons.includes(lessonKey);

  const toggleCompleted = () => {
    setCompletedLessons((prev) =>
      prev.includes(lessonKey)
        ? prev.filter((item) => item !== lessonKey)
        : [...prev, lessonKey]
    );
  };

  const runCode = () => {
    try {
      const logs: string[] = [];
      logs.push("Executing playground script...");
      if (code.includes("console.log")) {
        const matches = code.match(/console\.log\((.*?)\)/g);
        if (matches) {
          matches.forEach((m) => {
            const inner = m.replace("console.log(", "").replace(")", "").replace(/['"]/g, "");
            logs.push(`> ${inner}`);
          });
        }
      }
      logs.push("✓ Execution complete (0 errors).");
      setConsoleOutput(logs.join("\n"));
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : "Unknown execution error";
      setConsoleOutput(`Error: ${message}`);
    }
  };

  return (
    <div style={{ backgroundColor: "#151B30", minHeight: "100vh", padding: "0 0 80px", color: "#F1F4F9" }}>
      {/* Top sticky navigation bar */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          background: "linear-gradient(180deg, rgba(25, 32, 56, 0.95) 0%, rgba(21, 27, 48, 0.98) 100%)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(59, 77, 122, 0.4)",
          padding: "16px 24px"
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Link
              href={`/courses/${courseId}`}
              style={{
                color: "#0EA5E9",
                textDecoration: "none",
                fontSize: 14,
                fontWeight: 700,
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "4px 12px",
                borderRadius: 999,
                backgroundColor: "rgba(14, 165, 233, 0.1)",
                border: "1px solid rgba(14, 165, 233, 0.25)"
              }}
            >
              ← Back to Course
            </Link>
            <span style={{ color: "rgba(255,255,255,0.2)" }}>|</span>
            <span style={{ color: "#FFFFFF", fontSize: 14, fontWeight: 800 }}>
              {course.title}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                backgroundColor: "rgba(255,255,255,0.08)",
                color: "#F1F4F9",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: 999,
                padding: "4px 14px",
                fontSize: 12,
                fontWeight: 700
              }}
            >
              Lesson {lessonIndex + 1} of {course.lessons.length}
            </span>
            <button
              onClick={toggleCompleted}
              style={{
                backgroundColor: completed ? "#0EA5E9" : "#F59E0B",
                color: "#151B30",
                border: "none",
                borderRadius: 10,
                padding: "8px 18px",
                fontSize: 12.5,
                fontWeight: 800,
                cursor: "pointer",
                boxShadow: completed ? "0 0 14px rgba(14, 165, 233, 0.4)" : "0 0 14px rgba(245, 158, 11, 0.4)",
                transition: "all 0.2s ease"
              }}
            >
              {completed ? "✓ Lesson Completed (+50 XP)" : "Mark as Completed"}
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "36px 24px 0" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 32 }}>

          {/* Left: Main Lesson Area */}
          <div style={{ display: "flex", flexDirection: "column", gap: 28, gridColumn: "span 2" }}>
            {lesson.videoUrl && (
              <div
                style={{
                  borderRadius: 20,
                  overflow: "hidden",
                  border: "1px solid rgba(59, 77, 122, 0.5)",
                  backgroundColor: "#151B30",
                  boxShadow: "0 12px 40px rgba(0, 0, 0, 0.5)"
                }}
              >
                <VideoLesson videoUrl={lesson.videoUrl} title={lesson.title} />
              </div>
            )}

            {/* Lesson Title & Notes Container */}
            <div
              className="luxury-box"
              style={{
                padding: "36px 36px",
                position: "relative"
              }}
            >
              <h1 style={{ color: "#FFFFFF", fontSize: 28, fontWeight: 900, margin: "0 0 16px", letterSpacing: "-0.02em" }}>
                {lesson.title}
              </h1>
              <div style={{ color: "#F1F4F9", fontSize: 16, lineHeight: 1.85, margin: "0 0 28px", opacity: 0.9 }}>
                <p style={{ margin: 0 }}>{lesson.content}</p>
              </div>

              {/* Translation Integration */}
              <div style={{ marginTop: 24 }}>
                <TranslationButton text={lesson.content} />
              </div>
            </div>

            {/* Interactive Code Playground Tab */}
            <div
              className="luxury-box"
              style={{
                overflow: "hidden",
                position: "relative"
              }}
            >
              <div
                style={{
                  padding: "16px 24px",
                  borderBottom: "1px solid rgba(59, 77, 122, 0.4)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background: "linear-gradient(90deg, rgba(25, 32, 56, 0.9) 0%, rgba(21, 27, 48, 0.95) 100%)"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ display: "flex", gap: 6 }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#EF4444" }} />
                    <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#F59E0B" }} />
                    <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#10B981" }} />
                  </div>
                  <span style={{ color: "#0EA5E9", fontSize: 13, fontWeight: 800, letterSpacing: "0.02em" }}>
                    ⚡ Hands-On Code Playground
                  </span>
                  <span style={{ color: "#F1F4F9", fontSize: 12, opacity: 0.6 }}>
                    React / JavaScript
                  </span>
                </div>
                <button
                  onClick={runCode}
                  className="btn-amber-cta"
                  style={{
                    borderRadius: 8,
                    padding: "7px 18px",
                    fontWeight: 800,
                    fontSize: 13,
                    cursor: "pointer"
                  }}
                >
                  Run Code ▶
                </button>
              </div>

              {/* Code Editor Area */}
              <div style={{ padding: "20px 24px" }}>
                <textarea
                  rows={9}
                  value={code}
                  onChange={e => setCode(e.target.value)}
                  className="nested-box"
                  style={{
                    width: "100%",
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                    fontSize: 13.5,
                    borderRadius: 12,
                    color: "#0EA5E9",
                    padding: "16px 18px",
                    outline: "none",
                    lineHeight: 1.6,
                    resize: "vertical",
                    border: "1px solid rgba(14, 165, 233, 0.25)"
                  }}
                />
              </div>

              {/* Console Output */}
              <div
                style={{
                  backgroundColor: "rgba(0,0,0,0.45)",
                  padding: "14px 24px",
                  borderTop: "1px solid rgba(59, 77, 122, 0.3)"
                }}
              >
                <p style={{ color: "#0EA5E9", fontSize: 11, fontWeight: 800, margin: "0 0 6px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Console Output:
                </p>
                <pre style={{ color: "#F1F4F9", fontSize: 12.5, margin: 0, fontFamily: "monospace", whiteSpace: "pre-wrap", opacity: 0.9 }}>
                  {consoleOutput}
                </pre>
              </div>
            </div>

            {/* Navigation buttons */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 10 }}>
              {prevLesson ? (
                <Link
                  href={`/courses/${courseId}/learn/${prevLesson.id}`}
                  className="nested-box"
                  style={{
                    color: "#0EA5E9",
                    borderRadius: 12,
                    padding: "12px 24px",
                    fontWeight: 700,
                    fontSize: 14,
                    textDecoration: "none",
                    border: "1px solid rgba(14, 165, 233, 0.3)"
                  }}
                >
                  ← Previous Lesson
                </Link>
              ) : <div />}

              {nextLesson ? (
                <Link
                  href={`/courses/${courseId}/learn/${nextLesson.id}`}
                  className="btn-amber-cta"
                  style={{
                    borderRadius: 12,
                    padding: "14px 28px",
                    fontWeight: 800,
                    fontSize: 14,
                    textDecoration: "none"
                  }}
                >
                  Next Lesson →
                </Link>
              ) : (
                <Link
                  href={`/courses/${courseId}`}
                  style={{
                    backgroundColor: "#0EA5E9",
                    color: "#151B30",
                    borderRadius: 12,
                    padding: "14px 28px",
                    fontWeight: 800,
                    fontSize: 14,
                    textDecoration: "none",
                    boxShadow: "0 0 16px rgba(14, 165, 233, 0.4)"
                  }}
                >
                  Finish Course 🎉
                </Link>
              )}
            </div>
          </div>

          {/* Right Sidebar: Course Progress & Curriculum */}
          <div>
            <div
              className="luxury-box"
              style={{
                overflow: "hidden",
                position: "sticky",
                top: 88
              }}
            >
              <div
                style={{
                  background: "linear-gradient(90deg, rgba(25, 32, 56, 0.95) 0%, rgba(21, 27, 48, 0.98) 100%)",
                  padding: "18px 22px",
                  borderBottom: "1px solid rgba(59, 77, 122, 0.4)"
                }}
              >
                <p style={{ color: "#0EA5E9", fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", margin: "0 0 4px" }}>
                  Curriculum Progress
                </p>
                <h4 style={{ color: "#FFFFFF", fontSize: 16, fontWeight: 800, margin: 0 }}>
                  {course.title}
                </h4>
              </div>

              <div style={{ display: "flex", flexDirection: "column" }}>
                {course.lessons.map((l, idx) => {
                  const isActive = l.id === lessonId;
                  return (
                    <Link
                      key={l.id}
                      href={`/courses/${courseId}/learn/${l.id}`}
                      style={{
                        padding: "14px 20px",
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        textDecoration: "none",
                        backgroundColor: isActive ? "rgba(14, 165, 233, 0.12)" : "transparent",
                        borderLeft: isActive ? "4px solid #0EA5E9" : "4px solid transparent",
                        borderBottom: "1px solid rgba(59, 77, 122, 0.2)",
                        transition: "all 0.18s ease"
                      }}
                    >
                      <span
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: "50%",
                          backgroundColor: isActive ? "#0EA5E9" : "rgba(59, 77, 122, 0.3)",
                          color: isActive ? "#151B30" : "#F1F4F9",
                          border: `1px solid ${isActive ? "#0EA5E9" : "rgba(59, 77, 122, 0.5)"}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 12,
                          fontWeight: 800,
                          flexShrink: 0
                        }}
                      >
                        {idx + 1}
                      </span>
                      <span
                        style={{
                          color: isActive ? "#FFFFFF" : "#F1F4F9",
                          fontSize: 13.5,
                          fontWeight: isActive ? 800 : 500,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          opacity: isActive ? 1 : 0.8
                        }}
                      >
                        {l.title}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
