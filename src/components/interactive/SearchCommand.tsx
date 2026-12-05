"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  X,
  ArrowRight,
  FileText,
  BookOpen,
  Compass,
  GraduationCap,
  Languages,
} from "lucide-react";
import { CATEGORY_LABELS, stripVietnameseAccents } from "@/lib/vietnamese";

interface SearchIndexItem {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  description: string;
  category: string;
  institution: string;
  courseCode: string;
  level: string;
  tags: string[];
  headings: string[];
  excerpt: string;
  searchNormalized: string;
}

interface GlossaryEntry {
  termEn: string;
  termVi: string;
  explanation: string;
  context: string;
  category: string;
  searchNormalized: string;
}

interface GlossaryIndexPayload {
  categories: string[];
  items: GlossaryEntry[];
}

interface SearchCommandProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface QuickLink {
  href: string;
  title: string;
  subtitle: string;
  code?: string;
}

type UnifiedSearchResult =
  | { kind: "doc"; doc: SearchIndexItem; score: number }
  | { kind: "glossary"; term: GlossaryEntry; href: string; score: number };

const QUICK_LINKS: QuickLink[] = [
  {
    href: "/docs/roadmap/00-ai-roadmap-overview/",
    title: "Tổng quan Lộ trình học AI (0 → Chuyên gia)",
    subtitle: "6 giai đoạn có hệ thống từ Toán & Python đến LLM và ML Systems",
    code: "Lộ trình",
  },
  {
    href: "/docs/course-guides/stanford/cs336-llm-from-scratch/",
    title: "Stanford CS336 — Xây dựng LLM từ con số 0",
    subtitle: "BPE Tokenizer, Transformer, FlashAttention Triton, Scaling Laws, GRPO",
    code: "CS336",
  },
  {
    href: "/docs/course-guides/mit/mit-6s191-intro-deep-learning/",
    title: "MIT 6.S191 — Nhập môn Học sâu",
    subtitle: "Khóa học sâu sắc nét kèm bài thực hành PyTorch hiện đại",
    code: "6.S191",
  },
  {
    href: "/docs/course-guides/cmu/cmu-10714-deep-learning-systems/",
    title: "CMU 10-714 — Hệ thống Học sâu (Needle)",
    subtitle: "Tự xây dựng framework kiểu PyTorch từ Autograd đến CUDA backend",
    code: "10-714",
  },
  {
    href: "/courses/explore/",
    title: "Bộ lọc 60+ Khóa học AI Đại học Hàng đầu",
    subtitle: "Lọc theo Stanford, MIT, CMU, UC Berkeley, cấp độ và chủ đề",
    code: "Khám phá",
  },
  {
    href: "/glossary/",
    title: "Từ điển Thuật ngữ AI Anh–Việt (135 thuật ngữ)",
    subtitle: "Tra cứu nhanh thuật ngữ chuyên ngành AI không cần gõ dấu",
    code: "Từ điển",
  },
];

let cachedDocs: SearchIndexItem[] | null = null;
let cachedGlossary: GlossaryEntry[] | null = null;

function compactAlphaNum(input: string): string {
  return stripVietnameseAccents(input).replace(/[^a-z0-9]/g, "");
}

function scoreDocItem(
  item: SearchIndexItem,
  tokens: string[],
  fullQuery: string,
  compactQuery: string
): number {
  const normCode = stripVietnameseAccents(item.courseCode);
  const compactCode = compactAlphaNum(item.courseCode);

  const codeExactOrCompact =
    Boolean(compactCode) &&
    compactQuery.length >= 3 &&
    (compactCode === compactQuery || compactCode.includes(compactQuery));

  if (!codeExactOrCompact) {
    for (const token of tokens) {
      if (!item.searchNormalized.includes(token)) {
        return -1;
      }
    }
  }

  let score = 10;
  const normTitle = stripVietnameseAccents(item.title);
  const normShort = stripVietnameseAccents(item.shortTitle);
  const normInst = stripVietnameseAccents(item.institution);
  const normTags = stripVietnameseAccents(item.tags.join(" "));

  if (codeExactOrCompact || (normCode && normCode.includes(fullQuery))) {
    score += 130;
  }
  if (normTitle.includes(fullQuery)) {
    score += 80;
  } else if (normShort.includes(fullQuery)) {
    score += 65;
  }
  if (normInst && normInst.includes(fullQuery)) {
    score += 40;
  }
  if (normTags.includes(fullQuery)) {
    score += 35;
  }

  for (const token of tokens) {
    if (normCode && normCode.includes(token)) score += 35;
    if (normTitle.includes(token)) score += 20;
    if (normInst && normInst.includes(token)) score += 12;
    if (normTags.includes(token)) score += 10;
  }

  if (item.category === "course-guide") score += 4;
  if (item.category === "roadmap") score += 5;

  return score;
}

