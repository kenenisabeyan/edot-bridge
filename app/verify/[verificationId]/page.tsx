import Link from "next/link";
import { VerifyLookup } from "@/components/verify/VerifyLookup";
import { IconArrowLeft, IconShieldCheck } from "@/components/ui/Icons";

export default async function VerifyDetailPage({
  params,
}: {
  params: Promise<{ verificationId: string }>;
}) {
  const { verificationId } = await params;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/verify"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#0EA5E9] transition-colors hover:text-white"
      >
        <IconArrowLeft className="h-4 w-4" />
        Verify Another ID
      </Link>

      <header className="mt-5 mb-8">
        <div className="mb-2 inline-flex items-center gap-2 rounded-md border border-[#3B4D7A] bg-[#192038] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
          <IconShieldCheck className="h-3.5 w-3.5" />
          Registry Inspection
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Credential Record{" "}
          <span className="font-mono text-[#0EA5E9]">{verificationId}</span>
        </h1>
      </header>

      <VerifyLookup initialVerificationId={verificationId} />
    </div>
  );
}
