"use client";

import { useState } from "react";
import { IconPlay } from "@/components/ui/Icons";

function extractYoutubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      return parsed.pathname.slice(1) || null;
    }
    const v = parsed.searchParams.get("v");
    if (v) return v;
    const parts = parsed.pathname.split("/");
    const embedIdx = parts.indexOf("embed");
    if (embedIdx !== -1 && parts[embedIdx + 1]) {
      return parts[embedIdx + 1];
    }
  } catch {
    return null;
  }
  return null;
}

export function VideoLesson({ videoUrl, title }: { videoUrl?: string; title?: string }) {
  const [playing, setPlaying] = useState(false);

  if (!videoUrl) return null;

  const videoId = extractYoutubeId(videoUrl);
  const embedSrc = videoId
    ? `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`
    : videoUrl;

  return (
    <div className="sb-workbench">
      <div className="flex items-center justify-between border-b border-[#3B4D7A]/28 bg-[#0E1325] px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs font-medium text-[#F1F4F9]/82">
          <span className="h-2 w-2 rounded-full bg-[#0EA5E9]" />
          <span>{title || "Guided Engineering Walkthrough"}</span>
        </div>
        <span className="rounded border border-[#3B4D7A]/38 bg-[#141A30] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0EA5E9]">
          HD Stream
        </span>
      </div>

      <div className="relative aspect-video w-full bg-[#0B1020]">
        {playing && videoId ? (
          <iframe
            className="h-full w-full border-0"
            src={embedSrc}
            title={title || "Course Video Lesson"}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div
            className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center"
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 35%, rgba(14,165,233,0.12), transparent 65%), linear-gradient(rgba(59,77,122,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(59,77,122,0.15) 1px, transparent 1px)",
              backgroundSize: "100% 100%, 28px 28px, 28px 28px",
            }}
          >
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label="Play video lesson"
              className="group flex h-16 w-16 items-center justify-center rounded-full border border-[#0EA5E9]/70 bg-[#192038]/95 text-[#0EA5E9] shadow-lg transition-transform hover:scale-105 hover:bg-[#0EA5E9] hover:text-[#151B30]"
            >
              <IconPlay className="ml-0.5 h-7 w-7" />
            </button>
            <div className="mt-4 text-sm font-semibold text-white">
              {videoId ? "Launch Video Walkthrough" : "External Reference Video"}
            </div>
            {!videoId ? (
              <a
                href={videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cyan-outline mt-3 rounded-lg px-4 py-1.5 text-xs font-semibold"
              >
                Open Media Source
              </a>
            ) : (
              <p className="mt-1 text-xs text-[#F1F4F9]/65">
                Click play to load interactive lecture stream
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
