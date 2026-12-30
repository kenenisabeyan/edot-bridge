"use client";

import { useState } from "react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || message.trim().length < 10) {
      setError("Please fill in your name, valid email, and a message (min. 10 characters).");
      return;
    }
    setError(null);
    setSent(true);
  };

  if (sent) {
    return (
      <div className="luxury-box p-8 flex flex-col justify-center items-center text-center min-h-[380px]">
        <div className="w-16 h-16 rounded-2xl bg-[#10B981]/15 border border-[#10B981]/40 text-[#10B981] flex items-center justify-center text-3xl mb-5">
          ✓
        </div>
        <h2 className="text-2xl font-black text-white mb-2">Message Dispatched</h2>
        <p className="text-sm text-[#F1F4F9]/80 max-w-sm leading-relaxed mb-6">
          Thank you, <span className="text-white font-bold">{name}</span>. Our partnerships & learner support team will reply to{" "}
          <span className="text-[#0EA5E9] font-semibold">{email}</span> shortly.
        </p>
        <button
          type="button"
          onClick={() => {
            setName("");
            setEmail("");
            setMessage("");
            setSent(false);
          }}
          className="btn-cyan-outline px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="luxury-box p-8">
      <h2 className="text-2xl font-black text-white mb-6">Send a Message</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#F1F4F9]/80 mb-1.5">
            Your Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Kenenisa Beyan"
            required
            className="nested-box w-full px-4 py-3 text-white text-xs font-semibold placeholder:text-[#F1F4F9]/40 focus:outline-none focus:border-[#0EA5E9] transition-all"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#F1F4F9]/80 mb-1.5">
            Email Address
          </label>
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
          <label className="block text-xs font-bold uppercase tracking-wider text-[#F1F4F9]/80 mb-1.5">
            Message
          </label>
          <textarea
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us how we can help or collaborate..."
            required
            className="nested-box w-full px-4 py-3 text-white text-xs font-semibold placeholder:text-[#F1F4F9]/40 focus:outline-none focus:border-[#0EA5E9] transition-all resize-none leading-relaxed"
          />
        </div>

        {error && (
          <div className="nested-box px-4 py-2.5 text-xs font-bold text-[#F59E0B] border-[#F59E0B]/50">
            ⚠️ {error}
          </div>
        )}

        <button
          type="submit"
          className="btn-amber-cta w-full py-3.5 rounded-xl font-black text-xs transition-opacity shadow-md cursor-pointer"
        >
          Send Message →
        </button>
      </div>
    </form>
  );
}
