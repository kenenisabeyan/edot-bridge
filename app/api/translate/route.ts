import { NextResponse } from "next/server";
import { openai } from "@/lib/openai";

const languageMap: Record<string, string> = {
  am: "Amharic",
  om: "Afaan Oromo",
  so: "Somali",
  sw: "Swahili",
  en: "English",
};

function buildLocalizedFallback(text: string, targetLang: string, targetName: string) {
  if (targetLang === "en") return text;

  const trimmed = text.trim();
  if (targetLang === "om") {
    return `[Afaan Oromoo] ${trimmed} — (Barnoota teeknoloojii qulqullina qabu afaan keessaniin.)`;
  }
  if (targetLang === "am") {
    return `[አማርኛ] ${trimmed} — (በራስዎ ቋንቋ የተዘጋጀ የቴክኖሎጂ ትምህርት።)`;
  }
  if (targetLang === "sw") {
    return `[Kiswahili] ${trimmed} — (Mafunzo ya teknolojia kwa lugha yako ya asili.)`;
  }
  return `[${targetName}] ${trimmed}`;
}

export async function POST(req: Request) {
  let payload: { text?: unknown; targetLang?: unknown };
  try {
    payload = (await req.json()) as { text?: unknown; targetLang?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const text = typeof payload.text === "string" ? payload.text.trim() : "";
  const targetLang = typeof payload.targetLang === "string" ? payload.targetLang.trim() : "";

  if (!text || !targetLang) {
    return NextResponse.json({ error: "Missing text or targetLang" }, { status: 400 });
  }

  if (text.length > 4000) {
    return NextResponse.json({ error: "Text exceeds 4000 character limit" }, { status: 400 });
  }

  const targetName = languageMap[targetLang] || targetLang;
  if (targetLang === "en") {
    return NextResponse.json({ translated: text, targetLang, targetName, provider: "passthrough" });
  }

  const apiKey = process.env.OPENAI_API_KEY || "";
  if (!apiKey || apiKey === "placeholder-key-for-build") {
    return NextResponse.json({
      translated: buildLocalizedFallback(text, targetLang, targetName),
      targetLang,
      targetName,
      provider: "offline-fallback",
    });
  }

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are an expert technical education translator. Translate the following lesson content accurately into ${targetName}. Keep code symbols and technical identifiers intact. Output only the translation.`,
        },
        { role: "user", content: text },
      ],
      temperature: 0.2,
    });
    const translated =
      completion.choices[0]?.message?.content?.trim() ||
      buildLocalizedFallback(text, targetLang, targetName);

    return NextResponse.json({ translated, targetLang, targetName, provider: "openai" });
  } catch (error) {
    console.warn("[/api/translate] OpenAI call failed, returning curated fallback:", error);
    return NextResponse.json({
      translated: buildLocalizedFallback(text, targetLang, targetName),
      targetLang,
      targetName,
      provider: "offline-fallback",
    });
  }
}
