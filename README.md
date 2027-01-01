<div align="center">

# ⚡ SkillBridge (`edot-bridge`)
### Full-Stack Multilingual Learning, Credential Verification & Direct-to-Hire Infrastructure

[![Next.js](https://img.shields.io/badge/Next.js%2016-Turbopack-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React%2019-App%20Router-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript%205-Strict%20Mode-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS%20v4-Design%20Tokens-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma%207-PostgreSQL-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![NextAuth](https://img.shields.io/badge/NextAuth.js-JWT%20%2B%20RBAC-0EA5E9?style=for-the-badge)](https://next-auth.js.org/)
[![OpenAI](https://img.shields.io/badge/OpenAI%20SDK-Neural%20Translation-412991?style=for-the-badge&logo=openai&logoColor=white)](https://openai.com/)

<p align="center">
  <strong>Bridging the gap between localized technical mastery and global employment.</strong><br />
  Multilingual AI translation (<em>Afaan Oromoo</em>, <em>አማርኛ</em>, <em>Kiswahili</em>, <em>Af-Soomaali</em>, <em>English</em>) • Interactive Sandbox • Proctored Assessments • Verifiable Certificates • Automated Job Matching
</p>

[Platform Home](http://localhost:3000) • [Functional Architecture](#%EF%B8%8F-functional-architecture--specifications) • [Non-Functional SLAs](#-non-functional-architecture--quality-attributes) • [REST API Reference](#-rest-api-endpoint-reference) • [Brand System](#-master-level-visual-brand-system) • [Quickstart](#-quickstart--development-guide)

---

</div>

## 🌐 Executive Summary

**SkillBridge** (`edot-bridge`) is an end-to-end educational technology and workforce intelligence platform founded by **Kenenisa Beyan**. It closes two critical gaps in emerging tech ecosystems: access to modern software engineering instruction in native languages, and cryptographic proof of technical competence trusted directly by hiring managers.

The platform combines **real-time multilingual translation**, **live browser-executed JavaScript sandboxes**, **15-minute code-aware assessments**, **verifiable digital credentials**, and **dynamic percentage skill matching** inside a cohesive Midnight Navy architectural interface.

---

## ⚙️ Functional Architecture & Specifications

Every core workflow maps cleanly from modular UI surfaces (`app/`, `components/`, `hooks/`) to stateless Next.js 16 Route Handlers (`app/api/`) and relational PostgreSQL models (`prisma/schema.prisma`), with curated local fallback continuity for zero-database evaluation.

### 1. Functional Requirements Matrix

| ID | Domain | Functional Capability | Implementation Surface |
| :--- | :--- | :--- | :--- |
| **FR-01** | **Identity & Demo RBAC** | User registration (`STUDENT` / `EMPLOYER`), email normalization, credential login (`bcryptjs`), Google OAuth SSO, JWT session enrichment (`id`, `role`), plus 1-click **Candidate Demo** and **Employer Demo** workspaces. | `app/(auth)/login`, `app/(auth)/register`, `lib/use-auth.tsx`, `lib/auth.ts`, `app/api/auth/*` |
| **FR-02** | **Curriculum Tracks & Browser Labs** | 3 structured engineering tracks (`React`, `Python Data Science`, `Core JS`) and **7 runnable JS browser coding labs** featuring synchronized line-number gutters, `console.log()` stdout capture, and assertion verification. | `app/courses/*`, `components/courses/LessonCodePlayground.tsx`, `lib/mock-data/courses.ts`, `app/api/courses/*` |
| **FR-03** | **Multilingual Localization** | Instant curriculum translation into Afaan Oromoo (`om`), Amharic (`am`), Kiswahili (`sw`), Somali (`so`), or English (`en`) via OpenAI `gpt-4o-mini` and curated technical dictionary fallback preserving exact syntax identifiers, plus Hero Web Speech API narration. | `lib/language-context.tsx`, `components/courses/TranslationButton.tsx`, `components/home/InteractiveTranslationDemo.tsx`, `app/api/translate/route.ts` |
| **FR-04** | **Timed Code Assessments** | 4 domain exams (`15 min` window, `70%` pass threshold) covering React, Python/Pandas, JavaScript Async, and Full-Stack architecture with live countdown timer, code snippets, answer breakdown, and instant credential minting. | `app/assessments/*`, `components/assessments/Quiz.tsx`, `lib/mock-data/assessments.ts`, `app/api/assessments/*` |
| **FR-05** | **Credential Registry & Public Audit** | Digital credential vault (`My Certificates`), custom SVG `CertificateSeal`, print/PDF layout, 1-click verification URL copy, instant verification record rendering (`/verify/[verificationId]`), and public lookup API. | `app/(dashboard)/my-certificates/page.tsx`, `app/verify/*`, `components/verify/VerifyLookup.tsx`, `app/api/certificates/[verificationId]/route.ts` |
| **FR-06** | **Job Board & Dynamic Skill Match** | Filterable engineering jobs (`Full-time`, `Remote`, `Contract`, `Part-time`), real-time `computeJobSkillMatch` overlap scoring driven by completed labs + earned exams + portfolio skills, and 1-click apply with optional note. | `app/jobs/*`, `lib/skill-match.ts`, `components/jobs/*`, `app/api/jobs/*`, `app/api/match-jobs/route.ts` |
| **FR-07** | **Employer Talent Portal** | Employer workspace to audit candidate verification IDs, inspect verified scores, browse candidate portfolios, and publish custom engineering requisitions directly to `/jobs`. | `app/employer/dashboard/page.tsx`, `app/api/jobs/route.ts` |
| **FR-08** | **ATS Resume & Portfolio Studio** | Live ATS Resume Studio pairing dark controls with a `#F1F4F9` Soft Mist resume sheet (switching to pure `#FFFFFF` in `@media print`), persistent `My Portfolio`, and shareable `/portfolio/[username]` profiles. | `app/resume-builder/page.tsx`, `app/(dashboard)/my-portfolio/page.tsx`, `app/portfolio/[username]/page.tsx` |
| **FR-09** | **Career Copilot, API Console & Search** | AI Career Coach (`/api/career-coach` in Roadmap, Interview, & Salary modes with 3 starter cards), XP Leaderboard, Forum with inline syntax pills, live `/api-docs` tester, and Spotlight Command Palette (`⌘K`, 25 indexed entries). | `app/career-coach/page.tsx`, `app/api/career-coach/route.ts`, `app/api-docs/page.tsx`, `app/leaderboard/page.tsx`, `app/forum/page.tsx`, `components/layout/CommandPalette.tsx` |

### 2. User-to-Platform Execution Flow

```mermaid
flowchart TD
    A["👤 Learner Sign-Up / SSO\n(STUDENT or EMPLOYER Role)"] --> B["🔍 Spotlight Search (⌘K)\n& Course Discovery"]
    B --> C["🌍 Localized Lesson Studio\n(Afaan Oromoo / አማርኛ / Swahili / English)"]
    C --> D["💻 In-Browser Sandbox\n& Persistent Lesson Completion"]
    D --> E["⏱️ Proctored Quiz Engine\n(Timer + Server Point Calculation)"]
    E -->|Score >= Passing Threshold| F["🏆 Certificate Issued\n(Unique Verification ID)"]
    E -->|Score < Passing Threshold| C
    F --> G["📄 Resume Builder & Public Portfolio\n(/portfolio/[username] + Print PDF)"]
    G --> H["🎯 Skill-Match Job Feed\n(matchScore = matchedSkills / requiredSkills)"]
    H --> I["⚡ One-Click Apply Pipeline\n(/api/jobs/[jobId]/apply)"]
```

---

## 🔌 REST API Endpoint Reference

All API handlers live under `app/api/` and follow Next.js 16 async `params` conventions with explicit HTTP status codes:

| Endpoint | Method | Auth Guard | Request / Query | Response & Resilience Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `/api/auth/[...nextauth]` | `GET`, `POST` | Public | Credentials or Google OAuth | Issues JWT session containing `user.id` and `user.role`. |
| `/api/auth/register` | `POST` | Public | `{ name?, email, password, role? }` | Normalizes email, enforces valid format & min 8-char password, hashes via `bcryptjs` (12 rounds). Returns `201`, `400`, `409`, or `503`. |
| `/api/courses` | `GET`, `POST` | Public `GET` | `{ title, description?, thumbnail?, language? }` | Returns Prisma courses with ordered lessons; falls back to `mockCourses` when DB is offline. |
| `/api/courses/[courseId]` | `GET` | Public | Route param `courseId` | Returns single course + lessons from DB, falling back to `mockCourses` (`404` if missing). |
| `/api/courses/[courseId]/lessons/[lessonId]` | `GET` | Public | Route params `courseId`, `lessonId` | Returns lesson + parent course from DB, falling back to `mockCourses` (`404` if missing). |
| `/api/assessments` | `GET` | Public | — | Returns assessments + ordered questions from DB, falling back to `mockAssessments`. |
| `/api/assessments/[assessmentId]/submit` | `POST` | `Session` (`401`) | `{ answers: Record<string, string> }` | Validates JSON payload, computes `score` server-side, stores `AssessmentResult`, and creates `Certificate` on pass. |
| `/api/certificates/[verificationId]` | `GET` | Public | Route param `verificationId` | Looks up certificate + latest score in DB, falling back to `mockCertificates` (`404` if invalid). |
| `/api/jobs` | `GET`, `POST` | `POST`: `EMPLOYER` (`401`) | Job specification payload | `GET` returns active DB jobs or `mockJobs`; `POST` creates job linked to authenticated `EmployerProfile`. |
| `/api/jobs/[jobId]/apply` | `POST` | `Session` (`401`) | `{ coverLetter? }` | Prevents duplicate applications (`400 Already applied`), creates `JobApplication` (`201`). |
| `/api/match-jobs` | `GET` | `Session` (`401`) | — | Computes percentage overlap between `studentProfile.skills` and active `Job.requiredSkills`, sorted descending. |
| `/api/translate` | `POST` | Public | `{ text, targetLang }` | Enforces non-empty text (`<= 4000` chars). Translates via OpenAI `gpt-4o-mini`, returning curated fallback if API key is unset/unreachable. |
| `/api/career-coach` | `POST` | Public | `{ message, mode? }` | Mode-aware AI Career Copilot (`general`, `interview`, `roadmap`, max 2000 chars) via OpenAI `gpt-4o-mini` with curated fallback. |
| `/api/health` | `GET` | Public | — | Reports live subsystem diagnostics (`database`, `aiEngine`, `auth`), latency metrics, and platform version. |
| `/api/user/profile` | `GET`, `PUT` | `Session` (`401`) | Profile update payload | Fetches or updates authenticated user + nested `studentProfile`. |

---

## 🗄️ Relational Data Architecture (`prisma/schema.prisma`)

SkillBridge uses **Prisma 7** (`@prisma/adapter-pg` + `pg.Pool`) over **PostgreSQL (Supabase)** with 14 domain models and 4 enums:

*   **Identity & Profiles**: `User` (`Role`: `STUDENT`, `EMPLOYER`, `ADMIN`), `StudentProfile` (`skills[]`, `github`, `linkedin`), `EmployerProfile` (`companyName`, `verified`), `Portfolio` (`slug`, `projects` JSON, `isPublic`).
*   **Learning & Localization**: `Course`, `Lesson` (`order`, `videoUrl`), `LessonTranslation` (`language`, `title`, `content`), `EnrolledCourse` (`progress`, `completed`).
*   **Assessment & Credentials**: `Assessment` (`passingScore`), `Question` (`QuestionType`: `MULTIPLE_CHOICE`, `TRUE_FALSE`, `TEXT`; `options` JSON, `points`), `AssessmentResult` (`score`, `passed`, `skillsTagged[]`), `Certificate` (`verificationId` `@unique`, `issuedAt`).
*   **Employment Pipeline**: `Job` (`JobType`: `FULL_TIME`, `PART_TIME`, `CONTRACT`, `REMOTE`; `requiredSkills[]`, `salaryMin`, `salaryMax`), `JobApplication` (`ApplicationStatus`: `PENDING`, `REVIEWED`, `SHORTLISTED`, `REJECTED`, `HIRED`; `matchScore`).

---

## 🛡️ Non-Functional Architecture & Quality Attributes

SkillBridge is engineered for production reliability, strict type safety, low-bandwidth resilience across East Africa, and accessible dark-mode clarity.

### 1. Performance & Low-Bandwidth Engineering (`NFR-PERF`)
*   **Next.js 16 Turbopack & App Router Splitting**: Server Components (`app/about`, `app/courses/[courseId]`, `app/jobs/[jobId]`, `app/portfolio/[username]`, `app/blog/*`) stream pre-rendered HTML with minimal client hydration (`34/34` static/dynamic routes compiled cleanly).
*   **Zero-Asset Visual Depth**: Layered elevation surfaces use pure CSS gradients, subtle radial grid illumination (`.sb-page-glow`), and specular top bevels instead of heavy images or background videos, keeping payload weight minimal on 3G/4G connections.
*   **Dual Self-Hosted Fonts**: Both `Inter` (`--font-inter`) and `JetBrains Mono` (`--font-mono`) are loaded via `next/font/google` in `app/layout.tsx` with `display: "swap"` and `tabular-nums` alignment across KPI metrics, code sandboxes, and scoreboards.

### 2. Security & Integrity Controls (`NFR-SEC`)
*   **HTTP Security Hardening & Request Tracing**: `next.config.ts` strips `X-Powered-By` (`poweredByHeader: false`) and enforces `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, and strict `Permissions-Policy`. `proxy.ts` propagates unique `X-SkillBridge-Request-Id` tracing headers across `/api/*` traffic.
*   **Credential Storage**: Passwords are hashed using `bcryptjs` with **12 salt rounds** in both `app/api/auth/register/route.ts` and `prisma/seed.ts`. Emails are trimmed and lowercased prior to lookup/creation.
*   **Stateless JWT & Role Guards**: NextAuth (`strategy: "jwt"`) binds `user.id` and `user.role` into signed tokens (`lib/auth.tsx`). Sensitive API routes (`POST /api/jobs`, `/api/match-jobs`, `/api/user/profile`, `/api/assessments/[id]/submit`, `/api/jobs/[id]/apply`) enforce server-side session checks (`401` if unauthenticated, role gate for `EMPLOYER`).
*   **Input Validation & Abuse Limits**: `/api/translate` enforces JSON validation, empty-body rejection, and a **4,000-character upper bound**; `/api/auth/register` validates email format (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`) and enforces minimum 8-character passwords.
*   **SQL Injection Prevention & Server Grading**: All database operations use Prisma parameterized queries; exam grading (`submit/route.ts`) computes earned points strictly on the server rather than trusting client-calculated percentages.

### 3. Reliability, Fault Tolerance & Graceful Degradation (`NFR-REL`)
*   **Zero-DB Evaluation Continuity**: Catalog, assessment, job, lesson, translation, and certificate lookup endpoints wrap database/LLM calls in structured fallbacks to curated datasets (`lib/mock-data/*`) and offline translation logic so pages render cleanly even without active external credentials.
*   **Global Runtime & 404 Isolation**: Dedicated App Router boundaries (`app/error.tsx` and `app/not-found.tsx`) catch unexpected client runtime exceptions and missing dynamic IDs without crashing navigation chrome.
*   **Hydration-Safe Client Persistence**: `hooks/useLocalStorage.ts` uses React 19 `useSyncExternalStore` with cached JSON snapshots and stable server snapshots (`getServerSnapshot`) to persist completed lessons, job applications, and portfolio drafts across tabs without SSR hydration mismatches or cascading effect renders.

### 4. Accessibility (`WCAG`), Motion & Multilingual Rendering (`NFR-A11Y`)
*   **High-Contrast Token Enforcement**: Warm CTAs (`#F59E0B`) and Cool interactive highlights (`#0EA5E9`) strictly pair with `#151B30` foreground ink, while headings (`#FFFFFF`) and body prose (`#F1F4F9`) sit against `#151B30` / `#141A31` / `#0E1325`.
*   **Reduced Motion Support**: Global `@media (prefers-reduced-motion: reduce)` rule in `app/globals.css` collapses hover transitions and pulse animations safely.
*   **Keyboard-First Navigation**: Global `⌘K` / `Ctrl+K` shortcut opens `CommandPalette.tsx` with `↑`, `↓`, `Enter`, and `Esc` traversal, explicit `aria-label` attributes, and responsive `390px` mobile navigation with zero horizontal overflow (`overflow-x: clip`).
*   **Multi-Script & Print Support**: Native rendering of Ethiopic script (`አማርኛ`) alongside Latin orthographies (`Afaan Oromoo`, `Kiswahili`, `Af-Soomaali`); dedicated `@media print` stylesheets in `/resume-builder` and `/verify` convert dark screen sheets to crisp white ink-ready pages on print.

### 5. Maintainability & Static Quality Gates (`NFR-MAINT`)
*   **Strict TypeScript & Module Augmentation**: `tsconfig.json` runs `"strict": true`; `types/next-auth.d.ts` and `types/index.ts` centralize shared domain & session contracts across client and server layers.
*   **React 19 & Next.js ESLint Compliance**: Enforces `react-hooks/rules-of-hooks`, purity checks, hook dependency correctness, and Next.js Link/Image best practices cleanly.

---

## 🎨 Visual Brand & Surface Architecture

SkillBridge follows a **60-30-10 Dark Mode Surface Hierarchy** built with Tailwind CSS v4 `@layer base` and `@layer components` ordering so layout utilities (`grid`, `hidden`, `px-*`) always win specificity:

| Token | Hex Code | Architecture Role | Mandatory Contrast Rule |
| :--- | :--- | :--- | :--- |
| **Midnight Navy** | `#151B30` | **60% Base Canvas** — Global backdrop & primary surface floor | Deep canvas anchor |
| **Elevated Slate-Navy** | `#161D33` / `#1C2543` | **Elevated Workbenches** — `.sb-workbench`, `.sb-card`, `.sb-panel` | Layered gradient + top hairline specular rim |
| **Inset Obsidian Well** | `#0E1325` | **Recessed Code & Filter Wells** — `.sb-well`, `.sb-segment-bar`, `.sb-input` | Inner top shadow separation |
| **Slate Blue** | `#3B4D7A` | **30% Structural Borders** — Crisp hairline rules & seams | Subtle low-alpha border (`rgba(59, 77, 122, 0.34–0.56)`) |
| **Soft Mist** | `#F1F4F9` | **Body Copy & ATS Sheet** — Secondary text & screen resume preview sheet | High contrast readability (`#151B30` ink on ATS paper) |
| **Electric Amber** | `#F59E0B` | **10% Primary Action Accent** — `.btn-amber-cta`, pass thresholds, rank #1 | **Foreground text MUST be `#151B30`** |
| **Vibrant Cyan** | `#0EA5E9` | **10% Interactive Accent** — Links, active segments, verified pills, focus rings | **Foreground text on Cyan MUST be `#151B30`** |
| **Pure White** | `#FFFFFF` | **Display Typography** — Hero titles, KPIs, card headings | Maximum visual hierarchy |

### 💎 Component Layering Architecture (`app/globals.css`)

```
┌────────────────────────────────────────────────────────────────────────┐  ◄── Specular Rim (9–11% white top hairline)
│  ✦ .sb-workbench / .sb-card / .sb-page-glow       [Verified Pill]      │
│                                                                        │
│  Layered Surface Elevation:                                            │
│  #1C2543 / #19213C ──► #141A31 / #13192F                               │
│                                                                        │
│  ┌──────────────────────────────────────────────────────────────────┐  │  ◄── .sb-well (#0E1325)
│  │ >_ Inset IDE Editor / Segment Bar / Spec Matrix (inset shadow)   │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                                                        │
│  [  ⚡ Primary CTA (.btn-amber-cta)  ]   [ Inspect (.btn-cyan-outline) ]│
└────────────────────────────────────────────────────────────────────────┘  ◄── Hover Cyan Edge Glow (64% alpha)
```

---

## 📂 Project Structure & Route Directory

```
edot-bridge/
├── app/
│   ├── (auth)/                  # login/ & register/ illuminated auth portals + 1-click Demos
│   ├── (dashboard)/             # dashboard/, my-courses/, my-certificates/, my-portfolio/, job-applications/
│   ├── api/                     # REST Route Handlers (Auth, Courses, Assessments, Certificates, Jobs, Match, AI, Health)
│   ├── api-docs/                # Interactive API Reference & live endpoint tester
│   ├── assessments/             # 4 domain evaluations & [assessmentId] timed quiz runner + breakdown
│   ├── blog/                    # Engineering Journal & [slug] article reader
│   ├── career-coach/            # AI Career Studio (Roadmap, Mock Interviewer, Salary Benchmarks)
│   ├── contact/                 # Enterprise partnership & direct dispatch portal
│   ├── courses/                 # Filterable tracks, [courseId] syllabus, learn/[lessonId] browser JS sandbox IDE
│   ├── employer/dashboard/      # Recruiter hub (Audit IDs, post roles, candidate talent roster)
│   ├── forum/                   # Peer Engineering Forum with formatted inline code pills & replies
│   ├── jobs/                    # Filterable Job Marketplace & [jobId] skill readiness diagnostics
│   ├── leaderboard/             # Verified Contributors Merit & Consistency Ledger
│   ├── learning-paths/          # Structured Progression Matrices across 3 engineering tracks
│   ├── portfolio/[username]/    # Public shareable candidate portfolio dossier
│   ├── resume-builder/          # Live ATS Resume Studio (#F1F4F9 preview / #FFFFFF print PDF)
│   ├── verify/                  # Public Credential Registry & [verificationId] audit record view
│   ├── error.tsx                # Runtime error recovery boundary
│   ├── not-found.tsx            # Branded 404 recovery page
│   ├── globals.css              # Design tokens, @layer base/components primitives, reduced-motion accessibility
│   ├── layout.tsx               # Root layout with Inter + JetBrains Mono fonts, AuthProvider, Header, Footer
│   └── page.tsx                 # Flagship landing page (Interactive Hero Workbench, Studio Hub, Pipeline, Matrix)
├── components/                  # Feature-scoped UI modules, SVG icons, PageHeader, Breadcrumbs, CommandPalette
├── hooks/useLocalStorage.ts     # SSR-safe useSyncExternalStore persistence hook
├── lib/                         # Prisma singleton, NextAuth config, OpenAI client, skill-match.ts, language-context.tsx
├── prisma/                      # schema.prisma (PostgreSQL relational model) & seed.ts
├── proxy.ts                     # Next.js 16 Proxy attaching X-SkillBridge-Request-Id tracing headers
└── types/                       # Shared domain types & next-auth.d.ts session augmentation
```

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Framework & Bundler** | Next.js 16.2.7 (`App Router` + `Turbopack`), React 19.2.4 |
| **Language & Styling** | TypeScript 5 (`strict: true`), Tailwind CSS v4, custom CSS design tokens |
| **Database & ORM** | PostgreSQL (Supabase), Prisma 7.8.0 (`@prisma/adapter-pg`, `pg`) |
| **Authentication** | NextAuth.js 4.24.14 (`CredentialsProvider`, `GoogleProvider`, `@auth/prisma-adapter`, `bcryptjs`) |
| **Artificial Intelligence** | OpenAI SDK 6.42.0 (`gpt-4o-mini` translation + Copilot workflows) |
| **Code Quality** | ESLint 9 (`eslint-config-next`), TypeScript Compiler (`tsc --noEmit`) |

---

## 🚀 Quickstart & Development Guide

### 📋 Prerequisites
*   **Node.js**: v20.0.0 or higher
*   **Package Manager**: `npm` (or `pnpm`)

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/kenenisabeyan/edot-bridge.git
cd edot-bridge
npm install
```

### 2. Configure Environment Variables
Copy the environment template to `.env.local` (all catalog, assessment, quiz, portfolio, and job features also run gracefully in local demo mode if optional DB/AI keys are unset):

```env
# Database Credentials (Supabase / PostgreSQL)
DATABASE_URL="postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres"

# Supabase Client Configuration
NEXT_PUBLIC_SUPABASE_URL="https://[PROJECT-ID].supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="[YOUR-ANON-KEY]"
SUPABASE_SERVICE_ROLE_KEY="[YOUR-SERVICE-ROLE-KEY]"

# NextAuth Session & OAuth Security
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="[YOUR-SECURE-SECRET-STRING]"
GOOGLE_CLIENT_ID="[OPTIONAL-GOOGLE-OAUTH-CLIENT-ID]"
GOOGLE_CLIENT_SECRET="[OPTIONAL-GOOGLE-OAUTH-CLIENT-SECRET]"

# OpenAI Intelligence API (Optional — falls back to curated local layer if omitted)
OPENAI_API_KEY="sk-[YOUR-OPENAI-KEY]"
```

### 3. Generate Prisma Client & Seed Database (Optional with Live DB)
```bash
npm run db:generate
npx prisma db push
npx prisma db seed
```

### 4. Run Local Development or Production Build
```bash
# Development server (Turbopack)
npm run dev

# Static validation & production build
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## 📜 Available NPM Scripts

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Launches the Next.js 16 Turbopack dev server on `http://localhost:3000` |
| `npm run build` | Compiles production server and static routes via Turbopack (`next build`) |
| `npm run start` | Serves the compiled production build |
| `npm run lint` | Runs ESLint 9 across the entire project |
| `npm run db:generate` | Generates Prisma Client types from `prisma/schema.prisma` |
| `npm run db:migrate` | Runs Prisma development migrations against PostgreSQL |
| `npm run db:studio` | Opens Prisma Studio visual database explorer |

---

## 👨‍💻 Founder & Leadership

<div align="center">

### **Kenenisa Beyan**
*Founder, Chief Architect & Product Builder*

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Profile-0A66C2?style=flat-square&logo=linkedin)](https://linkedin.com)
[![GitHub](https://img.shields.io/badge/GitHub-kenenisabeyan-181717?style=flat-square&logo=github)](https://github.com/kenenisabeyan)
[![Email](https://img.shields.io/badge/Email-kenenisa%40skillbridge.com-0EA5E9?style=flat-square&logo=gmail&logoColor=white)](mailto:kenenisa@skillbridge.com)

> *"SkillBridge was built to prove that talent is universal when language barriers and credential trust deficits are removed by clean engineering."*

</div>

---

## 📄 License

Copyright © 2026 **SkillBridge Inc.** All rights reserved.
