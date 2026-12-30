"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/use-auth";
import {
  IconArrowRight,
  IconAward,
  IconBrandMark,
  IconBuilding,
} from "@/components/ui/Icons";

export default function LoginPage() {
  const router = useRouter();
  const { login, loginDemo } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await login(email, password);
      if (res?.error) {
        setError(
          "Credentials didn't match a PostgreSQL user record. Use an instant Demo Workspace account below to test every interactive feature."
        );
      } else {
        router.push("/dashboard");
      }
    } catch {
      setError("Database auth unreachable; launch a Demo Workspace session below.");
    } finally {
      setLoading(false);
    }
  }

  function enterDemo(role: "STUDENT" | "EMPLOYER") {
    loginDemo(role);
    router.push(role === "EMPLOYER" ? "/employer/dashboard" : "/dashboard");
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-md flex-col justify-center px-4 py-12">
      <div className="luxury-box p-8">
        <div className="mb-6 flex items-center gap-3">
          <IconBrandMark size={36} />
          <div>
            <h1 className="text-xl font-bold text-white">Sign In to SkillBridge</h1>
            <p className="text-xs text-[#F1F4F9]/70">
              Sync progress, skill matches, certificates &amp; applications
            </p>
          </div>
        </div>

        {/* Instant Practical Demo Access */}
        <div className="mb-6 space-y-2.5 rounded-xl border border-[#0EA5E9]/45 bg-[#151B30] p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#0EA5E9]">
            Instant Interactive Workspace Access
          </div>
          <p className="text-xs leading-relaxed text-[#F1F4F9]/70">
            Jump straight into a full session with persistent skill-matching, exams, and applications:
          </p>
          <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => enterDemo("STUDENT")}
              className="btn-amber-cta inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold"
            >
              <IconAward className="h-3.5 w-3.5" />
              Candidate Demo
            </button>
            <button
              type="button"
              onClick={() => enterDemo("EMPLOYER")}
              className="btn-cyan-outline inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold"
            >
              <IconBuilding className="h-3.5 w-3.5 text-[#0EA5E9]" />
              Employer Demo
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-[#F59E0B]/50 bg-[#F59E0B]/10 p-3 text-xs font-medium leading-relaxed text-[#F59E0B]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#F1F4F9]/80">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="w-full rounded-xl border border-[#3B4D7A] bg-[#151B30] px-4 py-3 text-sm text-white placeholder:text-[#F1F4F9]/40 focus:border-[#0EA5E9] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#F1F4F9]/80">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-[#3B4D7A] bg-[#151B30] px-4 py-3 text-sm text-white placeholder:text-[#F1F4F9]/40 focus:border-[#0EA5E9] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-cyan-outline flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold disabled:opacity-60"
          >
            {loading ? "Signing In..." : "Sign In with Credentials"}
            <IconArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-6 border-t border-[#3B4D7A]/60 pt-4 text-center text-xs text-[#F1F4F9]/75">
          New to SkillBridge?{" "}
          <Link href="/register" className="font-semibold text-[#0EA5E9] hover:underline">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
}
