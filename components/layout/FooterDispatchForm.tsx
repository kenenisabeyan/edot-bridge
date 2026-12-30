"use client";

import { useState } from "react";

export function FooterDispatchForm() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError("Please enter a valid developer email.");
      return;
    }
    setError(null);
    setSubscribed(true);
    setEmail("");
  };

  if (subscribed) {
    return (
      <div className="nested-box px-5 py-3.5 border-[#10B981]/50 bg-[#10B981]/10 flex items-center gap-3">
        <span className="text-[#10B981] font-black text-base">✓</span>
        <span className="text-xs font-bold text-white">
          Subscribed to The SkillBridge Dispatch! Weekly engineering drops unlocked.
        </span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full lg:w-auto">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your developer email..."
          aria-label="Developer email for SkillBridge Dispatch"
          className="nested-box px-4 py-3.5 text-xs text-white placeholder:text-[#F1F4F9]/40 outline-none w-full sm:w-72 border-[#3B4D7A]/70 focus:border-[#0EA5E9] transition-all"
        />
        <button
          type="submit"
          className="btn-amber-cta px-6 py-3.5 rounded-xl text-xs font-extrabold whitespace-nowrap cursor-pointer shadow-lg"
        >
          Join 12,000+ Learners →
        </button>
      </div>
      {error && (
        <p className="text-[11px] font-bold text-[#F59E0B] mt-2">{error}</p>
      )}
    </form>
  );
}
