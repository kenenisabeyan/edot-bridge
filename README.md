<div align="center">

<br />

[![SkillBridge](https://img.shields.io/badge/SKILLBRIDGE_2.0-MULTILINGUAL_LEARNING_%26_CREDENTIAL_INFRASTRUCTURE-151B30?style=for-the-badge&labelColor=0EA5E9&color=151B30)](http://localhost:3000)

# ⚡ SkillBridge (`edot-bridge`)

### Learn in your language. Certify real skill. Get hired directly.

<p align="center">
  <strong>Full-stack multilingual software engineering platform, browser execution sandbox, timed proctored assessments, public credential verification ledger, and dynamic skill-matched hiring pipeline.</strong>
</p>

[![Next.js 16](https://img.shields.io/badge/Next.js-16.2.7_Turbopack-0EA5E9?style=for-the-badge&labelColor=151B30&logo=next.js&logoColor=0EA5E9)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.2.4_App_Router-0EA5E9?style=for-the-badge&labelColor=151B30&logo=react&logoColor=0EA5E9)](https://react.dev/)
[![TypeScript 5](https://img.shields.io/badge/TypeScript-5_Strict-3B4D7A?style=for-the-badge&labelColor=151B30&logo=typescript&logoColor=F1F4F9)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4_Layered_Tokens-0EA5E9?style=for-the-badge&labelColor=151B30&logo=tailwind-css&logoColor=0EA5E9)](https://tailwindcss.com/)
[![Prisma 7](https://img.shields.io/badge/Prisma_7-PostgreSQL-F59E0B?style=for-the-badge&labelColor=151B30&logo=prisma&logoColor=F59E0B)](https://www.prisma.io/)
[![NextAuth](https://img.shields.io/badge/NextAuth-JWT_%2B_Demo_RBAC-F59E0B?style=for-the-badge&labelColor=151B30)](https://next-auth.js.org/)
[![OpenAI](https://img.shields.io/badge/OpenAI-gpt--4o--mini_%2B_Fallback-3B4D7A?style=for-the-badge&labelColor=151B30&logo=openai&logoColor=F1F4F9)](https://openai.com/)

<br />

<p align="center">
  <a href="#-executive-summary">Executive Summary</a> •
  <a href="#-platform-architecture">Architecture</a> •
  <a href="#-functional-matrix">Functional Specs</a> •
  <a href="#-rest-api-endpoint-reference">REST APIs</a> •
  <a href="#-non-functional-architecture">NFR & Security</a> •
  <a href="#-visual-brand--surface-system">Brand System</a> •
  <a href="#-quickstart--development-guide">Quickstart</a>
</p>

---

</div>

## 🌐 Executive Summary

**SkillBridge** (`edot-bridge`) is an end-to-end educational technology and workforce verification platform architected by **Kenenisa Beyan**. It solves two bottlenecks in global developer ecosystems: high-cognitive-load English-only technical onboarding, and low-trust self-reported resumes.

Learners study modern **React, Python/Pandas, and Core JavaScript** with synchronized explanations in **Afaan Oromoo, አማርኛ (Amharic), Kiswahili, Af-Soomaali, and English** while keeping code syntax verbatim, validate mastery inside runnable browser labs and timed assessments, and route directly to employers through shareable verification hashes and dynamic Skill Match scoring.

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>01 · MULTILINGUAL AI CURRICULUM</strong><br />
      Synchronized UI & lesson translation into <em>Afaan Oromoo</em>, <em>አማርኛ</em>, <em>Kiswahili</em>, and <em>English</em> backed by curated offline glossaries + browser speech synthesis while keeping keywords and hooks exact.
    </td>
    <td width="50%" valign="top">
      <strong>02 · BROWSER EXECUTION SANDBOX</strong><br />
      Zero-setup coding workbench across 3 tracks and 7 practical labs featuring synchronized line-number gutters, <code>console.log()</code> stdout capture, and live test assertions.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>03 · AUDITABLE CREDENTIAL REGISTRY</strong><br />
      4 timed domain evaluations (15-min window, ≥70% pass gate) that mint public verification records (e.g., <code>ver_abc123</code>) auditable on <code>/verify</code> and via REST API.
    </td>
    <td width="50%" valign="top">
      <strong>04 · DYNAMIC SKILL-MATCH HIRING</strong><br />
      Real-time candidate-to-role overlap calculator (<code>computeJobSkillMatch</code>) pairing earned credentials and portfolio skills with one-click job applications and employer hiring portals.
    </td>
  </tr>
</table>

---

## 🏗️ Platform Architecture

SkillBridge pairs modular Next.js 16 App Router workspaces with resilient API Route Handlers that transparently connect to PostgreSQL (via Prisma 7) and OpenAI — or operate seamlessly in deterministic fallback mode during zero-database local evaluation.

```mermaid
flowchart LR
    subgraph Client ["Client Workspaces (React 19 + Tailwind CSS v4)"]
        H["Hero Workbench\n(App.tsx · SkillMatch.ts · Audit)"]
        L["Multilingual Course IDE\n(Line Gutter + Unit Assertions)"]
        E["Timed Quiz & Verify UI\n(15m Timer + CertificateSeal)"]
        R["Resume & Career Studio\n(#F1F4F9 ATS + Coach Copilot)"]
    end

    subgraph NextAPI ["Next.js 16 App Router & Proxy Layer"]
        P["proxy.ts\n(X-SkillBridge-Request-Id)"]
        API["app/api/* Route Handlers\n(Auth · Courses · Match · Verify · AI)"]
    end

    subgraph Persistence ["Primary Backends & Deterministic Fallbacks"]
        PG[("PostgreSQL (Supabase)\n14 Prisma Models")]
        OAI["OpenAI API\n(gpt-4o-mini)"]
        FB["Curated Fallbacks & Local Storage\n(lib/mock-data/* · useLocalStorage)"]
    end

    Client --> P --> API
    API -->|Live DB Configured| PG
    API -->|OPENAI_API_KEY Set| OAI
    API -.->|Zero-DB / Offline Resilience| FB
    Client -.->|Hydration-Safe State| FB
```

---

## ⚙️ Functional Matrix

Every platform module connects end-to-end across learning, verification, career tooling, and employer screening:

| ID | Domain | Verified Functional Capabilities | Primary Implementation |
| :--- | :--- | :--- | :--- |
| **FR-01** | **Auth & Instant Demo Workspaces** | Credentials login (`bcryptjs` 12 salt rounds), Google OAuth, `STUDENT`/`EMPLOYER` registration, JWT sessions (`id`, `role`), and 1-click **Candidate Demo** / **Employer Demo** sessions seeding starter skills. | [`app/(auth)/login`](app/(auth)/login/page.tsx), [`app/(auth)/register`](app/(auth)/register/page.tsx), [`lib/use-auth.tsx`](lib/use-auth.tsx), [`lib/auth.tsx`](lib/auth.tsx) |
| **FR-02** | **Interactive Tracks & Browser Labs** | 3 engineering tracks (`React`, `Python Data Science`, `Core JS`), **7 runnable JS browser labs**, synchronized `1..N` code gutter, `Tab` indentation, stdout capture, and live syllabus progress tracking (`CourseSyllabusList`). | [`app/courses`](app/courses/page.tsx), [`CourseSyllabusList.tsx`](components/courses/CourseSyllabusList.tsx), [`LessonCodePlayground.tsx`](components/courses/LessonCodePlayground.tsx), [`lib/mock-data/courses.ts`](lib/mock-data/courses.ts) |
| **FR-03** | **Native-Language Localization** | Instant UI & lesson localization across `en`, `om`, `am`, `sw`, and `so` via `LanguageProvider`, `TranslationButton`, Web Speech API narration (`SpeechSynthesisUtterance`), and `/api/translate`. | [`lib/language-context.tsx`](lib/language-context.tsx), [`TranslationButton.tsx`](components/courses/TranslationButton.tsx), [`app/api/translate`](app/api/translate/route.ts) |
| **FR-04** | **Proctored Timed Evaluations** | 4 domain exams (`15 min` live countdown timer with auto-grade on expiry, `70%` pass bar), keyboard shortcuts (`1–4`/`A–D`, `Enter`/`ArrowRight`), syntax snippets, itemized review (`ScoreGaugeRing`), and certificate issuance. | [`app/assessments`](app/assessments/page.tsx), [`Quiz.tsx`](components/assessments/Quiz.tsx), [`lib/mock-data/assessments.ts`](lib/mock-data/assessments.ts) |
| **FR-05** | **Credential Registry & Public Audit** | Digital badge locker (`My Certificates`), custom `CertificateSeal`, instant mock/DB lookup resolution on `/verify/[verificationId]`, printable record layout, and 1-click URL sharing. | [`my-certificates`](app/(dashboard)/my-certificates/page.tsx), [`VerifyLookup.tsx`](components/verify/VerifyLookup.tsx), [`app/api/certificates`](app/api/certificates/[verificationId]/route.ts) |
| **FR-06** | **Job Board & Dynamic Match Engine** | Role filtering (`Full-Time`, `Remote`, `Contract`, `Part-Time`), search, real-time `computeJobSkillMatch` overlap scoring driven by completed labs + certificates + portfolio stack, and 1-click apply. | [`app/jobs`](app/jobs/page.tsx), [`lib/skill-match.ts`](lib/skill-match.ts), [`JobCard.tsx`](components/jobs/JobCard.tsx), [`OneClickApplyButton.tsx`](components/jobs/OneClickApplyButton.tsx) |
| **FR-07** | **Employer Talent & Hiring Portal** | Publish engineering requisitions directly to the public job board, filter pre-verified candidates by skill/score, audit certificate hashes, and inspect candidate portfolios. | [`employer/dashboard`](app/employer/dashboard/page.tsx), [`app/api/jobs`](app/api/jobs/route.ts) |
| **FR-08** | **ATS Resume & Portfolio Studio** | Interactive CV editor with **6-Factor ATS Completeness Meter**, `#F1F4F9` Soft Mist preview sheet (`#FFFFFF` in `@media print`), badge sync, persistent `My Portfolio`, and sharable `/portfolio/[username]` routes. | [`resume-builder`](app/resume-builder/page.tsx), [`my-portfolio`](app/(dashboard)/my-portfolio/page.tsx), [`portfolio/[username]`](app/portfolio/[username]/page.tsx) |
| **FR-09** | **Career Copilot, Forum, Docs & `⌘K`** | Interactive Career Coach (Roadmap, Mock Interviewer, Salary modes), Community Leaderboard, Engineering Forum with syntax pills, live REST Explorer (`/api-docs`), and global `⌘K` Command Palette (`25` routes). | [`career-coach`](app/career-coach/page.tsx), [`forum`](app/forum/page.tsx), [`leaderboard`](app/leaderboard/page.tsx), [`api-docs`](app/api-docs/page.tsx), [`CommandPalette.tsx`](components/layout/CommandPalette.tsx) |

### Candidate-to-Hiring Verification Pipeline

```mermaid
flowchart TD
    A["1. Sign In or Launch Demo\n(STUDENT / EMPLOYER Workspace)"] --> B["2. Global Search (Cmd/Ctrl+K)\n& Track Selection"]
    B --> C["3. Study in Native Language\n(EN · OM · AM · SW Preserving Syntax)"]
    C --> D["4. Pass Browser Unit Assertions\n(Live JS Sandbox + Stdout)"]
    D --> E["5. Complete 15m Assessment\n(Weighted Score Check >= 70%)"]
    E -->|Passed| F["6. Mint Verification Hash\n(Public /verify/[id] + Seal)"]
    E -->|Below 70%| C
    F --> G["7. Auto-Boost Job Skill Match %\n(& Attach to One-Click Apply)"]
```

---

## 🔌 REST API Endpoint Reference

All server handlers reside under `app/api/` using Next.js 16 async `params` contracts and deterministic HTTP status codes:

| Endpoint | Methods | Access Guard | Request / Query Contract | Response & Fallback Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `/api/health` | `GET` | Public | — | Reports `"operational"` status, latency (`latencyMs`), database status, AI mode, and auth config. |
| `/api/auth/[...nextauth]` | `GET`, `POST` | Public | Credentials or Google OAuth | Issues JWT session populated with `user.id` and `user.role`. |
| `/api/auth/register` | `POST` | Public | `{ name?, email, password, role? }` | Normalizes email, checks regex + min 8-char password, hashes (`bcryptjs` 12 rounds); returns `201`/`400`/`409`/`503`. |
| `/api/courses` | `GET`, `POST` | Public `GET` | `{ title, description?, language? }` | Returns Prisma courses + ordered lessons; gracefully falls back to `mockCourses` if DB offline. |
| `/api/courses/[courseId]` | `GET` | Public | Path param `courseId` | Returns course track & lessons from DB or `mockCourses` (`404` when absent). |
| `/api/courses/[courseId]/lessons/[lessonId]` | `GET` | Public | Path params `courseId`, `lessonId` | Returns lesson syllabus & translations from DB or `mockCourses`. |
| `/api/assessments` | `GET` | Public | — | Lists domain assessments & ordered questions with mock fallback. |
| `/api/assessments/[assessmentId]/submit` | `POST` | `Session` (`401`) | `{ answers: Record<string, string> }` | Recomputes score strictly server-side, writes `AssessmentResult`, and issues `Certificate` on pass. |
| `/api/certificates/[verificationId]` | `GET` | Public | Path param `verificationId` | Validates credential against Prisma & `mockCertificates` (`200` `{ valid: true, ... }` or `404`). |
| `/api/jobs` | `GET`, `POST` | `POST`: `EMPLOYER` (`401`) | Job payload (`title`, `location`, `type`, `requiredSkills[]`) | Returns active DB or `mockJobs` list (`GET`); creates persistent requisition (`POST`). |
| `/api/jobs/[jobId]/apply` | `POST` | `Session` (`401`) | `{ coverLetter? }` | Guards duplicate applications (`400 Already applied`) and stores `JobApplication` (`201`). |
| `/api/match-jobs` | `GET` | Public (`?skills=`) / `Session` (`401`) | Query `?skills=React,TypeScript` | Computes percentage overlap across `mockJobs` (with `?skills=`) or authenticated Prisma profile, sorted descending. |
| `/api/translate` | `POST` | Public | `{ text, targetLang }` | Rejects empty / `> 4000` char text; translates via OpenAI `gpt-4o-mini` or curated technical glossary fallback. |
| `/api/career-coach` | `POST` | Public | `{ message, mode? }` | Advises across `roadmap`, `interview`, and `general` salary benchmarks (`<= 2000` chars). |
| `/api/user/profile` | `GET`, `PUT` | `Session` (`401`) | Student profile payload | Reads or updates authenticated `User` and `StudentProfile`. |

<details>
<summary><strong>Inspect Verified Sample API Requests & Responses (Health, Credential Audit &amp; Dynamic Match)</strong></summary>

```bash
# 1. Runtime & Subsystem Health
curl http://localhost:3000/api/health
```
```json
{
  "service": "SkillBridge Platform",
  "version": "2.0.0",
  "status": "operational",
  "latencyMs": 1,
  "subsystems": {
    "database": "fallback-mock",
    "aiEngine": "openai-live",
    "auth": "jwt-configured"
  }
}
```

```bash
# 2. Public Credential Audit
curl http://localhost:3000/api/certificates/ver_abc123
```
```json
{
  "valid": true,
  "verificationId": "ver_abc123",
  "name": "Kenenisa Beyan",
  "skill": "React Fundamentals Assessment",
  "score": 85,
  "issuedAt": "2026-05-15",
  "source": "registry"
}
```

```bash
# 3. Stateless Dynamic Job Skill Match
curl "http://localhost:3000/api/match-jobs?skills=Python,Pandas,SQL"
```
Returns sorted positions prioritizing matching stacks first (e.g., `Data Analyst — DataSolve Analytics` at `matchScore: 100` with `matchedSkills: ["Python", "Pandas", "SQL"]`).

</details>

---

## 🗄️ Relational Data Schema (`prisma/schema.prisma`)

SkillBridge models **14 relational entities** and **4 enums** over **PostgreSQL (Supabase)** via Prisma 7 (`@prisma/adapter-pg` + `pg`):

*   **Identity & Access**: `User` (`Role`: `STUDENT`, `EMPLOYER`, `ADMIN`), `StudentProfile`, `EmployerProfile`, `Portfolio`
*   **Multilingual Learning**: `Course`, `Lesson`, `LessonTranslation`, `EnrolledCourse`
*   **Proctored Evaluations**: `Assessment`, `Question` (`QuestionType`: `MULTIPLE_CHOICE`, `TRUE_FALSE`, `TEXT`), `AssessmentResult`, `Certificate` (`verificationId` `@unique`)
*   **Hiring Pipeline**: `Job` (`JobType`: `FULL_TIME`, `PART_TIME`, `CONTRACT`, `REMOTE`), `JobApplication` (`ApplicationStatus`: `PENDING`, `REVIEWED`, `SHORTLISTED`, `REJECTED`, `HIRED`)

---

## 🛡️ Non-Functional Architecture

### 1. Performance & Low-Bandwidth Craft (`NFR-PERF`)
*   **Next.js 16 Turbopack Compilation**: Server Components (`app/about`, `app/courses/[courseId]`, `app/jobs/[jobId]`, `app/portfolio/[username]`, `app/blog/*`) stream pre-rendered HTML (`34/34` static/dynamic pages built cleanly in `~8s`).
*   **Zero-Image Surface Depth**: Radial illuminations (`.sb-page-glow`), dot/line grid overlays (`.bg-tech-grid`, `.bg-tech-dots`), layered navy gradients, and specular top borders render via pure CSS without heavy raster assets.
*   **Dual Self-Hosted Typography**: `Inter` (`--font-inter`) and `JetBrains Mono` (`--font-mono`) load at compile time through `next/font/google` in `app/layout.tsx` (`display: "swap"`) with `tabular-nums` alignment across telemetry and scoreboards.

### 2. Security, Validation & Request Tracing (`NFR-SEC`)
*   **Hardened HTTP Headers & Middleware Proxy**: [`next.config.ts`](next.config.ts) disables `X-Powered-By` and sets `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, and strict `Permissions-Policy`. [`proxy.ts`](proxy.ts) injects unique `X-SkillBridge-Request-Id` correlation headers on requests.
*   **Password Hashing & RBAC Guards**: Password registration normalizes emails and hashes via `bcryptjs` (`12` rounds). Protected write/profile APIs enforce session authentication (`401`) and `EMPLOYER` role authorization.
*   **Server-Authoritative Scoring & Bounds**: Assessment submission (`submit/route.ts`) computes final percentages strictly server-side; `/api/translate` bounds text payloads (`<= 4000` chars).

### 3. Resilience, Accessibility & Motion Safety (`NFR-REL` / `NFR-A11Y`)
*   **Offline & Zero-DB Continuity**: Public routes and interactive labs fall back cleanly to typed mock datasets and [`hooks/useLocalStorage.ts`](hooks/useLocalStorage.ts) (`useSyncExternalStore` with stable SSR snapshot) so every user journey stays runnable offline or without PostgreSQL keys.
*   **Mobile Overflow Guard & Keyboard Navigation**: `html, body { overflow-x: clip }` ensures zero horizontal scrolling down to `390x844` mobile viewports; `⌘K` opens keyboard-navigable `CommandPalette`; dedicated error boundaries ([`app/error.tsx`](app/error.tsx), [`app/not-found.tsx`](app/not-found.tsx)) isolate unexpected routes.
*   **Reduced Motion & Clean Print Media**: `@media (prefers-reduced-motion: reduce)` in `app/globals.css` collapses motion transitions automatically; `@media print` in `/resume-builder` converts the Soft Mist `#F1F4F9` sheet to pure white `#FFFFFF` ink-ready output.

---

## 🎨 Visual Brand & Surface System

SkillBridge enforces a disciplined **Dark Midnight Navy** token hierarchy built inside Tailwind CSS v4 `@layer base` and `@layer components` ([`app/globals.css`](app/globals.css)) so utility overrides (`hidden`, `grid`, `grid-cols-*`, `px-*`) always preserve cascade precedence:

| Token | Preview | Hex Value | Visual & Contrast Function |
| :--- | :---: | :--- | :--- |
| **Midnight Navy** | ![#151B30](https://img.shields.io/badge/-%20-151B30?style=flat-square) | `#151B30` | **Primary Canvas** — Global body floor (`60%` surface budget) |
| **Elevated Slate** | ![#161D33](https://img.shields.io/badge/-%20-161D33?style=flat-square) | `#161D33` – `#1C2543` | **Workbenches & Cards** — `.sb-workbench`, `.sb-card`, `.sb-panel` gradient surfaces |
| **Obsidian Well** | ![#0E1325](https://img.shields.io/badge/-%20-0E1325?style=flat-square) | `#0E1325` | **Recessed Wells & Editors** — `.sb-well`, `.sb-segment-bar`, `.sb-input`, code sandboxes |
| **Slate Blue** | ![#3B4D7A](https://img.shields.io/badge/-%20-3B4D7A?style=flat-square) | `#3B4D7A` | **Structural Hairline Borders** — Crisp seam dividers (`0.28–0.56` alpha) |
| **Soft Mist** | ![#F1F4F9](https://img.shields.io/badge/-%20-F1F4F9?style=flat-square) | `#F1F4F9` | **Body Copy & ATS Sheet** — Secondary prose on dark (`#151B30` ink on CV sheet) |
| **Electric Amber** | ![#F59E0B](https://img.shields.io/badge/-%20-F59E0B?style=flat-square) | `#F59E0B` | **Primary Conversion CTA** — `.btn-amber-cta`, pass thresholds (`#151B30` ink) |
| **Vibrant Cyan** | ![#0EA5E9](https://img.shields.io/badge/-%20-0EA5E9?style=flat-square) | `#0EA5E9` | **Interactive Focus & Identity** — Active pills, links, verification badges (`#151B30` ink) |
| **Pure White** | ![#FFFFFF](https://img.shields.io/badge/-%20-FFFFFF?style=flat-square) | `#FFFFFF` | **Display Headings** — `<h1>`–`<h3>` titles, key KPI values |

<details>
<summary><strong>Surface Layering & CSS Elevation Diagram (<code>app/globals.css</code>)</strong></summary>

```
┌────────────────────────────────────────────────────────────────────────┐  ◄── Top Specular Hairline (9–11% white bevel)
│  ✦ .sb-workbench / .sb-card / .sb-page-glow      [Verified Pill]       │
│                                                                        │
│  Layered Elevation Gradient:                                           │
│  #1C2543 / #19213C ──► #141A31 / #13192F                               │
│                                                                        │
│  ┌──────────────────────────────────────────────────────────────────┐  │  ◄── .sb-well (#0E1325 + inset shadow)
│  │ >_ Inset IDE Gutter / Segment Bar / Spec Strip                   │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                                                        │
│  [ ⚡ Primary Action (.btn-amber-cta) ]   [ Secondary (.btn-cyan-outline) ]
└────────────────────────────────────────────────────────────────────────┘  ◄── Hover Cyan Edge Glow (rgba 0.64 border)
```

</details>

---

## 📂 Project Structure & Route Directory

```text
edot-bridge/
├── app/
│   ├── (auth)/                  # login/ & register/ illuminated portals + Candidate/Employer Demo buttons
│   ├── (dashboard)/             # dashboard/, my-courses/, my-certificates/, my-portfolio/, job-applications/
│   ├── api/                     # 15 Next.js Route Handlers (Auth, Courses, Assessments, Verify, Jobs, Match, AI, Health)
│   ├── api-docs/                # Interactive REST Explorer & live endpoint response inspector
│   ├── assessments/             # 4 domain exams & [assessmentId] timed quiz runner + breakdown
│   ├── blog/                    # Engineering Journal index & [slug] long-form article view
│   ├── career-coach/            # AI Career Studio (Roadmap, Mock Interviewer, Salary Benchmarks + starter cards)
│   ├── contact/                 # Enterprise hiring partnership dispatch form
│   ├── courses/                 # Track catalog, [courseId] syllabus, learn/[lessonId] runnable JS sandbox IDE
│   ├── employer/dashboard/      # Recruiter console (Audit verification hashes, publish roles, inspect talent)
│   ├── forum/                   # Peer Engineering Forum with monospace inline code pills & nested replies
│   ├── jobs/                    # Filterable Job Marketplace & [jobId] personal skill readiness breakdown
│   ├── leaderboard/             # Verified Contributors merit & consistency ledger
│   ├── learning-paths/          # 3 structured career roadmaps linking modules to target exams
│   ├── portfolio/[username]/    # Shareable public candidate portfolio dossier
│   ├── resume-builder/          # Live ATS Resume Studio (#F1F4F9 preview / #FFFFFF print PDF)
│   ├── verify/                  # Employer audit portal & [verificationId] public lookup view
│   ├── error.tsx & not-found.tsx# Branded error & 404 isolation boundaries
│   ├── globals.css              # Design tokens, @layer base/components primitives, reduced-motion accessibility
│   ├── layout.tsx               # Root layout with Inter + JetBrains Mono fonts, AuthProvider, Header, Footer
│   └── page.tsx                 # Flagship Landing Page (Interactive Hero Workbench, Studio Hub, Pipeline, FAQ)
├── components/                  # UI primitives (PageHeader, Breadcrumbs, Icons), Studio, Quiz, Job, Course modules
├── hooks/useLocalStorage.ts     # SSR-safe useSyncExternalStore persistence across tabs
├── lib/                         # Prisma singleton, NextAuth config, OpenAI client, skill-match.ts, language-context
├── prisma/                      # schema.prisma (14 models, 4 enums) & seed.ts
├── proxy.ts                     # Next.js 16 Proxy attaching X-SkillBridge-Request-Id headers
├── tests/                       # Node test runner validating coding labs, exams, and Skill Match math
└── types/                       # Shared domain contracts & next-auth module augmentation
```

---

## 🚀 Quickstart & Development Guide

### 📋 Prerequisites
*   **Node.js** `v20.0.0+` and **npm**

### 1. Clone & Install
```bash
git clone https://github.com/kenenisabeyan/edot-bridge.git
cd edot-bridge
npm install
```

### 2. Configure Optional Environment Variables (`.env.local`)
SkillBridge boots cleanly in **zero-database demo mode** with all courses, coding labs, exams, dynamic job matching, and credential checks working immediately. Add keys below to enable live PostgreSQL persistence, Google SSO, or OpenAI neural completions:

```env
# PostgreSQL / Supabase
DATABASE_URL="postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres"

# NextAuth & OAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="[YOUR-SECURE-SECRET]"
GOOGLE_CLIENT_ID="[OPTIONAL]"
GOOGLE_CLIENT_SECRET="[OPTIONAL]"

# OpenAI Integration (Optional — uses deterministic curated fallbacks if unset)
OPENAI_API_KEY="sk-[OPTIONAL]"
```

### 3. Database Setup (When Connected to PostgreSQL)
```bash
npm run db:generate
npx prisma db push
npx prisma db seed
```

### 4. Validate & Launch Locally
```bash
npx tsc --noEmit
npm run lint
npm test
npm run build
npm run dev
```

Visit **[http://localhost:3000](http://localhost:3000)** (or jump directly into **[Demo Login](http://localhost:3000/login)** with 1-click **Candidate Demo** and **Employer Demo** accounts).

---

## 📜 NPM Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | Starts Next.js 16 Turbopack dev server on `http://localhost:3000` |
| `npm run build` | Compiles TypeScript and generates production bundle across all `34` App Router routes |
| `npm run start` | Serves the production build |
| `npm run lint` | Runs ESLint 9 checks across TypeScript and React 19 rules |
| `npm test` | Executes native Node domain tests verifying coding lab solutions, exams, and Skill Match logic |
| `npm run db:generate` | Generates Prisma 7 Client types from `prisma/schema.prisma` |
| `npm run db:migrate` | Runs Prisma schema migrations |
| `npm run db:studio` | Opens Prisma Studio visual database viewer |

---

## 👨‍💻 Author & Leadership

<div align="center">

### **Kenenisa Beyan**
*Founder, Chief Architect & Product Engineer*

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Profile-0EA5E9?style=for-the-badge&labelColor=151B30&logo=linkedin&logoColor=0EA5E9)](https://linkedin.com)
[![GitHub](https://img.shields.io/badge/GitHub-kenenisabeyan-F1F4F9?style=for-the-badge&labelColor=151B30&logo=github&logoColor=F1F4F9)](https://github.com/kenenisabeyan)
[![Email](https://img.shields.io/badge/Contact-hello%40skillbridge.dev-F59E0B?style=for-the-badge&labelColor=151B30&logo=gmail&logoColor=F59E0B)](mailto:hello@skillbridge.dev)

> *"SkillBridge was built to prove that talent is universal when language barriers and credential trust deficits are removed by clean engineering."*

---

Copyright © 2026 **SkillBridge Inc.** Built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, and Prisma 7.

</div>
