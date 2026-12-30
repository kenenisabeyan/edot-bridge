import Link from "next/link";
import { IconArrowRight, IconBookOpen } from "@/components/ui/Icons";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[75vh] max-w-xl items-center justify-center px-4 py-16">
      <div className="sb-panel w-full p-8 text-center sm:p-10">
        <span className="inline-flex items-center rounded border border-[#3B4D7A]/35 bg-[#12182B] px-3 py-1 font-mono text-xs font-semibold text-[#F59E0B]">
          404 · Route Not Found
        </span>

        <h1 className="sb-page-title mt-4 text-3xl sm:text-4xl">Off the Roadmap</h1>
        <p className="mt-3 text-sm leading-relaxed text-[#F1F4F9]/70 sm:text-base">
          The page or credential route you requested could not be located. Jump back into our
          curriculum, skill evaluations, or open engineering jobs.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-amber-cta h-10 px-5 text-xs">
            Return Home
            <IconArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/courses" className="btn-cyan-outline h-10 px-5 text-xs">
            <IconBookOpen className="h-4 w-4" />
            Browse Courses
          </Link>
        </div>
      </div>
    </div>
  );
}
