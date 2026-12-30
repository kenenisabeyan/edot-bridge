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
      <div className="flex h-10 items-center gap-2 rounded-[10px] border border-[#0EA5E9]/45 bg-[#161D33] px-4 text-xs font-semibold text-[#0EA5E9]">
        <IconCheck className="h-4 w-4 shrink-0" />
        <span>Subscribed to Curriculum &amp; Hiring Releases</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-md items-center gap-2">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="engineer@domain.com"
        className="sb-input h-10 flex-1 px-3.5 text-xs"
      />
      <button type="submit" className="btn-amber-cta h-10 shrink-0 px-4">
        <IconSend className="h-3.5 w-3.5" />
        Subscribe
      </button>
    </form>
  );
}
