"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronDown, ChevronRight } from "lucide-react";
import type { NavSection } from "@/lib/docs";
import { stripLeadingCourseCode } from "@/lib/vietnamese";
import { useProgress } from "@/components/providers/ProgressProvider";

interface DocsSidebarProps {
  sections: NavSection[];
  currentSlugKey: string;
  onNavigate?: () => void;
}

export function DocsSidebar({
  sections,
  currentSlugKey,
  onNavigate,
}: DocsSidebarProps) {
  const navRef = useRef<HTMLElement | null>(null);
  const { hydrated, isDocCompleted } = useProgress();
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const active = navRef.current?.querySelector<HTMLElement>(
      '[aria-current="page"]'
    );
    active?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [currentSlugKey]);

  const toggleSection = (id: string) => {
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <nav
      ref={navRef}
      aria-label="Danh mục tài liệu học tập"
      className="space-y-5 pb-10"
    >
      {sections.map((section) => {
        const isCollapsed = Boolean(collapsed[section.id]);
        const doneCount = hydrated
          ? section.items.filter((item) => isDocCompleted(item.slugKey)).length
          : 0;

        return (
          <div key={section.id}>
            <button
              type="button"
              onClick={() => toggleSection(section.id)}
              aria-expanded={!isCollapsed}
              className="flex w-full items-center justify-between gap-2 py-1 text-left text-[11px] font-semibold tracking-[0.05em] leading-snug text-ink-muted uppercase transition-colors hover:text-ink"
            >
              <span className="flex items-center gap-1.5">
                {isCollapsed ? (
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 text-ink-muted"
                    aria-hidden="true"
                  />
                ) : (
                  <ChevronDown
                    className="h-3.5 w-3.5 shrink-0 text-ink-muted"
                    aria-hidden="true"
                  />
                )}
                <span>{section.title}</span>
              </span>
              {hydrated && doneCount > 0 ? (
                <span className="shrink-0 font-mono text-[10.5px] font-normal text-accent tabular-nums">
                  {doneCount}/{section.items.length}
                </span>
              ) : null}
            </button>

            {!isCollapsed ? (
              <ul className="mt-1.5 ml-[6px] space-y-0.5 border-l border-border pl-3">
                {section.items.map((item) => {
                  const isActive = item.slugKey === currentSlugKey;
                  const completed = hydrated && isDocCompleted(item.slugKey);

                  return (
                    <li key={item.slugKey} className="relative">
                      {isActive ? (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute top-1.5 bottom-1.5 -left-[13px] w-[2px] rounded-full bg-accent"
                        />
                      ) : null}
                      <Link
                        href={item.href}
                        onClick={onNavigate}
                        aria-current={isActive ? "page" : undefined}
                        className={
                          isActive
                            ? "flex items-start justify-between gap-2 rounded-md bg-accent-soft px-2.5 py-1.5 text-[13px] font-medium text-accent ring-1 ring-inset ring-accent/25"
                            : "flex items-start justify-between gap-2 rounded-md px-2.5 py-1.5 text-[13px] text-ink-muted transition-colors hover:bg-surface hover:text-ink"
                        }
                      >
                        <span className="min-w-0 leading-snug">
                          {item.courseCode ? (
                            <span
                              className={
                                isActive
                                  ? "mr-1.5 font-mono text-[11px] font-semibold text-accent"
                                  : "mr-1.5 font-mono text-[11px] text-ink-muted"
                              }
                            >
                              {item.courseCode}
                            </span>
                          ) : null}
                          <span>
                            {stripLeadingCourseCode(
                              item.shortTitle,
                              item.courseCode
                            )}
                          </span>
                        </span>

                        {completed ? (
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                            aria-label="Đã hoàn thành"
                          />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
        );
      })}
    </nav>
  );
}
