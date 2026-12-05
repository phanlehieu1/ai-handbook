"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookText, RotateCcw, Search } from "lucide-react";
import { stripVietnameseAccents } from "@/lib/vietnamese";

export interface GlossaryItem {
  termEn: string;
  termVi: string;
  explanation: string;
  context: string;
  category: string;
  searchNormalized: string;
}

export interface GlossaryIndexData {
  categories: string[];
  items: GlossaryItem[];
}

interface GlossaryBrowserProps {
  initialData: GlossaryIndexData;
}

function compactCategoryLabel(cat: string): string {
  return cat
    .replace(/\s*\([^)]+\)\s*/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function GlossaryBrowser({ initialData }: GlossaryBrowserProps) {
  const [data, setData] = useState<GlossaryIndexData>(initialData);
  const [loading, setLoading] = useState(initialData.items.length === 0);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = params.get("q");
      if (q) setQuery(q);
    } catch {
      // Ignore URL parse errors
    }
  }, []);

  useEffect(() => {
    if (initialData.items.length > 0) return;
    let cancelled = false;
    fetch("/glossary-index.json")
      .then((res) => (res.ok ? (res.json() as Promise<GlossaryIndexData>) : null))
      .then((json) => {
        if (cancelled) return;
        if (json && Array.isArray(json.items)) {
          setData(json);
        }
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [initialData.items.length]);

  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of data.items) {
      map.set(item.category, (map.get(item.category) || 0) + 1);
    }
    return map;
  }, [data.items]);

  const filtered = useMemo(() => {
    const normalizedQuery = stripVietnameseAccents(query.trim());
    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);

    const matched = data.items.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }
      if (tokens.length > 0) {
        const hay =
          item.searchNormalized ||
          stripVietnameseAccents(
            `${item.termEn} ${item.termVi} ${item.explanation} ${item.context} ${item.category}`
          );
        for (const token of tokens) {
          if (!hay.includes(token)) return false;
        }
      }
      return true;
    });

    if (tokens.length === 0) return matched;

    const scoreItem = (item: GlossaryItem) => {
      const en = stripVietnameseAccents(item.termEn);
      const vi = stripVietnameseAccents(item.termVi);
      const exp = stripVietnameseAccents(item.explanation);
      let s = 0;
      if (en === normalizedQuery || vi === normalizedQuery) s += 200;
      else if (en.startsWith(normalizedQuery) || vi.startsWith(normalizedQuery)) s += 140;
      else if (en.includes(normalizedQuery) || vi.includes(normalizedQuery)) s += 100;
      else if (exp.includes(normalizedQuery)) s += 40;
      for (const tok of tokens) {
        if (en.includes(tok) || vi.includes(tok)) s += 25;
        else if (exp.includes(tok)) s += 10;
      }
      return s;
    };

    return [...matched].sort((a, b) => scoreItem(b) - scoreItem(a));
  }, [data.items, query, selectedCategory]);

  const hasFilter = query.trim().length > 0 || selectedCategory !== "all";

  return (
    <div className="space-y-6">
      <section
        aria-label="Tìm kiếm và lọc thuật ngữ AI"
        className="rounded-lg border border-border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              id="glossary-search"
              name="q"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tra cứu thuật ngữ Anh hoặc Việt (VD: Attention, lan truyen nguoc, KV cache)..."
              aria-label="Tra cứu thuật ngữ AI"
              className="w-full rounded-md border border-border bg-bg py-2 pr-3 pl-9 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
            />
          </div>

          <Link
            href="/docs/resources/ai-glossary-vi/"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md border border-border bg-surface px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <BookText className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>Đọc bản tài liệu đầy đủ</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {data.categories.length > 0 ? (
          <div
            className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-border pt-3.5"
            role="tablist"
            aria-label="Nhóm chủ đề thuật ngữ"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={
                selectedCategory === "all"
                  ? "rounded-md bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent"
                  : "rounded-md border border-border bg-bg px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-accent hover:text-ink"
              }
            >
              Tất cả{" "}
              <span className="ml-1 font-mono tabular-nums">
                ({data.items.length})
              </span>
            </button>

            {data.categories.map((cat) => {
              const active = selectedCategory === cat;
              const count = categoryCounts.get(cat) || 0;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={
                    active
                      ? "rounded-md bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent"
                      : "rounded-md border border-border bg-bg px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-accent hover:text-ink"
                  }
                >
                  {compactCategoryLabel(cat)}{" "}
                  <span className="ml-1 font-mono tabular-nums">({count})</span>
                </button>
              );
            })}
          </div>
        ) : null}

        <div className="mt-3 flex items-center justify-between text-xs text-ink-muted">
          <span className="font-mono tabular-nums">
            Hiển thị {filtered.length} / {data.items.length} thuật ngữ
          </span>
          {hasFilter ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("all");
              }}
              className="inline-flex items-center gap-1 text-xs font-medium text-ink hover:text-accent"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Đặt lại</span>
            </button>
          ) : null}
        </div>
      </section>

      {loading ? (
        <div className="rounded-lg border border-border bg-card px-6 py-12 text-center text-sm text-ink-muted">
          Đang tải chỉ mục từ điển thuật ngữ...
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-lg border border-border bg-card px-6 py-12 text-center">
          <p className="font-serif text-base font-semibold text-ink">
            Không tìm thấy thuật ngữ phù hợp
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            Thử nhập từ khóa tiếng Anh gốc hoặc tiếng Việt không dấu ngắn hơn.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden overflow-hidden rounded-lg border border-border bg-card md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="border-b border-border bg-surface text-xs font-semibold text-ink">
                <tr>
                  <th className="w-[21%] px-4 py-3">Thuật ngữ gốc (EN)</th>
                  <th className="w-[21%] px-4 py-3">Tiếng Việt chuẩn</th>
                  <th className="w-[38%] px-4 py-3">Giải thích dễ hiểu</th>
                  <th className="w-[20%] px-4 py-3">Ngữ cảnh / Ứng dụng</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((item, idx) => (
                  <tr
                    key={`${item.termEn}-${idx}`}
                    className="transition-colors hover:bg-surface/45"
                  >
                    <td className="px-4 py-3.5 align-top">
                      <div className="font-mono text-[13px] font-semibold text-ink">
                        {item.termEn}
                      </div>
                      {selectedCategory === "all" ? (
                        <div className="mt-1 text-[11px] text-ink-muted">
                          {item.category}
                        </div>
                      ) : null}
                    </td>
                    <td className="px-4 py-3.5 align-top font-medium text-accent">
                      {item.termVi}
                    </td>
                    <td className="px-4 py-3.5 align-top leading-relaxed text-ink">
                      {item.explanation}
                    </td>
                    <td className="px-4 py-3.5 align-top text-xs leading-relaxed text-ink-muted">
                      {item.context || "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Definition List */}
          <div className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-card md:hidden">
            {filtered.map((item, idx) => (
              <div key={`${item.termEn}-m-${idx}`} className="space-y-1.5 p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-mono text-sm font-semibold text-ink">
                    {item.termEn}
                  </span>
                  <span className="text-[11px] text-ink-muted">
                    {item.category}
                  </span>
                </div>
                <div className="text-sm font-medium text-accent">
                  {item.termVi}
                </div>
                <p className="text-sm leading-relaxed text-ink">
                  {item.explanation}
                </p>
                {item.context ? (
                  <p className="text-xs text-ink-muted">
                    <span className="font-medium text-ink">Ngữ cảnh:</span>{" "}
                    {item.context}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
