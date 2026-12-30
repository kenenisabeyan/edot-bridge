import { VerifyLookup } from "@/components/verify/VerifyLookup";
import { IconShieldCheck } from "@/components/ui/Icons";

export default function VerifyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-[#3B4D7A] bg-[#192038] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
          <IconShieldCheck className="h-3.5 w-3.5" />
          Employer Audit Portal
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Verify Credential Authenticity
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#F1F4F9]/80">
          Validate candidate SkillBridge certificates directly against the assessment registry using
          the unique public verification hash.
        </p>
      </header>

      <VerifyLookup />
    </div>
  );
}
