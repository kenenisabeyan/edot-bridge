export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: "full-time" | "part-time" | "contract" | "remote";
  requiredSkills: string[];
  description: string;
  responsibilities?: string[];
  salaryMin?: number;
  salaryMax?: number;
  postedAt: string;
}

export const mockJobs: Job[] = [
  {
    id: "job1",
    title: "Frontend Developer",
    company: "TechCorp Ethiopia",
    location: "Addis Ababa",
    type: "full-time",
    requiredSkills: ["React", "TypeScript", "Tailwind"],
    description:
      "Build responsive web applications using React 19, TypeScript, and Next.js for enterprise logistics dashboards.",
    responsibilities: [
      "Own reusable UI components with strict TypeScript contracts and keyboard accessibility.",
      "Integrate multilingual localization workflows without mutating technical identifiers.",
      "Collaborate directly with product and API engineers on rapid production iterations.",
    ],
    salaryMin: 35000,
    salaryMax: 55000,
    postedAt: "2026-06-01",
  },
  {
    id: "job2",
    title: "Data Analyst",
    company: "DataSolve Analytics",
    location: "Remote",
    type: "remote",
    requiredSkills: ["Python", "Pandas", "SQL"],
    description:
      "Clean operational datasets, validate pipeline accuracy, and author decision-ready SQL & Pandas telemetry dashboards.",
    responsibilities: [
      "Normalize regional commerce and logistics datasets using Python & Pandas.",
      "Write reproducible SQL aggregations with explicit outlier safeguards.",
      "Publish automated weekly anomaly and conversion summaries for leadership.",
    ],
    salaryMin: 40000,
    salaryMax: 65000,
    postedAt: "2026-06-04",
  },
  {
    id: "job3",
    title: "Full Stack Developer",
    company: "Innovate Hub",
    location: "Addis Ababa",
    type: "full-time",
    requiredSkills: ["React", "Next.js", "PostgreSQL"],
    description:
      "Develop end-to-end web platforms connecting local fintech APIs with fast Server Component interfaces.",
    responsibilities: [
      "Design Next.js App Router endpoints backed by Prisma ORM and PostgreSQL.",
      "Maintain strict server-side authorization and input validation.",
      "Optimize frontend payload budgets for regional mobile networks.",
    ],
    salaryMin: 50000,
    salaryMax: 80000,
    postedAt: "2026-06-08",
  },
  {
    id: "job4",
    title: "JavaScript API Engineer",
    company: "CloudBridge Africa",
    location: "Remote",
    type: "remote",
    requiredSkills: ["JavaScript", "Node.js", "REST APIs"],
    description:
      "Architect resilient asynchronous microservices and third-party payment webhooks supporting regional commerce teams.",
    responsibilities: [
      "Build concurrent Promise workflows with deterministic retry and timeout policies.",
      "Publish OpenAPI-ready REST contracts and automated integration checks.",
    ],
    salaryMin: 45000,
    salaryMax: 72000,
    postedAt: "2026-06-11",
  },
  {
    id: "job5",
    title: "Junior UI Engineer (Internship-to-Hire)",
    company: "Addis FinTech Labs",
    location: "Addis Ababa · Hybrid",
    type: "contract",
    requiredSkills: ["React", "JavaScript", "Tailwind"],
    description:
      "Join our customer-facing banking dashboard squad and grow from guided UI tasks into full feature ownership.",
    responsibilities: [
      "Translate Figma components cleanly into Tailwind CSS and React templates.",
      "Write unit assertions on interactive client formatters and form validators.",
    ],
    salaryMin: 25000,
    salaryMax: 38000,
    postedAt: "2026-06-14",
  },
  {
    id: "job6",
    title: "Localization & Curriculum Engineer",
    company: "SkillBridge Labs",
    location: "Remote",
    type: "part-time",
    requiredSkills: ["TypeScript", "JavaScript", "Next.js"],
    description:
      "Help scale multilingual Amharic and Afaan Oromo coding challenges and interactive browser tests.",
    responsibilities: [
      "Author deterministic code sandbox exercises with browser-runnable assertions.",
      "Review translated technical syntax preservation across regional languages.",
    ],
    salaryMin: 30000,
    salaryMax: 48000,
    postedAt: "2026-06-15",
  },
];
