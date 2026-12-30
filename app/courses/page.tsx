"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { mockCourses, type Course } from "@/lib/mock-data/courses";
import { CourseCard } from "@/components/courses/CourseCard";
import {
  IconArrowRight,
  IconBookOpen,
  IconGlobe,
  IconSearch,
  IconShieldCheck,
  IconX,
} from "@/components/ui/Icons";

const CATEGORIES = ["All Tracks", "Frontend", "Data & AI", "JavaScript"];

function matchesCategory(course: Course, category: string) {
  if (category === "All Tracks") return true;
  const haystack = `${course.title} ${course.description}`.toLowerCase();
  if (category === "Frontend") return haystack.includes("react") || haystack.includes("frontend");
  if (category === "Data & AI") return haystack.includes("python") || haystack.includes("data");
  if (category === "JavaScript") return haystack.includes("javascript") || haystack.includes("async");
  return true;
}

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>(mockCourses);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Tracks");

  useEffect(() => {
    let active = true;
    fetch("/api/courses")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch courses");
        return res.json();
      })
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setCourses(data);
        }
      })
      .catch(() => {
        // Keep seeded mockCourses when offline or unauthenticated
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const filteredCourses = courses.filter((course) => {
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      course.title.toLowerCase().includes(query) ||
      course.description.toLowerCase().includes(query);
    return matchesSearch && matchesCategory(course, activeCategory);
  });

  const totalModules = courses.reduce((sum, c) => sum + c.lessons.length, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Architectural Header */}
      <section className="luxury-box relative overflow-hidden p-8 sm:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-[#3B4D7A] bg-[#151B30] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
              <IconBookOpen className="h-3.5 w-3.5" />
              Technical Curriculum Catalog
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Structured Engineering Tracks
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#F1F4F9]/80">
              Focused modules built for real production workflows. Translate any lesson instantly into
              Amharic, Afaan Oromo, or Swahili without losing technical terminology.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Link
              href="/assessments"
              className="btn-amber-cta inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
            >
              Take Skill Assessment
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Hairline Architectural Metrics Strip */}
        <div className="mt-8 grid grid-cols-1 divide-y divide-[#3B4D7A]/60 rounded-xl border border-[#3B4D7A]/70 bg-[#151B30]/90 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="flex items-center gap-3 px-5 py-4">
            <IconBookOpen className="h-5 w-5 shrink-0 text-[#0EA5E9]" />
            <div>
              <div className="text-lg font-bold tabular-nums text-white">
                {courses.length} Tracks · {totalModules} Modules
              </div>
              <div className="text-xs text-[#F1F4F9]/70">Active Production Syllabus</div>
            </div>
          </div>
          <div className="flex items-center gap-3 px-5 py-4">
            <IconGlobe className="h-5 w-5 shrink-0 text-[#0EA5E9]" />
            <div>
              <div className="text-lg font-bold text-white">EN · AM · OM · SW</div>
              <div className="text-xs text-[#F1F4F9]/70">Multilingual Technical Translation</div>
            </div>
          </div>
          <div className="flex items-center gap-3 px-5 py-4">
            <IconShieldCheck className="h-5 w-5 shrink-0 text-[#F59E0B]" />
            <div>
              <div className="text-lg font-bold text-white">Verified Output</div>
              <div className="text-xs text-[#F1F4F9]/70">Linked to Public Certificate Registry</div>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Track Filter Toolbar */}
      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#0EA5E9] font-semibold text-[#151B30]"
                    : "border border-[#3B4D7A] bg-[#192038] text-[#F1F4F9]/85 hover:border-[#0EA5E9]/70 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-80">
          <IconSearch className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#F1F4F9]/60" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by stack, framework, topic..."
            className="w-full rounded-xl border border-[#3B4D7A] bg-[#192038] py-2.5 pr-9 pl-10 text-sm text-white placeholder:text-[#F1F4F9]/50 focus:border-[#0EA5E9] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#F1F4F9]/60 hover:text-white"
            >
              <IconX className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Course Grid */}
      {loading && courses.length === 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="luxury-box h-72 animate-pulse bg-[#192038]" />
          ))}
        </div>
      ) : filteredCourses.length === 0 ? (
        <div className="luxury-box mt-8 p-12 text-center">
          <h2 className="text-lg font-semibold text-white">No tracks match your filter</h2>
          <p className="mt-2 text-sm text-[#F1F4F9]/75">
            Try clearing your search term or switching back to all curriculum tracks.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setActiveCategory("All Tracks");
            }}
            className="btn-cyan-outline mt-5 rounded-lg px-4 py-2 text-sm font-medium"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
