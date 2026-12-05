import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COURSE_CATALOG } from "@/lib/courses-data";
import { CourseExplorer } from "@/components/interactive/CourseExplorer";

export const metadata: Metadata = {
  title: "Khám phá Khóa học AI Đại học Hàng đầu",
  description:
    "Tra cứu và lọc hơn 50 khóa học Trí tuệ Nhân tạo chính thức từ Stanford, MIT, CMU, UC Berkeley, Harvard, NYU và các nguồn mở uy tín kèm học liệu tiếng Việt.",
};

export default function CourseExplorePage() {
  const deepGuideCount = COURSE_CATALOG.filter((c) => c.hasDeepGuide).length;

  return (
    <main className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8 border-b border-border pb-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-3xl">
            <h1 className="font-serif text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-[2.2rem]">
              Danh mục Khóa học AI Đại học Hàng đầu
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
              Lọc nhanh {COURSE_CATALOG.length} khóa học chuẩn mực từ Stanford,
              MIT, CMU, UC Berkeley, Harvard, ETH Zurich và cộng đồng mở — bao
              gồm{" "}
              <span className="font-medium text-ink">
                {deepGuideCount} khóa học đã có học liệu tiếng Việt chuyên sâu
              </span>
              .
            </p>
          </div>

          <Link
            href="/docs/courses/"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-accent hover:underline"
          >
            <span>Đọc tổng quan chọn khóa học</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </header>

      <CourseExplorer />
    </main>
  );
}
