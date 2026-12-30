"use client";

import { useRef, useState } from "react";
import {
  IconCheck,
  IconMessageSquare,
  IconPlus,
  IconSearch,
  IconSend,
  IconTrendingUp,
  IconX,
} from "@/components/ui/Icons";

interface ForumReply {
  id: string;
  author: string;
  body: string;
  timestamp: string;
}

interface ForumTopic {
  id: string;
  title: string;
  author: string;
  category: "React & Next.js" | "Python & Data" | "Career & Hiring" | "Localization";
  summary: string;
  upvotes: number;
  replies: ForumReply[];
  createdAt: string;
}

const INITIAL_TOPICS: ForumTopic[] = [
  {
    id: "t1",
    title: "Best patterns for managing Next.js 16 async route params in modular dashboards",
    author: "abebe-dev",
    category: "React & Next.js",
    summary:
      "When splitting Client Components from async Server pages in Next.js 16, how are teams structuring `await params` vs React `use(params)` cleanly?",
    upvotes: 24,
    createdAt: "2h ago",
    replies: [
      {
        id: "r1",
        author: "hanna-ui",
        body: "Keep dynamic pages as async Server Components whenever SEO or DB access matters, and pass plain resolved props down to focused Client Leaves.",
        timestamp: "1h ago",
      },
    ],
  },
  {
    id: "t2",
    title: "Glossary feedback: Standardizing React hooks terminology in Afaan Oromoo & Amharic",
    author: "sara-data",
    category: "Localization",
    summary:
      "Should keywords like `useState`, `props`, and `Promise` stay untranslated verbatim while surrounding conceptual explanations localize?",
    upvotes: 31,
    createdAt: "5h ago",
    replies: [
      {
        id: "r2",
        author: "dawit-js",
        body: "Yes — always keep exact syntax tokens verbatim so learners don't memorize broken code snippets when coding in production editors.",
        timestamp: "3h ago",
      },
    ],
  },
  {
    id: "t3",
    title: "TechCorp Ethiopia Frontend Interview Walkthrough — What Skills Carried Weight",
    author: "dawit-js",
    category: "Career & Hiring",
    summary:
      "Recruiters checked my `/verify/ver_abc123` ID during screening before asking live questions about state batching and TypeScript generics.",
    upvotes: 19,
    createdAt: "1d ago",
    replies: [],
  },
];

const CATEGORIES = [
  "All Topics",
  "React & Next.js",
  "Python & Data",
  "Career & Hiring",
  "Localization",
] as const;

