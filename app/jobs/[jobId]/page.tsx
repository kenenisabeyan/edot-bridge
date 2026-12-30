import { mockJobs } from "@/lib/mock-data/jobs";
import { JobDetailView } from "@/components/jobs/JobDetailView";

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ jobId: string }>;
}) {
  const { jobId } = await params;
  const initialJob = mockJobs.find((j) => j.id === jobId) || null;

  return <JobDetailView jobId={jobId} initialJob={initialJob} />;
}
