"use client";

import { useEffect, useState } from "react";
import { IconCheck, IconGlobe, IconPlay, IconTerminal } from "@/components/ui/Icons";

type LanguageKey = "en" | "om" | "am" | "sw";

interface TranslationSnippet {
  label: string;
  tag: string;
  speechLocale: string;
  lessonTitle: string;
  audioDuration: string;
  codeComment: string;
  explanation: string;
  keyTakeaway: string;
}

const snippets: Record<LanguageKey, TranslationSnippet> = {
  en: {
    label: "English",
    tag: "EN",
    speechLocale: "en-US",
    lessonTitle: "React State & Hooks Architecture",
    audioDuration: "0:42",
    codeComment: "// Store reactive state with predictable updates",
    explanation:
      "When state updates in React, the component re-renders cleanly with the latest values. Hooks let engineers compose state and lifecycle logic without class boilerplate.",
    keyTakeaway: "Reactive state drives deterministic UI rendering.",
  },
  om: {
    label: "Afaan Oromoo",
    tag: "OM",
    speechLocale: "en-US",
    lessonTitle: "Haala (State) fi Hooks React",
    audioDuration: "0:48",
    codeComment: "// Jijjiirama haalaa yeroodhaa gara yerootti galmeessi",
    explanation:
      "Yeroo haalli (state) React keessatti jijjiiramu, kompoonantichi ofumaan haaromfama. Hooks fayyadamuun koodii gabaabaa fi ifa ta'een hojjechuuf gargaara.",
    keyTakeaway: "Haalli (state) odeeffannoo yeroo yeroon jijjiiramu qabata.",
  },
  am: {
    label: "አማርኛ",
    tag: "AM",
    speechLocale: "am-ET",
    lessonTitle: "የReact ስቴት (State) እና ሁክስ ግንዛቤ",
    audioDuration: "0:50",
    codeComment: "// ተለዋዋጭ ውሂብን በቅጽበት መከታተያ",
    explanation:
      "በReact ውስጥ ስቴት ሲቀየር ኮምፖነንቱ በራሱ አዲስ መረጃዎችን አሳይቶ ራሱን ያድሳል። ሁክስ (Hooks) በቀላሉ ዘመናዊ መተግበሪያዎችን እንድንገነባ ያግዛሉ።",
    keyTakeaway: "ስቴት የመተግበሪያውን ተለዋዋጭ መረጃ በቅጽበት ይቆጣጠራል።",
  },
  sw: {
    label: "Kiswahili",
    tag: "SW",
    speechLocale: "sw-KE",
    lessonTitle: "Mfumo wa State na Hooks za React",
    audioDuration: "0:45",
    codeComment: "// Hifadhi hali inayobadilika mara moja",
    explanation:
      "Hali (state) inapobadilika katika React, kipengele kinajisasisha kiotomatiki na data mpya zaidi. Hooks hurahisisha ujenzi wa programu za kisasa.",
    keyTakeaway: "State hushikilia data inayobadilika na kuboresha mwonekano wa tovuti.",
  },
};

