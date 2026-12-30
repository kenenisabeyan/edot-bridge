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

      <header className="luxury-box mt-6 p-7 sm:p-9">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-md bg-[#0EA5E9] px-2.5 py-1 font-semibold text-[#151B30]">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1 text-[#F1F4F9]/70">
            <IconClock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
          <span className="text-[#F1F4F9]/60">
            {post.publishedAt} · {post.author}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#F1F4F9]/85">{post.excerpt}</p>
      </header>

      <div className="luxury-box mt-6 space-y-6 p-7 sm:p-9">
        {post.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-xl font-semibold text-white">{section.heading}</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#F1F4F9]/85 sm:text-base">
              {section.body}
            </p>
          </section>
        ))}
      </div>
    </article>
  );
}
