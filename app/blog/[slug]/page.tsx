import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/mock-data/blog";
import { IconArrowLeft, IconClock } from "@/components/ui/Icons";

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#0EA5E9] transition-colors hover:text-white"
      >
        <IconArrowLeft className="h-4 w-4" />
        Back to Journal
      </Link>

      <header className="mt-6 border-b border-[#3B4D7A]/24 pb-8">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded bg-[#0EA5E9] px-2.5 py-0.5 font-semibold text-[#151B30]">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1 text-[#F1F4F9]/65">
            <IconClock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
          <span className="text-[#F1F4F9]/55">
            {post.publishedAt} · {post.author}
          </span>
        </div>

        <h1 className="sb-page-title mt-4">{post.title}</h1>
        <p className="sb-lead mt-3">{post.excerpt}</p>
      </header>

      <div className="mt-8 space-y-8">
        {post.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="sb-section-title text-xl">{section.heading}</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#F1F4F9]/82 sm:text-base">
              {section.body}
            </p>
          </section>
        ))}
      </div>
    </article>
  );
}
