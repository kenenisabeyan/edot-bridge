"use client";

import { useState } from "react";
import { IconCheck, IconSend } from "@/components/ui/Icons";

export function FooterDispatchForm() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  }

  if (subscribed) {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-[#0EA5E9]/50 bg-[#151B30] px-4 py-2.5 text-xs font-semibold text-[#0EA5E9]">
        <IconCheck className="h-4 w-4 shrink-0" />
        <span>Subscribed to Curriculum &amp; Hiring Releases</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-md gap-2">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="engineer@domain.com"
        className="flex-1 rounded-xl border border-[#3B4D7A] bg-[#151B30] px-4 py-2.5 text-xs text-white placeholder:text-[#F1F4F9]/45 focus:border-[#0EA5E9] focus:outline-none"
      />
      <button
        type="submit"
        className="btn-amber-cta inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold"
      >
        <IconSend className="h-3.5 w-3.5" />
        Subscribe
      </button>
    </form>
  );
}
