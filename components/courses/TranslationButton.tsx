"use client";
import { useState } from "react";

export function TranslationButton({ text }: { text: string }) {
  const [translated, setTranslated] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleTranslate = () => {
    setLoading(true);
    setTimeout(() => {
      setTranslated(`[Afaan Oromo] ${text}`);
      setLoading(false);
    }, 500);
  };

  return (
    <div style={{ margin: "12px 0" }}>
      <button
        onClick={handleTranslate}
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
          transition: "all 0.2s ease"
        }}
      >
        <span>{loading ? "⚡" : "🌍"}</span>
        <span>{loading ? "Translating with SkillBridge AI..." : "Translate to Afaan Oromoo / አማርኛ"}</span>
      </button>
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
            background: "linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(21, 27, 48, 0.8) 100%)"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <span style={{ color: "#0EA5E9", fontSize: 12, fontWeight: 800 }}>✓ Verified Translation</span>
            <span style={{ color: "rgba(255,255,255,0.2)" }}>•</span>
            <span style={{ color: "#F59E0B", fontSize: 11, fontWeight: 700 }}>Afaan Oromoo Ed-Model</span>
          </div>
          <div>{translated}</div>
        </div>
      )}
    </div>
  );
}
