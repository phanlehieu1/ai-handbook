"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { TocItem } from "@/lib/markdown";

interface TableOfContentsProps {
  toc: TocItem[];
  onNavigate?: () => void;
}

interface FloatingTooltipState {
  itemId: string;
  text: string;
  top: number;
  left: number;
}

const ACTIVATION_OFFSET = 104;
const DESKTOP_MIN_WIDTH = 1280;
const HOVER_DELAY_MS = 110;

export function TableOfContents({ toc, onNavigate }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(toc[0]?.id ?? "");
  const [mounted, setMounted] = useState(false);
  const [tooltip, setTooltip] = useState<FloatingTooltipState | null>(null);
  const hoverTimerRef = useRef<number | null>(null);
  const tooltipId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  const clearHoverTimer = useCallback(() => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  const hideTooltip = useCallback(() => {
    clearHoverTimer();
    setTooltip(null);
  }, [clearHoverTimer]);

  const maybeShowTooltip = useCallback(
    (item: TocItem, anchorEl: HTMLAnchorElement, immediate: boolean) => {
      if (typeof window === "undefined" || window.innerWidth < DESKTOP_MIN_WIDTH) {
        return;
      }

      const labelEl = anchorEl.querySelector<HTMLElement>("[data-toc-label]");
      const isTruncated = labelEl
        ? labelEl.scrollHeight > labelEl.clientHeight + 1
        : anchorEl.scrollHeight > anchorEl.clientHeight + 1;
      const isShortened = item.shortText !== item.text;

      if (!isShortened && !isTruncated) {
        hideTooltip();
        return;
      }

      clearHoverTimer();

      const showNow = () => {
        if (window.innerWidth < DESKTOP_MIN_WIDTH) return;
        const rect = anchorEl.getBoundingClientRect();
        const top = Math.min(
          window.innerHeight - 28,
          Math.max(28, rect.top + rect.height / 2)
        );
        const left = Math.max(16, rect.left - 12);
        setTooltip({
          itemId: item.id,
          text: item.text,
          top,
          left,
        });
      };

      if (immediate) {
        showNow();
      } else {
        hoverTimerRef.current = window.setTimeout(() => {
          hoverTimerRef.current = null;
          showNow();
        }, HOVER_DELAY_MS);
      }
    },
    [clearHoverTimer, hideTooltip]
  );

  // Dismiss tooltip on any scroll, resize, or Escape key
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        hideTooltip();
      }
    };

    window.addEventListener("scroll", hideTooltip, {
      capture: true,
      passive: true,
    });
    window.addEventListener("resize", hideTooltip, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearHoverTimer();
      window.removeEventListener("scroll", hideTooltip, true);
      window.removeEventListener("resize", hideTooltip);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [clearHoverTimer, hideTooltip]);

  // Accurate scroll-spy combining rAF-throttled scroll listener + IntersectionObserver
  useEffect(() => {
    if (toc.length === 0) return;
    setActiveId(toc[0].id);

    const headingElements = toc
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (headingElements.length === 0) return;

    let rafId: number | null = null;

    const computeActiveId = () => {
      const docEl = document.documentElement;
      const isScrollable = docEl.scrollHeight > window.innerHeight + 32;
      const atBottom =
        isScrollable &&
        window.scrollY > 40 &&
        window.scrollY + window.innerHeight >= docEl.scrollHeight - 24;

      if (atBottom) {
        setActiveId(headingElements[headingElements.length - 1].id);
        return;
      }

      let currentId = headingElements[0].id;
      for (const el of headingElements) {
        if (el.getBoundingClientRect().top <= ACTIVATION_OFFSET) {
          currentId = el.id;
        } else {
          break;
        }
      }
      setActiveId(currentId);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        computeActiveId();
      });
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(scheduleUpdate, {
            rootMargin: "-80px 0px -60% 0px",
            threshold: [0, 0.1],
          })
        : null;

    if (observer) {
      headingElements.forEach((el) => observer.observe(el));
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    computeActiveId();

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      observer?.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [toc]);

  if (toc.length === 0) return null;

  return (
    <>
      <nav aria-label="Mục lục trong trang">
        <div className="mb-3 text-[11px] font-semibold tracking-[0.06em] text-ink-muted uppercase">
          Trong trang này
        </div>
        <ul className="relative space-y-0.5 border-l border-border">
          {toc.map((item) => {
            const isActive = item.id === activeId;
            const isTooltipActive = tooltip?.itemId === item.id;
            const isH3 = item.depth === 3;

            return (
              <li key={item.id} className="relative">
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1 bottom-1 -left-[1px] w-[2px] rounded-full bg-accent"
                  />
                ) : null}
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  aria-describedby={isTooltipActive ? tooltipId : undefined}
                  onClick={() => {
                    setActiveId(item.id);
                    hideTooltip();
                    onNavigate?.();
                  }}
                  onMouseEnter={(e) =>
                    maybeShowTooltip(item, e.currentTarget, false)
                  }
                  onMouseLeave={hideTooltip}
                  onFocus={(e) =>
                    maybeShowTooltip(item, e.currentTarget, true)
                  }
                  onBlur={hideTooltip}
                  className={
                    isH3
                      ? isActive
                        ? "block py-1 pl-6 text-[12px] leading-[1.42] font-medium text-accent transition-colors"
                        : "block py-1 pl-6 text-[12px] leading-[1.42] text-ink-muted/80 transition-colors hover:text-ink"
                      : isActive
                        ? "block py-1 pl-3.5 text-[12.5px] leading-[1.42] font-medium text-accent transition-colors"
                        : "block py-1 pl-3.5 text-[12.5px] leading-[1.42] font-medium text-ink-muted transition-colors hover:text-ink"
                  }
                >
                  <span data-toc-label="" className="line-clamp-2">
                    {item.shortText}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {mounted && tooltip
        ? createPortal(
            <div
              id={tooltipId}
              role="tooltip"
              style={{
                position: "fixed",
                top: `${tooltip.top}px`,
                left: `${tooltip.left}px`,
                transform: "translate(-100%, -50%)",
              }}
              className="pointer-events-none z-50 max-w-[340px] rounded-md border border-border bg-card px-3 py-2 text-xs leading-relaxed font-medium text-ink shadow-lg ring-1 ring-ink/5 dark:shadow-black/50 dark:ring-white/10"
            >
              {tooltip.text}
            </div>,
            document.body
          )
        : null}
    </>
  );
}
