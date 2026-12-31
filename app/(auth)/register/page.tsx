"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IconArrowRight, IconBrandMark, IconCheck } from "@/components/ui/Icons";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"STUDENT" | "EMPLOYER">("STUDENT");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Could not complete registration.");
      } else {
        setSuccess(true);
        setTimeout(() => router.push("/login"), 1200);
      }
    } catch {
      setError("Registration service temporarily unreachable.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="sb-page-glow relative flex min-h-[calc(100vh-5rem)] items-center justify-center px-4 py-12">
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_40%,#000_20%,transparent_100%)]" />
      <div className="sb-workbench relative z-10 w-full max-w-md p-7 sm:p-8">
        <div className="mb-6 flex items-center gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#38BDF8] to-[#0EA5E9] text-[#151B30] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]">
            <IconBrandMark size={22} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">Create Your Account</h1>
            <p className="text-xs text-[#F1F4F9]/65">
              Start verified engineering courses &amp; credentials
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-[#F59E0B]/45 bg-[#F59E0B]/10 p-3 text-xs font-medium text-[#F59E0B]">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-5 flex items-center gap-2 rounded-xl border border-[#0EA5E9]/45 bg-[#0EA5E9]/10 p-3 text-xs font-semibold text-[#0EA5E9]">
            <IconCheck className="h-4 w-4" />
            Account registered. Redirecting to sign in...
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="sb-segment-bar grid w-full grid-cols-2">
            {(["STUDENT", "EMPLOYER"] as const).map((r) => {
              const active = role === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`sb-segment-item w-full justify-center ${
                    active ? "sb-segment-item-active" : "sb-segment-item-idle"
                  }`}
                >
                  {r === "STUDENT" ? "Learner Profile" : "Employer / Recruiter"}
                </button>
              );
            })}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#F1F4F9]/75">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Abebe Bikila"
              className="sb-input h-10 px-4"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#F1F4F9]/75">
              Work or Study Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="sb-input h-10 px-4"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#F1F4F9]/75">
              Password (8+ characters)
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              className="sb-input h-10 px-4"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-amber-cta h-10 w-full disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Register Account"}
            <IconArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-6 border-t border-[#3B4D7A]/22 pt-4 text-center text-xs text-[#F1F4F9]/70">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-[#0EA5E9] hover:underline">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