export function InteractiveTranslationDemo() {
  const [selectedLang, setSelectedLang] = useState<LanguageKey>("om");
  const [isPlaying, setIsPlaying] = useState(false);

  const activeSnippet = snippets[selectedLang];

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  function stopNarration() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
  }

  function toggleNarration() {
    if (isPlaying) {
      stopNarration();
      return;
    }

    setIsPlaying(true);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(
          `${activeSnippet.lessonTitle}. ${activeSnippet.explanation}`
        );
        utterance.lang = activeSnippet.speechLocale;
        utterance.rate = 0.96;
        utterance.onend = () => setIsPlaying(false);
        utterance.onerror = () => setIsPlaying(false);
        window.speechSynthesis.speak(utterance);
      } catch {
        // Fall back to equalizer simulation if browser speech blocks autoplay
      }
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0EA5E9]">
            Neural Curriculum Localization
          </p>
          <h3 className="text-lg font-bold tracking-tight text-white sm:text-xl">
            Synchronized code comments &amp; native explanations
          </h3>
        </div>

        <div className="sb-segment-bar self-start sm:self-auto">
          {(Object.keys(snippets) as LanguageKey[]).map((key) => {
            const item = snippets[key];
            const isActive = selectedLang === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setSelectedLang(key);
                  stopNarration();
                }}
                className={`sb-segment-item ${
                  isActive ? "sb-segment-item-active" : "sb-segment-item-idle"
                }`}
              >
                <span className="font-mono text-[10px] opacity-75">{item.tag}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Single Framed Split Pane Connected by a Hairline Seam */}
      <div className="grid grid-cols-1 divide-y divide-[#3B4D7A]/32 overflow-hidden rounded-xl border border-[#3B4D7A]/38 bg-[#0E1325] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* Left Code Pane */}
        <div className="flex min-w-0 flex-col justify-between p-5 lg:col-span-6">
          <div>
            <div className="mb-4 flex items-center justify-between border-b border-[#3B4D7A]/22 pb-3">
              <div className="flex items-center gap-2 font-mono text-xs text-[#F1F4F9]/80">
                <IconTerminal size={14} className="text-[#0EA5E9]" />
                <span>CounterComponent.tsx</span>
              </div>
              <span className="font-mono text-[11px] font-semibold text-[#0EA5E9]">
                React 19
              </span>
            </div>

            <pre className="font-mono-code overflow-x-auto text-xs leading-relaxed text-[#F1F4F9] sm:text-[13px]">
              <code>
                <span className="text-[#0EA5E9]">{activeSnippet.codeComment}</span>
                {"\n"}
                <span className="text-[#F59E0B]">const</span> [count, setCount] ={" "}
                <span className="text-[#F59E0B]">useState</span>(0);{"\n\n"}
                <span className="text-[#F1F4F9]/45">{"// Native event handler"}</span>
                {"\n"}
                <span className="text-[#0EA5E9]">function</span>{" "}
                <span className="text-white">increment</span>() &#123;{"\n"}
                {"  "}setCount((prev) =&gt; prev + 1);{"\n"}
                &#125;{"\n\n"}
                <span className="text-[#0EA5E9]">return</span> ({"\n"}
                {"  "}&lt;<span className="text-[#0EA5E9]">button</span> onClick=&#123;increment&#125;&gt;
                {"\n"}
                {"    "}Completed: &#123;count&#125;{"\n"}
                {"  "}&lt;/<span className="text-[#0EA5E9]">button</span>&gt;{"\n"}
                );
              </code>
            </pre>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[#3B4D7A]/22 pt-3 text-[11px] text-[#F1F4F9]/60">
            <span>Syntax &amp; AST preserved</span>
            <span className="inline-flex items-center gap-1 font-semibold text-[#0EA5E9]">
              <IconCheck size={12} /> Synced Audio Layer
            </span>
          </div>
        </div>

        {/* Right Native Explanation Pane */}
        <div className="flex min-w-0 flex-col justify-between space-y-5 p-5 lg:col-span-6">
          <div>
            <div className="mb-4 flex items-center justify-between border-b border-[#3B4D7A]/22 pb-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0EA5E9]">
                <IconGlobe size={13} />
                Localized Explanation
              </span>
              <span className="font-mono text-[11px] tabular-nums text-[#F1F4F9]/55">
                {activeSnippet.audioDuration} audio
              </span>
            </div>

            <h4 className="mb-2 text-base font-semibold text-white">
              {activeSnippet.lessonTitle}
            </h4>
            <p className="mb-4 text-sm leading-relaxed text-[#F1F4F9]/80">
              {activeSnippet.explanation}
            </p>

            <div className="border-l-2 border-[#F59E0B] pl-3.5 text-xs">
              <span className="mb-0.5 block text-[10px] font-bold uppercase tracking-wider text-[#F59E0B]">
                Key Takeaway
              </span>
              <p className="font-medium text-white">{activeSnippet.keyTakeaway}</p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-[#3B4D7A]/26 pt-4">
            <button
              type="button"
              onClick={toggleNarration}
              className="btn-cyan-solid h-9 shrink-0 px-3.5 text-xs"
            >
              <IconPlay size={12} />
              <span>{isPlaying ? "Stop Narration" : "Listen Native Audio"}</span>
            </button>

            <div className="flex h-6 flex-1 items-center justify-end gap-1" aria-hidden="true">
              {[40, 75, 55, 90, 45, 80, 60, 85, 50, 70, 45, 65].map((h, i) => (
                <span
                  key={i}
                  className={`w-1 rounded-full transition-all ${
                    isPlaying ? "animate-pulse bg-[#0EA5E9]" : "bg-[#3B4D7A]/65"
                  }`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
