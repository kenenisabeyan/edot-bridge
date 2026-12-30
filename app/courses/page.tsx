"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { mockCourses, type Course } from "@/lib/mock-data/courses";
import { CourseCard } from "@/components/courses/CourseCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { IconArrowRight, IconBookOpen, IconSearch, IconX } from "@/components/ui/Icons";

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
      <PageHeader
        kicker="Technical Curriculum Catalog"
        kickerIcon={<IconBookOpen className="h-3.5 w-3.5" />}
        title="Structured Engineering Tracks"
        subtitle="Browser-executable coding labs paired with Amharic, Afaan Oromo, and Kiswahili conceptual explanations that keep syntax identifiers intact."
        actions={
          <Link href="/assessments" className="btn-amber-cta h-10 px-5">
            <span>Take Skill Assessment</span>
            <IconArrowRight className="h-4 w-4" />
          </Link>
        }
        metrics={[
          {
            label: "Active Curriculum",
            value: `${courses.length} Tracks · ${totalModules} Labs`,
            sublabel: "In-Browser Test Assertions",
            accent: "cyan",
          },
          {
            label: "Supported Languages",
            value: "EN · AM · OM · SW",
            sublabel: "Preserves Exact Syntax Symbols",
          },
          {
            label: "Credential Sync",
            value: "Assessment Eligible",
            sublabel: "Unlocks Job Skill Match Boost",
            accent: "amber",
          },
        ]}
      />

      {/* Unified Segmented Toolbar & Search */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="sb-segment-bar">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`sb-segment-item ${
                  isActive ? "sb-segment-item-active" : "sb-segment-item-idle"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-80">
          <IconSearch className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#F1F4F9]/55" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by stack, framework, topic..."
            className="sb-input h-10 pr-9 pl-10 text-xs"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#F1F4F9]/55 hover:text-white"
            >
              <IconX className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Track Cards */}
      {loading && courses.length === 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="sb-panel h-72 animate-pulse" />
          ))}
        </div>
      ) : filteredCourses.length === 0 ? (
        <div className="sb-panel mt-8 p-12 text-center">
          <h2 className="sb-card-title text-lg">No tracks match your filter</h2>
          <p className="mt-2 text-sm text-[#F1F4F9]/70">
            Clear your search query or switch back to all curriculum tracks.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setActiveCategory("All Tracks");
            }}
            className="btn-cyan-outline mt-5 h-9 px-4 text-xs"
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
