"use client";

import { createContext, useContext } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

export type AppLanguage = "en" | "om" | "am" | "sw";

interface UiCopy {
  nav: {
    courses: string;
    jobs: string;
    assessments: string;
    roadmaps: string;
    verify: string;
    coach: string;
    signIn: string;
    startFree: string;
    workspace: string;
  };
  hero: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    titleEnd: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  lesson: {
    conceptsTitle: string;
    playgroundTitle: string;
    runTests: string;
    markComplete: string;
    completed: string;
  };
}

const UI_DICTIONARIES: Record<AppLanguage, UiCopy> = {
  en: {
    nav: {
      courses: "Courses",
      jobs: "Jobs",
      assessments: "Assessments",
      roadmaps: "Roadmaps",
      verify: "Verify",
      coach: "AI Coach",
      signIn: "Sign in",
      startFree: "Start Free",
      workspace: "Workspace",
    },
    hero: {
      badge: "SkillBridge 2.0 • Multilingual Learning & Credential Infrastructure",
      titleStart: "Learn in your language. ",
      titleHighlight: "Certify real skill. ",
      titleEnd: "Get hired directly.",
      subtitle:
        "Interactive software engineering curricula translated into Afaan Oromoo, Amharic, Kiswahili, and English, backed by timed proctored assessments and verifiable public credentials.",
      primaryCta: "Start Learning Free",
      secondaryCta: "Verify a Credential",
    },
    lesson: {
      conceptsTitle: "Core Engineering Brief",
      playgroundTitle: "Interactive Browser Lab",
      runTests: "Run & Verify Tests",
      markComplete: "Mark Complete",
      completed: "Completed",
    },
  },
  om: {
    nav: {
      courses: "Barnoota",
      jobs: "Hojii",
      assessments: "Qormaata",
      roadmaps: "Daandii",
      verify: "Mirkaneessi",
      coach: "Gorsaa AI",
      signIn: "Seeni",
      startFree: "Bilisaan Eegali",
      workspace: "Bakka Hojii",
    },
    hero: {
      badge: "SkillBridge 2.0 • Barnoota Afaan Hedduu fi Ragaa Mirkanaa'e",
      titleStart: "Afaan keetiin baradhu. ",
      titleHighlight: "Dandeettii mirkaneessi. ",
      titleEnd: "Hojii kallattiin argadhu.",
      subtitle:
        "Barnoota injinariingii sooftiweerii gara Afaan Oromoo, Amaariffaa, Kiswaahilii fi Ingiliffaatti hiikaman, qormaata dandeettii fi ragaa hojjechiistotni mirkaneessaniin deeggarame.",
      primaryCta: "Bilisaan Barnoota Eegali",
      secondaryCta: "Ragaa Mirkaneessi",
    },
    lesson: {
      conceptsTitle: "Ibsa Injinariingii Ijoo",
      playgroundTitle: "Laaboraatoorii Koodii Biraawuzarii",
      runTests: "Koodii Mirkaneessi",
      markComplete: "Xumuraatti Galmeessi",
      completed: "Xumurameera",
    },
  },
  am: {
    nav: {
      courses: "ኮርሶች",
      jobs: "ስራዎች",
      assessments: "ፈተናዎች",
      roadmaps: "መንገዶች",
      verify: "ማረጋገጫ",
      coach: "AI አማካሪ",
      signIn: "ግባ",
      startFree: "በነጻ ጀምር",
      workspace: "የስራ ቦታ",
    },
    hero: {
      badge: "SkillBridge 2.0 • ባለብዙ ቋንቋ የቴክኖሎጂ ትምህርትና ማረጋገጫ",
      titleStart: "በራስዎ ቋንቋ ይማሩ። ",
      titleHighlight: "ክህሎትዎን ያረጋግጡ። ",
      titleEnd: "በቀጥታ ይቀጠሩ።",
      subtitle:
        "ወደ አማርኛ፣ አፋን ኦሮሞ፣ ኪስዋሂሊ እና እንግሊዝኛ የተተረጎሙ የተግባር የሶፍትዌር ምህንድስና ትምህርቶች በተግባራዊ የኮድ ላብ እና በሚረጋገጥ የብቃት ማረጋገጫ።",
      primaryCta: "በነጻ መማር ጀምር",
      secondaryCta: "ሰርተፊኬት አረጋግጥ",
    },
    lesson: {
      conceptsTitle: "ዋና የምህንድስና ማብራሪያ",
      playgroundTitle: "በይነተገናኝ የኮድ መለማመጃ",
      runTests: "ኮዱን ፈትሽ እና አረጋግጥ",
      markComplete: "እንደተጠናቀቀ ምልክት አድርግ",
      completed: "ተጠናቅቋል",
    },
  },
  sw: {
    nav: {
      courses: "Kozi",
      jobs: "Kazi",
      assessments: "Mitihani",
      roadmaps: "Miongozo",
      verify: "Thibitisha",
      coach: "Kocha AI",
      signIn: "Ingia",
      startFree: "Anza Bure",
      workspace: "Kazi Yangu",
    },
    hero: {
      badge: "SkillBridge 2.0 • Jukwaa la Lugha Nyingi na Vyeti Vilivyothibitishwa",
      titleStart: "Jifunze kwa lugha yako. ",
      titleHighlight: "Thibitisha ujuzi halisi. ",
      titleEnd: "Ajiriwa moja kwa moja.",
      subtitle:
        "Mitaala ya uhandisi wa programu iliyotafsiriwa katika Kiswahili, Afaan Oromoo, Kiamhari, na Kiingereza ikiambatana na majaribio ya muda na vyeti vinavyothibitishwa.",
      primaryCta: "Anza Kujifunza Bure",
      secondaryCta: "Thibitisha Cheti",
    },
    lesson: {
      conceptsTitle: "Maelezo ya Msingi",
      playgroundTitle: "Maabara ya Msimbo",
      runTests: "Endesha na Thibitisha",
      markComplete: "Weka Imekamilika",
      completed: "Imekamilika",
    },
  },
};

export const LANGUAGE_LABELS: Record<AppLanguage, string> = {
  en: "English",
  om: "Oromoo",
  am: "አማርኛ",
  sw: "Kiswahili",
};

interface LanguageContextValue {
  lang: AppLanguage;
  setLang: (lang: AppLanguage) => void;
  cycleLang: () => void;
  ui: UiCopy;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  cycleLang: () => {},
  ui: UI_DICTIONARIES.en,
});

const CYCLE_ORDER: AppLanguage[] = ["en", "om", "am", "sw"];

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useLocalStorage<AppLanguage>("skillbridge_ui_lang", "en");

  const activeLang: AppLanguage =
    lang === "om" || lang === "am" || lang === "sw" ? lang : "en";

  const cycleLang = () => {
    const idx = CYCLE_ORDER.indexOf(activeLang);
    const next = CYCLE_ORDER[(idx + 1) % CYCLE_ORDER.length];
    setLang(next);
  };

  return (
    <LanguageContext.Provider
      value={{
        lang: activeLang,
        setLang,
        cycleLang,
        ui: UI_DICTIONARIES[activeLang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
