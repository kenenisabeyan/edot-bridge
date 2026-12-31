import Link from "next/link";
import { blogPosts } from "@/lib/mock-data/blog";
import { PageHeader } from "@/components/ui/PageHeader";
import { IconArrowRight, IconBookOpen, IconClock } from "@/components/ui/Icons";

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        kicker="Engineering Journal"
        kickerIcon={<IconBookOpen className="h-3.5 w-3.5" />}
        title="Curriculum Design &amp; Hiring Insights"
        subtitle="Architectural notes on multilingual software education, skill verification registries, and production Next.js engineering standards."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {blogPosts.map((post, idx) => (
          <article key={post.slug} className="sb-card group flex h-full flex-col overflow-hidden p-0">
            <div className="h-1 w-full bg-gradient-to-r from-[#0EA5E9]/70 via-[#0EA5E9]/25 to-transparent transition-opacity group-hover:from-[#F59E0B]" />
            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2 border-b border-[#3B4D7A]/26 pb-3.5 text-[11px]">
                <span className="truncate font-mono font-semibold text-[#0EA5E9]">
                  {String(idx + 1).padStart(2, "0")} · {post.category}
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[#F1F4F9]/60">
                  <IconClock className="h-3.5 w-3.5 shrink-0" />
                  {post.readTime}
                </span>
              </div>

              <h2 className="sb-card-title mt-4 text-lg leading-snug transition-colors group-hover:text-[#0EA5E9]">
                {post.title}
              </h2>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#F1F4F9]/78">
                {post.excerpt}
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-[#3B4D7A]/26 pt-4">
                <span className="font-mono text-xs text-[#F1F4F9]/55">{post.publishedAt}</span>
                <Link href={`/blog/${post.slug}`} className="btn-cyan-outline h-8 px-3.5 text-xs">
                  Read Article
                  <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
