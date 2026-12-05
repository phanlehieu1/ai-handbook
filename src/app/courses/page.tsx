import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen, Filter, GraduationCap } from "lucide-react";
import { COURSE_CATALOG } from "@/lib/courses-data";

export const metadata: Metadata = {
  title: "Danh mục Khóa học AI Đại học Hàng đầu",
  description:
    "Khám phá và lọc hệ thống các khóa học AI danh giá nhất từ Stanford, MIT, CMU, UC Berkeley, Harvard và các nền tảng mở.",
};

const UNIVERSITY_COLLECTIONS = [
  {
    name: "Đại học Stanford (SAIL / CS)",
    href: "/docs/courses/stanford-ai-courses/",
    count: COURSE_CATALOG.filter((c) => c.institution === "Stanford").length,
    highlights: "CS229, CS231n, CS224n, CS336 (LLM từ con số 0), CS329A",
  },
  {
    name: "Viện Công nghệ Massachusetts (MIT)",
    href: "/docs/courses/mit-ai-courses/",
    count: COURSE_CATALOG.filter((c) => c.institution === "MIT").length,
    highlights: "18.06, 18.065, 6.S191, 6.5940 (EfficientML), 6.S184",
  },
  {
    name: "Đại học Carnegie Mellon (CMU MLD & LTI)",
    href: "/docs/courses/cmu-ai-courses/",
    count: COURSE_CATALOG.filter((c) => c.institution === "CMU").length,
    highlights: "10-601, 10-714 (DL Systems), 11-785, 11-711, 11-777",
  },
  {
    name: "UC Berkeley, Harvard, NYU, DeepMind & Nền tảng Mở",
    href: "/docs/courses/other-top-universities-and-moocs/",
    count: COURSE_CATALOG.filter(
      (c) =>
        c.institution !== "Stanford" &&
        c.institution !== "MIT" &&
        c.institution !== "CMU"
    ).length,
    highlights: "CS188, CS285, CS294-196 Agents MOOC, Karpathy, Hugging Face",
  },
];

export default function CoursesIndexPage() {
  const deepGuideCount = COURSE_CATALOG.filter((c) => c.hasDeepGuide).length;

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="border-b border-border pb-8">
        <h1 className="font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Hệ thống Khóa học AI Đại học &amp; Nguồn mở
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
          Tuyển tập {COURSE_CATALOG.length} khóa học Trí tuệ nhân tạo uy tín
          nhất thế giới, trong đó {deepGuideCount} khóa tiêu biểu đã có cẩm nang
          tự học tiếng Việt chuyên sâu kèm đề cương, công thức toán và mã nguồn
          minh họa.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/courses/explore/"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 dark:text-[#0d1c17]"
          >
            <Filter className="h-4 w-4" aria-hidden="true" />
            <span>Mở Bộ lọc Khóa học tương tác</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/docs/courses/"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>Xem Ma trận So sánh Tổng hợp</span>
          </Link>
        </div>
      </header>

      <section className="mt-10" aria-labelledby="uni-collections-heading">
        <h2
          id="uni-collections-heading"
          className="font-serif text-xl font-semibold text-ink"
        >
          Danh mục theo Trường đại học &amp; Tổ chức
        </h2>
        <div className="mt-5 divide-y divide-border rounded-lg border border-border bg-card">
          {UNIVERSITY_COLLECTIONS.map((col) => (
            <Link
              key={col.href}
              href={col.href}
              className="group flex flex-col justify-between gap-2 p-5 transition-colors hover:bg-surface/60 sm:flex-row sm:items-center"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2.5">
                  <GraduationCap
                    className="h-4.5 w-4.5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <h3 className="text-base font-semibold text-ink group-hover:text-accent">
                    {col.name}
                  </h3>
                </div>
                <p className="text-sm text-ink-muted">{col.highlights}</p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  {col.count} khóa
                </span>
                <ArrowRight
                  className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
