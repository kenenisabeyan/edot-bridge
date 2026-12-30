"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  IconArrowRight,
  IconCpu,
  IconLayers,
  IconSend,
  IconSparkles,
  IconTerminal,
} from "@/components/ui/Icons";

type CoachMode = "general" | "interview" | "roadmap";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  content: string;
  actions?: { label: string; href: string }[];
  provider?: string;
}

const MODES: { id: CoachMode; title: string; subtitle: string }[] = [
  {
    id: "roadmap",
    title: "Career Roadmap",
    subtitle: "Structured 6-month path to verified hiring readiness",
  },
  {
    id: "interview",
    title: "Mock Interviewer",
    subtitle: "Practice technical deep-dives on React, Next.js & APIs",
  },
  {
    id: "general",
    title: "Salary & Positioning",
    subtitle: "ETB & remote rate benchmarks and portfolio framing",
  },
];

const QUICK_PROMPTS = [
  "Build me a 6-month Frontend Engineer roadmap",
  "How should I prepare for the React Fundamentals Assessment?",
  "Give me a realistic Next.js 16 technical interview question",
  "What are current junior-to-mid developer salaries in Ethiopia & remote?",
];

export default function CareerCoachPage() {
  const [mode, setMode] = useState<CoachMode>("roadmap");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const nextIdRef = useRef(2);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "msg-1",
      role: "assistant",
      content:
        "Welcome to the SkillBridge Career Strategist. Select an advisory mode on the left or submit any career, assessment, or interview prompt below.",
      actions: [
        { label: "Browse Courses", href: "/courses" },
        { label: "Assessments", href: "/assessments" },
      ],
    },
  ]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    nextIdRef.current += 1;
    const userMsg: ChatMessage = {
      id: `user-${nextIdRef.current}`,
      role: "user",
      content: clean,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/career-coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: clean, mode }),
      });

      const data = await res.json();
      nextIdRef.current += 1;

      const replyMsg: ChatMessage = {
        id: `assistant-${nextIdRef.current}`,
        role: "assistant",
        content:
          typeof data?.reply === "string"
            ? data.reply
            : "Unable to generate advisory output at this moment.",
        actions: Array.isArray(data?.actions) ? data.actions : undefined,
        provider: typeof data?.provider === "string" ? data.provider : undefined,
      };

      setMessages((prev) => [...prev, replyMsg]);
    } catch {
      nextIdRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${nextIdRef.current}`,
          role: "assistant",
          content: "Connection error reaching `/api/career-coach`. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Advisory Configuration Panel */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="luxury-box p-6">
            <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-[#3B4D7A] bg-[#151B30] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
              <IconCpu className="h-3.5 w-3.5" />
              AI Advisory Studio
            </div>
            <h1 className="text-2xl font-bold text-white">Career Coach</h1>
            <p className="mt-2 text-xs leading-relaxed text-[#F1F4F9]/75">
              Backed by deterministic market guidance and OpenAI synthesis when configured.
            </p>

            <div className="mt-6 space-y-2.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#F1F4F9]/60">
                Advisory Mode
              </div>
              {MODES.map((m) => {
                const active = mode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMode(m.id)}
                    className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                      active
                        ? "border-[#0EA5E9] bg-[#0EA5E9]/10 text-white"
                        : "border-[#3B4D7A]/80 bg-[#151B30] text-[#F1F4F9]/80 hover:border-[#0EA5E9]/60"
                    }`}
                  >
                    <div className="flex items-center justify-between text-sm font-semibold">
                      <span>{m.title}</span>
                      {m.id === "roadmap" ? (
                        <IconLayers className="h-4 w-4 text-[#0EA5E9]" />
                      ) : (
                        <IconTerminal className="h-4 w-4 text-[#0EA5E9]" />
                      )}
                    </div>
                    <p className="mt-1 text-xs text-[#F1F4F9]/65">{m.subtitle}</p>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 space-y-2 border-t border-[#3B4D7A]/60 pt-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#F1F4F9]/60">
                Quick Prompts
              </div>
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="block w-full rounded-lg border border-[#3B4D7A]/70 bg-[#151B30] px-3 py-2 text-left text-xs text-[#F1F4F9]/85 transition-colors hover:border-[#0EA5E9] hover:text-white"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Interactive Chat Console */}
        <section className="luxury-box flex min-h-[620px] flex-col overflow-hidden p-0 lg:col-span-8">
          <div className="flex items-center justify-between border-b border-[#3B4D7A] bg-[#151B30] px-6 py-4">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
              <IconSparkles className="h-4 w-4 text-[#0EA5E9]" />
              <span>Session Transcript</span>
            </div>
            <span className="rounded-md border border-[#3B4D7A] bg-[#192038] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0EA5E9]">
              Mode: {mode}
            </span>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 space-y-5 overflow-y-auto p-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-2xl rounded-2xl border p-4 text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === "user"
                      ? "border-[#0EA5E9]/60 bg-[#0EA5E9]/12 text-white"
                      : "border-[#3B4D7A] bg-[#151B30] text-[#F1F4F9]/90"
                  }`}
                >
                  {msg.content}

                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-[#3B4D7A]/60 pt-3">
                      {msg.actions.map((action) => (
                        <Link
                          key={action.href}
                          href={action.href}
                          className="btn-cyan-outline inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
                        >
                          {action.label}
                          <IconArrowRight className="h-3 w-3" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-[#0EA5E9]">
                <IconSparkles className="h-3.5 w-3.5 animate-pulse" />
                Analyzing requirements and formulating actionable response...
              </div>
            )}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="border-t border-[#3B4D7A] bg-[#151B30] p-4"
          >
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about learning roadmaps, React assessment prep, or salary benchmarks..."
                className="flex-1 rounded-xl border border-[#3B4D7A] bg-[#192038] px-4 py-3 text-sm text-white placeholder:text-[#F1F4F9]/45 focus:border-[#0EA5E9] focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="btn-amber-cta inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold disabled:opacity-50"
              >
                <IconSend className="h-4 w-4" />
                Send
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
