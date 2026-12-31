import { VerifyLookup } from "@/components/verify/VerifyLookup";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { IconShieldCheck } from "@/components/ui/Icons";

export default async function VerifyDetailPage({
  params,
}: {
  params: Promise<{ verificationId: string }>;
}) {
  const { verificationId } = await params;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Verify Registry", href: "/verify" },
          { label: verificationId },
        ]}
      />

      <header className="sb-page-glow relative mt-5 mb-8 rounded-2xl border border-[#3B4D7A]/34 bg-[#141A30]/80 p-6 shadow-[inset_0_1px_0_rgba(241,244,249,0.08)] sm:p-7">
        <div className="sb-kicker mb-2.5">
          <IconShieldCheck className="h-3.5 w-3.5" />
          <span>Registry Inspection</span>
        </div>
        <h1 className="sb-page-title">
          Credential Record <span className="font-mono text-[#0EA5E9]">{verificationId}</span>
        </h1>
      </header>

      <VerifyLookup initialVerificationId={verificationId} />
    </div>
  );
}
