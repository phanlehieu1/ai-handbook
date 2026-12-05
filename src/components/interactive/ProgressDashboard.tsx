"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Download,
  RotateCcw,
  Upload,
} from "lucide-react";
import type { DocMeta } from "@/lib/docs";
import { LEVEL_LABELS, stripLeadingCourseCode } from "@/lib/vietnamese";
import {
  useProgress,
  type StudyTrack,
} from "@/components/providers/ProgressProvider";

interface ProgressDashboardProps {
  docs: DocMeta[];
}

interface TrackInfo {
  id: StudyTrack;
  label: string;
  pace: string;
  description: string;
}

const TRACKS: TrackInfo[] = [
  {
    id: "6m",
    label: "6 tháng — Cấp tốc",
    pace: "18–22 giờ/tuần",
    description:
      "Tập trung nhanh vào Toán cốt lõi, ML nền tảng, Deep Learning và xây dựng ứng dụng LLM/Agent thực chiến.",
  },
  {
    id: "12m",
    label: "12 tháng — Tiêu chuẩn",
    pace: "10–12 giờ/tuần",
    description:
      "Cân bằng toàn diện giữa nền tảng đại học (Stanford/MIT/CMU), dự án lập trình từ đầu và triển khai hệ thống.",
  },
  {
    id: "18m",
    label: "18 tháng — Nghiên cứu",
    pace: "6–8 giờ/tuần",
    description:
      "Đi sâu vào toán lý thuyết, tự cài đặt framework học sâu, huấn luyện LLM (CS336), đọc bài báo gốc và tối ưu GPU.",
  },
];

interface DocGroup {
  id: string;
  title: string;
  items: DocMeta[];
}

function groupDocs(docs: DocMeta[]): DocGroup[] {
  const byOrder = (a: DocMeta, b: DocMeta) =>
    a.order - b.order || a.relPath.localeCompare(b.relPath);

  const catRank: Record<string, number> = {
    overview: 0,
    roadmap: 1,
    courses: 2,
    resources: 3,
    "study-plans": 4,
  };

  const byCatThenOrder = (a: DocMeta, b: DocMeta) =>
    (catRank[a.category] ?? 9) - (catRank[b.category] ?? 9) ||
    a.order - b.order ||
    a.relPath.localeCompare(b.relPath);

  const groups: DocGroup[] = [
    {
      id: "roadmap",
      title: "Tổng quan & Lộ trình học AI",
      items: docs
        .filter((d) => d.category === "overview" || d.category === "roadmap")
        .sort(byCatThenOrder),
    },
    {
      id: "stanford",
      title: "Chuyên sâu: Stanford",
      items: docs
        .filter((d) => d.relPath.startsWith("course-guides/stanford/"))
        .sort(byOrder),
    },
    {
      id: "mit",
      title: "Chuyên sâu: MIT",
      items: docs
        .filter((d) => d.relPath.startsWith("course-guides/mit/"))
        .sort(byOrder),
    },
    {
      id: "cmu",
      title: "Chuyên sâu: CMU",
      items: docs
        .filter((d) => d.relPath.startsWith("course-guides/cmu/"))
        .sort(byOrder),
    },
    {
      id: "global",
      title: "Chuyên sâu: Berkeley & Nguồn mở",
      items: docs
        .filter((d) => d.relPath.startsWith("course-guides/global/"))
        .sort(byOrder),
    },
    {
      id: "catalogs-plans",
      title: "Danh mục khóa học, Tài nguyên & Kế hoạch học tập",
      items: docs
        .filter(
          (d) =>
            d.category === "courses" ||
            d.category === "resources" ||
            d.category === "study-plans"
        )
        .sort(byCatThenOrder),
    },
  ];

  return groups.filter((g) => g.items.length > 0);
}

type StatusFilter = "all" | "pending" | "completed";

