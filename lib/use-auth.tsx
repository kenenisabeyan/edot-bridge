"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

export interface DemoWorkspaceUser {
  id: string;
  name: string;
  email: string;
  role: "STUDENT" | "EMPLOYER";
}

const DEMO_USERS: Record<"STUDENT" | "EMPLOYER", DemoWorkspaceUser> = {
  STUDENT: {
    id: "demo-student-1",
    name: "Abebe Bikila",
    email: "abebe@skillbridge.dev",
    role: "STUDENT",
  },
  EMPLOYER: {
    id: "demo-employer-1",
    name: "TechCorp Ethiopia",
    email: "hiring@techcorp.et",
    role: "EMPLOYER",
  },
};

export function useAuth() {
  const { data: session, status } = useSession();
  const [demoUser, setDemoUser] = useLocalStorage<DemoWorkspaceUser | null>(
    "skillbridge_demo_user",
    null
  );

  const login = async (email: string, password: string) => {
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    return result;
  };

  const loginWithGoogle = async () => {
    await signIn("google", { callbackUrl: "/dashboard" });
  };

  const loginDemo = (role: "STUDENT" | "EMPLOYER") => {
    setDemoUser(DEMO_USERS[role]);
    if (role === "STUDENT" && typeof window !== "undefined") {
      try {
        if (!window.localStorage.getItem("skillbridge_portfolio_draft")) {
          window.localStorage.setItem(
            "skillbridge_portfolio_draft",
            JSON.stringify({
              bio: "Full-stack React & TypeScript engineer building multilingual interfaces across Addis Ababa and remote engineering teams.",
              skills: "React, TypeScript, Tailwind",
              projects:
                "SkillBridge Multilingual Module Localization — Interactive code playground and glossary preservation pipeline.",
            })
          );
          window.dispatchEvent(new Event("skillbridge-storage"));
        }
      } catch {
        // Ignore storage errors
      }
    }
  };

  const logout = async () => {
    setDemoUser(null);
    if (status === "authenticated") {
      await signOut({ callbackUrl: "/" });
    }
  };

  const activeUser = session?.user ?? demoUser;

  return {
    user: activeUser,
    session,
    isDemoSession: !session?.user && Boolean(demoUser),
    isLoading: status === "loading",
    isAuthenticated: status === "authenticated" || Boolean(demoUser),
    login,
    loginWithGoogle,
    loginDemo,
    logout,
  };
}