export default function ForumPage() {
  const [topics, setTopics] = useState<ForumTopic[]>(INITIAL_TOPICS);
  const [upvotedIds, setUpvotedIds] = useState<string[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>("t1");
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("All Topics");
  const [searchQuery, setSearchQuery] = useState("");
  const [composerOpen, setComposerOpen] = useState(false);

  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<ForumTopic["category"]>("React & Next.js");
  const [newSummary, setNewSummary] = useState("");
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const nextIdRef = useRef(100);

  function toggleUpvote(id: string) {
    setUpvotedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleCreateTopic(e: React.FormEvent) {
    e.preventDefault();
    if (!newTitle.trim() || !newSummary.trim()) return;
    nextIdRef.current += 1;

    const created: ForumTopic = {
      id: `topic-${nextIdRef.current}`,
      title: newTitle.trim(),
      author: "local-engineer",
      category: newCategory,
      summary: newSummary.trim(),
      upvotes: 1,
      createdAt: "Just now",
      replies: [],
    };

    setTopics((prev) => [created, ...prev]);
    setExpandedId(created.id);
    setNewTitle("");
    setNewSummary("");
    setComposerOpen(false);
  }

  function handlePostReply(topicId: string) {
    const draft = (replyDrafts[topicId] || "").trim();
    if (!draft) return;
    nextIdRef.current += 1;

    const reply: ForumReply = {
      id: `reply-${nextIdRef.current}`,
      author: "local-engineer",
      body: draft,
      timestamp: "Just now",
    };

    setTopics((prev) =>
      prev.map((t) =>
        t.id === topicId ? { ...t, replies: [...t.replies, reply] } : t
      )
    );
    setReplyDrafts((prev) => ({ ...prev, [topicId]: "" }));
  }

  const filteredTopics = topics.filter((topic) => {
    const catMatch = activeCategory === "All Topics" || topic.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const qMatch =
      !q ||
      topic.title.toLowerCase().includes(q) ||
      topic.summary.toLowerCase().includes(q) ||
      topic.author.toLowerCase().includes(q);
    return catMatch && qMatch;
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <section className="luxury-box p-8 sm:p-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-[#3B4D7A] bg-[#151B30] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
              <IconMessageSquare className="h-3.5 w-3.5" />
              Peer Engineering Discourse
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Developer Community Forum
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#F1F4F9]/80">
              Discuss code patterns, coordinate multilingual glossary improvements, and exchange
              verified interview insights with fellow builders.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setComposerOpen((prev) => !prev)}
            className="btn-amber-cta inline-flex shrink-0 items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
          >
            {composerOpen ? <IconX className="h-4 w-4" /> : <IconPlus className="h-4 w-4" />}
            {composerOpen ? "Close Composer" : "Start Discussion"}
          </button>
        </div>

        {/* Inline New Topic Composer */}
        {composerOpen && (
          <form
            onSubmit={handleCreateTopic}
            className="mt-6 space-y-4 rounded-xl border border-[#3B4D7A] bg-[#151B30] p-5 sm:p-6"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-[#F1F4F9]/75">
                  Discussion Title
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ask a specific architecture or translation question..."
                  className="w-full rounded-xl border border-[#3B4D7A] bg-[#192038] px-4 py-2.5 text-sm text-white placeholder:text-[#F1F4F9]/45 focus:border-[#0EA5E9] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#F1F4F9]/75">
                  Channel
                </label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as ForumTopic["category"])}
                  className="w-full rounded-xl border border-[#3B4D7A] bg-[#192038] px-3 py-2.5 text-sm text-white focus:border-[#0EA5E9] focus:outline-none"
                >
                  <option value="React & Next.js">React &amp; Next.js</option>
                  <option value="Python & Data">Python &amp; Data</option>
                  <option value="Career & Hiring">Career &amp; Hiring</option>
                  <option value="Localization">Localization</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#F1F4F9]/75">
                Technical Context
              </label>
              <textarea
                rows={3}
                required
                value={newSummary}
                onChange={(e) => setNewSummary(e.target.value)}
                placeholder="Include code constraints, error behavior, or takeaways..."
                className="w-full rounded-xl border border-[#3B4D7A] bg-[#192038] p-3.5 text-sm text-white placeholder:text-[#F1F4F9]/45 focus:border-[#0EA5E9] focus:outline-none"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0EA5E9] px-5 py-2.5 text-xs font-semibold text-[#151B30] transition-colors hover:bg-[#38BDF8]"
              >
                <IconCheck className="h-4 w-4" />
                Publish Thread
              </button>
            </div>
          </form>
        )}
      </section>

      {/* Filter & Search Row */}
      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "bg-[#0EA5E9] text-[#151B30]"
                    : "border border-[#3B4D7A] bg-[#192038] text-[#F1F4F9]/85 hover:border-[#0EA5E9]/70"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <IconSearch className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#F1F4F9]/60" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search discussions..."
            className="w-full rounded-xl border border-[#3B4D7A] bg-[#192038] py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-[#F1F4F9]/45 focus:border-[#0EA5E9] focus:outline-none"
          />
        </div>
      </div>

      {/* Discussions List with Inline Expandable Threads */}
      <div className="mt-6 space-y-4">
        {filteredTopics.map((topic) => {
          const isUpvoted = upvotedIds.includes(topic.id);
          const isOpen = expandedId === topic.id;
          const totalVotes = topic.upvotes + (isUpvoted ? 1 : 0);

          return (
            <article key={topic.id} className="luxury-box p-6">
              <div className="flex items-start gap-4">
                <button
                  type="button"
                  onClick={() => toggleUpvote(topic.id)}
                  aria-label="Upvote topic"
                  className={`flex shrink-0 flex-col items-center rounded-xl border px-3 py-2 text-xs font-bold tabular-nums transition-colors ${
                    isUpvoted
                      ? "border-[#0EA5E9] bg-[#0EA5E9]/15 text-[#0EA5E9]"
                      : "border-[#3B4D7A] bg-[#151B30] text-[#F1F4F9]/80 hover:border-[#0EA5E9]"
                  }`}
                >
                  <IconTrendingUp className="h-3.5 w-3.5" />
                  <span className="mt-1">{totalVotes}</span>
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#F1F4F9]/65">
                    <span className="rounded border border-[#3B4D7A] bg-[#151B30] px-2 py-0.5 font-semibold text-[#0EA5E9]">
                      {topic.category}
                    </span>
                    <span>@{topic.author}</span>
                    <span>·</span>
                    <span>{topic.createdAt}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : topic.id)}
                    className="mt-2 block text-left text-lg font-semibold text-white transition-colors hover:text-[#0EA5E9]"
                  >
                    {topic.title}
                  </button>

                  <p className="mt-2 text-sm leading-relaxed text-[#F1F4F9]/80">{topic.summary}</p>

                  <div className="mt-4 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : topic.id)}
                      className="btn-cyan-outline inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
                    >
                      <IconMessageSquare className="h-3.5 w-3.5" />
                      {topic.replies.length} {topic.replies.length === 1 ? "Reply" : "Replies"} ·{" "}
                      {isOpen ? "Hide Thread" : "Open Thread"}
                    </button>
                  </div>

                  {isOpen && (
                    <div className="mt-5 space-y-3 border-t border-[#3B4D7A]/60 pt-4">
                      {topic.replies.length === 0 ? (
                        <div className="text-xs text-[#F1F4F9]/60">
                          No replies yet. Add the first architectural response below.
                        </div>
                      ) : (
                        topic.replies.map((reply) => (
                          <div key={reply.id} className="nested-box p-3.5">
                            <div className="flex items-center justify-between text-xs text-[#F1F4F9]/60">
                              <span className="font-semibold text-[#0EA5E9]">@{reply.author}</span>
                              <span>{reply.timestamp}</span>
                            </div>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#F1F4F9]/90">
                              {reply.body}
                            </p>
                          </div>
                        ))
                      )}

                      <div className="flex gap-2 pt-1">
                        <input
                          type="text"
                          value={replyDrafts[topic.id] || ""}
                          onChange={(e) =>
                            setReplyDrafts((prev) => ({
                              ...prev,
                              [topic.id]: e.target.value,
                            }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              handlePostReply(topic.id);
                            }
                          }}
                          placeholder="Write a concise peer reply..."
                          className="flex-1 rounded-xl border border-[#3B4D7A] bg-[#151B30] px-3.5 py-2 text-xs text-white placeholder:text-[#F1F4F9]/45 focus:border-[#0EA5E9] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handlePostReply(topic.id)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0EA5E9] px-4 py-2 text-xs font-semibold text-[#151B30] hover:bg-[#38BDF8]"
                        >
                          <IconSend className="h-3.5 w-3.5" />
                          Reply
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
