import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/mock-data/blog";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { IconClock } from "@/components/ui/Icons";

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
      <Breadcrumbs
        items={[
          { label: "Blog", href: "/blog" },
          { label: post.category },
        ]}
      />

      <header className="sb-page-glow mt-6 rounded-2xl border border-[#3B4D7A]/34 bg-[#141A30]/80 p-6 shadow-[inset_0_1px_0_rgba(241,244,249,0.08)] sm:p-8">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-md bg-[#0EA5E9] px-2.5 py-0.5 font-mono font-bold text-[#151B30]">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1 text-[#F1F4F9]/68">
            <IconClock className="h-3.5 w-3.5 text-[#0EA5E9]" />
            {post.readTime}
          </span>
          <span className="font-mono text-[#F1F4F9]/58">
            {post.publishedAt} · {post.author}
          </span>
        </div>

        <h1 className="sb-page-title mt-4">{post.title}</h1>
        <p className="sb-lead mt-3">{post.excerpt}</p>
      </header>

      <div className="sb-workbench mt-6 divide-y divide-[#3B4D7A]/26">
        {post.sections.map((section, idx) => (
          <section key={section.heading} className="p-6 sm:p-8">
            <div className="mb-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0EA5E9]">
              Section {String(idx + 1).padStart(2, "0")}
            </div>
            <h2 className="sb-section-title text-xl">{section.heading}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#F1F4F9]/84 sm:text-base">
              {section.body}
            </p>
          </section>
        ))}
      </div>
    </article>
  );
}
