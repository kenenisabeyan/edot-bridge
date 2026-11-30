import { notFound } from "next/navigation";
import Link from "next/link";
import { mockJobs } from "@/lib/mock-data/jobs";

export default async function JobDetailPage({ params }: { params: Promise<{ jobId: string }> }) {
  const { jobId } = await params;
  const job = mockJobs.find(j => j.id === jobId);
  if (!job) return notFound();

  return (
    <div style={{ backgroundColor: "#151B30", minHeight: "100vh", padding: "0 0 80px", color: "#F1F4F9" }}>
      {/* Hero Header with Ambient Depth */}
      <div
        style={{
          background: "linear-gradient(180deg, rgba(25, 32, 56, 0.95) 0%, rgba(21, 27, 48, 0.98) 100%)",
          borderBottom: "1px solid rgba(59, 77, 122, 0.4)",
          padding: "56px 24px 44px",
          position: "relative",
          overflow: "hidden"
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -100,
            right: "15%",
            width: 380,
            height: 380,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(14, 165, 233, 0.12) 0%, transparent 70%)",
            filter: "blur(40px)",
            pointerEvents: "none"
          }}
        />

        <div style={{ maxWidth: 880, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <Link
            href="/jobs"
            style={{
              color: "#0EA5E9",
              textDecoration: "none",
              fontSize: 14,
              fontWeight: 700,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 22,
              padding: "6px 14px",
              borderRadius: 999,
              backgroundColor: "rgba(14, 165, 233, 0.1)",
              border: "1px solid rgba(14, 165, 233, 0.25)",
              transition: "all 0.2s ease"
            }}
          >
            ← Back to Jobs Board
          </Link>

          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
            <span
              style={{
                backgroundColor: "#0EA5E9",
                color: "#151B30",
                borderRadius: 999,
                padding: "4px 14px",
                fontSize: 12,
                fontWeight: 800,
                textTransform: "capitalize",
                letterSpacing: "0.02em"
              }}
            >
              {job.type}
            </span>
            <span
              style={{
                backgroundColor: "rgba(245, 158, 11, 0.15)",
                color: "#F59E0B",
                border: "1px solid rgba(245, 158, 11, 0.3)",
                borderRadius: 999,
                padding: "4px 12px",
                fontSize: 12,
                fontWeight: 700
              }}
            >
              🎯 Priority Match
            </span>
            <span style={{ color: "#F1F4F9", fontSize: 13, opacity: 0.7 }}>
              📅 Posted on {job.postedAt}
            </span>
          </div>

          <h1 style={{ color: "#FFFFFF", fontSize: 34, fontWeight: 900, margin: "0 0 14px", letterSpacing: "-0.02em" }}>
            {job.title}
          </h1>

          <div style={{ display: "flex", gap: 20, flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ color: "#FFFFFF", fontSize: 16, fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>
              🏢 {job.company}
            </span>
            <span style={{ color: "#0EA5E9", fontSize: 15, fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>
              📍 {job.location}
            </span>
            {job.salaryMin && job.salaryMax && (
              <span
                style={{
                  color: "#F59E0B",
                  fontSize: 15,
                  fontWeight: 800,
                  backgroundColor: "rgba(245, 158, 11, 0.12)",
                  padding: "4px 12px",
                  borderRadius: 8,
                  border: "1px solid rgba(245, 158, 11, 0.25)"
                }}
              >
                💰 ETB {job.salaryMin.toLocaleString()} - {job.salaryMax.toLocaleString()} / mo
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Luxury Container */}
      <div style={{ maxWidth: 880, margin: "0 auto", padding: "40px 24px 0" }}>
        <div
          className="luxury-box"
          style={{
            padding: "40px 36px",
            marginBottom: 32,
            position: "relative"
          }}
        >
          {/* Job Overview */}
          <h2 style={{ color: "#FFFFFF", fontSize: 22, fontWeight: 800, margin: "0 0 16px", display: "flex", alignItems: "center", gap: 10 }}>
            <span>💼</span> Role Overview & Scope
          </h2>
          <p style={{ color: "#F1F4F9", fontSize: 16, lineHeight: 1.85, margin: "0 0 32px", opacity: 0.92 }}>
            {job.description}
          </p>

          {/* Required Skills */}
          <h2 style={{ color: "#FFFFFF", fontSize: 20, fontWeight: 800, margin: "0 0 16px", display: "flex", alignItems: "center", gap: 10 }}>
            <span>⚡</span> Verified Skill Requirements
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 32 }}>
            {job.requiredSkills.map(skill => (
              <span
                key={skill}
                className="nested-box"
                style={{
                  color: "#F1F4F9",
                  borderRadius: 999,
                  padding: "8px 18px",
                  fontSize: 13,
                  fontWeight: 700,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  border: "1px solid rgba(14, 165, 233, 0.35)"
                }}
              >
                <span style={{ color: "#0EA5E9", fontWeight: 900 }}>✓</span> {skill}
              </span>
            ))}
          </div>

          {/* Verification Badge */}
          <div
            className="nested-box"
            style={{
              padding: "20px 24px",
              display: "flex",
              alignItems: "center",
              gap: 16,
              marginBottom: 36,
              border: "1px solid rgba(14, 165, 233, 0.3)",
              background: "linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(21, 27, 48, 0.8) 100%)"
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                backgroundColor: "#0EA5E9",
                color: "#151B30",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
                fontWeight: 900,
                flexShrink: 0,
                boxShadow: "0 0 16px rgba(14, 165, 233, 0.5)"
              }}
            >
              ★
            </div>
            <div>
              <p style={{ color: "#FFFFFF", fontWeight: 800, fontSize: 15, margin: "0 0 4px" }}>
                SkillBridge Verified Candidate Match
              </p>
              <p style={{ color: "#F1F4F9", fontSize: 13.5, margin: 0, opacity: 0.8, lineHeight: 1.5 }}>
                Applicants holding verified SkillBridge badges in these skills receive fast-tracked interview consideration directly from the {job.company} hiring committee.
              </p>
            </div>
          </div>

          {/* Action CTA */}
          <button
            className="btn-amber-cta"
            style={{
              width: "100%",
              padding: "18px 28px",
              fontSize: 16,
              fontWeight: 800,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10
            }}
          >
            <span>⚡</span> One-Click Apply with SkillBridge Portfolio
          </button>
        </div>

        {/* Back Link */}
        <div style={{ textAlign: "center" }}>
          <Link
            href="/jobs"
            style={{
              color: "#0EA5E9",
              fontSize: 14,
              fontWeight: 700,
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "8px 16px",
              borderRadius: 8,
              transition: "all 0.2s ease"
            }}
          >
            ← View All Available Roles
          </Link>
        </div>
      </div>
    </div>
  );
}
