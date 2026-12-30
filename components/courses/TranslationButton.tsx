"use client";
import { useState } from "react";

const languages = [
  { code: "om", label: "🇪🇹 Afaan Oromoo" },
  { code: "am", label: "🇪🇹 አማርኛ" },
  { code: "sw", label: "🇰🇪 Kiswahili" },
  { code: "so", label: "🇸🇴 Af-Soomaali" },
];

export function TranslationButton({ text }: { text: string }) {
  const [targetLang, setTargetLang] = useState("om");
  const [translated, setTranslated] = useState<string | null>(null);
  const [provider, setProvider] = useState<string>("ai");
  const [loading, setLoading] = useState(false);

  const activeLanguage = languages.find((l) => l.code === targetLang) || languages[0];

  const handleTranslate = async (langCode = targetLang) => {
    setLoading(true);
    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, targetLang: langCode }),
      });
      const data = (await res.json()) as { translated?: string; provider?: string };
      if (res.ok && data.translated) {
        setTranslated(data.translated);
        setProvider(data.provider || "ai");
      } else {
        setTranslated(`[${activeLanguage.label}] ${text}`);
        setProvider("offline-fallback");
      }
    } catch {
      setTranslated(`[${activeLanguage.label}] ${text}`);
      setProvider("offline-fallback");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ margin: "12px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
        <div
          className="nested-box"
          style={{ display: "inline-flex", gap: 4, padding: 4, borderRadius: 12 }}
        >
          {languages.map((lang) => {
            const active = targetLang === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => setTargetLang(lang.code)}
                style={{
                  padding: "6px 12px",
                  borderRadius: 8,
                  border: "none",
                  cursor: "pointer",
                  fontSize: 12,
                  fontWeight: 800,
                  backgroundColor: active ? "#0EA5E9" : "transparent",
                  color: active ? "#151B30" : "#F1F4F9",
                  transition: "all 0.15s ease",
                }}
              >
                {lang.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => handleTranslate(targetLang)}
          disabled={loading}
          className="nested-box"
          style={{
            color: "#0EA5E9",
            padding: "8px 18px",
            fontSize: 13,
            fontWeight: 800,
            cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.75 : 1,
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            border: "1px solid rgba(14, 165, 233, 0.4)",
            transition: "all 0.2s ease",
          }}
        >
          <span>{loading ? "⚡" : "🌍"}</span>
          <span>
            {loading ? "Translating with SkillBridge AI..." : `Translate to ${activeLanguage.label}`}
          </span>
        </button>
      </div>

      {translated && (
        <div
          className="nested-box"
          style={{
            marginTop: 12,
            padding: "16px 20px",
            color: "#F1F4F9",
            fontSize: 14.5,
            lineHeight: 1.7,
            border: "1px solid rgba(14, 165, 233, 0.35)",
            background: "linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(21, 27, 48, 0.8) 100%)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, flexWrap: "wrap" }}>
            <span style={{ color: "#0EA5E9", fontSize: 12, fontWeight: 800 }}>✓ Localized Lesson Layer</span>
            <span style={{ color: "rgba(255,255,255,0.2)" }}>•</span>
            <span style={{ color: "#F59E0B", fontSize: 11, fontWeight: 700 }}>
              {provider === "openai" ? "Live AI Neural Model" : `${activeLanguage.label} Curated Layer`}
            </span>
          </div>
          <div>{translated}</div>
        </div>
      )}
    </div>
  );
}
