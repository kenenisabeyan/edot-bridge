"use client";

import { useState } from "react";
import type { LessonPlayground } from "@/lib/mock-data/courses";
import { IconCheck, IconCode, IconPlay, IconTerminal, IconX } from "@/components/ui/Icons";

interface TestResult {
  id: string;
  label: string;
  passed: boolean;
  actual: string;
  expected: string;
}

export function LessonCodePlayground({
  playground,
  headingLabel = "Interactive Browser Lab",
  runLabel = "Run & Verify Tests",
  onAllPassed,
}: {
  playground: LessonPlayground;
  headingLabel?: string;
  runLabel?: string;
  onAllPassed?: () => void;
}) {
  const [code, setCode] = useState(playground.starterCode);
  const [results, setResults] = useState<TestResult[] | null>(null);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [runtimeError, setRuntimeError] = useState<string | null>(null);
  const [showingSolution, setShowingSolution] = useState(false);

  const lineCount = Math.max(8, code.split("\n").length);
  const lineNumbers = Array.from({ length: lineCount }, (_, i) => i + 1);

  function executeTests() {
    setRuntimeError(null);
    const capturedLogs: string[] = [];
    const evaluated: TestResult[] = [];

    const mockConsole = {
      log: (...args: unknown[]) => {
        capturedLogs.push(
          args
            .map((arg) => (typeof arg === "string" ? arg : JSON.stringify(arg)))
            .join(" ")
        );
      },
    };

    for (const test of playground.tests) {
      try {
        const evaluator = new Function(
          "console",
          `"use strict";\n${code}\nreturn (${test.callExpression});`
        );
        const rawActual = evaluator(mockConsole);
        const serializedActual = JSON.stringify(rawActual);
        const passed = serializedActual === test.expectedJson;

        evaluated.push({
          id: test.id,
          label: test.label,
          passed,
          actual: serializedActual ?? String(rawActual),
          expected: test.expectedJson,
        });
      } catch (err) {
        setConsoleLogs(capturedLogs);
        setRuntimeError(err instanceof Error ? err.message : "Syntax or runtime error");
        setResults(null);
        return;
      }
    }

    setConsoleLogs(capturedLogs);
    setResults(evaluated);
    if (evaluated.length > 0 && evaluated.every((item) => item.passed)) {
      onAllPassed?.();
    }
  }

  function toggleSolution() {
    if (showingSolution) {
      setCode(playground.starterCode);
      setShowingSolution(false);
    } else {
      setCode(playground.solutionCode);
      setShowingSolution(true);
    }
    setResults(null);
    setConsoleLogs([]);
    setRuntimeError(null);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Tab") {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = code.slice(0, start) + "  " + code.slice(end);
      setCode(next);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      });
    }
  }

  const passedCount = results ? results.filter((r) => r.passed).length : 0;
  const allPassed = Boolean(results && results.length > 0 && passedCount === results.length);

  return (
    <section className="sb-workbench">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3B4D7A]/26 bg-[#12182B] px-5 py-3.5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
          <IconTerminal className="h-4 w-4" />
          <span>{headingLabel}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setCode(playground.starterCode);
              setShowingSolution(false);
              setResults(null);
              setConsoleLogs([]);
              setRuntimeError(null);
            }}
            className="btn-cyan-outline h-8 px-3 text-[11px]"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={toggleSolution}
            className="btn-cyan-outline h-8 px-3 text-[11px] text-[#0EA5E9]"
          >
            {showingSolution ? "Restore Starter" : "Load Reference Solution"}
          </button>
          <button type="button" onClick={executeTests} className="btn-amber-cta h-8 px-3.5 text-xs">
            <IconPlay className="h-3.5 w-3.5" />
            {runLabel}
          </button>
        </div>
      </div>

      {/* Prompt & Code Editor with Synchronized Line-Number Gutter */}
      <div className="p-5 sm:p-6">
        <p className="mb-4 text-sm leading-relaxed text-[#F1F4F9]/88">{playground.prompt}</p>

        <div className="overflow-hidden rounded-xl border border-[#3B4D7A]/32 bg-[#0F1426]">
          <div className="flex items-center justify-between border-b border-[#3B4D7A]/24 bg-[#12182B] px-4 py-2 font-mono text-[11px] text-[#F1F4F9]/55">
            <span className="inline-flex items-center gap-1.5">
              <IconCode className="h-3.5 w-3.5 text-[#0EA5E9]" />
              challenge.js · ES Runtime
            </span>
            <span>Tab = 2 spaces · console.log() supported</span>
          </div>

          <div className="flex">
            {/* Line Number Gutter */}
            <div
              aria-hidden="true"
              className="select-none border-r border-[#3B4D7A]/22 bg-[#12182B]/70 px-3 py-4 text-right font-mono text-xs leading-relaxed text-[#F1F4F9]/35 sm:text-[13px]"
            >
              {lineNumbers.map((num) => (
                <div key={num}>{num}</div>
              ))}
            </div>

            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              rows={lineCount}
              className="min-w-0 flex-1 resize-y bg-transparent p-4 font-mono text-xs leading-relaxed text-[#F1F4F9] focus:outline-none sm:text-[13px]"
            />
          </div>
        </div>

        {/* Captured Stdout Console */}
        {consoleLogs.length > 0 && (
          <div className="mt-4 rounded-xl border border-[#3B4D7A]/28 bg-[#0F1426] p-3.5 font-mono text-xs">
            <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#F1F4F9]/50">
              Console Stdout
            </div>
            <div className="space-y-1 text-[#0EA5E9]">
              {consoleLogs.map((line, i) => (
                <div key={i}>&gt; {line}</div>
              ))}
            </div>
          </div>
        )}

        {/* Execution Output */}
        {runtimeError && (
          <div className="mt-4 rounded-xl border border-[#F59E0B]/45 bg-[#F59E0B]/10 p-4 font-mono text-xs text-[#F59E0B]">
            Runtime Error: {runtimeError}
          </div>
        )}

        {results && (
          <div className="mt-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className={allPassed ? "text-[#0EA5E9]" : "text-[#F59E0B]"}>
                {allPassed
                  ? `All ${results.length}/${results.length} assertions passed — Module checkpoint verified`
                  : `${passedCount}/${results.length} assertions passing`}
              </span>
              {allPassed && (
                <span className="rounded bg-[#0EA5E9] px-2 py-0.5 font-mono text-[11px] font-bold text-[#151B30]">
                  PASS
                </span>
              )}
            </div>

            {results.map((r) => (
              <div
                key={r.id}
                className={`flex flex-col justify-between gap-2 rounded-xl border p-3 text-xs sm:flex-row sm:items-center ${
                  r.passed
                    ? "border-[#0EA5E9]/38 bg-[#0EA5E9]/8 text-[#F1F4F9]"
                    : "border-[#F59E0B]/40 bg-[#F59E0B]/10 text-[#F1F4F9]"
                }`}
              >
                <div className="flex items-center gap-2 font-medium">
                  {r.passed ? (
                    <IconCheck className="h-4 w-4 shrink-0 text-[#0EA5E9]" />
                  ) : (
                    <IconX className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                  )}
                  <span>{r.label}</span>
                </div>
                <div className="font-mono text-[11px] text-[#F1F4F9]/75">
                  {r.passed ? (
                    <span className="text-[#0EA5E9]">{r.actual}</span>
                  ) : (
                    <span>
                      Expected {r.expected}, got {r.actual}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
