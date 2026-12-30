import { VerifyLookup } from "@/components/verify/VerifyLookup";

export default function VerifyPage() {
  return (
    <div className="bg-[#151B30] min-h-screen text-[#F1F4F9]">
      <section className="bg-gradient-to-b from-[#192038] to-[#151B30] border-b border-[#3B4D7A]/40 py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151B30] border border-[#3B4D7A] text-[#0EA5E9] text-xs font-black uppercase tracking-wider mb-4">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            <span>Public Employer Verification Registry</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-3">
            Verify SkillBridge Credentials.
          </h1>
          <p className="text-sm sm:text-base text-[#F1F4F9]/80 max-w-2xl mx-auto font-medium leading-relaxed">
            Instantly authenticate candidate skill certificates, verify proctored exam scores, and confirm issuance integrity in one click.
          </p>
        </div>
      </section>

      <div className="container mx-auto max-w-4xl px-4 py-12">
        <VerifyLookup />
      </div>
    </div>
  );
}
