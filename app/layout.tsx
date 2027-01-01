import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-provider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#151B30",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: {
    default: "SkillBridge – Learn in your language. Certify real skill. Get hired directly.",
    template: "%s | SkillBridge",
  },
  description:
    "Interactive multilingual software engineering courses (Afaan Oromoo, Amharic, Kiswahili, English), browser JS coding sandboxes, timed assessments, verifiable credentials, and dynamic job skill matching.",
  keywords: [
    "online learning",
    "coding labs",
    "verified certificates",
    "Afaan Oromoo",
    "Amharic",
    "Kiswahili",
    "Ethiopia tech jobs",
    "SkillBridge",
  ],
  openGraph: {
    title: "SkillBridge – Multilingual Engineering & Credential Infrastructure",
    description:
      "Learn TypeScript, React, Python, and JavaScript in your native language with verifiable credentials and direct job matching.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SkillBridge – Learn, Certify, Get Hired",
    description:
      "Native-language software tracks, browser code tests, timed exams, and verified hiring pipelines.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body
        style={{
          fontFamily: "var(--font-inter, 'Inter', system-ui, sans-serif)",
          backgroundColor: "#151B30",
          color: "#F1F4F9",
        }}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-lg focus:bg-[#0EA5E9] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#151B30] focus:shadow-lg"
        >
          Skip to main content
        </a>
        <AuthProvider>
          <Header />
          <main id="main-content" tabIndex={-1} className="min-h-screen outline-none">
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
