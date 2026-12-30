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
    <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-md flex-col justify-center px-4 py-12">
      <div className="luxury-box p-8">
        <div className="mb-6 flex items-center gap-3">
          <IconBrandMark className="h-9 w-9 text-[#0EA5E9]" />
          <div>
            <h1 className="text-xl font-bold text-white">Create Your Account</h1>
            <p className="text-xs text-[#F1F4F9]/70">
              Start verified engineering courses &amp; credentials
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-[#F59E0B]/50 bg-[#F59E0B]/10 p-3 text-xs font-medium text-[#F59E0B]">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-5 flex items-center gap-2 rounded-xl border border-[#0EA5E9]/50 bg-[#0EA5E9]/10 p-3 text-xs font-semibold text-[#0EA5E9]">
            <IconCheck className="h-4 w-4" />
            Account registered. Redirecting to sign in...
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-2 rounded-xl border border-[#3B4D7A] bg-[#151B30] p-1">
            {(["STUDENT", "EMPLOYER"] as const).map((r) => {
              const active = role === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                    active ? "bg-[#0EA5E9] text-[#151B30]" : "text-[#F1F4F9]/75 hover:text-white"
                  }`}
                >
                  {r === "STUDENT" ? "Learner Profile" : "Employer / Recruiter"}
                </button>
              );
            })}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#F1F4F9]/80">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Abebe Bikila"
              className="w-full rounded-xl border border-[#3B4D7A] bg-[#151B30] px-4 py-2.5 text-sm text-white placeholder:text-[#F1F4F9]/40 focus:border-[#0EA5E9] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#F1F4F9]/80">
              Work or Study Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="w-full rounded-xl border border-[#3B4D7A] bg-[#151B30] px-4 py-2.5 text-sm text-white placeholder:text-[#F1F4F9]/40 focus:border-[#0EA5E9] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#F1F4F9]/80">
              Password (8+ characters)
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              className="w-full rounded-xl border border-[#3B4D7A] bg-[#151B30] px-4 py-2.5 text-sm text-white placeholder:text-[#F1F4F9]/40 focus:border-[#0EA5E9] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-amber-cta flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Register Account"}
            <IconArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-6 border-t border-[#3B4D7A]/60 pt-4 text-center text-xs text-[#F1F4F9]/75">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-[#0EA5E9] hover:underline">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
