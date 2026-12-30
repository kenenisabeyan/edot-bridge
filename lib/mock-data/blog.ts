export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  author: string;
  excerpt: string;
  sections: { heading: string; body: string }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "multilingual-ai-tech-education",
    title: "Why Multilingual Code Localization Preserves Syntax First",
    category: "Localization Engineering",
    readTime: "5 min read",
    publishedAt: "2026-06-10",
    author: "SkillBridge Curriculum Team",
    excerpt:
      "How separating conceptual explanations into Amharic, Afaan Oromo, and Swahili while keeping TypeScript identifiers untouched accelerates real developer speed.",
    sections: [
      {
        heading: "Conceptual Speed Without Broken Syntax",
        body: "When beginners learn closures or React hooks, cognitive load spikes when both unfamiliar natural language grammar and strict runtime syntax compete simultaneously. Localizing conceptual framing into the learner's native language lets them focus cognitive energy purely on system behavior.",
      },
      {
        heading: "Deterministic Code Token Protection",
        body: "Production compilers never accept translated reserved words. Our translation prompts explicitly preserve identifiers such as useState, async/await, and PostgreSQL column keys verbatim inside localized lessons.",
      },
    ],
  },
  {
    slug: "verified-skills-over-resumes",
    title: "Replacing Keyword-Stuffed Resumes With Auditable Credential Hashes",
    category: "Hiring Infrastructure",
    readTime: "4 min read",
    publishedAt: "2026-06-05",
    author: "SkillBridge Hiring Architecture",
    excerpt:
      "Why remote hiring teams across East Africa are adopting timed domain assessments backed by instant registry verification links.",
    sections: [
      {
        heading: "High-Signal Screening at Scale",
        body: "Engineering managers receive hundreds of identical AI-polished resumes daily. Public verification IDs such as ver_abc123 cut initial vetting cycles by showing objective item-level accuracy directly against core competencies.",
      },
      {
        heading: "Direct Integration With One-Click Apply",
        body: "Every candidate assessment passes directly into their ATS-ready resume sheet and job application packet, creating zero friction between verified mastery and interview invites.",
      },
    ],
  },
  {
    slug: "nextjs-16-career-architecture",
    title: "Architecture Checklist for Next.js 16 App Router Production Readiness",
    category: "Frontend Architecture",
    readTime: "6 min read",
    publishedAt: "2026-05-28",
    author: "Abebe Bikila",
    excerpt:
      "Key patterns including async route params, Server Component data boundaries, React 19 pure rendering rules, and clean design token systems.",
    sections: [
      {
        heading: "Strict Async Dynamic Boundaries",
        body: "Next.js 16 enforces async route params in dynamic segments. Keeping Server pages lean while passing serializable records to focused Client interactive leaves keeps hydration fast and deterministic.",
      },
      {
        heading: "Consistent 60-30-10 Dark Navy Interfaces",
        body: "Professional engineering dashboards avoid blinding contrast whiplash and cluttered status animations. Reserving high-chroma accents exclusively for primary calls to action elevates clarity across every workflow.",
      },
    ],
  },
];
