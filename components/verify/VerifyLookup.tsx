"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { mockCertificates, type Certificate } from "@/lib/mock-data/certificates";
import {
  CertificateSeal,
  IconArrowRight,
  IconAward,
  IconCheck,
  IconClock,
  IconCopy,
  IconPrinter,
  IconSearch,
  IconShieldCheck,
  IconX,
} from "@/components/ui/Icons";

interface VerifiedRecord {
  valid: boolean;
  verificationId: string;
  name: string;
  skill: string;
  score: number;
  issuedAt: string;
  source: string;
}

function resolveInitialMockRecord(verificationId?: string): VerifiedRecord | null {
  if (!verificationId) return null;
  const cleanId = verificationId.trim().toLowerCase();
  const seeded = mockCertificates.find(
    (c) => c.verificationId.toLowerCase() === cleanId
  );
  if (!seeded) return null;
  return {
    valid: true,
    verificationId: seeded.verificationId,
    name: "Kenenisa Beyan",
    skill: `${seeded.skillName} Fundamentals Assessment`,
    score: seeded.score,
    issuedAt: seeded.issuedAt,
    source: "registry",
  };
}

export function VerifyLookup({ initialVerificationId }: { initialVerificationId?: string }) {
  const initialSeeded = resolveInitialMockRecord(initialVerificationId);
  const [queryId, setQueryId] = useState(initialVerificationId || "");
  const [loading, setLoading] = useState(
    Boolean(initialVerificationId && !initialSeeded)
  );
  const [record, setRecord] = useState<VerifiedRecord | null>(initialSeeded);
  const [notFoundError, setNotFoundError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function runVerification(targetId: string) {
    const cleanId = targetId.trim();
    if (!cleanId) return;

    setLoading(true);
    setNotFoundError(null);
    setRecord(null);

    try {
      // Check browser-earned certificates first for immediate offline/demo feedback
      const storedRaw = window.localStorage.getItem("skillbridge_earned_certificates");
      if (storedRaw) {
        const localCerts = JSON.parse(storedRaw) as Certificate[];
        const matched = localCerts.find(
          (c) => c.verificationId.toLowerCase() === cleanId.toLowerCase()
        );
        if (matched) {
          setRecord({
            valid: true,
            verificationId: matched.verificationId,
            name: "Verified Candidate",
            skill: matched.skillName,
            score: matched.score,
            issuedAt: matched.issuedAt,
            source: "workspace-ledger",
          });
          setLoading(false);
          return;
        }
      }

      const res = await fetch(`/api/certificates/${encodeURIComponent(cleanId)}`);
      if (!res.ok) {
        setNotFoundError(
          `No credential matching "${cleanId}" exists in the public SkillBridge registry.`
        );
      } else {
        const data = (await res.json()) as VerifiedRecord;
        if (data.valid) {
          setRecord(data);
        } else {
          setNotFoundError(`Verification ID "${cleanId}" returned invalid status.`);
        }
      }
    } catch {
      setNotFoundError("Verification service temporarily unavailable.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!initialVerificationId) return;
    let active = true;
    fetch(`/api/certificates/${encodeURIComponent(initialVerificationId)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        if (data?.valid) {
          setRecord(data);
        } else {
          try {
            const raw = window.localStorage.getItem("skillbridge_earned_certificates");
            const localCerts = raw ? (JSON.parse(raw) as Certificate[]) : [];
            const matched = localCerts.find(
              (c) => c.verificationId.toLowerCase() === initialVerificationId.toLowerCase()
            );
            if (matched) {
              setRecord({
                valid: true,
                verificationId: matched.verificationId,
                name: "Verified Candidate",
                skill: matched.skillName,
                score: matched.score,
                issuedAt: matched.issuedAt,
                source: "workspace-ledger",
              });
            } else {
              setNotFoundError(
                `No credential matching "${initialVerificationId}" was found in the registry.`
              );
            }
          } catch {
            setNotFoundError(
              `No credential matching "${initialVerificationId}" was found in the registry.`
            );
          }
        }
      })
      .catch(() => {
        if (active) setNotFoundError("Unable to contact credential ledger.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [initialVerificationId]);

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    runVerification(queryId);
  }

  function handleCopyShareUrl() {
    if (!record) return;
    const shareUrl = `${window.location.origin}/verify/${record.verificationId}`;
    navigator.clipboard?.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="space-y-8">
      {/* Unified Lookup Panel */}
      <form onSubmit={handleFormSubmit} className="sb-panel p-6 sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <IconSearch className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#F1F4F9]/55" />
            <input
              type="text"
              value={queryId}
              onChange={(e) => setQueryId(e.target.value)}
              placeholder="Enter Verification ID (e.g. ver_abc123)"
              className="sb-input h-11 pr-4 pl-10 font-mono text-sm placeholder:font-sans"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !queryId.trim()}
            className="btn-amber-cta h-11 shrink-0 px-6 disabled:opacity-50"
          >
            <IconShieldCheck className="h-4 w-4" />
            {loading ? "Checking Ledger..." : "Verify Credential"}
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#3B4D7A]/22 pt-3.5 text-xs text-[#F1F4F9]/60">
          <span>Sample registry ID:</span>
          <button
            type="button"
            onClick={() => {
              setQueryId("ver_abc123");
              runVerification("ver_abc123");
            }}
            className="btn-cyan-outline h-7 px-2.5 font-mono text-xs text-[#0EA5E9]"
          >
            ver_abc123
          </button>
        </div>
      </form>

      {/* Valid Certificate Record */}
      {record && (
        <section className="sb-workbench">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3B4D7A]/26 bg-[#12182B] px-6 py-4 sm:px-8">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#0EA5E9] text-[#151B30]">
                <IconCheck className="h-3.5 w-3.5" />
              </span>
              <span className="text-sm font-semibold text-white">
                Authentic SkillBridge Credential
              </span>
            </div>
            <span className="rounded-md border border-[#0EA5E9]/40 bg-[#0EA5E9]/10 px-2.5 py-1 font-mono text-xs font-semibold text-[#0EA5E9]">
              {record.verificationId}
            </span>
          </div>

          <div className="p-6 sm:p-8">
            <div className="grid grid-cols-1 divide-y divide-[#3B4D7A]/22 md:grid-cols-12 md:items-center md:divide-x md:divide-y-0">
              <div className="flex items-start gap-5 pb-6 md:col-span-8 md:pr-6 md:pb-0">
                <CertificateSeal className="hidden shrink-0 sm:block" size={56} />
                <div className="space-y-4">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#F1F4F9]/55">
                      Credential Holder
                    </div>
                    <div className="mt-1 text-2xl font-bold text-white">{record.name}</div>
                  </div>

                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#F1F4F9]/55">
                      Validated Competency
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-lg font-semibold text-[#0EA5E9]">
                      <IconAward className="h-5 w-5 text-[#F59E0B]" />
                      {record.skill}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 text-left md:col-span-4 md:pl-8 md:pt-0">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#F1F4F9]/55">
                  Assessment Score
                </div>
                <div className="mt-1 text-4xl font-bold tabular-nums text-[#F59E0B]">
                  {record.score}%
                </div>
                <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#F1F4F9]/65">
                  <IconClock className="h-3.5 w-3.5 text-[#0EA5E9]" />
                  Issued {record.issuedAt}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#3B4D7A]/22 pt-5">
              <span className="text-xs text-[#F1F4F9]/60">
                Verification Source:{" "}
                <strong className="font-mono text-[#F1F4F9]">{record.source}</strong>
              </span>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyShareUrl}
                  className="btn-cyan-outline h-9 px-3.5 text-xs"
                >
                  {copied ? (
                    <IconCheck className="h-3.5 w-3.5 text-[#0EA5E9]" />
                  ) : (
                    <IconCopy className="h-3.5 w-3.5" />
                  )}
                  {copied ? "Copied Share Link" : "Copy Verification URL"}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-cyan-outline h-9 px-3.5 text-xs"
                >
                  <IconPrinter className="h-3.5 w-3.5" />
                  Print Record
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Not Found State */}
      {notFoundError && (
        <section className="luxury-box-amber flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#F59E0B]/40 bg-[#F59E0B]/10 text-[#F59E0B]">
              <IconX className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-base font-semibold text-white">Credential Not Verified</h2>
              <p className="mt-1 text-sm text-[#F1F4F9]/75">{notFoundError}</p>
            </div>
          </div>

          <Link href="/assessments" className="btn-cyan-outline h-9 shrink-0 px-4 text-xs">
            Earn Credential
            <IconArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>
      )}
    </div>
  );
}
