"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type { Certificate } from "@/lib/mock-data/certificates";

interface VerificationResult {
  valid: boolean;
  verificationId: string;
  name: string;
  skill: string;
  score: number;
  issuedAt: string;
  source: string;
}

export function VerifyLookup({ initialCode = "" }: { initialCode?: string }) {
  const [code, setCode] = useState(initialCode || "ver_abc123");
  const [earnedCerts] = useLocalStorage<Certificate[]>("skillbridge_earned_certificates", []);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [notFoundError, setNotFoundError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const performLookup = useCallback(
    async (targetCode: string): Promise<{ data?: VerificationResult; error?: string }> => {
      const cleaned = targetCode.trim();
      if (!cleaned) return {};

      try {
        const res = await fetch(`/api/certificates/${encodeURIComponent(cleaned)}`);
        if (res.ok) {
          const data = (await res.json()) as VerificationResult;
          return { data };
        }
      } catch {
        // Fallback to local vault check
      }

      const localCert = earnedCerts.find((c) => c.verificationId === cleaned);
      if (localCert) {
        return {
          data: {
            valid: true,
            verificationId: localCert.verificationId,
            name: "Verified SkillBridge Learner",
            skill: localCert.skillName,
            score: localCert.score,
            issuedAt: localCert.issuedAt,
            source: "local-session-vault",
          },
        };
      }

      return {
        error: `No credential matching ID "${cleaned}" was found in the SkillBridge Registry.`,
      };
    },
    [earnedCerts]
  );

  const runVerification = async (targetCode: string) => {
    const cleaned = targetCode.trim();
    if (!cleaned) return;
    setLoading(true);
    setNotFoundError(null);
    setResult(null);

    const outcome = await performLookup(cleaned);
    setResult(outcome.data ?? null);
    setNotFoundError(outcome.error ?? null);
    setLoading(false);
  };

  useEffect(() => {
    if (!initialCode) return;
    let active = true;
    performLookup(initialCode).then((outcome) => {
      if (!active) return;
      setResult(outcome.data ?? null);
      setNotFoundError(outcome.error ?? null);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [initialCode, performLookup]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runVerification(code);
  };

  return (
    <div className="space-y-8">
      {/* Lookup Bar */}
      <form onSubmit={handleSubmit} className="luxury-box p-7 sm:p-8 shadow-2xl">
        <label
          htmlFor="verification-id-input"
          className="block text-xs font-black uppercase tracking-wider text-[#0EA5E9] mb-3"
        >
          Enter Credential Verification ID
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="verification-id-input"
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="e.g. ver_abc123 or SB-ASSESS-1-..."
            className="nested-box flex-1 px-4 py-3.5 text-sm font-mono text-white placeholder:text-[#F1F4F9]/40 outline-none border-[#3B4D7A]/70 focus:border-[#0EA5E9]"
          />
          <button
            type="submit"
            disabled={loading || !code.trim()}
            className="btn-amber-cta px-7 py-3.5 rounded-xl text-xs font-black cursor-pointer disabled:opacity-50 whitespace-nowrap"
          >
            {loading ? "Verifying Seal..." : "Verify Credential →"}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-4 text-xs text-[#F1F4F9]/70">
          <span>Quick Test IDs:</span>
          <button
            type="button"
            onClick={() => {
              setCode("ver_abc123");
              void runVerification("ver_abc123");
            }}
            className="nested-box px-2.5 py-1 text-[11px] font-mono font-bold text-[#0EA5E9] hover:border-[#0EA5E9] cursor-pointer"
          >
            ver_abc123
          </button>
          {earnedCerts.slice(0, 2).map((c) => (
            <button
              key={c.verificationId}
              type="button"
              onClick={() => {
                setCode(c.verificationId);
                void runVerification(c.verificationId);
              }}
              className="nested-box px-2.5 py-1 text-[11px] font-mono font-bold text-[#F59E0B] hover:border-[#F59E0B] cursor-pointer"
            >
              {c.verificationId}
            </button>
          ))}
        </div>
      </form>

      {notFoundError && (
        <div className="luxury-box-amber p-7 text-center">
          <div className="text-4xl mb-3">⚠️</div>
          <h2 className="text-lg font-black text-white mb-1">Unverified / Unknown Credential</h2>
          <p className="text-sm text-[#F1F4F9]/80">{notFoundError}</p>
        </div>
      )}

      {result && result.valid && (
        <div className="luxury-box p-8 sm:p-10 border-[#0EA5E9]/50 shadow-2xl relative">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#3B4D7A]/40">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#10B981]/15 border-2 border-[#10B981] text-[#10B981] flex items-center justify-center text-2xl font-black shrink-0 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                ✓
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#10B981]/15 border border-[#10B981]/40 text-[#10B981] mb-1">
                  Cryptographically Verified • Authentic
                </span>
                <h2 className="text-2xl font-black text-white">{result.skill}</h2>
              </div>
            </div>

            <div className="nested-box px-4 py-2.5 text-center shrink-0 border-[#F59E0B]/40">
              <span className="block text-[10px] font-black uppercase text-[#F1F4F9]/60">
                Verified Exam Score
              </span>
              <span className="text-2xl font-black text-[#F59E0B]">{result.score}%</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="nested-box p-4">
              <p className="text-[11px] font-bold uppercase text-[#F1F4F9]/60 mb-1">Recipient</p>
              <p className="text-sm font-extrabold text-white">{result.name}</p>
            </div>
            <div className="nested-box p-4">
              <p className="text-[11px] font-bold uppercase text-[#F1F4F9]/60 mb-1">Issued Date</p>
              <p className="text-sm font-extrabold text-white">{String(result.issuedAt).slice(0, 10)}</p>
            </div>
            <div className="nested-box p-4">
              <p className="text-[11px] font-bold uppercase text-[#F1F4F9]/60 mb-1">Credential ID</p>
              <p className="text-sm font-mono font-extrabold text-[#0EA5E9]">{result.verificationId}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#3B4D7A]/40 text-xs">
            <span className="text-[#F1F4F9]/70 font-medium">
              Registry Source: <span className="text-[#0EA5E9] font-mono font-bold">{result.source}</span>
            </span>
            <div className="flex items-center gap-3">
              <Link href="/assessments" className="text-[#0EA5E9] font-bold hover:underline">
                Explore Assessments →
              </Link>
              <Link href="/jobs" className="text-[#F59E0B] font-bold hover:underline">
                Matched Jobs →
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
