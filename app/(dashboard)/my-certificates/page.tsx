"use client";
import { useState } from "react";
import { mockCertificates, type Certificate } from "@/lib/mock-data/certificates";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import Link from "next/link";

export default function MyCertificatesPage() {
  const [earnedCerts] = useLocalStorage<Certificate[]>("skillbridge_earned_certificates", []);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const allCertificates = [
    ...earnedCerts,
    ...mockCertificates.filter(
      (mc) => !earnedCerts.some((ec) => ec.verificationId === mc.verificationId)
    ),
  ];

  const handleShare = (cert: Certificate) => {
    const url = `${window.location.origin}/verify/${cert.verificationId}`;
    navigator.clipboard?.writeText(url);
    setCopiedId(cert.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handlePrintModal = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Print Styles for Certificate */}
      <style jsx global>{`
        @media print {
          body {
            background-color: #FFFFFF !important;
          }
          nav, header, footer, aside, .no-print {
            display: none !important;
          }
          .cert-modal {
            position: static !important;
            box-shadow: none !important;
            padding: 0 !important;
            border: 2px solid #151B30 !important;
          }
        }
      `}</style>

      {/* Header */}
      <div className="mb-8">
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, backgroundColor: "rgba(14,165,233,0.12)", border: "1px solid rgba(14,165,233,0.3)", borderRadius: 999, padding: "5px 16px", marginBottom: 14 }}>
          <span style={{ color: "#0EA5E9", fontSize: 13, fontWeight: 800 }}>⚡ Cryptographically Verifiable Credentials</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white mb-2 tracking-tight">My Certificates & Badges</h1>
        <p className="text-[#F1F4F9]/80 font-medium text-base">Your verified skill certifications, recognized and accepted by hiring partners across East Africa.</p>
      </div>

      {allCertificates.length === 0 ? (
        <div className="luxury-box text-center py-24 p-8 shadow-2xl">
          <div className="text-6xl mb-4">🏆</div>
          <h2 className="text-xl font-extrabold text-white mb-2">No certificates yet</h2>
          <p className="text-[#F1F4F9]/75 font-medium text-sm max-w-sm mx-auto">
            Complete an assessment with a passing score to earn your first verified certificate.
          </p>
          <Link
            href="/assessments"
            className="btn-amber-cta mt-6 inline-flex items-center px-6 py-3 rounded-xl font-bold text-sm shadow-sm"
          >
            Take an Assessment →
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {allCertificates.map((cert) => (
            <div
              key={cert.id}
              className="luxury-box p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 transition-all"
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shrink-0 bg-[#151B30] border-2 border-[#F59E0B] shadow-[0_0_16px_rgba(245,158,11,0.25)]"
                >
                  🎓
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-white">{cert.skillName} Certified</h3>
                  <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                    <span className="text-sm text-[#F1F4F9]/85 font-bold">
                      Exam Score: <span className="text-[#0EA5E9] font-black">{cert.score}%</span>
                    </span>
                    <span className="text-xs text-white/30">•</span>
                    <span className="text-xs text-[#F1F4F9]/70 font-semibold">
                      Issued: {cert.issuedAt}
                    </span>
                  </div>
                  <p className="text-xs text-[#F1F4F9]/60 font-semibold mt-1 font-mono">
                    Verification ID: <span className="text-[#0EA5E9] font-bold">{cert.verificationId}</span>
                  </p>
                </div>
              </div>

              <div className="flex gap-2.5 shrink-0 flex-wrap">
                <Link
                  href={`/verify/${cert.verificationId}`}
                  className="nested-box"
                  style={{
                    backgroundColor: "rgba(21, 27, 48, 0.7)",
                    color: "#10B981",
                    borderRadius: 12,
                    padding: "10px 16px",
                    fontSize: 13,
                    fontWeight: 700,
                    textDecoration: "none",
                    border: "1px solid rgba(16, 185, 129, 0.35)"
                  }}
                >
                  🛡️ Verify
                </Link>
                <button
                  onClick={() => handleShare(cert)}
                  className="nested-box"
                  style={{
                    backgroundColor: copiedId === cert.id ? "#0EA5E9" : "rgba(21, 27, 48, 0.7)",
                    color: copiedId === cert.id ? "#151B30" : "#0EA5E9",
                    borderRadius: 12,
                    padding: "10px 18px",
                    fontSize: 13,
                    fontWeight: 700,
                    cursor: "pointer",
                    border: "1px solid rgba(14, 165, 233, 0.3)"
                  }}
                >
                  {copiedId === cert.id ? "✓ Link Copied!" : "🔗 Share"}
                </button>
                <button
                  onClick={() => setSelectedCert(cert)}
                  className="btn-amber-cta"
                  style={{
                    borderRadius: 12,
                    padding: "10px 20px",
                    fontSize: 13,
                    fontWeight: 800,
                    cursor: "pointer"
                  }}
                >
                  📜 View & Print
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Interactive Certificate Modal */}
      {selectedCert && (
        <div
          className="no-print"
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(10, 14, 26, 0.85)",
            backdropFilter: "blur(12px)",
            zIndex: 999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 24
          }}
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="cert-modal luxury-box"
            style={{
              maxWidth: 740,
              width: "100%",
              overflow: "hidden",
              border: "1.5px solid rgba(245, 158, 11, 0.45)",
              boxShadow: "0 24px 80px rgba(0,0,0,0.8), 0 0 40px rgba(245,158,11,0.2)"
            }}
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header Actions */}
            <div
              className="no-print"
              style={{
                background: "linear-gradient(90deg, rgba(25, 32, 56, 0.95) 0%, rgba(21, 27, 48, 0.98) 100%)",
                padding: "14px 24px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid rgba(59, 77, 122, 0.4)"
              }}
            >
              <span style={{ color: "#0EA5E9", fontSize: 13, fontWeight: 800 }}>
                Official SkillBridge Verification Document
              </span>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <button
                  onClick={handlePrintModal}
                  className="btn-amber-cta"
                  style={{
                    borderRadius: 8,
                    padding: "7px 16px",
                    fontSize: 12,
                    fontWeight: 800,
                    cursor: "pointer"
                  }}
                >
                  🖨️ Print / Download PDF
                </button>
                <button
                  onClick={() => setSelectedCert(null)}
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    border: "none",
                    borderRadius: 8,
                    color: "#FFFFFF",
                    fontSize: 16,
                    cursor: "pointer",
                    padding: "4px 10px",
                    fontWeight: 800
                  }}
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Certificate Paper */}
            <div style={{ padding: "48px 44px", textAlign: "center", border: "8px solid rgba(245, 158, 11, 0.3)", margin: 16, borderRadius: 16, backgroundColor: "#151B30" }}>
              {/* Emblem */}
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: "50%",
                  backgroundColor: "rgba(245, 158, 11, 0.15)",
                  color: "#F59E0B",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 36,
                  margin: "0 auto 20px",
                  border: "2px solid #F59E0B",
                  boxShadow: "0 0 20px rgba(245, 158, 11, 0.3)"
                }}
              >
                🏆
              </div>

              <h2 style={{ color: "#0EA5E9", fontSize: 13, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.15em", margin: "0 0 6px" }}>
                SkillBridge Global Education & Verification
              </h2>

              <h1 style={{ color: "#FFFFFF", fontSize: 28, fontWeight: 900, margin: "0 0 16px" }}>
                Certificate of Technical Mastery
              </h1>

              <p style={{ color: "#F1F4F9", fontSize: 14, margin: "0 0 8px", opacity: 0.8 }}>
                This is proudly presented to certify that
              </p>

              <h3 style={{ color: "#F59E0B", fontSize: 26, fontWeight: 900, margin: "0 0 16px" }}>
                Kenenisa Beyan
              </h3>

              <p style={{ color: "#F1F4F9", fontSize: 15, lineHeight: 1.6, maxWidth: 480, margin: "0 auto 28px", opacity: 0.9 }}>
                has successfully passed the proctored assessment in <strong>{selectedCert.skillName}</strong> with an outstanding score of <strong>{selectedCert.score}%</strong>.
              </p>

              {/* Signature / Metadata Grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, borderTop: "1.5px solid rgba(59, 77, 122, 0.5)", paddingTop: 24, maxWidth: 520, margin: "0 auto" }}>
                <div>
                  <p style={{ color: "#FFFFFF", fontSize: 14, fontWeight: 800, margin: "0 0 2px" }}>
                    Dr. Dawit Haile
                  </p>
                  <p style={{ color: "#0EA5E9", fontSize: 12, margin: 0, fontWeight: 600 }}>
                    Director of Technical Curriculum
                  </p>
                </div>
                <div>
                  <p style={{ color: "#F59E0B", fontSize: 13, fontWeight: 800, fontFamily: "monospace", margin: "0 0 2px" }}>
                    {selectedCert.verificationId}
                  </p>
                  <p style={{ color: "#F1F4F9", fontSize: 12, margin: 0, opacity: 0.7 }}>
                    Issued on {selectedCert.issuedAt}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
