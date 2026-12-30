import { VerifyLookup } from "@/components/verify/VerifyLookup";
import Link from "next/link";

export default async function VerifyDetailPage({
  params,
}: {
  params: Promise<{ verificationId: string }>;
}) {
  const { verificationId } = await params;

  return (
    <div className="bg-[#151B30] min-h-screen text-[#F1F4F9]">
      <section className="bg-gradient-to-b from-[#192038] to-[#151B30] border-b border-[#3B4D7A]/40 py-14 px-4">
        <div className="container mx-auto max-w-4xl">
          <Link
            href="/verify"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0EA5E9] hover:underline mb-5"
          >
            ← Back to Verification Search
          </Link>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-2">
            Credential Audit: <span className="text-[#0EA5E9] font-mono">{verificationId}</span>
          </h1>
          <p className="text-sm text-[#F1F4F9]/80 font-medium">
            Direct cryptographic registry verification record for employer background checks.
          </p>
        </div>
      </section>

      <div className="container mx-auto max-w-4xl px-4 py-12">
        <VerifyLookup initialCode={verificationId} />
      </div>
    </div>
  );
}
