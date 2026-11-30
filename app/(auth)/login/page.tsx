"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/use-auth";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { loginWithGoogle } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    setIsLoading(false);
    if (result?.ok) {
      router.push("/dashboard");
    } else {
      setError(result?.error || "Invalid email or password.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16 bg-[#151B30] relative overflow-hidden text-[#F1F4F9]">
      {/* Ambient background light orbs */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "20%",
          width: 450,
          height: 450,
          background: "radial-gradient(circle, rgba(14, 165, 233, 0.12) 0%, transparent 70%)",
          filter: "blur(60px)",
          pointerEvents: "none"
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "15%",
          width: 400,
          height: 400,
          background: "radial-gradient(circle, rgba(245, 158, 11, 0.08) 0%, transparent 70%)",
          filter: "blur(50px)",
          pointerEvents: "none"
        }}
      />

      {/* Split Luxury Container Box */}
      <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 luxury-box shadow-2xl relative z-10">

        {/* Left Panel — Brand & Testimonial */}
        <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-[#192038] to-[#151B30] border-r border-[#3B4D7A]/40">
          <Link href="/" className="inline-flex items-center gap-3 font-black text-2xl text-white tracking-tight group">
            <div className="w-10 h-10 rounded-xl bg-[#0EA5E9] text-[#151B30] flex items-center justify-center text-lg font-black shadow-[0_0_20px_rgba(14,165,233,0.4)] group-hover:scale-105 transition-transform">
              ⚡
            </div>
            <span>Skill<span className="text-[#0EA5E9]">Bridge</span></span>
          </Link>

          <div className="my-10">
            <div className="nested-box p-6 border-l-4 border-l-[#0EA5E9] mb-6">
              <blockquote className="text-xl font-bold text-white leading-relaxed mb-4">
                &ldquo;SkillBridge helped me master React in Afaan Oromoo &mdash; and I landed a high-paying remote job in 3 months.&rdquo;
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#0EA5E9] flex items-center justify-center text-[#151B30] font-black text-sm shadow-md">
                  AT
                </div>
                <div>
                  <p className="font-extrabold text-white text-sm">Almaz Tadesse</p>
                  <p className="text-[#0EA5E9] text-xs font-semibold">Frontend Engineer · TechEthiopia</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-xs font-extrabold text-[#F1F4F9]/80">
            <span className="nested-box px-3 py-1.5 border-[#3B4D7A]/50">✓ 10,000+ Learners</span>
            <span className="nested-box px-3 py-1.5 border-[#3B4D7A]/50">✓ 500+ Lessons</span>
            <span className="nested-box px-3 py-1.5 border-[#3B4D7A]/50">✓ Verified Badges</span>
          </div>
        </div>

        {/* Right Panel — Luxury Auth Form */}
        <div className="p-8 sm:p-12 flex flex-col justify-center bg-[#192038]/70">
          {/* Mobile brand header */}
          <div className="flex items-center gap-2.5 font-extrabold text-xl text-white mb-8 lg:hidden">
            <span className="w-8 h-8 rounded-xl flex items-center justify-center text-[#151B30] text-sm font-black bg-[#0EA5E9]">⚡</span>
            SkillBridge
          </div>

          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151B30] border border-[#3B4D7A] text-[#0EA5E9] text-xs font-black uppercase tracking-wider mb-2">
              <span>Secure Authentication</span>
            </div>
            <h1 className="text-3xl font-black text-white mb-1.5 tracking-tight">Welcome back</h1>
            <p className="text-sm text-[#F1F4F9]/75 font-medium">Sign in to access your proctored courses, assessments, and badges</p>
          </div>

          {/* Google SSO */}
          <button
            type="button"
            onClick={loginWithGoogle}
            className="nested-box w-full flex items-center justify-center gap-3 py-3.5 text-xs font-extrabold transition-all border-[#3B4D7A]/70 text-white hover:border-[#0EA5E9] cursor-pointer mb-6"
          >
            <svg width="18" height="18" viewBox="0 0 48 48">
              <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.9z"/>
              <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.5 16.1 18.9 13 24 13c3.1 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
              <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.4 35.5 26.8 36 24 36c-5.3 0-9.7-3.1-11.3-7.6l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
              <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4 5.5l6.2 5.2C41 35.4 44 30 44 24c0-1.3-.1-2.7-.4-3.9z"/>
            </svg>
            Continue with Google Account
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-[#3B4D7A]/40" />
            <span className="text-[11px] font-bold text-[#F1F4F9]/60 uppercase tracking-wider">or sign in with email</span>
            <div className="flex-1 h-px bg-[#3B4D7A]/40" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#F1F4F9]/80 mb-1.5">Email address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="developer@skillbridge.com"
                required
                className="nested-box w-full px-4 py-3 text-white text-xs font-semibold placeholder:text-[#F1F4F9]/40 focus:outline-none focus:border-[#0EA5E9] transition-all"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-[#F1F4F9]/80">Password</label>
                <a href="#" className="text-xs font-bold text-[#0EA5E9] hover:underline">Forgot password?</a>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                required
                className="nested-box w-full px-4 py-3 text-white text-xs font-semibold placeholder:text-[#F1F4F9]/40 focus:outline-none focus:border-[#0EA5E9] transition-all"
              />
            </div>

            {error && (
              <div className="nested-box px-4 py-3 text-xs font-bold text-[#F59E0B] border-[#F59E0B]/50 bg-[#F59E0B]/10">
                ⚠️ {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="btn-amber-cta w-full py-3.5 rounded-xl font-black text-xs transition-all shadow-md cursor-pointer disabled:opacity-50"
            >
              {isLoading ? "Authenticating Session…" : "Sign In to Dashboard →"}
            </button>
          </form>

          <p className="text-center text-xs mt-6 text-[#F1F4F9]/75 font-medium">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="font-extrabold text-[#0EA5E9] hover:underline">
              Create one free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
