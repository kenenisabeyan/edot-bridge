import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  const start = Date.now();
  let dbStatus: "connected" | "fallback-mock" = "fallback-mock";

  if (process.env.DATABASE_URL && !process.env.DATABASE_URL.includes("placeholder")) {
    try {
      await prisma.$queryRaw`SELECT 1`;
      dbStatus = "connected";
    } catch {
      dbStatus = "fallback-mock";
    }
  }

  const aiKey = process.env.OPENAI_API_KEY || "";
  const aiStatus =
    aiKey && aiKey !== "placeholder-key-for-build" ? "openai-live" : "curated-fallback";

  return NextResponse.json({
    service: "SkillBridge Platform",
    version: "2.0.0",
    status: "operational",
    timestamp: new Date().toISOString(),
    latencyMs: Date.now() - start,
    subsystems: {
      database: dbStatus,
      aiEngine: aiStatus,
      auth: process.env.NEXTAUTH_SECRET ? "jwt-configured" : "dev-secret",
    },
  });
}
