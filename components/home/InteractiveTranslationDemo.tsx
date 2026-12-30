"use client";

import { useState } from "react";
import { IconCheck, IconGlobe, IconPlay, IconTerminal } from "@/components/ui/Icons";

type LanguageKey = "en" | "om" | "am" | "sw";

interface TranslationSnippet {
  label: string;
  tag: string;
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

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#0EA5E9] mb-1">
            Neural Curriculum Localization
          </p>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Synchronized code comments & native explanations
          </h3>
        </div>

        <div className="nested-box inline-flex flex-wrap gap-1 p-1 self-start sm:self-auto">
          {(Object.keys(snippets) as LanguageKey[]).map((key) => {
            const item = snippets[key];
            const isActive = selectedLang === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setSelectedLang(key);
                  setIsPlaying(false);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all inline-flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? "bg-[#0EA5E9] text-[#151B30] font-bold"
                    : "text-[#F1F4F9]/75 hover:text-white"
                }`}
              >
                <span className="font-mono text-[10px] opacity-75">{item.tag}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 nested-box p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#3B4D7A]/40">
              <div className="flex items-center gap-2 text-xs font-mono text-[#F1F4F9]/80">
                <IconTerminal size={14} className="text-[#0EA5E9]" />
                <span>CounterComponent.tsx</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-[#0EA5E9]/15 text-[#0EA5E9] text-[10px] font-bold">
                React 19
              </span>
            </div>

            <pre className="font-mono-code text-xs sm:text-[13px] text-[#F1F4F9] leading-relaxed overflow-x-auto">
              <code>
                <span className="text-[#0EA5E9]">{activeSnippet.codeComment}</span>
                {"\n"}
                <span className="text-[#F59E0B]">const</span> [count, setCount] ={" "}
                <span className="text-[#F59E0B]">useState</span>(0);{"\n\n"}
                <span className="text-[#3B4D7A]">{"// Native event handler"}</span>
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

          <div className="mt-4 pt-3 border-t border-[#3B4D7A]/35 flex items-center justify-between text-[11px] text-[#F1F4F9]/60">
            <span>Syntax & AST preserved</span>
            <span className="inline-flex items-center gap-1 text-[#0EA5E9] font-semibold">
              <IconCheck size={12} /> Synced Audio Layer
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 nested-box p-5 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#3B4D7A]/40">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0EA5E9] uppercase tracking-wider">
                <IconGlobe size={13} />
                Localized Explanation
              </span>
              <span className="text-[11px] font-mono text-[#F1F4F9]/60 tabular-nums">
                {activeSnippet.audioDuration} audio
              </span>
            </div>

            <h4 className="text-base font-bold text-white mb-2">{activeSnippet.lessonTitle}</h4>
            <p className="text-sm text-[#F1F4F9]/80 leading-relaxed mb-4">
              {activeSnippet.explanation}
            </p>

            <div className="p-3.5 rounded-lg bg-[#151B30] border border-[#3B4D7A]/50 text-xs">
              <span className="text-[#F59E0B] font-bold uppercase tracking-wider text-[10px] block mb-1">
                Key Takeaway
              </span>
              <p className="text-white font-medium">{activeSnippet.keyTakeaway}</p>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-[#151B30] border border-[#3B4D7A]/50 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0EA5E9] text-[#151B30] text-xs font-bold hover:brightness-110 transition-all cursor-pointer shrink-0"
            >
              <IconPlay size={12} />
              <span>{isPlaying ? "Pause Narration" : "Listen Native Audio"}</span>
            </button>

            <div className="flex-1 flex items-center gap-1 h-6 justify-end" aria-hidden="true">
              {[40, 75, 55, 90, 45, 80, 60, 85, 50, 70, 45, 65].map((h, i) => (
                <span
                  key={i}
                  className={`w-1 rounded-full transition-all ${
                    isPlaying ? "bg-[#0EA5E9] animate-pulse" : "bg-[#3B4D7A]"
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
