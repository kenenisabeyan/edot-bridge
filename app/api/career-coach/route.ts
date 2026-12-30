import { NextResponse } from "next/server";
import { openai } from "@/lib/openai";

type CoachMode = "general" | "interview" | "roadmap";

interface CoachResponsePayload {
  reply: string;
  actions: { label: string; href: string }[];
  provider: "openai" | "curated-fallback";
}

const curatedResponses = {
  roadmap: {
    reply: `Here is your high-impact 6-month roadmap to becoming a market-ready developer:

**Month 1–2: Modern Foundations**
• JavaScript Deep Dive: Closures, Event Loop, Promises & Async/Await.
• TypeScript Fundamentals: Interfaces, Generics, and strict type safety.
• Git & GitHub workflows: branches, pull requests, and code reviews.

**Month 3–4: Frontend Engineering**
• React 19 Core: Custom Hooks, Context API, state transitions.
• Next.js App Router: Server Components, Streaming SSR, dynamic routing.
• Tailwind CSS & Design Systems: building accessible, high-contrast UIs.

**Month 5: Backend & Data**
• RESTful APIs & Route Handlers in Next.js.
• Databases: PostgreSQL schemas, Prisma ORM, migrations, and indexing.
• Authentication & Security: JWT, OAuth, bcrypt session hardening.

**Month 6: Portfolio & SkillBridge Verification**
• Deploy 2 capstone applications with live database backends.
• Pass the SkillBridge React Assessment and publish your verification ID.
• Apply directly via One-Click Apply on verified partner roles.`,
    actions: [
      { label: "View Recommended Courses", href: "/courses" },
      { label: "Take React Assessment", href: "/assessments/assess-1" },
    ],
  },
  react: {
    reply: `To score 85%+ on the **SkillBridge React Fundamentals Assessment**, focus on these 5 core areas:

1. **State & Re-renders**: State updates schedule component re-renders; derive values cleanly without redundant effects.
2. **Effect Synchronization**: Use \`useEffect\` cleanup functions and complete dependency arrays to prevent stale closures.
3. **Immutable Props**: Props flow one way from parent to child and should never be mutated inside a child component.
4. **Custom Hooks**: Encapsulate browser APIs (like \`useSyncExternalStore\`) cleanly into reusable hooks.
5. **Typed Components**: Enforce strict prop interfaces with TypeScript 5.`,
    actions: [
      { label: "Start React Assessment", href: "/assessments/assess-1" },
      { label: "Practice in Lesson Sandbox", href: "/courses/1/learn/l1" },
    ],
  },
  interview: {
    reply: `Great! Let's run a realistic technical interview question asked by East African and remote engineering teams:

**"Explain the difference between Server Components and Client Components in Next.js 16 App Router. When would you use each?"**

💡 **What hiring managers look for:**
• **Server Components (Default)**: Execute strictly on the server, send zero component JS to the browser bundle, and access Prisma/DB securely.
• **Client Components (\`'use client'\`)**: Hydrate in the browser for interactivity, hooks (\`useState\`, \`useSyncExternalStore\`), and event listeners.
• **Best Practice**: Keep Client Components pushed down to interactive leaves while keeping layouts and data loaders on the server.

Reply with your explanation or architecture example and I'll critique it!`,
    actions: [
      { label: "Explore Open Tech Jobs", href: "/jobs" },
      { label: "Review Resume & Portfolio", href: "/resume-builder" },
    ],
  },
  salary: {
    reply: `Here are current 2026 software engineering benchmarks across Ethiopia and remote teams:

**Local Ethiopia Market (Monthly Gross)**
• Junior Developer (0–2 yrs): **25,000 – 45,000 ETB**
• Mid-Level Developer (2–4 yrs): **50,000 – 90,000 ETB**
• Senior / Tech Lead (4+ yrs): **100,000 – 180,000+ ETB**

**Remote International Companies (USD Monthly)**
• Junior Contractor: **$800 – $1,800 / mo**
• Mid-Level Remote Engineer: **$2,000 – $4,500 / mo**
• Senior Remote Engineer: **$5,000 – $8,500+ / mo**

🚀 **Negotiation Edge**: Attaching a verifiable SkillBridge certificate ID (\`/verify/ver_abc123\`) gives recruiters immediate proof of benchmarked coding ability.`,
    actions: [
      { label: "Browse Verified Jobs", href: "/jobs" },
      { label: "Verify Credential Portal", href: "/verify" },
    ],
  },
};

