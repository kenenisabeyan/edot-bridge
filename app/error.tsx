"use client";

import { useEffect } from "react";
import Link from "next/link";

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
    <div className="min-h-[80vh] bg-[#151B30] text-[#F1F4F9] flex items-center justify-center px-4 py-20 relative overflow-hidden">
      <div className="luxury-box-amber max-w-lg w-full p-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151B30] border border-[#F59E0B]/40 text-[#F59E0B] text-xs font-black uppercase tracking-wider mb-5">
          <span>Runtime Recovery Active</span>
        </div>

        <h1 className="text-3xl font-black text-white tracking-tight mb-3">
          Something Hit a Snag
        </h1>
        <p className="text-sm text-[#F1F4F9]/80 leading-relaxed mb-8">
          An unexpected view exception occurred, and our boundary isolated it safely. Try reloading this module or return to the homepage.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={() => reset()}
            className="btn-amber-cta px-6 py-3 rounded-xl text-xs font-black cursor-pointer"
          >
            Retry View ↻
          </button>
          <Link
            href="/"
            className="btn-cyan-outline px-6 py-3 rounded-xl text-xs font-bold inline-flex items-center justify-center"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
