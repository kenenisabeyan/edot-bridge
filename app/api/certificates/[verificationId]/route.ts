import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { mockCertificates } from "@/lib/mock-data/certificates";
import { mockUsers } from "@/lib/mock-data/users";
import { mockAssessments } from "@/lib/mock-data/assessments";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ verificationId: string }> }
) {
  const { verificationId } = await params;

  try {
    const cert = await prisma.certificate.findUnique({
      where: { verificationId },
      include: { user: true, assessment: true },
    });

    if (cert) {
      const latestResult = await prisma.assessmentResult.findFirst({
        where: { userId: cert.userId, assessmentId: cert.assessmentId },
        orderBy: { completedAt: "desc" },
      });

      return NextResponse.json({
        valid: true,
        verificationId: cert.verificationId,
        name: cert.user.name || "Verified Learner",
        skill: cert.assessment.title,
        score: latestResult?.score ?? cert.assessment.passingScore,
        issuedAt: cert.issuedAt,
        source: "database",
      });
    }
  } catch (err) {
    console.warn("[/api/certificates] DB lookup unavailable, checking mock registry:", err);
  }

  const mockCert = mockCertificates.find((c) => c.verificationId === verificationId);
  if (!mockCert) {
    return NextResponse.json({ valid: false, error: "Certificate not found" }, { status: 404 });
  }

  const user = mockUsers.find((u) => u.id === mockCert.userId);
  const assessment = mockAssessments.find((a) => a.id === mockCert.assessmentId);

  return NextResponse.json({
    valid: true,
    verificationId: mockCert.verificationId,
    name: user?.name || "Verified Learner",
    skill: assessment?.title || `${mockCert.skillName} Certified`,
    score: mockCert.score,
    issuedAt: mockCert.issuedAt,
    source: "registry",
  });
}
