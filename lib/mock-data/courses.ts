export interface PlaygroundTestSpec {
  id: string;
  label: string;
  callExpression: string;
  expectedJson: string;
}

export interface LessonPlayground {
  language: "javascript" | "python-logic";
  prompt: string;
  starterCode: string;
  solutionCode: string;
  tests: PlaygroundTestSpec[];
}

export interface Lesson {
  id: string;
  title: string;
  durationMinutes: number;
  content: string;
  keyTakeaways: string[];
  codeExample: string;
  videoUrl?: string;
  translations?: {
    om: string;
    am: string;
    sw: string;
  };
  playground?: LessonPlayground;
}

export interface Course {
  id: string;
  title: string;
  category: "Frontend" | "Data & AI" | "JavaScript";
  level: string;
  description: string;
  thumbnail: string;
  language: string;
  skillsUnlocked: string[];
  assessmentId: string;
  lessons: Lesson[];
}

export const mockCourses: Course[] = [
  {
    id: "1",
    title: "Frontend Development with React",
    category: "Frontend",
    level: "Intermediate",
    description:
      "Master deterministic component composition, immutable props, TypeScript UI contracts, and reactive hooks architectures used in modern Next.js applications.",
    thumbnail: "/images/react-course.jpg",
    language: "en",
    skillsUnlocked: ["React", "TypeScript", "Tailwind"],
    assessmentId: "assess-1",
    lessons: [
      {
        id: "l1",
        title: "Component Architecture & Pure UI Functions",
        durationMinutes: 18,
        content:
          "React treats user interfaces as deterministic functions of state and props. Rather than manually mutating DOM nodes across callbacks, engineers decompose screens into small, single-responsibility components whose outputs stay predictable given the same inputs.",
        keyTakeaways: [
          "Prefer pure render paths without side effects or random values during render.",
          "Break monolithic views into focused header, filter, and leaf interactive components.",
          "Keep domain formatting logic in small helper functions outside JSX markup.",
        ],
        codeExample: `interface MetricTileProps {\n  label: string;\n  score: number;\n}\n\nexport function MetricTile({ label, score }: MetricTileProps) {\n  const badgeColor = score >= 70 ? "#0EA5E9" : "#F59E0B";\n  return <div data-accent={badgeColor}>{label}: {score}%</div>;\n}`,
        translations: {
          om: "React fuula UI akka funkishinii qulqulluu haalaa fi props irratti hundaa'utti ilaala. Dizaayinaroonni fi injinaroonni DOM harkaan jijjiiruu mannaa kompoonantoota xixiqqoo hojii tokko qofa hojjetanitti qoodu.",
          am: "React የተጠቃሚ በይነገጽን (UI) በስቴት እና በፕሮፕስ ላይ የተመሰረተ ትክክለኛ ውጤት አድርጎ ይመለከተዋል። በእጅ DOMን ከመቀየር ይልቅ ገጾችን ወደ ትናንሽ እና ግልጽ ኮምፖነንቶች መከፋፈል ይመረጣል።",
          sw: "React hushughulikia kiolesura cha mtumiaji kama chaguo thabiti la state na props. Badala ya kubadilisha DOM moja kwa moja, wahandisi hugawanya skrini katika vipengele vidogo vinavyoweza kutumika tena.",
        },
        playground: {
          language: "javascript",
          prompt:
            "Write a pure formatter `formatSkillBadge(skill, score)` returning `\"<skill> — Certified (<score>%)\"` when score >= 70, or `\"<skill> — In Progress (<score>%)\"` otherwise.",
          starterCode: `function formatSkillBadge(skill, score) {\n  // Return Certified (>= 70) or In Progress (< 70)\n  return skill + " — In Progress (" + score + "%)";\n}`,
          solutionCode: `function formatSkillBadge(skill, score) {\n  const status = score >= 70 ? "Certified" : "In Progress";\n  return skill + " — " + status + " (" + score + "%)";\n}`,
          tests: [
            {
              id: "t1",
              label: "Formats passing React credential (>= 70%)",
              callExpression: `formatSkillBadge("React", 85)`,
              expectedJson: JSON.stringify("React — Certified (85%)"),
            },
            {
              id: "t2",
              label: "Handles exact boundary 70%",
              callExpression: `formatSkillBadge("TypeScript", 70)`,
              expectedJson: JSON.stringify("TypeScript — Certified (70%)"),
            },
            {
              id: "t3",
              label: "Marks score below 70 as In Progress",
              callExpression: `formatSkillBadge("Node.js", 55)`,
              expectedJson: JSON.stringify("Node.js — In Progress (55%)"),
            },
          ],
        },
      },
      {
        id: "l2",
        title: "Immutable Props & Unidirectional Data Flow",
        durationMinutes: 22,
        content:
          "Props are read-only inputs passed downward from parent owners to child components. Keeping props immutable eliminates hidden coupling and ensures data changes trace cleanly back to explicit callbacks.",
        keyTakeaways: [
          "Never reassign or mutate array/object props directly inside child modules.",
          "Copy arrays cleanly with spread `[...items]` or `.filter()` when transforming data.",
          "Lift shared interactive filter state to the nearest common parent.",
        ],
        codeExample: `function addSkillTag(existing: string[], nextSkill: string): string[] {\n  const clean = nextSkill.trim();\n  if (!clean || existing.includes(clean)) return existing;\n  return [...existing, clean];\n}`,
        translations: {
          om: "Props galtee dubbisuu qofaaf (read-only) kompoonantii ol-aanaa irraa gara isa gadiitti darbuudha. Props osoo hin jijjiirin eeguun dogoggora dhokataa ittisa.",
          am: "ፕሮፕስ (Props) ከወላጅ ኮምፖነንት ወደ ልጅ ኮምፖነንት የሚተላለፉ የማይለወጡ (read-only) መረጃዎች ናቸው። እነሱን ሳይቀይሩ መጠቀም ኮዱን አስተማማኝ ያደርገዋል።",
          sw: "Props ni pembejeo za kusoma tu zinazopitishwa kutoka kwa mzazi kwenda kwa mtoto. Kuzitunza bila kuzibadilisha huepusha hitilafu zisizotarajiwa za data.",
        },
        playground: {
          language: "javascript",
          prompt:
            "Implement `addUniqueSkill(skills, candidate)` cleanly without mutating the original `skills` array. Ignore blank whitespace and duplicates.",
          starterCode: `function addUniqueSkill(skills, candidate) {\n  // Return a new array without mutating skills\n  return skills;\n}`,
          solutionCode: `function addUniqueSkill(skills, candidate) {\n  const clean = String(candidate || "").trim();\n  if (!clean || skills.includes(clean)) return [...skills];\n  return [...skills, clean];\n}`,
          tests: [
            {
              id: "t1",
              label: "Appends unique trimmed skill cleanly",
              callExpression: `addUniqueSkill(["React"], "  TypeScript ")`,
              expectedJson: JSON.stringify(["React", "TypeScript"]),
            },
            {
              id: "t2",
              label: "Prevents duplicate entries",
              callExpression: `addUniqueSkill(["React", "SQL"], "React")`,
              expectedJson: JSON.stringify(["React", "SQL"]),
            },
            {
              id: "t3",
              label: "Leaves original array untouched",
              callExpression: `(() => { const orig = ["React"]; addUniqueSkill(orig, "Next.js"); return orig; })()`,
              expectedJson: JSON.stringify(["React"]),
            },
          ],
        },
      },
      {
        id: "l3",
        title: "State Transitions, Hooks & Derived Values",
        durationMinutes: 25,
        content:
          "Use `useState` for minimal source-of-truth state and compute derived values inline during render instead of synchronizing extra state via `useEffect`. Reserve `useEffect` strictly for external subscriptions, network I/O, or timers with full cleanup.",
        keyTakeaways: [
          "Avoid redundant useEffect + setState cascades that trigger double renders.",
          "Compute counts, filtered lists, and progress percentages directly from source state.",
          "Always clean up intervals and listeners returned from useEffect.",
        ],
        codeExample: `const completedCount = items.filter((i) => i.done).length;\nconst pct = items.length ? Math.round((completedCount / items.length) * 100) : 0;`,
        translations: {
          om: "Odeeffannoo bu'uuraa qofaaf useState fayyadami; lakkoofsaa fi dhibbeentaa immoo yeroo renderii kallattiin shallagi malee useEffect hin baay'isin.",
          am: "ለዋናው መረጃ useStateን ይጠቀሙ፤ ስሌቶችንና የተጣሩ ዝርዝሮችን ደግሞ ተጨማሪ useEffect ሳያስፈልግ በቀጥታ በrender ወቅት ያስሉ።",
          sw: "Tumia useState kwa data ya msingi pekee na ukokotoe maadili yanayotokana moja kwa moja wakati wa render bila kuongeza useEffect zisizo za lazima.",
        },
        playground: {
          language: "javascript",
          prompt:
            "Write `calculateTrackProgress(totalModules, completedIds)` returning a whole integer percentage (0–100), safely returning 0 when `totalModules <= 0`.",
          starterCode: `function calculateTrackProgress(totalModules, completedIds) {\n  // Guard division by zero and cap at 100\n  return 0;\n}`,
          solutionCode: `function calculateTrackProgress(totalModules, completedIds) {\n  if (totalModules <= 0) return 0;\n  const uniqueCount = new Set(completedIds).size;\n  return Math.min(100, Math.round((uniqueCount / totalModules) * 100));\n}`,
          tests: [
            {
              id: "t1",
              label: "Computes rounded completion rate",
              callExpression: `calculateTrackProgress(3, ["l1", "l2"])`,
              expectedJson: JSON.stringify(67),
            },
            {
              id: "t2",
              label: "Deduplicates repeated module IDs",
              callExpression: `calculateTrackProgress(2, ["l1", "l1"])`,
              expectedJson: JSON.stringify(50),
            },
            {
              id: "t3",
              label: "Handles zero totalModules safely",
              callExpression: `calculateTrackProgress(0, [])`,
              expectedJson: JSON.stringify(0),
            },
          ],
        },
      },
    ],
  },
  {
    id: "2",
    title: "Python for Data Science",
    category: "Data & AI",
    level: "Foundations to Applied",
    description:
      "Build reliable Python data transformations, clean noisy employer and salary datasets, and design Pandas aggregation pipelines ready for analytics engineering interviews.",
    thumbnail: "/images/python-course.jpg",
    language: "en",
    skillsUnlocked: ["Python", "Pandas", "SQL"],
    assessmentId: "assess-2",
    lessons: [
      {
        id: "l4",
        title: "Python Collections, Dictionaries & Data Normalization",
        durationMinutes: 20,
        content:
          "Production analytics workflows rely heavily on dictionaries, sets, and comprehensions to normalize inconsistent CSV or API payloads before database loading. Stripping whitespace, deduplicating skills, and validating numeric ranges keep downstream queries deterministic.",
        keyTakeaways: [
          "Use dictionaries/hash maps for O(1) category lookups and frequency aggregation.",
          "Normalize case and trim whitespace before grouping string labels.",
          "Guard against missing null/None numeric salaries prior to calculating medians.",
        ],
        codeExample: `salaries = [s for s in raw_salaries if isinstance(s, (int, float)) and s > 0]\navg_etb = round(sum(salaries) / len(salaries)) if salaries else 0`,
        translations: {
          om: "Hojii xiinxala daataa keessatti dictionary fi set fayyadamuun daataa sirrii hin taane qulqulleessuu fi sarara dhabamsiisuun barbaachisaadha.",
          am: "በPython የዳታ ትንተና ስራዎች ላይ መዝገበ-ቃላትን (dictionaries) እና ስብስቦችን (sets) በመጠቀም ያልተስተካከሉ መረጃዎችን ማጽዳትና ማደራጀት ወሳኝ ነው።",
          sw: "Katika uchanganuzi wa data wa Python, kutumia dictionaries na sets husaidia kusafisha na kuweka viwango sawa kabla ya kufanya mahesabu.",
        },
        playground: {
          language: "javascript",
          prompt:
            "Solve the normalization task in JS runtime (mirroring Python dict counting): write `normalizeSkillCounts(rawTags)` that trims whitespace, lowercases tags, and returns `{ tag: count }`.",
          starterCode: `function normalizeSkillCounts(rawTags) {\n  // Trim, lowercase, skip empty strings, and count occurrences\n  return {};\n}`,
          solutionCode: `function normalizeSkillCounts(rawTags) {\n  const counts = {};\n  for (const tag of rawTags) {\n    const clean = String(tag || "").trim().toLowerCase();\n    if (!clean) continue;\n    counts[clean] = (counts[clean] || 0) + 1;\n  }\n  return counts;\n}`,
          tests: [
            {
              id: "t1",
              label: "Normalizes whitespace & casing",
              callExpression: `normalizeSkillCounts([" Python ", "python", "SQL", ""])`,
              expectedJson: JSON.stringify({ python: 2, sql: 1 }),
            },
            {
              id: "t2",
              label: "Handles empty lists cleanly",
              callExpression: `normalizeSkillCounts(["   "])`,
              expectedJson: JSON.stringify({}),
            },
          ],
        },
      },
      {
        id: "l5",
        title: "Tabular Filtering, Grouping & Outlier Guards",
        durationMinutes: 24,
        content:
          "Whether transforming DataFrames with `df.groupby()` in Pandas or running SQL `GROUP BY` aggregations, analysts must filter invalid records before computing compensation averages or cohort pass rates.",
        keyTakeaways: [
          "Drop null or zero salary outliers before calling `.mean()` or `.median()`.",
          "Prefer vectorized column masks over row-by-row `.iterrows()` loops in Pandas.",
          "Pair aggregate means with sample sizes (`count`) so teams detect small-sample noise.",
        ],
        codeExample: `clean_df = df[df["salary_etb"].notna() & (df["salary_etb"] > 0)]\nsummary = clean_df.groupby("location")["salary_etb"].agg(["count", "mean"])`,
        translations: {
          om: "Pandas ykn SQL keessatti giddu-galeessa mindaa shallaguun dura daataa duwwaa ykn dogoggora qabu dhiisuun bu'aa sirrii argachuuf murteessaadha.",
          am: "በPandas ወይም SQL አማካይ ውጤቶችን ከማስላት በፊት የተሳሳቱ ወይም ባዶ መረጃዎችን አጣርቶ ማስወገድ ትክክለኛ ውጤት ያስገኛል።",
          sw: "Kabla ya kukokotoa wastani katika Pandas au SQL, ni muhimu kuondoa rekodi batili ili matokeo yabaki sahihi.",
        },
        playground: {
          language: "javascript",
          prompt:
            "Write `averageValidSalaries(records)` receiving objects `{ role, salary }`. Ignore entries where `salary` is null or `<= 0`, returning rounded integer mean (or `0` if empty).",
          starterCode: `function averageValidSalaries(records) {\n  // Filter positive numeric salaries and return Math.round(mean)\n  return 0;\n}`,
          solutionCode: `function averageValidSalaries(records) {\n  const valid = records.filter((r) => typeof r.salary === "number" && r.salary > 0);\n  if (valid.length === 0) return 0;\n  const total = valid.reduce((acc, r) => acc + r.salary, 0);\n  return Math.round(total / valid.length);\n}`,
          tests: [
            {
              id: "t1",
              label: "Filters negative/null salaries before averaging",
              callExpression: `averageValidSalaries([{ role: "Dev", salary: 40000 }, { role: "Bad", salary: -50 }, { role: "Dev2", salary: 60000 }])`,
              expectedJson: JSON.stringify(50000),
            },
            {
              id: "t2",
              label: "Returns 0 when no valid entries remain",
              callExpression: `averageValidSalaries([{ role: "Empty", salary: null }])`,
              expectedJson: JSON.stringify(0),
            },
          ],
        },
      },
    ],
  },
  {
    id: "3",
    title: "JavaScript Fundamentals & Async Runtime",
    category: "JavaScript",
    level: "Core Engineering",
    description:
      "Master lexical closures, block scoping, Promise chains, async/await error boundaries, and deterministic skill-matching logic in modern JavaScript runtimes.",
    thumbnail: "/images/js-course.jpg",
    language: "en",
    skillsUnlocked: ["JavaScript", "Node.js", "REST APIs"],
    assessmentId: "assess-3",
    lessons: [
      {
        id: "l6",
        title: "Lexical Scope, Closures & const/let Precision",
        durationMinutes: 19,
        content:
          "Closures allow an inner function to retain access to variables from its enclosing lexical environment even after the outer call returns. Using `const` and `let` eliminates `var` function-hoisting surprises inside async loops.",
        keyTakeaways: [
          "Default to const, use let only when reassignment is required, and retire var.",
          "Understand how closures encapsulate private counters, caches, and rate limiters.",
          "Keep async callback captures isolated per block iteration.",
        ],
        codeExample: `function createAttemptLimiter(maxTries: number) {\n  let tries = 0;\n  return () => (++tries <= maxTries ? { allowed: true, remaining: maxTries - tries } : { allowed: false, remaining: 0 });\n}`,
        translations: {
          om: "Closure funkishiniin keessaa jijjiiramoota naannoo isaatti argaman erga funkishiniin alaa xumuramee booda illee akka yaadatu taasisa.",
          am: "Closure ማለት የውስጥ ፈንክሽን ከውጭኛው ፈንክሽን ተለዋዋጮችን (scope) ከተመለሰ በኋላም እንኳ ይዞ እንዲቆይ የሚያስችል የJavaScript ባህሪ ነው።",
          sw: "Closure huruhusu chaguo la ndani kukumbuka vigeu kutoka mazingira yake ya nje hata baada ya chaguo kuu kukamilika.",
        },
        playground: {
          language: "javascript",
          prompt:
            "Build a closure `createStepTracker(start)` returning a function that increments and returns the step counter on each call (`start + 1`, `start + 2`, ...).",
          starterCode: `function createStepTracker(start) {\n  // Capture count in lexical closure\n  return function nextStep() {\n    return start;\n  };\n}`,
          solutionCode: `function createStepTracker(start) {\n  let current = start;\n  return function nextStep() {\n    current += 1;\n    return current;\n  };\n}`,
          tests: [
            {
              id: "t1",
              label: "Increments state across calls cleanly",
              callExpression: `(() => { const step = createStepTracker(10); return [step(), step(), step()]; })()`,
              expectedJson: JSON.stringify([11, 12, 13]),
            },
            {
              id: "t2",
              label: "Isolates independent closure instances",
              callExpression: `(() => { const a = createStepTracker(0); const b = createStepTracker(5); return [a(), b()]; })()`,
              expectedJson: JSON.stringify([1, 6]),
            },
          ],
        },
      },
      {
        id: "l7",
        title: "Promises, async/await & Concurrent Execution",
        durationMinutes: 23,
        content:
          "Independent network requests shouldn't stall sequentially behind one another. Combining `Promise.all` or `Promise.allSettled` with explicit `try/catch` guards keeps UIs responsive and resilient against flaky network responses.",
        keyTakeaways: [
          "Use Promise.all when multiple independent fetches can run concurrently.",
          "Use Promise.allSettled when one failed endpoint shouldn't discard sibling results.",
          "Always verify `res.ok` on Fetch API responses since HTTP 4xx/5xx do not reject automatically.",
        ],
        codeExample: `const [coursesRes, jobsRes] = await Promise.all([\n  fetch("/api/courses"),\n  fetch("/api/jobs"),\n]);`,
        translations: {
          om: "Gaaffilee neetiwoorkii wal-irraa hin hirkannedhuma yeroo tokkotti Promise.all fayyadamuun raawwachuun saffisa appii guddisa.",
          am: "እርስ በርስ የማይጠባበቁ የኔትወርክ ጥያቄዎችን በPromise.all በአንድ ጊዜ ማስኬድ የመተግበሪያውን ፍጥነት በእጅጉ ይጨምራል።",
          sw: "Kuendesha maombi huru kwa wakati mmoja kwa kutumia Promise.all huongeza kasi ya programu bila kuzuia mtumiaji.",
        },
        playground: {
          language: "javascript",
          prompt:
            "Write `matchCandidateSkills(requiredSkills, candidateSkills)` (case-insensitive) returning rounded integer percentage match (0–100).",
          starterCode: `function matchCandidateSkills(requiredSkills, candidateSkills) {\n  // Compare requiredSkills against candidateSkills case-insensitively\n  return 0;\n}`,
          solutionCode: `function matchCandidateSkills(requiredSkills, candidateSkills) {\n  if (!requiredSkills.length) return 100;\n  const have = new Set(candidateSkills.map((s) => s.toLowerCase().trim()));\n  const matched = requiredSkills.filter((r) => have.has(r.toLowerCase().trim())).length;\n  return Math.round((matched / requiredSkills.length) * 100);\n}`,
          tests: [
            {
              id: "t1",
              label: "Computes 67% match when 2 of 3 skills match",
              callExpression: `matchCandidateSkills(["React", "TypeScript", "Tailwind"], ["react", "tailwind"])`,
              expectedJson: JSON.stringify(67),
            },
            {
              id: "t2",
              label: "Computes 100% full match",
              callExpression: `matchCandidateSkills(["Python", "SQL"], ["Python", "SQL", "Pandas"])`,
              expectedJson: JSON.stringify(100),
            },
          ],
        },
      },
    ],
  },
];
