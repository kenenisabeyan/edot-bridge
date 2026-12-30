"use client";

import { useEffect } from "react";
import Link from "next/link";
import { IconArrowRight } from "@/components/ui/Icons";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[SkillBridge Runtime Boundary]", error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-xl items-center justify-center px-4 py-16">
      <div className="luxury-box-amber w-full p-8 text-center sm:p-10">
        <span className="inline-flex items-center rounded border border-[#F59E0B]/40 bg-[#12182B] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#F59E0B]">
          Runtime Recovery Boundary
        </span>

        <h1 className="sb-page-title mt-4 text-3xl">View Exception Isolated</h1>
        <p className="mt-3 text-sm leading-relaxed text-[#F1F4F9]/70">
          An unexpected module exception was caught safely. Retry rendering this view or return to
          the main workspace.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => reset()}
            className="btn-amber-cta h-10 px-5 text-xs"
          >
            Retry Module
            <IconArrowRight className="h-4 w-4" />
          </button>
          <Link href="/" className="btn-cyan-outline h-10 px-5 text-xs">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
