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
      {/* Unified Workbench Studio Framing With Crisp Vertical Seam */}
      <div className="sb-workbench grid grid-cols-1 divide-y divide-[#3B4D7A]/26 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* Left Advisory Configuration Pane */}
        <aside className="space-y-6 bg-[#13192D] p-6 sm:p-7 lg:col-span-4">
          <div className="border-b border-[#3B4D7A]/22 pb-5">
            <div className="sb-kicker mb-2">
              <IconCpu className="h-3.5 w-3.5" />
              <span>AI Advisory Studio</span>
            </div>
            <h1 className="sb-page-title text-2xl sm:text-3xl">Career Coach</h1>
            <p className="mt-2 text-xs leading-relaxed text-[#F1F4F9]/70">
              Deterministic market guidance and OpenAI synthesis tailored to SkillBridge tracks.
            </p>
          </div>

          <div className="space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#F1F4F9]/55">
              Advisory Mode
            </div>
            {MODES.map((m) => {
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={`w-full cursor-pointer rounded-[10px] border p-3.5 text-left transition-colors ${
                    active
                      ? "border-[#0EA5E9]/70 bg-[#0EA5E9]/10 text-white"
                      : "border-[#3B4D7A]/28 bg-[#12182B] text-[#F1F4F9]/80 hover:border-[#0EA5E9]/50"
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
                  <p className="mt-1 text-xs text-[#F1F4F9]/60">{m.subtitle}</p>
                </button>
              );
            })}
          </div>

          <div className="space-y-2 border-t border-[#3B4D7A]/22 pt-5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#F1F4F9]/55">
              Quick Prompts
            </div>
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="block w-full cursor-pointer rounded-lg border border-[#3B4D7A]/26 bg-[#12182B] px-3 py-2 text-left text-xs text-[#F1F4F9]/80 transition-colors hover:border-[#0EA5E9]/60 hover:text-white"
              >
                {prompt}
              </button>
            ))}
          </div>
        </aside>

        {/* Right Interactive Chat Console */}
        <section className="flex min-h-[620px] flex-col lg:col-span-8">
          <div className="flex items-center justify-between border-b border-[#3B4D7A]/24 bg-[#12182B] px-6 py-4">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
              <IconSparkles className="h-4 w-4 text-[#0EA5E9]" />
              <span>Session Transcript</span>
            </div>
            <span className="rounded-md border border-[#3B4D7A]/35 bg-[#161D33] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0EA5E9]">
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
                  className={`max-w-2xl rounded-xl border p-4 text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === "user"
                      ? "border-[#0EA5E9]/55 bg-[#0EA5E9]/10 text-white"
                      : "border-[#3B4D7A]/26 bg-[#12182B] text-[#F1F4F9]/88"
                  }`}
                >
                  {msg.content}

                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-[#3B4D7A]/22 pt-3">
                      {msg.actions.map((action) => (
                        <Link
                          key={action.href}
                          href={action.href}
                          className="btn-cyan-outline h-8 px-3 text-xs"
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

            {messages.length === 1 && !loading && (
              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
                {[
                  {
                    tag: "01 · ROADMAP",
                    title: "6-Month Engineer Plan",
                    prompt: "Build me a 6-month Frontend Engineer roadmap",
                  },
                  {
                    tag: "02 · INTERVIEW",
                    title: "Live Mock Question",
                    prompt: "Give me a realistic Next.js 16 technical interview question",
                  },
                  {
                    tag: "03 · BENCHMARK",
                    title: "ETB & Remote Salaries",
                    prompt: "What are current junior-to-mid developer salaries in Ethiopia & remote?",
                  },
                ].map((starter) => (
                  <button
                    key={starter.tag}
                    type="button"
                    onClick={() => sendMessage(starter.prompt)}
                    className="sb-card cursor-pointer p-4 text-left"
                  >
                    <div className="font-mono text-[10px] font-bold text-[#0EA5E9]">
                      {starter.tag}
                    </div>
                    <div className="mt-1.5 text-sm font-semibold text-white">
                      {starter.title}
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#F1F4F9]/65">
                      {starter.prompt}
                    </p>
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-[#0EA5E9]">
                <IconSparkles className="h-3.5 w-3.5 animate-pulse" />
                Analyzing requirements and formulating actionable response...
              </div>
            )}
          </div>

          {/* Flush Input Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="border-t border-[#3B4D7A]/24 bg-[#12182B] p-4"
          >
            <div className="flex gap-2.5">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about learning roadmaps, React assessment prep, or salary benchmarks..."
                className="sb-input h-11 flex-1 px-4"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="btn-amber-cta h-11 shrink-0 px-5 disabled:opacity-50"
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
