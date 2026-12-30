"use client";

import { useState } from "react";
import { IconCheck, IconSend, IconShieldCheck } from "@/components/ui/Icons";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Employer Verification Inquiry");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please complete all required fields before dispatching.");
      return;
    }

    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  if (submitted) {
    return (
      <div className="luxury-box border-[#0EA5E9]/60 p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#0EA5E9] text-[#151B30]">
          <IconCheck className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-xl font-bold text-white">Dispatch Received</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#F1F4F9]/80">
          Thank you for reaching out. Our engineering and partnership team responds within one
          business day.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="btn-cyan-outline mt-6 rounded-xl px-5 py-2.5 text-xs font-semibold"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="luxury-box space-y-5 p-7 sm:p-8">
      <div className="border-b border-[#3B4D7A]/60 pb-4">
        <h2 className="text-lg font-semibold text-white">Direct Partnership &amp; Support</h2>
        <p className="mt-1 text-xs text-[#F1F4F9]/70">
          Use this channel for hiring integrations, curriculum localization, or API access.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-[#F59E0B]/50 bg-[#F59E0B]/10 px-4 py-3 text-xs font-medium text-[#F59E0B]">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#F1F4F9]/80">Full Name</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-[#3B4D7A] bg-[#151B30] px-4 py-2.5 text-sm text-white placeholder:text-[#F1F4F9]/40 focus:border-[#0EA5E9] focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#F1F4F9]/80">
            Email Address
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@organization.com"
            className="w-full rounded-xl border border-[#3B4D7A] bg-[#151B30] px-4 py-2.5 text-sm text-white placeholder:text-[#F1F4F9]/40 focus:border-[#0EA5E9] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[#F1F4F9]/80">Inquiry Topic</label>
        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full rounded-xl border border-[#3B4D7A] bg-[#151B30] px-3.5 py-2.5 text-sm text-white focus:border-[#0EA5E9] focus:outline-none"
        >
          <option value="Employer Verification Inquiry">Employer Verification Inquiry</option>
          <option value="Curriculum & Translation Partnership">
            Curriculum &amp; Translation Partnership
          </option>
          <option value="Developer API Integration">Developer API Integration</option>
          <option value="Candidate Account Support">Candidate Account Support</option>
        </select>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[#F1F4F9]/80">Message</label>
        <textarea
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Outline your question or team requirements..."
          className="w-full rounded-xl border border-[#3B4D7A] bg-[#151B30] p-3.5 text-sm leading-relaxed text-white placeholder:text-[#F1F4F9]/40 focus:border-[#0EA5E9] focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs text-[#F1F4F9]/65">
          <IconShieldCheck className="h-3.5 w-3.5 text-[#0EA5E9]" />
          Direct encrypted routing
        </span>

        <button
          type="submit"
          className="btn-amber-cta inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
        >
          <IconSend className="h-4 w-4" />
          Send Message
        </button>
      </div>
    </form>
  );
}
