"use client";

import * as React from "react";
import { SessionProvider } from "next-auth/react";
import { LanguageProvider } from "@/lib/language-context";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <LanguageProvider>{children}</LanguageProvider>
    </SessionProvider>
  );
}
