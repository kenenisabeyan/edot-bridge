"use client";

import { useState } from "react";
import { IconCheck, IconCode, IconPlay, IconTerminal } from "@/components/ui/Icons";

interface ApiEndpointDoc {
  id: string;
  method: "GET" | "POST";
  path: string;
  summary: string;
  auth: string;
  sampleBody?: string;
  testUrl?: string;
}

const ENDPOINTS: ApiEndpointDoc[] = [
  {
    id: "health",
    method: "GET",
    path: "/api/health",
    summary: "Runtime status check reporting service uptime, Node version, and database probe.",
    auth: "Public",
    testUrl: "/api/health",
  },
  {
    id: "courses",
    method: "GET",
    path: "/api/courses",
    summary: "Returns active multilingual curriculum tracks and structured lesson definitions.",
    auth: "Public",
    testUrl: "/api/courses",
  },
  {
    id: "jobs",
    method: "GET",
    path: "/api/jobs",
    summary: "Lists screened engineering openings with salary ranges and required technical tags.",
    auth: "Public",
    testUrl: "/api/jobs",
  },
  {
    id: "cert",
    method: "GET",
    path: "/api/certificates/[verificationId]",
    summary: "Verifies candidate credential authenticity against database and mock registry.",
    auth: "Public",
    testUrl: "/api/certificates/ver_abc123",
  },
  {
    id: "translate",
    method: "POST",
    path: "/api/translate",
    summary: "Translates technical lesson copy into Amharic, Afaan Oromo, Somali, or Swahili.",
    auth: "Public",
    sampleBody: `{ "text": "Components accept immutable props.", "targetLang": "om" }`,
  },
  {
    id: "coach",
    method: "POST",
    path: "/api/career-coach",
    summary: "Interactive career roadmap and mock technical interview advice endpoint.",
    auth: "Public",
    sampleBody: `{ "message": "Give me a React assessment study plan", "mode": "general" }`,
  },
];

export default function ApiDocsPage() {
  const [activeId, setActiveId] = useState<string>("health");
  const [liveStatus, setLiveStatus] = useState<string | null>(null);
  const [liveOutput, setLiveOutput] = useState<string | null>(null);
  const [running, setRunning] = useState(false);

  const selected = ENDPOINTS.find((e) => e.id === activeId) || ENDPOINTS[0];

  async function runLiveProbe(endpoint: ApiEndpointDoc) {
    setRunning(true);
    setLiveStatus(null);
    setLiveOutput(null);

    try {
      const res = endpoint.testUrl
        ? await fetch(endpoint.testUrl)
        : await fetch(endpoint.path, {
            method: endpoint.method,
            headers: { "Content-Type": "application/json" },
            body: endpoint.sampleBody || "{}",
          });

      setLiveStatus(`${res.status} ${res.statusText}`);
      const json = await res.json();
      setLiveOutput(JSON.stringify(json, null, 2));
    } catch (err) {
      setLiveStatus("Request Error");
      setLiveOutput(err instanceof Error ? err.message : "Failed to fetch endpoint");
    } finally {
      setRunning(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="luxury-box mb-8 p-8 sm:p-10">
        <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-[#3B4D7A] bg-[#151B30] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
          <IconTerminal className="h-3.5 w-3.5" />
          Platform REST Contract
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          SkillBridge Developer API Reference
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#F1F4F9]/80">
          Inspect live Next.js Route Handlers powering course delivery, translation fallback,
          credential verification, and job marketplace endpoints.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Endpoint Directory */}
        <aside className="space-y-2.5 lg:col-span-5">
          {ENDPOINTS.map((ep) => {
            const active = ep.id === selected.id;
            return (
              <button
                key={ep.id}
                type="button"
                onClick={() => {
                  setActiveId(ep.id);
                  setLiveStatus(null);
                  setLiveOutput(null);
                }}
                className={`flex w-full items-center justify-between gap-3 rounded-xl border p-4 text-left transition-colors ${
                  active
                    ? "border-[#0EA5E9] bg-[#192038] text-white"
                    : "border-[#3B4D7A]/80 bg-[#192038]/60 text-[#F1F4F9]/80 hover:border-[#0EA5E9]/60"
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`rounded px-2 py-0.5 font-mono text-[11px] font-bold ${
                        ep.method === "GET"
                          ? "bg-[#0EA5E9] text-[#151B30]"
                          : "bg-[#F59E0B] text-[#151B30]"
                      }`}
                    >
                      {ep.method}
                    </span>
                    <span className="truncate font-mono text-sm font-semibold text-white">
                      {ep.path}
                    </span>
                  </div>
                  <p className="mt-1.5 line-clamp-1 text-xs text-[#F1F4F9]/65">{ep.summary}</p>
                </div>
              </button>
            );
          })}
        </aside>

        {/* Inspector & Live Console */}
        <section className="luxury-box flex flex-col p-6 sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3B4D7A]/60 pb-5">
            <div className="flex items-center gap-3">
              <span
                className={`rounded-md px-2.5 py-1 font-mono text-xs font-bold ${
                  selected.method === "GET"
                    ? "bg-[#0EA5E9] text-[#151B30]"
                    : "bg-[#F59E0B] text-[#151B30]"
                }`}
              >
                {selected.method}
              </span>
              <code className="font-mono text-base font-semibold text-white">
                {selected.testUrl || selected.path}
              </code>
            </div>

            <button
              type="button"
              disabled={running}
              onClick={() => runLiveProbe(selected)}
              className="btn-amber-cta inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold disabled:opacity-60"
            >
              <IconPlay className="h-3.5 w-3.5" />
              {running ? "Executing..." : "Execute Live Request"}
            </button>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#F1F4F9]/85">{selected.summary}</p>

          <div className="mt-5 flex items-center gap-4 text-xs text-[#F1F4F9]/75">
            <span className="inline-flex items-center gap-1.5">
              <IconCheck className="h-3.5 w-3.5 text-[#0EA5E9]" />
              Access: <strong className="text-white">{selected.auth}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <IconCode className="h-3.5 w-3.5 text-[#0EA5E9]" />
              Format: <strong className="text-white">application/json</strong>
            </span>
          </div>

          {selected.sampleBody && (
            <div className="mt-5 rounded-xl border border-[#3B4D7A] bg-[#151B30] p-4">
              <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F1F4F9]/60">
                Sample JSON Payload
              </div>
              <pre className="overflow-x-auto font-mono text-xs text-[#0EA5E9]">
                {selected.sampleBody}
              </pre>
            </div>
          )}

          {/* Output Window */}
          <div className="mt-6 flex-1 rounded-xl border border-[#3B4D7A] bg-[#151B30] p-4">
            <div className="mb-2 flex items-center justify-between border-b border-[#3B4D7A]/50 pb-2 text-xs">
              <span className="font-semibold uppercase tracking-wider text-[#F1F4F9]/65">
                Live Response Console
              </span>
              {liveStatus && (
                <span className="rounded bg-[#0EA5E9]/15 px-2 py-0.5 font-mono font-semibold text-[#0EA5E9]">
                  {liveStatus}
                </span>
              )}
            </div>
            <pre className="max-h-72 overflow-auto font-mono text-xs leading-relaxed text-[#F1F4F9]/90">
              {liveOutput || 'Click "Execute Live Request" to inspect the live route output.'}
            </pre>
          </div>
        </section>
      </div>
    </div>
  );
}
