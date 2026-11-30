"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useAuth } from "@/lib/use-auth";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"STUDENT" | "EMPLOYER">("STUDENT");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const { loginWithGoogle } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role }),
    }).catch(() => null);

    if (res && res.ok) {
      const result = await signIn("credentials", { email, password, redirect: false });
      if (result?.ok) { router.push("/dashboard"); return; }
    }
    const result = await signIn("credentials", { email, password, redirect: false });
    setIsLoading(false);
    if (result?.ok) {
      router.push("/dashboard");
    } else {
      setError("Could not create account. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16 bg-[#151B30] relative overflow-hidden text-[#F1F4F9]">
      {/* Ambient background light orbs */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "15%",
          width: 480,
          height: 480,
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
          width: 420,
          height: 420,
          background: "radial-gradient(circle, rgba(245, 158, 11, 0.09) 0%, transparent 70%)",
          filter: "blur(50px)",
          pointerEvents: "none"
        }}
      />

      <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 luxury-box shadow-2xl relative z-10">

        {/* Left Brand Panel */}
        <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-[#192038] to-[#151B30] border-r border-[#3B4D7A]/40">
          <Link href="/" className="inline-flex items-center gap-3 font-black text-2xl text-white tracking-tight group">
            <div className="w-10 h-10 rounded-xl bg-[#0EA5E9] text-[#151B30] flex items-center justify-center text-lg font-black shadow-[0_0_20px_rgba(14,165,233,0.4)] group-hover:scale-105 transition-transform">
              ⚡
            </div>
            <span>Skill<span className="text-[#0EA5E9]">Bridge</span></span>
          </Link>

          <div className="space-y-6 my-8">
            <h2 className="text-3xl font-black text-white leading-tight">
              Your software engineering career starts <span className="text-[#0EA5E9]">here, today.</span>
            </h2>
            <p className="text-[#F1F4F9]/80 text-sm leading-relaxed font-medium">
              Join 10,000+ developers across Africa who are mastering React, Next.js, and TypeScript, earning cryptographically verified credentials, and landing high-paying roles.
            </p>
            <div className="grid grid-cols-2 gap-3.5">
              {[
                { label: "Free Forever", icon: "🎁" },
                { label: "Local Languages", icon: "🌍" },
                { label: "Verified Badges", icon: "🏆" },
                { label: "Employer Match", icon: "💼" },
              ].map((item) => (
                <div key={item.label} className="nested-box flex items-center gap-2.5 px-3.5 py-3 border-[#3B4D7A]/50">
                  <span className="text-base">{item.icon}</span>
                  <span className="text-xs font-bold text-white">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs text-[#F1F4F9]/60 font-medium">
            🔒 256-bit secure sessions · Recognized by East Africa tech partners
          </p>
        </div>

        {/* Right Form Panel */}
        <div className="p-8 sm:p-12 flex flex-col justify-center bg-[#192038]/70">
          <div className="flex items-center gap-2.5 font-extrabold text-xl text-white mb-8 lg:hidden">
            <span className="w-8 h-8 rounded-xl flex items-center justify-center text-[#151B30] text-sm font-black bg-[#0EA5E9]">⚡</span>
            SkillBridge
          </div>

          <div className="mb-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151B30] border border-[#3B4D7A] text-[#0EA5E9] text-xs font-black uppercase tracking-wider mb-2">
              <span>Instant Free Registration</span>
            </div>
            <h1 className="text-3xl font-black text-white mb-1.5 tracking-tight">Create your account</h1>
            <p className="text-sm text-[#F1F4F9]/75 font-medium">Start learning and earning verified certificates today</p>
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
            Sign up with Google Account
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-[#3B4D7A]/40" />
            <span className="text-[11px] font-bold text-[#F1F4F9]/60 uppercase tracking-wider">or register with email</span>
            <div className="flex-1 h-px bg-[#3B4D7A]/40" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Role selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#F1F4F9]/80 mb-2">I am registering as a...</label>
              <div className="grid grid-cols-2 gap-2.5">
                {(["STUDENT", "EMPLOYER"] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className="py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer border"
                    style={{
                      borderColor: role === r ? "#0EA5E9" : "rgba(59,77,122,0.5)",
                      background: role === r ? "rgba(14,165,233,0.18)" : "rgba(21, 27, 48, 0.7)",
                      color: role === r ? "#0EA5E9" : "#F1F4F9",
                      boxShadow: role === r ? "0 0 14px rgba(14,165,233,0.25)" : "none"
                    }}
                  >
                    {r === "STUDENT" ? "🎓 Student / Developer" : "💼 Hiring Employer"}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#F1F4F9]/80 mb-1.5">Full Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                placeholder="Kenenisa Beyan" required
                className="nested-box w-full px-4 py-3 text-white text-xs font-semibold placeholder:text-[#F1F4F9]/40 focus:outline-none focus:border-[#0EA5E9] transition-all" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#F1F4F9]/80 mb-1.5">Email address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="developer@skillbridge.com" required
                className="nested-box w-full px-4 py-3 text-white text-xs font-semibold placeholder:text-[#F1F4F9]/40 focus:outline-none focus:border-[#0EA5E9] transition-all" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#F1F4F9]/80 mb-1.5">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="Min. 8 characters" required minLength={8}
                className="nested-box w-full px-4 py-3 text-white text-xs font-semibold placeholder:text-[#F1F4F9]/40 focus:outline-none focus:border-[#0EA5E9] transition-all" />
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
              {isLoading ? "Creating Your Account…" : "Create Verified Account →"}
            </button>
          </form>

          <p className="text-center text-xs mt-6 text-[#F1F4F9]/75 font-medium">
            Already have an account?{" "}
            <Link href="/login" className="font-extrabold text-[#0EA5E9] hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
