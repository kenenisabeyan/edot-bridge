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
      <div className="luxury-box w-full border-[#F59E0B]/50 p-8 text-center sm:p-10">
        <span className="inline-flex items-center rounded-md border border-[#F59E0B]/40 bg-[#151B30] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#F59E0B]">
          Runtime Recovery Boundary
        </span>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white">
          View Exception Isolated
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#F1F4F9]/75">
          An unexpected module exception was caught safely. Retry rendering this view or return to
          the main workspace.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => reset()}
            className="btn-amber-cta inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold"
          >
            Retry Module
            <IconArrowRight className="h-4 w-4" />
          </button>
          <Link
            href="/"
            className="btn-cyan-outline inline-flex items-center justify-center rounded-xl px-5 py-3 text-xs font-semibold"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
