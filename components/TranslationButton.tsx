"use client";

import { TranslationButton as LessonTranslationButton } from "@/components/courses/TranslationButton";
import { useState } from "react";

export function TranslationButton({ text }: { text: string }) {
  const [translated, setTranslated] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      <LessonTranslationButton
        text={text}
        onTranslated={(val) => setTranslated(val === text ? null : val)}
      />
      {translated && (
        <div className="rounded-xl border border-[#3B4D7A] bg-[#192038] p-4 text-sm leading-relaxed text-[#F1F4F9]">
          {translated}
        </div>
      )}
    </div>
  );
}
