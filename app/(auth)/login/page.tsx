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
    <div className="sb-page-glow relative flex min-h-[calc(100vh-5rem)] items-center justify-center px-4 py-12">
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_40%,#000_20%,transparent_100%)]" />
      <div className="sb-workbench relative z-10 w-full max-w-md p-7 sm:p-8">
        <div className="mb-6 flex items-center gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#38BDF8] to-[#0EA5E9] text-[#151B30] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]">
            <IconBrandMark size={22} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">Sign In to SkillBridge</h1>
            <p className="text-xs text-[#F1F4F9]/65">
              Sync progress, skill matches, certificates &amp; applications
            </p>
          </div>
        </div>

        {/* Instant Practical Demo Access */}
        <div className="mb-6 space-y-2.5 border-y border-[#3B4D7A]/24 py-4">
          <div className="sb-kicker">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0EA5E9]" />
            <span>Instant Interactive Workspace</span>
          </div>
          <p className="text-xs leading-relaxed text-[#F1F4F9]/65">
            Jump straight into a full session with persistent skill-matching, exams, and job flows:
          </p>
          <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => enterDemo("STUDENT")}
              className="btn-amber-cta h-9 px-3 text-xs"
            >
              <IconAward className="h-3.5 w-3.5" />
              Candidate Demo
            </button>
            <button
              type="button"
              onClick={() => enterDemo("EMPLOYER")}
              className="btn-cyan-outline h-9 px-3 text-xs"
            >
              <IconBuilding className="h-3.5 w-3.5 text-[#0EA5E9]" />
              Employer Demo
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-[#F59E0B]/45 bg-[#F59E0B]/10 p-3 text-xs font-medium leading-relaxed text-[#F59E0B]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#F1F4F9]/75">
              Email Address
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
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="sb-input h-10 px-4"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-cyan-outline h-10 w-full disabled:opacity-60"
          >
            {loading ? "Signing In..." : "Sign In with Credentials"}
            <IconArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-6 border-t border-[#3B4D7A]/22 pt-4 text-center text-xs text-[#F1F4F9]/70">
          Already?{" "}
          <span className="hidden" />
          New to SkillBridge?{" "}
          <Link href="/register" className="font-semibold text-[#0EA5E9] hover:underline">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
}