function scoreGlossaryItem(
  term: GlossaryEntry,
  tokens: string[],
  fullQuery: string
): number {
  for (const token of tokens) {
    if (!term.searchNormalized.includes(token)) {
      return -1;
    }
  }
  let score = 8;
  const normEn = stripVietnameseAccents(term.termEn);
  const normVi = stripVietnameseAccents(term.termVi);
  if (normEn === fullQuery || normVi === fullQuery) score += 110;
  else if (normEn.includes(fullQuery) || normVi.includes(fullQuery)) score += 65;
  for (const token of tokens) {
    if (normEn.includes(token) || normVi.includes(token)) score += 20;
  }
  return score;
}

export function SearchCommand({ open, onOpenChange }: SearchCommandProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const [query, setQuery] = useState("");
  const [items, setItems] = useState<SearchIndexItem[]>(cachedDocs ?? []);
  const [glossaryItems, setGlossaryItems] = useState<GlossaryEntry[]>(
    cachedGlossary ?? []
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Global keyboard shortcuts: Ctrl+K / Cmd+K
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      } else if (event.key === "Escape" && open) {
        event.preventDefault();
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  // Fetch /search-index.json and /glossary-index.json once when opened
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => inputRef.current?.focus(), 10);

    if (cachedDocs && cachedGlossary) {
      setItems(cachedDocs);
      setGlossaryItems(cachedGlossary);
    } else {
      let cancelled = false;
      setLoading(true);
      setError(null);
      Promise.all([
        fetch("/search-index.json").then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json() as Promise<SearchIndexItem[]>;
        }),
        fetch("/glossary-index.json")
          .then((res) =>
            res.ok ? (res.json() as Promise<GlossaryIndexPayload>) : { categories: [], items: [] }
          )
          .catch(() => ({ categories: [], items: [] })),
      ])
        .then(([docsData, glossData]) => {
          if (cancelled) return;
          cachedDocs = Array.isArray(docsData) ? docsData : [];
          cachedGlossary = Array.isArray(glossData?.items) ? glossData.items : [];
          setItems(cachedDocs);
          setGlossaryItems(cachedGlossary);
          setLoading(false);
        })
        .catch(() => {
          if (cancelled) return;
          setError("Chưa thể tải chỉ mục tìm kiếm lúc này.");
          setLoading(false);
        });
      return () => {
        cancelled = true;
        document.body.style.overflow = prevOverflow;
      };
    }

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const { docResults, glossaryResults, combinedResults } = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      return {
        docResults: [] as UnifiedSearchResult[],
        glossaryResults: [] as UnifiedSearchResult[],
        combinedResults: [] as UnifiedSearchResult[],
      };
    }
    const normalized = stripVietnameseAccents(trimmed);
    const compactQuery = compactAlphaNum(trimmed);
    const tokens = normalized.split(/\s+/).filter(Boolean);
    if (tokens.length === 0) {
      return {
        docResults: [] as UnifiedSearchResult[],
        glossaryResults: [] as UnifiedSearchResult[],
        combinedResults: [] as UnifiedSearchResult[],
      };
    }

    const docs: UnifiedSearchResult[] = items
      .map((doc) => ({
        kind: "doc" as const,
        doc,
        score: scoreDocItem(doc, tokens, normalized, compactQuery),
      }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);

    const terms: UnifiedSearchResult[] = glossaryItems
      .map((term) => ({
        kind: "glossary" as const,
        term,
        href: `/glossary/?q=${encodeURIComponent(term.termEn)}`,
        score: scoreGlossaryItem(term, tokens, normalized),
      }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);

    return {
      docResults: docs,
      glossaryResults: terms,
      combinedResults: [...docs, ...terms],
    };
  }, [items, glossaryItems, query]);

  const isSearching = query.trim().length > 0;
  const totalSelectable = isSearching ? combinedResults.length : QUICK_LINKS.length;

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    const container = listRef.current;
    if (!container) return;
    const activeEl = container.querySelector<HTMLElement>(
      `[data-search-idx="${activeIndex}"]`
    );
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  const navigateTo = useCallback(
    (href: string) => {
      onOpenChange(false);
      setQuery("");
      router.push(href);
    },
    [onOpenChange, router]
  );

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (totalSelectable === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % totalSelectable);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + totalSelectable) % totalSelectable);
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (isSearching) {
        const chosen = combinedResults[activeIndex];
        if (chosen) {
          navigateTo(chosen.kind === "doc" ? chosen.doc.href : chosen.href);
        }
      } else {
        const chosen = QUICK_LINKS[activeIndex];
        if (chosen) navigateTo(chosen.href);
      }
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-ink/40 px-4 pt-[10vh] backdrop-blur-[2px] dark:bg-black/65"
      role="dialog"
      aria-modal="true"
      aria-label="Tìm kiếm tài liệu, khóa học và thuật ngữ AI"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-border bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
          <Search
            className="h-4.5 w-4.5 shrink-0 text-ink-muted"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Tìm bài học, mã môn (CS336, 10 714), thuật ngữ (GRPO, PagedAttention)..."
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
            aria-label="Từ khóa tìm kiếm"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="rounded p-1 text-ink-muted hover:bg-surface hover:text-ink"
              aria-label="Xóa từ khóa"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="rounded border border-border px-1.5 py-0.5 font-mono text-[11px] text-ink-muted hover:text-ink"
          >
            ESC
          </button>
        </div>

        <div
          ref={listRef}
          className="max-h-[60vh] overflow-y-auto p-2"
          role="listbox"
        >
          {loading ? (
            <div className="px-4 py-8 text-center text-sm text-ink-muted">
              Đang tải chỉ mục học liệu &amp; từ điển...
            </div>
          ) : error ? (
            <div className="px-4 py-8 text-center text-sm text-ink-muted">
              {error}
            </div>
          ) : !isSearching ? (
            <div>
              <div className="px-3 py-2 text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                Lối tắt học liệu nổi bật
              </div>
              <ul className="space-y-0.5">
                {QUICK_LINKS.map((link, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <li key={link.href}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        data-search-idx={idx}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => navigateTo(link.href)}
                        className={
                          isActive
                            ? "flex w-full items-center justify-between gap-3 rounded-lg bg-accent-soft px-3 py-2.5 text-left transition-colors"
                            : "flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-surface"
                        }
                      >
                        <div className="flex min-w-0 items-start gap-3">
                          <Compass
                            className={
                              isActive
                                ? "mt-0.5 h-4 w-4 shrink-0 text-accent"
                                : "mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
                            }
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <div className="truncate text-sm font-medium text-ink">
                              {link.title}
                            </div>
                            <div className="truncate text-xs text-ink-muted">
                              {link.subtitle}
                            </div>
                          </div>
                        </div>
                        {link.code ? (
                          <span className="shrink-0 font-mono text-[11px] text-ink-muted">
                            {link.code}
                          </span>
                        ) : null}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : combinedResults.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-medium text-ink">
                Không tìm thấy kết quả phù hợp với &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                Thử tìm theo mã môn học (CS229, CS336, 18.06, 10-714), tên trường
                (Stanford, MIT, CMU) hoặc thuật ngữ (LoRA, GRPO, Attention).
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {docResults.length > 0 ? (
                <div>
                  <div className="flex items-center justify-between px-3 py-2 text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                    <span>Tài liệu &amp; Học liệu</span>
                    <span className="font-mono tabular-nums">
                      {docResults.length} kết quả
                    </span>
                  </div>
                  <ul className="space-y-0.5">
                    {docResults.map((entry, idx) => {
                      if (entry.kind !== "doc") return null;
                      const item = entry.doc;
                      const isActive = idx === activeIndex;
                      const categoryLabel =
                        CATEGORY_LABELS[item.category] || item.category;
                      const Icon =
                        item.category === "course-guide"
                          ? GraduationCap
                          : item.category === "roadmap"
                            ? BookOpen
                            : FileText;

                      return (
                        <li key={item.href}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={isActive}
                            data-search-idx={idx}
                            onMouseEnter={() => setActiveIndex(idx)}
                            onClick={() => navigateTo(item.href)}
                            className={
                              isActive
                                ? "flex w-full items-start justify-between gap-3 rounded-lg bg-accent-soft px-3 py-2.5 text-left transition-colors"
                                : "flex w-full items-start justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-surface"
                            }
                          >
                            <div className="flex min-w-0 items-start gap-3">
                              <Icon
                                className={
                                  isActive
                                    ? "mt-0.5 h-4 w-4 shrink-0 text-accent"
                                    : "mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
                                }
                                aria-hidden="true"
                              />
                              <div className="min-w-0 space-y-0.5">
                                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                                  {item.courseCode ? (
                                    <span className="font-mono text-xs font-semibold text-accent">
                                      {item.courseCode}
                                    </span>
                                  ) : null}
                                  <span className="truncate text-sm font-medium text-ink">
                                    {item.title}
                                  </span>
                                </div>
                                <div className="flex flex-wrap items-center gap-x-2 text-[11px] text-ink-muted">
                                  <span>{categoryLabel}</span>
                                  {item.institution ? (
                                    <>
                                      <span aria-hidden="true">·</span>
                                      <span>{item.institution}</span>
                                    </>
                                  ) : null}
                                </div>
                                <p className="line-clamp-1 text-xs text-ink-muted">
                                  {item.description || item.excerpt}
                                </p>
                              </div>
                            </div>

                            <ArrowRight
                              className={
                                isActive
                                  ? "mt-1 h-4 w-4 shrink-0 text-accent"
                                  : "mt-1 h-4 w-4 shrink-0 text-ink-muted opacity-0"
                              }
                              aria-hidden="true"
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : null}

              {glossaryResults.length > 0 ? (
                <div>
                  <div className="flex items-center justify-between px-3 py-2 text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                    <span>Thuật ngữ Từ điển AI</span>
                    <span className="font-mono tabular-nums">
                      {glossaryResults.length} mục
                    </span>
                  </div>
                  <ul className="space-y-0.5">
                    {glossaryResults.map((entry, gIdx) => {
                      if (entry.kind !== "glossary") return null;
                      const idx = docResults.length + gIdx;
                      const isActive = idx === activeIndex;
                      return (
                        <li key={`${entry.term.termEn}-${gIdx}`}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={isActive}
                            data-search-idx={idx}
                            onMouseEnter={() => setActiveIndex(idx)}
                            onClick={() => navigateTo(entry.href)}
                            className={
                              isActive
                                ? "flex w-full items-start justify-between gap-3 rounded-lg bg-accent-soft px-3 py-2.5 text-left transition-colors"
                                : "flex w-full items-start justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-surface"
                            }
                          >
                            <div className="flex min-w-0 items-start gap-3">
                              <Languages
                                className={
                                  isActive
                                    ? "mt-0.5 h-4 w-4 shrink-0 text-accent"
                                    : "mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
                                }
                                aria-hidden="true"
                              />
                              <div className="min-w-0 space-y-0.5">
                                <div className="flex flex-wrap items-center gap-x-2">
                                  <span className="font-mono text-xs font-semibold text-accent">
                                    {entry.term.termEn}
                                  </span>
                                  <span className="text-sm font-medium text-ink">
                                    {entry.term.termVi}
                                  </span>
                                </div>
                                <p className="line-clamp-1 text-xs text-ink-muted">
                                  {entry.term.explanation}
                                </p>
                              </div>
                            </div>
                            <ArrowRight
                              className={
                                isActive
                                  ? "mt-1 h-4 w-4 shrink-0 text-accent"
                                  : "mt-1 h-4 w-4 shrink-0 text-ink-muted opacity-0"
                              }
                              aria-hidden="true"
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : null}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface/70 px-4 py-2 text-[11px] text-ink-muted">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded border border-border bg-card px-1 py-0.5 font-mono">
                ↑↓
              </kbd>{" "}
              chọn
            </span>
            <span>
              <kbd className="rounded border border-border bg-card px-1 py-0.5 font-mono">
                Enter
              </kbd>{" "}
              mở
            </span>
            <span>
              <kbd className="rounded border border-border bg-card px-1 py-0.5 font-mono">
                Esc
              </kbd>{" "}
              đóng
            </span>
          </div>
          <span>Tìm toàn văn 35 tài liệu + 135 thuật ngữ (có/không dấu)</span>
        </div>
      </div>
    </div>
  );
}
