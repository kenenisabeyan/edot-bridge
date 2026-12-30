export interface Question {
  id: string;
  text: string;
  codeSnippet?: string;
  type: "multiple-choice" | "true-false";
  options: { text: string; isCorrect: boolean }[];
  points: number;
}

export interface Assessment {
  id: string;
  title: string;
  track: "Frontend" | "Data & AI" | "JavaScript" | "Full-Stack";
  skillTag: string;
  durationMinutes: number;
  description: string;
  passingScore: number;
  questions: Question[];
}

export const mockAssessments: Assessment[] = [
  {
    id: "assess-1",
    title: "React Fundamentals Assessment",
    track: "Frontend",
    skillTag: "React",
    durationMinutes: 15,
    description:
      "Evaluate component architecture, immutable props, hook lifecycle behavior, and derived state performance.",
    passingScore: 70,
    questions: [
      {
        id: "q1",
        text: "Which architectural approach keeps derived values (like completion percentage) clean in React 19?",
        type: "multiple-choice",
        options: [
          { text: "Compute derived values inline during render from source state", isCorrect: true },
          { text: "Sync duplicate state inside useEffect with setState", isCorrect: false },
          { text: "Mutate props directly inside child modules", isCorrect: false },
          { text: "Store derived UI numbers inside document.title", isCorrect: false },
        ],
        points: 20,
      },
      {
        id: "q2",
        text: "What happens when an effect registers a setInterval timer without returning a cleanup function?",
        codeSnippet: `useEffect(() => {\n  setInterval(() => setTick((t) => t + 1), 1000);\n}, []);`,
        type: "multiple-choice",
        options: [
          { text: "Multiple overlapping intervals leak on remounts/unmount", isCorrect: true },
          { text: "React pauses timers automatically on navigation", isCorrect: false },
          { text: "The component becomes static after 1 second", isCorrect: false },
          { text: "useEffect turns synchronous", isCorrect: false },
        ],
        points: 20,
      },
      {
        id: "q3",
        text: "Props passed from parent to child components should be treated as immutable inputs.",
        type: "true-false",
        options: [
          { text: "True", isCorrect: true },
          { text: "False", isCorrect: false },
        ],
        points: 20,
      },
      {
        id: "q4",
        text: "Why does returning a spread copy `[...prev, item]` matter when updating array state?",
        type: "multiple-choice",
        options: [
          { text: "Object identity changes so React schedules a predictable re-render", isCorrect: true },
          { text: "JavaScript arrays forbid push() in strict mode", isCorrect: false },
          { text: "It saves the array into localStorage automatically", isCorrect: false },
          { text: "It bypasses TypeScript checking", isCorrect: false },
        ],
        points: 20,
      },
      {
        id: "q5",
        text: "Which Next.js 16 directive is required ONLY when a file uses interactive browser hooks like useState?",
        type: "multiple-choice",
        options: [
          { text: "\"use client\" at the top of the module", isCorrect: true },
          { text: "\"use server\" on React components", isCorrect: false },
          { text: "export const dynamic = \"static\"", isCorrect: false },
          { text: "async function Params()", isCorrect: false },
        ],
        points: 20,
      },
    ],
  },
  {
    id: "assess-2",
    title: "Python & Pandas Data Analytics Exam",
    track: "Data & AI",
    skillTag: "Python",
    durationMinutes: 15,
    description:
      "Validate real-world data cleaning, dictionary aggregation, null salary guarding, and Pandas filtering patterns.",
    passingScore: 70,
    questions: [
      {
        id: "py1",
        text: "Why should null or zero salary outliers be filtered out prior to calling `.mean()` in Pandas?",
        type: "multiple-choice",
        options: [
          { text: "Invalid zeros artificially drag the computed compensation mean downward", isCorrect: true },
          { text: "Pandas raises a syntax error on positive floats", isCorrect: false },
          { text: "SQL stores strings instead of numbers if zero is present", isCorrect: false },
          { text: ".mean() only works on dictionaries", isCorrect: false },
        ],
        points: 25,
      },
      {
        id: "py2",
        text: "What does this Python dictionary comprehension output?",
        codeSnippet: `skills = [" Python ", "python", "SQL"]\nclean = {s.strip().lower() for s in skills}\nprint(len(clean))`,
        type: "multiple-choice",
        options: [
          { text: "2", isCorrect: true },
          { text: "3", isCorrect: false },
          { text: "1", isCorrect: false },
          { text: "TypeError", isCorrect: false },
        ],
        points: 25,
      },
      {
        id: "py3",
        text: "Vectorized boolean masks (`df[df['score'] >= 70]`) outperform row-by-row `.iterrows()` loops on large tables.",
        type: "true-false",
        options: [
          { text: "True", isCorrect: true },
          { text: "False", isCorrect: false },
        ],
        points: 25,
      },
      {
        id: "py4",
        text: "Which Pandas aggregation accurately inspects both sample count and average salary per city?",
        type: "multiple-choice",
        options: [
          { text: `clean_df.groupby("city")["salary"].agg(["count", "mean"])`, isCorrect: true },
          { text: `clean_df.sort_values("city").drop_duplicates()`, isCorrect: false },
          { text: `clean_df.iterrows().count()`, isCorrect: false },
          { text: `dict(clean_df["city"])`, isCorrect: false },
        ],
        points: 25,
      },
    ],
  },
  {
    id: "assess-3",
    title: "JavaScript Async & Runtime Verification",
    track: "JavaScript",
    skillTag: "JavaScript",
    durationMinutes: 15,
    description:
      "Demonstrate mastery over lexical closures, Fetch API error handling, Promise concurrency, and pure array logic.",
    passingScore: 70,
    questions: [
      {
        id: "js1",
        text: "What does calling `fetch('/api/jobs/123')` do when the server responds with HTTP 404 Not Found?",
        type: "multiple-choice",
        options: [
          { text: "Resolves normally with `res.ok === false`, requiring explicit status checking", isCorrect: true },
          { text: "Rejects automatically into the catch block", isCorrect: false },
          { text: "Retries 3 times silently", isCorrect: false },
          { text: "Returns null instead of a Response object", isCorrect: false },
        ],
        points: 25,
      },
      {
        id: "js2",
        text: "What is logged by running these two independent closure instances?",
        codeSnippet: `function counter(n) {\n  return () => ++n;\n}\nconst a = counter(5);\nconst b = counter(5);\nconsole.log(a(), b());`,
        type: "multiple-choice",
        options: [
          { text: "6 6", isCorrect: true },
          { text: "6 7", isCorrect: false },
          { text: "5 5", isCorrect: false },
          { text: "undefined undefined", isCorrect: false },
        ],
        points: 25,
      },
      {
        id: "js3",
        text: "Which combinator runs multiple async calls concurrently and preserves individual results even if one rejects?",
        type: "multiple-choice",
        options: [
          { text: "Promise.allSettled([...])", isCorrect: true },
          { text: "Promise.race([...])", isCorrect: false },
          { text: "Sequential for..of await loop", isCorrect: false },
          { text: "JSON.stringify([...])", isCorrect: false },
        ],
        points: 25,
      },
      {
        id: "js4",
        text: "Using `const` guarantees a JavaScript object's internal properties cannot be changed.",
        type: "true-false",
        options: [
          { text: "False", isCorrect: true },
          { text: "True", isCorrect: false },
        ],
        points: 25,
      },
    ],
  },
  {
    id: "assess-4",
    title: "Next.js & SQL Systems Architecture",
    track: "Full-Stack",
    skillTag: "Next.js",
    durationMinutes: 15,
    description:
      "Assess backend route validation, Prisma ORM lookups, Next.js 16 async route params, and credential security hygiene.",
    passingScore: 70,
    questions: [
      {
        id: "fs1",
        text: "In Next.js 16 dynamic Route Handlers, how must `context.params` be read?",
        codeSnippet: `export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {\n  ...\n}`,
        type: "multiple-choice",
        options: [
          { text: "const { id } = await params;", isCorrect: true },
          { text: "const { id } = params.sync();", isCorrect: false },
          { text: "use(req.params.id)", isCorrect: false },
          { text: "Read directly from window.location", isCorrect: false },
        ],
        points: 25,
      },
      {
        id: "fs2",
        text: "Where should database queries and password verification (`bcrypt.compare`) execute in Next.js?",
        type: "multiple-choice",
        options: [
          { text: "Strictly on the server (Server Components / Route Handlers / lib/auth)", isCorrect: true },
          { text: "Inside Client Components marked with 'use client'", isCorrect: false },
          { text: "Inside browser localStorage hooks", isCorrect: false },
          { text: "Directly inside Tailwind CSS variables", isCorrect: false },
        ],
        points: 25,
      },
      {
        id: "fs3",
        text: "Always derive an authoritative assessment score on the server rather than trusting a client-supplied score number in the POST body.",
        type: "true-false",
        options: [
          { text: "True", isCorrect: true },
          { text: "False", isCorrect: false },
        ],
        points: 25,
      },
      {
        id: "fs4",
        text: "What HTTP status code is appropriate when an unauthenticated caller accesses a protected employer mutation?",
        type: "multiple-choice",
        options: [
          { text: "401 Unauthorized", isCorrect: true },
          { text: "200 OK", isCorrect: false },
          { text: "301 Redirect", isCorrect: false },
          { text: "418 Teapot", isCorrect: false },
        ],
        points: 25,
      },
    ],
  },
];
