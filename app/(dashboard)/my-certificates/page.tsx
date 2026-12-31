"use client";

import { useState } from "react";
import Link from "next/link";
import { mockCertificates, type Certificate } from "@/lib/mock-data/certificates";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import {
  CertificateSeal,
  IconArrowRight,
  IconAward,
  IconCheck,
  IconClock,
  IconCopy,
  IconPrinter,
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
      <header className="sb-page-glow flex flex-col gap-4 rounded-2xl border border-[#3B4D7A]/34 bg-[#141A30]/80 p-6 shadow-[inset_0_1px_0_rgba(241,244,249,0.08)] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="sb-kicker">
            <IconAward className="h-3.5 w-3.5 text-[#F59E0B]" />
            <span>Credential Ledger</span>
          </div>
          <h1 className="sb-page-title mt-2.5 text-2xl sm:text-3xl">
            Verified Skill Certificates
          </h1>
          <p className="mt-1 text-sm text-[#F1F4F9]/75">
            Share direct verification URLs with recruiters or print clean credential records.
          </p>
        </div>

        <Link href="/assessments" className="btn-amber-cta h-10 shrink-0 px-5 text-xs">
          Earn New Certificate
          <IconArrowRight className="h-3.5 w-3.5" />
        </Link>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {combinedCerts.map((cert) => {
          const isDemoSeed = cert.id === "cert1";
          return (
            <article key={cert.verificationId} className="sb-workbench">
              <div className="flex items-center justify-between border-b border-[#3B4D7A]/28 bg-[#0E1325] px-6 py-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0EA5E9]">
                  <IconShieldCheck className="h-4 w-4" />
                  <span>
                    {isDemoSeed ? "Sample Verified Record" : "Earned Assessment Credential"}
                  </span>
                </div>
                <span className="rounded-md border border-[#0EA5E9]/38 bg-[#0EA5E9]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#0EA5E9]">
                  {cert.verificationId}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <CertificateSeal className="hidden shrink-0 sm:block" size={44} />
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#F1F4F9]/55">
                        Certified Domain
                      </div>
                      <h2 className="mt-1 text-xl font-bold text-white">{cert.skillName}</h2>
                      <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#F1F4F9]/68">
                        <IconClock className="h-3.5 w-3.5 text-[#0EA5E9]" />
                        Issued {cert.issuedAt}
                      </div>
                    </div>
                  </div>

                  <div className="border-l border-[#3B4D7A]/28 pl-5 text-right">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-[#F1F4F9]/55">
                      Score
                    </div>
                    <div className="font-mono text-2xl font-bold tabular-nums text-[#F59E0B]">
                      {cert.score}%
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#3B4D7A]/26 pt-4">
                  <Link
                    href={`/verify/${cert.verificationId}`}
                    className="btn-cyan-outline h-8 px-3 text-xs"
                  >
                    <IconShieldCheck className="h-3.5 w-3.5" />
                    Public Verify Page
                  </Link>
                  <button
                    type="button"
                    onClick={() => copyLink(cert.verificationId)}
                    className="btn-cyan-outline h-8 px-3 text-xs"
                  >
                    {copiedId === cert.verificationId ? (
                      <IconCheck className="h-3.5 w-3.5 text-[#0EA5E9]" />
                    ) : (
                      <IconCopy className="h-3.5 w-3.5" />
                    )}
                    {copiedId === cert.verificationId ? "Copied URL" : "Copy Link"}
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="btn-cyan-outline h-8 px-3 text-xs"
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