function selectCuratedFallback(message: string, mode: CoachMode): CoachResponsePayload {
  const q = message.toLowerCase();
  if (q.includes("react") || q.includes("assessment") || q.includes("exam") || q.includes("score")) {
    return { ...curatedResponses.react, provider: "curated-fallback" };
  }
  if (mode === "interview" || q.includes("interview") || q.includes("question") || q.includes("techcorp")) {
    return { ...curatedResponses.interview, provider: "curated-fallback" };
  }
  if (q.includes("salary") || q.includes("money") || q.includes("rate") || q.includes("etb") || q.includes("compensation")) {
    return { ...curatedResponses.salary, provider: "curated-fallback" };
  }
  if (mode === "roadmap" || q.includes("roadmap") || q.includes("plan") || q.includes("month")) {
    return { ...curatedResponses.roadmap, provider: "curated-fallback" };
  }

  return {
    reply: `That is a strong career objective. In 2026 software engineering, verified proof of skill separates top candidates from unverified resumes.

Recommended 3-step strategy:
1. Complete interactive modules in your preferred language on SkillBridge Courses.
2. Pass a timed proctored assessment to generate a verifiable digital certificate ID.
3. Attach your public portfolio link and certificate ID when using One-Click Apply on Tech Jobs.

Which target role (Frontend, Full-Stack, or AI/Data) would you like us to break down next?`,
    actions: [
      { label: "Browse Courses", href: "/courses" },
      { label: "Take Assessments", href: "/assessments" },
    ],
    provider: "curated-fallback",
  };
}

export async function POST(req: Request) {
  let payload: { message?: unknown; mode?: unknown };
  try {
    payload = (await req.json()) as { message?: unknown; mode?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  const mode: CoachMode =
    payload.mode === "interview" || payload.mode === "roadmap" ? payload.mode : "general";

  if (!message) {
    return NextResponse.json({ error: "Message is required" }, { status: 400 });
  }

  if (message.length > 2000) {
    return NextResponse.json({ error: "Message exceeds 2000 character limit" }, { status: 400 });
  }

  const apiKey = process.env.OPENAI_API_KEY || "";
  if (!apiKey || apiKey === "placeholder-key-for-build") {
    return NextResponse.json(selectCuratedFallback(message, mode));
  }

  try {
    const modeDirectives: Record<CoachMode, string> = {
      general: "Give practical career advice for African and global remote software engineers.",
      interview: "Act as a senior technical interviewer. Ask concise realistic follow-ups and give scoring feedback.",
      roadmap: "Give structured milestone learning roadmaps referencing React, Next.js, TypeScript, Python, and PostgreSQL.",
    };

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are the SkillBridge 2.0 AI Career Coach. ${modeDirectives[mode]} Keep responses concise, structured with bullet points, and encouraging.`,
        },
        { role: "user", content: message },
      ],
      temperature: 0.4,
    });

    const aiReply = completion.choices[0]?.message?.content?.trim();
    if (!aiReply) {
      return NextResponse.json(selectCuratedFallback(message, mode));
    }

    const fallbackTemplate = selectCuratedFallback(message, mode);
    return NextResponse.json({
      reply: aiReply,
      actions: fallbackTemplate.actions,
      provider: "openai",
    });
  } catch (err) {
    console.warn("[/api/career-coach] Falling back to curated career engine:", err);
    return NextResponse.json(selectCuratedFallback(message, mode));
  }
}
