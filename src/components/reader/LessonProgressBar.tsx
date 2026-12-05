"use client";

import { useEffect } from "react";
import { CheckCircle2, Circle, ListChecks } from "lucide-react";
import { useProgress } from "@/components/providers/ProgressProvider";

interface LessonProgressBarProps {
  slugKey: string;
  href: string;
  title: string;
  checkboxCount: number;
}

export function LessonProgressBar({
  slugKey,
  href,
  title,
  checkboxCount,
}: LessonProgressBarProps) {
  const {
    hydrated,
    isDocCompleted,
    toggleDocCompleted,
    getCheckedCountForDoc,
    recordVisit,
  } = useProgress();

  useEffect(() => {
    if (!hydrated) return;
    recordVisit({ slugKey, href, title });
  }, [hydrated, slugKey, href, title, recordVisit]);

  const completed = hydrated ? isDocCompleted(slugKey) : false;
  const checkedCount = hydrated
    ? getCheckedCountForDoc(slugKey, checkboxCount)
    : 0;
  const percent =
    checkboxCount > 0 ? Math.round((checkedCount / checkboxCount) * 100) : 0;

  return (
    <div className="lesson-progress-bar mb-7 flex flex-col gap-3 rounded-lg border border-border bg-card px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 flex-1 space-y-1.5">
        {checkboxCount > 0 ? (
          <>
            <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                <ListChecks
                  className="h-3.5 w-3.5 text-accent"
                  aria-hidden="true"
                />
                Tiến độ tự kiểm tra trong bài
              </span>
              <span className="font-mono tabular-nums">
                {checkedCount}/{checkboxCount} mục ({percent}%)
              </span>
            </div>
            <div
              className="h-1.5 w-full overflow-hidden rounded-full bg-surface"
              role="progressbar"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Tiến độ danh sách kiểm tra trong bài"
            >
              <div
                className="h-full rounded-full bg-accent transition-[width] duration-200"
                style={{ width: `${percent}%` }}
              />
            </div>
          </>
        ) : (
          <p className="text-xs text-ink-muted">
            Trạng thái tự học được lưu cục bộ trên trình duyệt của bạn.
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={() => toggleDocCompleted(slugKey)}
        aria-pressed={completed}
        className={
          completed
            ? "inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-accent bg-accent-soft px-3.5 py-2 text-xs font-semibold text-accent transition-colors hover:opacity-90"
            : "inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-accent/45 bg-accent-soft/50 px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent dark:bg-accent-soft/75"
        }
      >
        {completed ? (
          <>
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Đã hoàn thành bài này</span>
          </>
        ) : (
          <>
            <Circle className="h-4 w-4 shrink-0 text-accent/80" aria-hidden="true" />
            <span>Đánh dấu hoàn thành</span>
          </>
        )}
      </button>
    </div>
  );
}
