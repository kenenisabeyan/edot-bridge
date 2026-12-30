"use client";

import { useState } from "react";
import { IconCheck, IconGlobe, IconSparkles } from "@/components/ui/Icons";

interface TranslationButtonProps {
  text: string;
  preloadedTranslations?: {
    om?: string;
    am?: string;
    sw?: string;
  };
  onTranslated: (translatedText: string) => void;
}

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "am", label: "አማርኛ" },
  { code: "om", label: "Afaan Oromoo" },
  { code: "sw", label: "Kiswahili" },
];

export function TranslationButton({
  text,
  preloadedTranslations,
  onTranslated,
}: TranslationButtonProps) {
  const [selectedLang, setSelectedLang] = useState("en");
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSelectLanguage(langCode: string) {
    setSelectedLang(langCode);
    setErrorMessage(null);

    if (langCode === "en") {
      onTranslated(text);
      setStatusMessage("Original English technical specification");
      return;
    }

    // Immediate offline/curated resolution if provided on the lesson record
    if (
      preloadedTranslations &&
      (langCode === "om" || langCode === "am" || langCode === "sw") &&
      preloadedTranslations[langCode]
    ) {
      onTranslated(preloadedTranslations[langCode] as string);
      const label = LANGUAGES.find((l) => l.code === langCode)?.label || langCode;
      setStatusMessage(`Native ${label} edition (syntax symbols preserved)`);
      return;
    }

    setLoading(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, targetLang: langCode }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Translation unavailable");
      }

      if (typeof data.translated === "string") {
        onTranslated(data.translated);
        setStatusMessage(
          data.provider === "openai"
            ? `Translated into ${data.targetName} (Technical AI)`
            : `Localized in ${data.targetName} (Curated Technical Glossary)`
        );
      }
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Translation failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-xl border border-[#3B4D7A] bg-[#151B30] p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
          <IconGlobe className="h-4 w-4" />
          Lesson Localization Switcher
        </div>

        <div className="flex flex-wrap gap-1.5">
          {LANGUAGES.map((lang) => {
            const active = selectedLang === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                disabled={loading}
                onClick={() => handleSelectLanguage(lang.code)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-60 ${
                  active
                    ? "bg-[#0EA5E9] text-[#151B30]"
                    : "border border-[#3B4D7A] bg-[#192038] text-[#F1F4F9]/85 hover:border-[#0EA5E9]/70 hover:text-white"
                }`}
              >
                {active && !loading && <IconCheck className="h-3 w-3" />}
                {lang.label}
              </button>
            );
          })}
        </div>
      </div>

      {loading && (
        <div className="mt-2.5 flex items-center gap-2 text-xs text-[#0EA5E9]">
          <IconSparkles className="h-3.5 w-3.5 animate-pulse" />
          Adapting technical prose while preserving code identifiers...
        </div>
      )}

      {!loading && statusMessage && (
        <div className="mt-2.5 text-xs text-[#F1F4F9]/70">{statusMessage}</div>
      )}

      {errorMessage && (
        <div className="mt-2.5 text-xs font-medium text-[#F59E0B]">{errorMessage}</div>
      )}
    </div>
  );
}
