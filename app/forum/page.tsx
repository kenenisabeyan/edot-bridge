"use client";

import { useRef, useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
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

function renderFormattedCopy(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={idx}
          className="mx-0.5 rounded border border-[#3B4D7A]/45 bg-[#0E1325] px-1.5 py-0.5 font-mono text-[12px] font-medium text-[#0EA5E9]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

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
      <PageHeader
        kicker="Peer Engineering Discourse"
        kickerIcon={<IconMessageSquare className="h-3.5 w-3.5" />}
        title="Developer Community Forum"
        subtitle="Exchange React & Next.js patterns, coordinate technical translation glossaries, and review real interview feedback."
        actions={
          <button
            type="button"
            onClick={() => setComposerOpen((prev) => !prev)}
            className="btn-amber-cta h-10 shrink-0 px-5"
          >
            {composerOpen ? <IconX className="h-4 w-4" /> : <IconPlus className="h-4 w-4" />}
            {composerOpen ? "Close Composer" : "Start Discussion"}
          </button>
        }
      />

      {/* Inline New Topic Composer */}
      {composerOpen && (
        <form
          onSubmit={handleCreateTopic}
          className="sb-panel mb-8 space-y-4 p-6"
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
                className="sb-input h-10 px-4"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#F1F4F9]/75">
                Channel
              </label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as ForumTopic["category"])}
                className="sb-input h-10 px-3"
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
              className="sb-input p-3.5"
            />
          </div>

          <div className="flex justify-end">
            <button type="submit" className="btn-cyan-solid h-9 px-5 text-xs">
              <IconCheck className="h-4 w-4" />
              Publish Thread
            </button>
          </div>
        </form>
      )}

      {/* Filter & Search Row */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="sb-segment-bar">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`sb-segment-item ${
                  active ? "sb-segment-item-active" : "sb-segment-item-idle"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <IconSearch className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#F1F4F9]/55" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search discussions..."
            className="sb-input h-10 pr-4 pl-10 text-xs"
          />
        </div>
      </div>

      {/* Discussions List with Seamless Thread Expand */}
      <div className="mt-6 space-y-4">
        {filteredTopics.map((topic) => {
          const isUpvoted = upvotedIds.includes(topic.id);
          const isOpen = expandedId === topic.id;
          const totalVotes = topic.upvotes + (isUpvoted ? 1 : 0);

          return (
            <article key={topic.id} className="sb-card p-6">
              <div className="flex items-start gap-4">
                <button
                  type="button"
                  onClick={() => toggleUpvote(topic.id)}
                  aria-label="Upvote topic"
                  className={`flex shrink-0 cursor-pointer flex-col items-center rounded-[10px] border px-3 py-2 text-xs font-bold tabular-nums transition-colors ${
                    isUpvoted
                      ? "border-[#0EA5E9]/70 bg-[#0EA5E9]/14 text-[#0EA5E9]"
                      : "border-[#3B4D7A]/35 bg-[#12182B] text-[#F1F4F9]/75 hover:border-[#0EA5E9]/60"
                  }`}
                >
                  <IconTrendingUp className="h-3.5 w-3.5" />
                  <span className="mt-1">{totalVotes}</span>
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#F1F4F9]/60">
                    <span className="font-semibold text-[#0EA5E9]">{topic.category}</span>
                    <span>·</span>
                    <span>@{topic.author}</span>
                    <span>·</span>
                    <span>{topic.createdAt}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : topic.id)}
                    className="sb-card-title mt-1.5 block cursor-pointer text-left text-lg transition-colors hover:text-[#0EA5E9]"
                  >
                    {topic.title}
                  </button>

                  <p className="mt-2 text-sm leading-relaxed text-[#F1F4F9]/80">
                    {renderFormattedCopy(topic.summary)}
                  </p>

                  <div className="mt-4 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : topic.id)}
                      className="btn-cyan-outline h-8 px-3 text-xs"
                    >
                      <IconMessageSquare className="h-3.5 w-3.5" />
                      {topic.replies.length} {topic.replies.length === 1 ? "Reply" : "Replies"} ·{" "}
                      {isOpen ? "Hide Thread" : "Open Thread"}
                    </button>
                  </div>

                  {isOpen && (
                    <div className="mt-5 space-y-3 border-t border-[#3B4D7A]/26 pt-4">
                      {topic.replies.length === 0 ? (
                        <div className="text-xs text-[#F1F4F9]/55">
                          No replies yet. Add the first architectural response below.
                        </div>
                      ) : (
                        topic.replies.map((reply) => (
                          <div
                            key={reply.id}
                            className="rounded-lg border border-[#3B4D7A]/26 bg-[#0E1325]/65 px-4 py-3"
                          >
                            <div className="flex items-center justify-between text-xs text-[#F1F4F9]/55">
                              <span className="font-mono font-semibold text-[#0EA5E9]">
                                @{reply.author}
                              </span>
                              <span>{reply.timestamp}</span>
                            </div>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#F1F4F9]/88">
                              {renderFormattedCopy(reply.body)}
                            </p>
                          </div>
                        ))
                      )}

                      <div className="flex gap-2 pt-2">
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
                          className="sb-input h-9 flex-1 px-3.5 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => handlePostReply(topic.id)}
                          className="btn-cyan-solid h-9 px-4 text-xs"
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
