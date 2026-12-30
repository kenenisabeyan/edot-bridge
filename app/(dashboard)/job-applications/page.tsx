"use client";
import { mockJobs } from "@/lib/mock-data/jobs";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import Link from "next/link";

const statusColors: Record<string, { bg: string; text: string; label: string }> = {
  submitted: { bg: "rgba(16,185,129,0.15)", text: "#10B981", label: "Dispatched via Portfolio" },
  pending: { bg: "rgba(245,158,11,0.15)", text: "#F59E0B", label: "Pending Review" },
  interview: { bg: "rgba(14,165,233,0.15)", text: "#0EA5E9", label: "Interview Scheduled" },
  rejected: { bg: "rgba(59,77,122,0.3)", text: "#F1F4F9", label: "Not Selected" },
};

export default function JobApplicationsPage() {
  const [appliedJobs] = useLocalStorage<string[]>("skillbridge_applied_jobs", []);

  const liveApps = appliedJobs
    .map((id) => mockJobs.find((j) => j.id === id))
    .filter((j): j is (typeof mockJobs)[number] => Boolean(j))
    .map((job) => ({
      ...job,
      status: "submitted",
      appliedAt: "Just now",
    }));

  const baselineApps = mockJobs
    .slice(0, 2)
    .filter((job) => !appliedJobs.includes(job.id))
    .map((job, i) => ({
      ...job,
      status: i === 0 ? "pending" : "interview",
      appliedAt: i === 0 ? "3 days ago" : "1 week ago",
    }));

  const apps = [...liveApps, ...baselineApps];

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto" }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ color: "#FFFFFF", fontSize: 32, fontWeight: 900, margin: "0 0 6px" }}>
          My Job Applications
        </h1>
        <p style={{ color: "#F1F4F9", fontSize: 15, margin: 0, opacity: 0.8 }}>
          Track your verified One-Click submissions, interview invitations, and active recruiter matches.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {apps.map((job) => {
          const s = statusColors[job.status] || statusColors.pending;
          return (
            <div
              key={job.id}
              className="luxury-box"
              style={{
                padding: "24px 28px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 16,
              }}
            >
              <div>
                <h3 style={{ color: "#FFFFFF", fontSize: 20, fontWeight: 800, margin: "0 0 4px" }}>
                  <Link href={`/jobs/${job.id}`} style={{ color: "inherit", textDecoration: "none" }}>
                    {job.title}
                  </Link>
                </h3>
                <p style={{ color: "#0EA5E9", fontSize: 14, fontWeight: 700, margin: "0 0 4px" }}>
                  {job.company} • {job.location}
                </p>
                <p style={{ color: "#F1F4F9", fontSize: 12, margin: 0, opacity: 0.6 }}>
                  Applied {job.appliedAt}
                </p>
              </div>

              <span
                className="nested-box"
                style={{
                  color: s.text,
                  border: `1px solid ${s.text}`,
                  padding: "6px 16px",
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 800,
                }}
              >
                {s.label}
              </span>
            </div>
          );
        })}

        <div
          className="luxury-box"
          style={{
            border: "1.5px dashed rgba(59, 77, 122, 0.6)",
            padding: 28,
            textAlign: "center",
            marginTop: 12,
          }}
        >
          <p style={{ color: "#F1F4F9", fontSize: 14, margin: "0 0 12px", opacity: 0.85 }}>
            🚀 Want more verified employer matches? Keep your certificates and portfolio updated.
          </p>
          <Link
            href="/jobs"
            style={{
              color: "#0EA5E9",
              fontWeight: 800,
              fontSize: 14,
              textDecoration: "none",
            }}
          >
            Explore Open Tech Jobs →
          </Link>
        </div>
      </div>
    </div>
  );
}
