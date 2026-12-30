"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Certificate } from "@/lib/mock-data/certificates";
import {
  IconArrowRight,
  IconAward,
  IconCheck,
  IconClock,
  IconPrinter,
  IconSearch,
  IconShare,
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

export function VerifyLookup({ initialVerificationId }: { initialVerificationId?: string }) {
  const [queryId, setQueryId] = useState(initialVerificationId || "");
  const [loading, setLoading] = useState(Boolean(initialVerificationId));
  const [record, setRecord] = useState<VerifiedRecord | null>(null);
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
      {/* Lookup Bar */}
      <form onSubmit={handleFormSubmit} className="luxury-box p-6 sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <IconSearch className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#F1F4F9]/60" />
            <input
              type="text"
              value={queryId}
              onChange={(e) => setQueryId(e.target.value)}
              placeholder="Enter Verification ID (e.g. ver_abc123)"
              className="w-full rounded-xl border border-[#3B4D7A] bg-[#151B30] py-3 pr-4 pl-11 font-mono text-sm text-white placeholder:font-sans placeholder:text-[#F1F4F9]/45 focus:border-[#0EA5E9] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !queryId.trim()}
            className="btn-amber-cta inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold disabled:opacity-50"
          >
            <IconShieldCheck className="h-4 w-4" />
            {loading ? "Checking Ledger..." : "Verify Credential"}
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#F1F4F9]/65">
          <span>Sample registry ID:</span>
          <button
            type="button"
            onClick={() => {
              setQueryId("ver_abc123");
              runVerification("ver_abc123");
            }}
            className="rounded-md border border-[#3B4D7A] bg-[#151B30] px-2.5 py-1 font-mono font-semibold text-[#0EA5E9] transition-colors hover:border-[#0EA5E9]"
          >
            ver_abc123
          </button>
        </div>
      </form>

      {/* Valid Certificate Card */}
      {record && (
        <section className="luxury-box overflow-hidden p-0">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3B4D7A] bg-[#151B30] px-6 py-4 sm:px-8">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0EA5E9] text-[#151B30]">
                <IconCheck className="h-4 w-4" />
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
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
              <div className="space-y-4 md:col-span-8">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#F1F4F9]/60">
                    Credential Holder
                  </div>
                  <div className="mt-1 text-2xl font-bold text-white">{record.name}</div>
                </div>

                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#F1F4F9]/60">
                    Validated Competency
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-lg font-semibold text-[#0EA5E9]">
                    <IconAward className="h-5 w-5 text-[#F59E0B]" />
                    {record.skill}
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#3B4D7A] bg-[#151B30] p-5 text-center md:col-span-4">
                <div className="text-xs uppercase tracking-wider text-[#F1F4F9]/65">
                  Assessment Score
                </div>
                <div className="mt-1 text-4xl font-bold tabular-nums text-[#F59E0B]">
                  {record.score}%
                </div>
                <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#F1F4F9]/70">
                  <IconClock className="h-3.5 w-3.5 text-[#0EA5E9]" />
                  Issued {record.issuedAt}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#3B4D7A]/60 pt-5">
              <span className="text-xs text-[#F1F4F9]/65">
                Verification Source:{" "}
                <strong className="font-mono text-[#F1F4F9]">{record.source}</strong>
              </span>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyShareUrl}
                  className="btn-cyan-outline inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold"
                >
                  <IconShare className="h-3.5 w-3.5" />
                  {copied ? "Link Copied" : "Copy Verification URL"}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-cyan-outline inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold"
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
        <section className="luxury-box flex flex-col items-start gap-4 border-[#F59E0B]/50 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#F59E0B]/40 bg-[#F59E0B]/10 text-[#F59E0B]">
              <IconX className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-base font-semibold text-white">Credential Not Verified</h2>
              <p className="mt-1 text-sm text-[#F1F4F9]/75">{notFoundError}</p>
            </div>
          </div>

          <Link
            href="/assessments"
            className="btn-cyan-outline inline-flex shrink-0 items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold"
          >
            Earn Credential
            <IconArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>
      )}
    </div>
  );
}
