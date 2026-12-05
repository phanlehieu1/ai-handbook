"use client";

import { useState, type ReactNode } from "react";
import { List, PanelLeft, X } from "lucide-react";
import type { NavSection } from "@/lib/docs";
import type { TocItem } from "@/lib/markdown";
import { DocsSidebar } from "./DocsSidebar";
import { TableOfContents } from "./TableOfContents";

interface DocsShellProps {
  sections: NavSection[];
  currentSlugKey: string;
  toc: TocItem[];
  children: ReactNode;
}

export function DocsShell({
  sections,
  currentSlugKey,
  toc,
  children,
}: DocsShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  return (
    <div className="mx-auto max-w-[1520px] px-4 sm:px-6 xl:px-7 min-[1440px]:px-8">
      {/* Mobile / Tablet sub-toolbar */}
      <div className="sticky top-15 z-30 -mx-4 flex items-center justify-between gap-2 border-b border-border bg-bg/95 px-4 py-2.5 backdrop-blur-sm sm:-mx-6 sm:px-6 lg:hidden">
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-ink hover:border-accent"
        >
          <PanelLeft className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>Danh mục bài học</span>
        </button>

        {toc.length > 0 ? (
          <button
            type="button"
            onClick={() => setMobileTocOpen((prev) => !prev)}
            aria-expanded={mobileTocOpen}
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-ink hover:border-accent"
          >
            <List className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>Mục lục trang</span>
          </button>
        ) : null}
      </div>

      {/* Collapsible Mobile ToC */}
      {mobileTocOpen && toc.length > 0 ? (
        <div className="mt-3 rounded-lg border border-border bg-card p-4 lg:hidden">
          <TableOfContents
            toc={toc}
            onNavigate={() => setMobileTocOpen(false)}
          />
        </div>
      ) : null}

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen ? (
        <div
          className="fixed inset-0 z-50 flex bg-ink/40 backdrop-blur-[2px] lg:hidden dark:bg-black/60"
          role="dialog"
          aria-modal="true"
          aria-label="Danh mục tài liệu"
          onClick={() => setSidebarOpen(false)}
        >
          <div
            className="flex h-full w-[86%] max-w-xs flex-col border-r border-border bg-bg shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3.5">
              <span className="font-serif text-sm font-semibold text-ink">
                Danh mục học liệu
              </span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="rounded-md p-1 text-ink-muted hover:bg-surface hover:text-ink"
                aria-label="Đóng danh mục"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-4">
              <DocsSidebar
                sections={sections}
                currentSlugKey={currentSlugKey}
                onNavigate={() => setSidebarOpen(false)}
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* Desktop 3-Column Academic Layout */}
      <div className="lg:grid lg:grid-cols-[236px_minmax(0,1fr)] lg:gap-7 xl:grid-cols-[236px_minmax(0,1fr)_208px] xl:gap-7 min-[1440px]:grid-cols-[248px_minmax(0,1fr)_224px] min-[1440px]:gap-9 2xl:grid-cols-[256px_minmax(0,1fr)_232px] 2xl:gap-10">
        <aside className="hidden lg:block">
          <div className="sticky top-15 max-h-[calc(100vh-3.75rem)] overflow-y-auto py-8 pr-3">
            <DocsSidebar sections={sections} currentSlugKey={currentSlugKey} />
          </div>
        </aside>

        <main className="min-w-0 py-7 lg:py-10">
          <article className="doc-article mx-auto w-full max-w-[900px]">
            {children}
          </article>
        </main>

        <aside className="hidden xl:block">
          <div className="sticky top-15 max-h-[calc(100vh-3.75rem)] overflow-y-auto py-10 pl-1">
            <TableOfContents toc={toc} />
          </div>
        </aside>
      </div>
    </div>
  );
}
