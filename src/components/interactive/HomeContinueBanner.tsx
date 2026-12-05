"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import { useProgress } from "@/components/providers/ProgressProvider";

interface HomeContinueBannerProps {
  totalDocs: number;
}

export function HomeContinueBanner({ totalDocs }: HomeContinueBannerProps) {
  const { state, hydrated } = useProgress();

  if (!hydrated) return null;

  const completedCount = Object.values(state.completedDocs).filter(Boolean).length;
  const lastVisited = state.lastVisited;

  if (!lastVisited && completedCount === 0) return null;

  return (
    <section
      aria-label="Tiếp tục hành trình học tập"
      className="mt-8 rounded-lg border border-border bg-card px-5 py-4"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1.5 font-medium text-accent">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {lastVisited ? "Tiếp tục bài đang đọc" : "Tiến độ tự học của bạn"}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <CheckCircle2
                className="h-3.5 w-3.5 text-accent"
                aria-hidden="true"
              />
              Đã hoàn thành {completedCount}/{totalDocs} tài liệu
            </span>
          </div>

          {lastVisited ? (
            <p className="truncate font-serif text-base font-semibold text-ink">
              {lastVisited.title}
            </p>
          ) : (
            <p className="text-sm text-ink-muted">
              Bạn có thể xem chi tiết lộ trình và xuất sao lưu JSON tại bảng tiến độ.
            </p>
          )}
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          {lastVisited ? (
            <Link
              href={lastVisited.href}
              className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:text-[#111315]"
            >
              <span>Tiếp tục đọc</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          ) : null}

          <Link
            href="/progress/"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <span>Bảng tiến độ</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
