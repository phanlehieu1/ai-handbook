"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  ExternalLink,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { COURSE_CATALOG, type CourseCatalogItem } from "@/lib/courses-data";
import { LEVEL_LABELS, stripVietnameseAccents } from "@/lib/vietnamese";

const LEVEL_ORDER: Array<CourseCatalogItem["level"]> = [
  "beginner",
  "intermediate",
  "advanced",
  "frontier",
];

export function CourseExplorer() {
  const [query, setQuery] = useState("");
  const [institution, setInstitution] = useState<string>("all");
  const [level, setLevel] = useState<string>("all");
  const [topic, setTopic] = useState<string>("all");
  const [onlyDeepGuide, setOnlyDeepGuide] = useState(false);

  const institutions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of COURSE_CATALOG) {
      counts.set(c.institution, (counts.get(c.institution) || 0) + 1);
    }
    return Array.from(counts.entries());
  }, []);

  const topics = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of COURSE_CATALOG) {
      for (const t of c.topics) {
        counts.set(t, (counts.get(t) || 0) + 1);
      }
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, []);

  const deepGuideCount = useMemo(
    () => COURSE_CATALOG.filter((c) => c.hasDeepGuide).length,
    []
  );

  const filtered = useMemo(() => {
    const tokens = stripVietnameseAccents(query.trim())
      .split(/\s+/)
      .filter(Boolean);

    return COURSE_CATALOG.filter((course) => {
      if (institution !== "all" && course.institution !== institution) {
        return false;
      }
      if (level !== "all" && course.level !== level) {
        return false;
      }
      if (topic !== "all" && !course.topics.includes(topic)) {
        return false;
      }
      if (onlyDeepGuide && !course.hasDeepGuide) {
        return false;
      }
      if (tokens.length > 0) {
        const haystack = stripVietnameseAccents(
          [
            course.code,
            course.titleVi,
            course.titleOriginal,
            course.institution,
            course.instructors,
            course.topics.join(" "),
            course.summaryVi,
          ].join(" ")
        );
        for (const token of tokens) {
          if (!haystack.includes(token)) return false;
        }
      }
      return true;
    });
  }, [query, institution, level, topic, onlyDeepGuide]);

  const hasActiveFilter =
    query.trim().length > 0 ||
    institution !== "all" ||
    level !== "all" ||
    topic !== "all" ||
    onlyDeepGuide;

  const resetFilters = () => {
    setQuery("");
    setInstitution("all");
    setLevel("all");
    setTopic("all");
    setOnlyDeepGuide(false);
  };

  return (
    <div className="space-y-6">
      {/* Filter & Search Bar */}
      <section
        aria-label="Bộ lọc tìm kiếm khóa học"
        className="rounded-lg border border-border bg-card p-4 sm:p-5"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              id="course-search"
              name="q"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm mã môn (CS336, 18.06, 10-714), giảng viên..."
              aria-label="Tìm kiếm khóa học"
              className="w-full rounded-md border border-border bg-bg py-2 pr-3 pl-9 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <label htmlFor="filter-institution" className="sr-only">
              Trường hoặc tổ chức
            </label>
            <select
              id="filter-institution"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              className="w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
            >
              <option value="all">
                Mọi trường / tổ chức ({COURSE_CATALOG.length})
              </option>
              {institutions.map(([name, count]) => (
                <option key={name} value={name}>
                  {name} ({count})
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="filter-level" className="sr-only">
              Cấp độ khóa học
            </label>
            <select
              id="filter-level"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
            >
              <option value="all">Mọi cấp độ</option>
              {LEVEL_ORDER.map((lv) => (
                <option key={lv} value={lv}>
                  {LEVEL_LABELS[lv]}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="filter-topic" className="sr-only">
              Chủ đề AI
            </label>
            <select
              id="filter-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
            >
              <option value="all">Mọi chủ đề</option>
              {topics.map(([name, count]) => (
                <option key={name} value={name}>
                  {name} ({count})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3.5">
          <button
            type="button"
            role="switch"
            aria-checked={onlyDeepGuide}
            onClick={() => setOnlyDeepGuide((prev) => !prev)}
            className="inline-flex items-center gap-2.5 text-left text-xs font-medium text-ink"
          >
            <span
              className={
                onlyDeepGuide
                  ? "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-accent transition-colors"
                  : "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border border-border bg-surface transition-colors"
              }
            >
              <span
                className={
                  onlyDeepGuide
                    ? "inline-block h-3.5 w-3.5 translate-x-4.5 rounded-full bg-white transition-transform dark:bg-[#111315]"
                    : "inline-block h-3.5 w-3.5 translate-x-0.5 rounded-full bg-ink-muted transition-transform"
                }
              />
            </span>
            <span>
              Chỉ hiện khóa có học liệu tiếng Việt chuyên sâu (
              <span className="font-mono tabular-nums">{deepGuideCount}</span>)
            </span>
          </button>

          <div className="flex items-center gap-3 text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Hiển thị {filtered.length} / {COURSE_CATALOG.length} khóa học
            </span>
            {hasActiveFilter ? (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2.5 py-1 font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Xóa bộ lọc</span>
              </button>
            ) : null}
          </div>
        </div>
      </section>

      {/* Course Results */}
      {filtered.length === 0 ? (
        <div className="rounded-lg border border-border bg-card px-6 py-12 text-center">
          <p className="font-serif text-base font-semibold text-ink">
            Không có khóa học nào khớp với tiêu chí lọc hiện tại
          </p>
          <p className="mt-1.5 text-sm text-ink-muted">
            Hãy nới lỏng bộ lọc trường học, cấp độ hoặc tắt chế độ chỉ hiện học
            liệu chuyên sâu.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3.5 py-2 text-xs font-medium text-ink hover:border-accent hover:text-accent"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Hiển thị tất cả khóa học</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((course) => (
            <article
              key={course.id}
              className="flex flex-col justify-between rounded-lg border border-border bg-card p-5 transition-colors hover:border-accent/60"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-mono font-semibold text-accent">
                      {course.code}
                    </span>
                    <span className="text-ink-muted" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-medium text-ink">
                      {course.institution}
                    </span>
                    <span className="text-ink-muted" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-ink-muted">
                      {LEVEL_LABELS[course.level]}
                    </span>
                  </div>

                  {course.hasDeepGuide ? (
                    <span className="inline-flex items-center gap-1 font-medium text-accent">
                      <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Học liệu Việt hóa</span>
                    </span>
                  ) : null}
                </div>

                <h2 className="mt-2.5 font-serif text-lg leading-snug font-semibold text-ink">
                  {course.titleVi}
                </h2>
                <p className="mt-0.5 text-xs text-ink-muted">
                  {course.titleOriginal}
                </p>

                <p className="mt-2 text-xs text-ink-muted">
                  <span className="font-medium text-ink">Giảng viên:</span>{" "}
                  {course.instructors}
                </p>

                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {course.summaryVi}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {course.topics.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTopic(t === topic ? "all" : t)}
                      className={
                        topic === t
                          ? "rounded border border-accent bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-accent"
                          : "rounded border border-border bg-surface px-2 py-0.5 text-[11px] text-ink-muted transition-colors hover:border-accent hover:text-ink"
                      }
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3.5">
                {course.guideHref ? (
                  <Link
                    href={course.guideHref}
                    className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:text-[#111315]"
                  >
                    <span>Học bằng tiếng Việt</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ) : (
                  <Link
                    href={course.catalogHref}
                    className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>Xem trong danh mục</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}

                <a
                  href={course.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted transition-colors hover:text-accent"
                >
                  <span>Trang gốc</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
