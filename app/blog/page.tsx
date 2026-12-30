import Link from "next/link";
import { blogPosts } from "@/lib/mock-data/blog";
import { IconArrowRight, IconBookOpen, IconClock } from "@/components/ui/Icons";

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="luxury-box mb-10 p-8 sm:p-10">
        <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-[#3B4D7A] bg-[#151B30] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
          <IconBookOpen className="h-3.5 w-3.5" />
          Engineering Journal
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Curriculum Design &amp; Hiring Insights
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#F1F4F9]/80">
          Architectural notes on multilingual software education, skill verification registries, and
          production Next.js engineering standards.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {blogPosts.map((post) => (
          <article key={post.slug} className="luxury-box flex h-full flex-col p-6 sm:p-7">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="rounded-md border border-[#3B4D7A] bg-[#151B30] px-2.5 py-1 font-semibold text-[#0EA5E9]">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1 text-[#F1F4F9]/65">
                <IconClock className="h-3.5 w-3.5" />
                {post.readTime}
              </span>
            </div>

            <h2 className="mt-4 text-xl font-semibold leading-snug text-white">{post.title}</h2>
            <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#F1F4F9]/75">
              {post.excerpt}
            </p>

            <div className="mt-6 flex items-center justify-between border-t border-[#3B4D7A]/60 pt-4">
              <span className="text-xs text-[#F1F4F9]/60">{post.publishedAt}</span>
              <Link
                href={`/blog/${post.slug}`}
                className="btn-cyan-outline inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold"
              >
                Read Article
                <IconArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
