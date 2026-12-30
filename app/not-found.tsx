import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] bg-[#151B30] text-[#F1F4F9] flex items-center justify-center px-4 py-20 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[300px] bg-[radial-gradient(ellipse,rgba(14,165,233,0.14),transparent_70%)] pointer-events-none" />

      <div className="luxury-box max-w-lg w-full p-10 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151B30] border border-[#3B4D7A] text-[#F59E0B] text-xs font-black uppercase tracking-wider mb-5">
          <span>404 · Route Not Found</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-3">
          Off the Roadmap
        </h1>
        <p className="text-sm sm:text-base text-[#F1F4F9]/80 leading-relaxed mb-8">
          The page or credential URL you requested could not be located. Jump back into our verified courses, assessments, or tech jobs.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="btn-amber-cta px-6 py-3 rounded-xl text-xs font-black inline-flex items-center justify-center gap-2"
          >
            <span>Return Home</span>
            <span>→</span>
          </Link>
          <Link
            href="/courses"
            className="btn-cyan-outline px-6 py-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2"
          >
            <span>Browse Courses</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
