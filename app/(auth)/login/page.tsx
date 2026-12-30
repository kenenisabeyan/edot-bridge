"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { IconArrowRight, IconBrandMark, IconShieldCheck } from "@/components/ui/Icons";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (res?.error) {
        setError("Invalid email or password. Or continue directly in guest workspace mode.");
      } else {
        router.push("/dashboard");
      }
    } catch {
      setError("Authentication service unavailable. Please retry.");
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
            <h1 className="text-xl font-bold text-white">Sign In to SkillBridge</h1>
            <p className="text-xs text-[#F1F4F9]/70">
              Sync progress, certificates &amp; submitted roles
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-[#F59E0B]/50 bg-[#F59E0B]/10 p-3 text-xs font-medium text-[#F59E0B]">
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
            className="btn-amber-cta flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold disabled:opacity-60"
          >
            {loading ? "Signing In..." : "Access Workspace"}
            <IconArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-6 space-y-3 border-t border-[#3B4D7A]/60 pt-5 text-center text-xs">
          <div className="text-[#F1F4F9]/75">
            New to SkillBridge?{" "}
            <Link href="/register" className="font-semibold text-[#0EA5E9] hover:underline">
              Create an account
            </Link>
          </div>
          <Link
            href="/dashboard"
            className="btn-cyan-outline inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
          >
            <IconShieldCheck className="h-3.5 w-3.5" />
            Explore Guest Workspace First
          </Link>
        </div>
      </div>
    </div>
  );
}
