"use client";

import { useState } from "react";
import Link from "next/link";
import { mockCertificates, type Certificate } from "@/lib/mock-data/certificates";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import {
  IconArrowRight,
  IconAward,
  IconClock,
  IconPrinter,
  IconShare,
  IconShieldCheck,
} from "@/components/ui/Icons";

export default function MyCertificatesPage() {
  const [earnedCerts] = useLocalStorage<Certificate[]>("skillbridge_earned_certificates", []);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const combinedCerts: Certificate[] = [
    ...earnedCerts,
    ...mockCertificates.filter(
      (m) => !earnedCerts.some((e) => e.verificationId === m.verificationId)
    ),
  ];

  function copyLink(verificationId: string) {
    const url = `${window.location.origin}/verify/${verificationId}`;
    navigator.clipboard?.writeText(url);
    setCopiedId(verificationId);
    setTimeout(() => setCopiedId(null), 2000);
  }

  return (
    <div className="space-y-6">
      <header className="luxury-box flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-md border border-[#3B4D7A] bg-[#151B30] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0EA5E9]">
            <IconAward className="h-3.5 w-3.5 text-[#F59E0B]" />
            Credential Ledger
          </div>
          <h1 className="mt-2.5 text-2xl font-bold text-white sm:text-3xl">
            Verified Skill Certificates
          </h1>
          <p className="mt-1 text-sm text-[#F1F4F9]/75">
            Share direct verification URLs with technical recruiters and print physical records.
          </p>
        </div>

        <Link
          href="/assessments"
          className="btn-amber-cta inline-flex shrink-0 items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold"
        >
          Earn New Certificate
          <IconArrowRight className="h-3.5 w-3.5" />
        </Link>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {combinedCerts.map((cert) => {
          const isDemoSeed = cert.id === "cert1";
          return (
            <article key={cert.verificationId} className="luxury-box overflow-hidden p-0">
              <div className="flex items-center justify-between border-b border-[#3B4D7A] bg-[#151B30] px-6 py-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0EA5E9]">
                  <IconShieldCheck className="h-4 w-4" />
                  <span>{isDemoSeed ? "Sample Verified Record" : "Earned Assessment Credential"}</span>
                </div>
                <span className="font-mono text-xs font-semibold text-[#F1F4F9]/85">
                  {cert.verificationId}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs uppercase tracking-wider text-[#F1F4F9]/60">
                      Certified Domain
                    </div>
                    <h2 className="mt-1 text-xl font-bold text-white">{cert.skillName}</h2>
                    <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#F1F4F9]/70">
                      <IconClock className="h-3.5 w-3.5 text-[#0EA5E9]" />
                      Issued {cert.issuedAt}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#3B4D7A] bg-[#151B30] px-4 py-2.5 text-center">
                    <div className="text-[10px] uppercase tracking-wider text-[#F1F4F9]/60">
                      Score
                    </div>
                    <div className="text-xl font-bold tabular-nums text-[#F59E0B]">
                      {cert.score}%
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[#3B4D7A]/60 pt-4">
                  <Link
                    href={`/verify/${cert.verificationId}`}
                    className="btn-cyan-outline inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold"
                  >
                    <IconShieldCheck className="h-3.5 w-3.5" />
                    Public Verify Page
                  </Link>
                  <button
                    type="button"
                    onClick={() => copyLink(cert.verificationId)}
                    className="btn-cyan-outline inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold"
                  >
                    <IconShare className="h-3.5 w-3.5" />
                    {copiedId === cert.verificationId ? "Copied URL" : "Copy Link"}
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="btn-cyan-outline inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold"
                  >
                    <IconPrinter className="h-3.5 w-3.5" />
                    Print
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