export function ProgressDashboard({ docs }: ProgressDashboardProps) {
  const {
    state,
    hydrated,
    isDocCompleted,
    toggleDocCompleted,
    setSelectedTrack,
    exportProgress,
    importProgress,
    resetProgress,
  } = useProgress();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [feedback, setFeedback] = useState<{
    type: "ok" | "error";
    text: string;
  } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const groups = useMemo(() => groupDocs(docs), [docs]);

  const stats = useMemo(() => {
    const totalDocs = docs.length;
    const totalHours = docs.reduce((sum, d) => sum + d.estimatedHours, 0);
    if (!hydrated) {
      return {
        totalDocs,
        completedDocs: 0,
        percent: 0,
        totalHours,
        completedHours: 0,
        checkedCheckboxes: 0,
      };
    }

    let completedDocs = 0;
    let completedHours = 0;
    for (const d of docs) {
      if (state.completedDocs[d.slugKey]) {
        completedDocs += 1;
        completedHours += d.estimatedHours;
      }
    }

    const checkedCheckboxes = Object.values(state.checkedItems).filter(
      Boolean
    ).length;

    return {
      totalDocs,
      completedDocs,
      percent:
        totalDocs > 0 ? Math.round((completedDocs / totalDocs) * 100) : 0,
      totalHours,
      completedHours,
      checkedCheckboxes,
    };
  }, [docs, hydrated, state.completedDocs, state.checkedItems]);

  const activeTrack =
    TRACKS.find((t) => t.id === state.selectedTrack) || TRACKS[1];

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      const text = await file.text();
      const result = importProgress(text);
      if (result.ok) {
        setFeedback({
          type: "ok",
          text: "Đã khôi phục tiến độ học tập thành công từ tệp JSON.",
        });
      } else {
        setFeedback({
          type: "error",
          text: result.error || "Không thể nhập tệp tiến độ.",
        });
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Đã xảy ra lỗi khi đọc tệp tải lên.",
      });
    }
  };

  return (
    <div className="space-y-8">
      {/* Summary Metrics Strip */}
      <section
        aria-label="Thống kê tiến độ tổng quan"
        className="overflow-hidden rounded-lg border border-border bg-card"
      >
        <div className="grid grid-cols-2 divide-x divide-y divide-border lg:grid-cols-4 lg:divide-y-0">
          <div className="p-5">
            <div className="text-xs font-medium text-ink-muted">
              Hoàn thành tổng thể
            </div>
            <div className="mt-1.5 font-mono text-2xl font-semibold text-ink tabular-nums">
              {stats.percent}%
            </div>
            <div className="mt-1 text-xs text-ink-muted tabular-nums">
              {stats.completedDocs} / {stats.totalDocs} tài liệu
            </div>
          </div>

          <div className="p-5">
            <div className="text-xs font-medium text-ink-muted">
              Thời lượng tự học tích lũy
            </div>
            <div className="mt-1.5 font-mono text-2xl font-semibold text-ink tabular-nums">
              {stats.completedHours}h
            </div>
            <div className="mt-1 text-xs text-ink-muted tabular-nums">
              trên tổng {stats.totalHours}h học liệu ước tính
            </div>
          </div>

          <div className="p-5">
            <div className="text-xs font-medium text-ink-muted">
              Mục tự kiểm tra đã đạt
            </div>
            <div className="mt-1.5 font-mono text-2xl font-semibold text-ink tabular-nums">
              {stats.checkedCheckboxes}
            </div>
            <div className="mt-1 text-xs text-ink-muted">
              ô checklist trong các bài học
            </div>
          </div>

          <div className="p-5">
            <div className="text-xs font-medium text-ink-muted">
              Kế hoạch mục tiêu
            </div>
            <div className="mt-1.5 font-serif text-lg font-semibold text-accent">
              {activeTrack.label.split(" — ")[0]}
            </div>
            <div className="mt-1 font-mono text-xs text-ink-muted tabular-nums">
              {activeTrack.pace}
            </div>
          </div>
        </div>

        <div className="border-t border-border bg-surface/55 px-5 py-3.5">
          <div className="mb-1.5 flex items-center justify-between text-xs text-ink-muted">
            <span>Thanh hoàn thành toàn chương trình</span>
            <span className="font-mono tabular-nums">
              {stats.completedDocs}/{stats.totalDocs} bài ({stats.percent}%)
            </span>
          </div>
          <div
            className="h-2 w-full overflow-hidden rounded-full bg-bg"
            role="progressbar"
            aria-valuenow={stats.percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Phần trăm hoàn thành toàn chương trình"
          >
            <div
              className="h-full rounded-full bg-accent transition-[width] duration-200"
              style={{ width: `${stats.percent}%` }}
            />
          </div>
        </div>
      </section>

      {/* Study Track Selector + Backup Controls */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section
          aria-label="Chọn kế hoạch học tập mục tiêu"
          className="rounded-lg border border-border bg-card p-5 lg:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif text-base font-semibold text-ink">
              Mục tiêu thời gian học tập
            </h2>
            <Link
              href="/docs/study-plans/learning-tracks-and-schedule/"
              className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
            >
              <span>Xem lịch học chi tiết</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {TRACKS.map((track) => {
              const selected = state.selectedTrack === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setSelectedTrack(track.id)}
                  aria-pressed={selected}
                  className={
                    selected
                      ? "rounded-md border border-accent bg-accent-soft p-3 text-left transition-colors"
                      : "rounded-md border border-border bg-bg p-3 text-left transition-colors hover:border-accent"
                  }
                >
                  <div
                    className={
                      selected
                        ? "text-xs font-semibold text-accent"
                        : "text-xs font-semibold text-ink"
                    }
                  >
                    {track.label}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-ink-muted tabular-nums">
                    {track.pace}
                  </div>
                </button>
              );
            })}
          </div>

          <p className="mt-3 text-xs leading-relaxed text-ink-muted">
            {activeTrack.description}
          </p>
        </section>

        <section
          aria-label="Sao lưu và khôi phục tiến độ"
          className="flex flex-col justify-between rounded-lg border border-border bg-card p-5 lg:col-span-5"
        >
          <div>
            <h2 className="font-serif text-base font-semibold text-ink">
              Sao lưu &amp; Đồng bộ cục bộ
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
              Tiến độ được lưu trực tiếp trong trình duyệt (không cần tài
              khoản). Xuất tệp JSON để sao lưu hoặc chuyển sang thiết bị khác.
            </p>
          </div>

          <div className="mt-4 space-y-2.5">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  exportProgress();
                  setFeedback({
                    type: "ok",
                    text: "Đã tải xuống tệp sao lưu tiến độ JSON.",
                  });
                }}
                className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:text-[#111315]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Xuất JSON</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-2 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Nhập JSON</span>
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleFileChange}
                className="hidden"
                aria-label="Chọn tệp JSON tiến độ để nhập"
              />

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-bg px-3 py-2 text-xs font-medium text-ink-muted transition-colors hover:border-warm hover:text-warm"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Đặt lại</span>
                </button>
              ) : (
                <div className="inline-flex items-center gap-1.5 rounded-md border border-warm bg-bg px-2.5 py-1.5 text-xs">
                  <span className="font-medium text-warm">Xóa tiến độ?</span>
                  <button
                    type="button"
                    onClick={() => {
                      resetProgress();
                      setConfirmReset(false);
                      setFeedback({
                        type: "ok",
                        text: "Đã đặt lại toàn bộ tiến độ học tập.",
                      });
                    }}
                    className="rounded bg-warm px-2 py-0.5 font-semibold text-white"
                  >
                    Xác nhận
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-1.5 py-0.5 text-ink-muted hover:text-ink"
                  >
                    Hủy
                  </button>
                </div>
              )}
            </div>

            {feedback ? (
              <p
                role="status"
                className={
                  feedback.type === "ok"
                    ? "text-xs font-medium text-accent"
                    : "text-xs font-medium text-warm"
                }
              >
                {feedback.text}
              </p>
            ) : null}
          </div>
        </section>
      </div>

      {/* Filter Tabs + Grouped Checklist */}
      <section aria-label="Danh sách bài học theo nhóm" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
          <h2 className="font-serif text-xl font-semibold text-ink">
            Chi tiết tiến độ theo học phần
          </h2>

          <div
            className="inline-flex rounded-md border border-border bg-surface p-0.5 text-xs"
            role="tablist"
            aria-label="Lọc trạng thái bài học"
          >
            {(
              [
                { id: "all", label: "Tất cả" },
                { id: "pending", label: "Chưa học" },
                { id: "completed", label: "Đã hoàn thành" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={statusFilter === tab.id}
                onClick={() => setStatusFilter(tab.id)}
                className={
                  statusFilter === tab.id
                    ? "rounded px-3 py-1 font-semibold bg-card text-accent"
                    : "rounded px-3 py-1 font-medium text-ink-muted hover:text-ink"
                }
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          {groups.map((group) => {
            const groupDone = hydrated
              ? group.items.filter((d) => isDocCompleted(d.slugKey)).length
              : 0;
            const groupPct =
              group.items.length > 0
                ? Math.round((groupDone / group.items.length) * 100)
                : 0;

            const visibleItems = group.items.filter((d) => {
              const done = hydrated && isDocCompleted(d.slugKey);
              if (statusFilter === "completed") return done;
              if (statusFilter === "pending") return !done;
              return true;
            });

            if (visibleItems.length === 0) return null;

            return (
              <div
                key={group.id}
                className="overflow-hidden rounded-lg border border-border bg-card"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface/65 px-5 py-3.5">
                  <h3 className="font-serif text-base font-semibold text-ink">
                    {group.title}
                  </h3>
                  <div className="flex items-center gap-3">
                    <div className="hidden h-1.5 w-24 overflow-hidden rounded-full bg-bg sm:block">
                      <div
                        className="h-full rounded-full bg-accent transition-[width] duration-200"
                        style={{ width: `${groupPct}%` }}
                      />
                    </div>
                    <span className="font-mono text-xs text-ink-muted tabular-nums">
                      {groupDone}/{group.items.length} ({groupPct}%)
                    </span>
                  </div>
                </div>

                <ul className="divide-y divide-border">
                  {visibleItems.map((doc) => {
                    const completed = hydrated && isDocCompleted(doc.slugKey);
                    return (
                      <li
                        key={doc.slugKey}
                        className="flex items-center justify-between gap-3 px-5 py-3 transition-colors hover:bg-surface/40"
                      >
                        <div className="flex min-w-0 items-start gap-3">
                          <button
                            type="button"
                            onClick={() => toggleDocCompleted(doc.slugKey)}
                            aria-pressed={completed}
                            aria-label={
                              completed
                                ? `Bỏ đánh dấu hoàn thành: ${doc.title}`
                                : `Đánh dấu hoàn thành: ${doc.title}`
                            }
                            className="mt-0.5 shrink-0 text-ink-muted transition-colors hover:text-accent"
                          >
                            {completed ? (
                              <CheckCircle2 className="h-4.5 w-4.5 text-accent" />
                            ) : (
                              <Circle className="h-4.5 w-4.5" />
                            )}
                          </button>

                          <div className="min-w-0">
                            <Link
                              href={doc.href}
                              className={
                                completed
                                  ? "text-sm font-medium text-ink-muted line-through decoration-ink-muted/50 hover:text-accent hover:no-underline"
                                  : "text-sm font-medium text-ink hover:text-accent"
                              }
                            >
                              {doc.courseCode ? (
                                <span className="mr-1.5 font-mono text-xs font-semibold text-accent">
                                  {doc.courseCode}
                                </span>
                              ) : null}
                              {stripLeadingCourseCode(doc.title, doc.courseCode)}
                            </Link>
                            <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[11px] text-ink-muted tabular-nums">
                              <span>{LEVEL_LABELS[doc.level]}</span>
                              <span aria-hidden="true">·</span>
                              <span>Ước tính ~{doc.estimatedHours} giờ</span>
                              <span aria-hidden="true">·</span>
                              <span>Đọc {doc.readingMinutes} phút</span>
                            </div>
                          </div>
                        </div>

                        <Link
                          href={doc.href}
                          className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border bg-bg px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                        >
                          <span>{completed ? "Xem lại" : "Học bài"}</span>
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
