import { NextResponse } from "next/server";
import { openai } from "@/lib/openai";
import { mockCourses } from "@/lib/mock-data/courses";

const languageMap: Record<string, string> = {
  am: "Amharic",
  om: "Afaan Oromo",
  so: "Somali",
  sw: "Swahili",
  en: "English",
};

const PHRASE_GLOSSARY: Record<string, Record<string, string>> = {
  om: {
    react: "React (laayibrarii UI)",
    component: "kompoonantii",
    components: "kompoonantoota",
    state: "haala (state)",
    props: "props (galtee dubbisuu qofaaf)",
    hooks: "Hooks (funkishiniiwwan haalaa)",
    function: "funkishinii",
    database: "kuusaa deetaa (database)",
    array: "tarree (array)",
    async: "raawwii asynchronous",
  },
  am: {
    react: "React (የUI ቤተ-መጽሐፍት)",
    component: "ኮምፖነንት",
    components: "ኮምፖነንቶች",
    state: "ስቴት (ሁኔታ)",
    props: "ፕሮፕስ (የማይለወጡ ግብዓቶች)",
    hooks: "ሁክስ (Hooks)",
    function: "ፈንክሽን",
    database: "ዳታቤዝ",
    array: "ዝርዝር (Array)",
    async: "Async አፈጻጸም",
  },
  sw: {
    react: "React (maktaba ya UI)",
    component: "kipengele",
    components: "vipengele",
    state: "hali (state)",
    props: "props (pembejeo zisizobadilika)",
    hooks: "Hooks",
    function: "chaguo (function)",
    database: "hifadhidata",
    array: "orodha (array)",
    async: "utekelezaji usio na kizuizi",
  },
  so: {
    react: "React (maktabadda UI)",
    component: "qayb (component)",
    components: "qaybo",
    state: "xaalad (state)",
    props: "props (xog aan la beddelin)",
    hooks: "Hooks",
    function: "hawl (function)",
    database: "kaydka xogta",
    array: "liis (array)",
    async: "hawlgal isbarbar socda",
  },
};

function buildLocalizedFallback(text: string, targetLang: string, targetName: string) {
  if (targetLang === "en") return text;

  const trimmed = text.trim();

  // Check curated lesson translations first for high fidelity
  if (targetLang === "om" || targetLang === "am" || targetLang === "sw") {
    for (const course of mockCourses) {
      for (const lesson of course.lessons) {
        if (lesson.content.trim().toLowerCase() === trimmed.toLowerCase()) {
          const matched = lesson.translations?.[targetLang];
          if (matched) return matched;
        }
      }
    }
  }

  // Fallback technical glossary annotation keeping code terms accurate
  const glossary = PHRASE_GLOSSARY[targetLang];
  const matchedTerms = glossary
    ? Object.entries(glossary)
        .filter(([key]) => trimmed.toLowerCase().includes(key))
        .map(([, translation]) => translation)
        .slice(0, 3)
    : [];

  if (targetLang === "om") {
    const termsNote = matchedTerms.length ? ` | Jechoota ijoo: ${matchedTerms.join(", ")}` : "";
    return `Hiikkaa Teeknikaa (Afaan Oromoo): ${trimmed}${termsNote}`;
  }
  if (targetLang === "am") {
    const termsNote = matchedTerms.length ? ` | ቁልፍ ቃላት: ${matchedTerms.join("፣ ")}` : "";
    return `የቴክኒክ ትርጉም (አማርኛ): ${trimmed}${termsNote}`;
  }
  if (targetLang === "sw") {
    const termsNote = matchedTerms.length ? ` | Istilahi muhimu: ${matchedTerms.join(", ")}` : "";
    return `Tafsiri ya Kiufundi (Kiswahili): ${trimmed}${termsNote}`;
  }
  if (targetLang === "so") {
    const termsNote = matchedTerms.length ? ` | Erayada muhiimka ah: ${matchedTerms.join(", ")}` : "";
    return `Tarjumaadda Farsamada (Af-Soomaali): ${trimmed}${termsNote}`;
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
    return NextResponse.json({
      translated: text,
      targetLang,
      targetName,
      provider: "passthrough",
    });
  }

  const apiKey = process.env.OPENAI_API_KEY || "";
  if (!apiKey || apiKey === "placeholder-key-for-build") {
    return NextResponse.json({
      translated: buildLocalizedFallback(text, targetLang, targetName),
      targetLang,
      targetName,
      provider: "curated-dictionary",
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
    console.warn("[/api/translate] OpenAI call failed, returning curated dictionary:", error);
    return NextResponse.json({
      translated: buildLocalizedFallback(text, targetLang, targetName),
      targetLang,
      targetName,
      provider: "curated-dictionary",
    });
  }
}
