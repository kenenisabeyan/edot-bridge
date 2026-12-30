import { VerifyLookup } from "@/components/verify/VerifyLookup";
import { PageHeader } from "@/components/ui/PageHeader";
import { IconShieldCheck } from "@/components/ui/Icons";

export default function VerifyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        kicker="Employer Audit Portal"
        kickerIcon={<IconShieldCheck className="h-3.5 w-3.5" />}
        title="Verify Credential Authenticity"
        subtitle="Validate candidate SkillBridge certificates directly against the assessment registry using the unique public verification hash."
      />

      <VerifyLookup />
    </div>
  );
}
