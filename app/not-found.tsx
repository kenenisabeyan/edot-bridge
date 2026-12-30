import Link from "next/link";
import { IconArrowRight, IconBookOpen } from "@/components/ui/Icons";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[75vh] max-w-xl items-center justify-center px-4 py-16">
      <div className="luxury-box w-full p-8 text-center sm:p-10">
        <span className="inline-flex items-center rounded-md border border-[#3B4D7A] bg-[#151B30] px-3 py-1 font-mono text-xs font-semibold text-[#F59E0B]">
          404 · Route Not Found
        </span>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Off the Roadmap
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#F1F4F9]/75 sm:text-base">
          The page or credential route you requested could not be located. Jump back into our
          curriculum, skill evaluations, or open engineering jobs.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="btn-amber-cta inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold"
          >
            Return Home
            <IconArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/courses"
            className="btn-cyan-outline inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold"
          >
            <IconBookOpen className="h-4 w-4" />
            Browse Courses
          </Link>
        </div>
      </div>
    </div>
  );
}
