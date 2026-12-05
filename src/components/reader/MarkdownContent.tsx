"use client";

import {
  forwardRef,
  memo,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useProgress } from "@/components/providers/ProgressProvider";

interface MarkdownContentProps {
  html: string;
  slugKey: string;
}

interface ExpandedTableState {
  html: string;
  title: string;
  cols: number;
}

interface ColumnWidthHint {
  minWidth?: string;
  maxWidth?: string;
}

const RawMarkdownHtml = memo(
  forwardRef<HTMLDivElement, { html: string }>(function RawMarkdownHtml(
    { html },
    ref
  ) {
    return (
      <div
        ref={ref}
        className="prose-academic"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  })
);

function decodeBase64Utf8(b64: string): string {
  const binary = window.atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder("utf-8").decode(bytes);
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function getColumnWidthHint(
  rawHeader: string,
  totalCols: number
): ColumnWidthHint {
  const header = rawHeader.trim().toLowerCase();

  if (totalCols < 4) {
    if (/^(?:tuần|quý|mã môn|cấp độ|thời lượng)/.test(header)) {
      return { minWidth: "5.5rem", maxWidth: "9.5rem" };
    }
    return {};
  }

  // Ultra-compact numeric / sequence columns
  if (/^(?:tuần(?:\s+học)?|quý|tập\s*\/\s*bài|bài giảng|stt)$/.test(header)) {
    return { minWidth: "4.75rem", maxWidth: "7rem" };
  }

  // Compact metadata columns (5.5rem–8.5rem)
  if (
    /^(?:thời lượng|mã môn|mã\s*\/\s*nguồn|cấp độ|khoa\s*\/\s*viện)/.test(
      header
    )
  ) {
    return { minWidth: "5.5rem", maxWidth: "8.5rem" };
  }

  // Compact stage / module identifiers
  if (
    /^(?:giai đoạn|chặng học|học phần|ngày trong tuần|quy mô)/.test(header) &&
    header.length <= 20
  ) {
    return { minWidth: "6.25rem", maxWidth: "9.5rem" };
  }

  // Action / link columns
  if (
    /^(?:học liệu tiếng việt|trang học liệu|trang chủ|đường dẫn|tài liệu chi tiết)/.test(
      header
    )
  ) {
    return { minWidth: "7.5rem", maxWidth: "11rem" };
  }

  // Attribution / category columns
  if (
    /^(?:trường\s*\/\s*nguồn|tác giả|nhóm chủ đề|giảng viên)/.test(header)
  ) {
    return { minWidth: "7.5rem", maxWidth: "11.5rem" };
  }

  // Wide descriptive content columns (>= 12rem)
  if (
    /^(?:nội dung|cột mốc|mốc dự án|kiến thức|trọng tâm|điểm nổi bật|điểm nhấn|giải thích|ngữ cảnh|hoạt động|sản phẩm|bài tập|dự án|phạm vi|khái niệm|thực hành|thư viện|vai trò|khóa bổ trợ)/.test(
      header
    )
  ) {
    return { minWidth: "12.5rem" };
  }

  // Subject / title columns
  if (
    /^(?:tên khóa học|khóa học|tên sách|chủ đề|tên bài giảng|thuật ngữ|bản dịch|tài liệu|học phần|trụ cột)/.test(
      header
    )
  ) {
    return { minWidth: "9.5rem" };
  }

  return { minWidth: "7rem" };
}

function findPrecedingHeadingText(el: HTMLElement): string {
  let sibling = el.previousElementSibling;
  while (sibling) {
    if (/^H[2-4]$/.test(sibling.tagName)) {
      const clone = sibling.cloneNode(true) as HTMLElement;
      clone.querySelectorAll(".heading-anchor").forEach((n) => n.remove());
      const text = clone.textContent?.trim();
      if (text) return text;
    }
    sibling = sibling.previousElementSibling;
  }
  return "Chế độ xem mở rộng bảng";
}

function isInternalSpaHref(href: string): boolean {
  return (
    href.startsWith("/docs/") ||
    href.startsWith("/courses/") ||
    href.startsWith("/glossary/") ||
    href.startsWith("/progress/")
  );
}

export function MarkdownContent({ html, slugKey }: MarkdownContentProps) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const renderCounterRef = useRef(0);
  const [zoomedSvg, setZoomedSvg] = useState<string | null>(null);
  const [expandedTable, setExpandedTable] = useState<ExpandedTableState | null>(
    null
  );
  const { resolvedTheme, themeReady } = useTheme();
  const { state, toggleCheckedItem } = useProgress();

  const toggleRef = useRef(toggleCheckedItem);
  toggleRef.current = toggleCheckedItem;

  // Effect 1: Enhance links, tables, code copy buttons, and checkbox listeners
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const cleanups: Array<() => void> = [];

    // 1. External links open in new tab; internal app links use client-side SPA routing
    const links = container.querySelectorAll<HTMLAnchorElement>("a[href]");
    links.forEach((a) => {
      const href = a.getAttribute("href") || "";
      if (href.startsWith("http://") || href.startsWith("https://")) {
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener noreferrer");
      } else if (isInternalSpaHref(href)) {
        const onLinkClick = (event: MouseEvent) => {
          if (
            event.defaultPrevented ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey ||
            event.button !== 0
          ) {
            return;
          }
          event.preventDefault();
          router.push(href);
        };
        a.addEventListener("click", onLinkClick);
        cleanups.push(() => a.removeEventListener("click", onLinkClick));
      }
    });

    // 2. Wrap standalone tables with responsive toolbar, scroll fades, density & expand modal
    const tables = container.querySelectorAll<HTMLTableElement>("table");
    tables.forEach((table) => {
      const headerCells = Array.from(
        table.querySelectorAll<HTMLTableCellElement>("thead th")
      );
      const firstRowCells =
        headerCells.length > 0
          ? headerCells
          : Array.from(
              table.querySelectorAll<HTMLTableCellElement>(
                "tr:first-child > th, tr:first-child > td"
              )
            );

      const cols = firstRowCells.length;
      const isWide = cols >= 4;
      const isDense = cols >= 5;
      const firstHeaderText = firstRowCells[0]?.textContent?.trim() ?? "";
      const isStickyCol = cols >= 4 && firstHeaderText.length <= 28;

      // Apply column width hints once per table
      if (!table.hasAttribute("data-col-sized") && headerCells.length > 0) {
        headerCells.forEach((th) => {
          const hint = getColumnWidthHint(th.textContent || "", cols);
          if (hint.minWidth) th.style.minWidth = hint.minWidth;
          if (hint.maxWidth) th.style.maxWidth = hint.maxWidth;
        });
        table.setAttribute("data-col-sized", "true");
      }

      let outer = table.closest<HTMLDivElement>(".table-outer");
      let viewport: HTMLDivElement | null = null;
      let wrapper: HTMLDivElement | null = null;
      let expandBtn: HTMLButtonElement | null = null;
      let hintEl: HTMLSpanElement | null = null;

      if (!outer) {
        outer = document.createElement("div");
        outer.className = "table-outer";
        if (isWide) outer.setAttribute("data-wide", "true");
        if (isDense) outer.setAttribute("data-show-toolbar", "true");

        const toolbar = document.createElement("div");
        toolbar.className = "table-toolbar";

        hintEl = document.createElement("span");
        hintEl.className = "table-toolbar-hint";
        hintEl.textContent = `${cols} cột`;

        expandBtn = document.createElement("button");
        expandBtn.type = "button";
        expandBtn.className = "table-expand-btn";
        expandBtn.setAttribute("aria-label", "Mở rộng bảng để xem đầy đủ");
        expandBtn.innerHTML =
          '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg><span>Mở rộng bảng</span>';

        toolbar.appendChild(hintEl);
        toolbar.appendChild(expandBtn);

        viewport = document.createElement("div");
        viewport.className = "table-scroll-viewport";
        if (isStickyCol) viewport.setAttribute("data-sticky-col", "true");

        wrapper = document.createElement("div");
        wrapper.className = "table-scroll-wrapper";
        if (isDense) wrapper.setAttribute("data-dense", "true");
        if (isStickyCol) wrapper.setAttribute("data-sticky-col", "true");

        const fadeLeft = document.createElement("div");
        fadeLeft.className = "table-fade-left";
        fadeLeft.setAttribute("aria-hidden", "true");

        const fadeRight = document.createElement("div");
        fadeRight.className = "table-fade-right";
        fadeRight.setAttribute("aria-hidden", "true");

        table.parentNode?.insertBefore(outer, table);
        wrapper.appendChild(table);
        viewport.appendChild(wrapper);
        viewport.appendChild(fadeLeft);
        viewport.appendChild(fadeRight);
        outer.appendChild(toolbar);
        outer.appendChild(viewport);
      } else {
        viewport = outer.querySelector<HTMLDivElement>(".table-scroll-viewport");
        wrapper = outer.querySelector<HTMLDivElement>(".table-scroll-wrapper");
        expandBtn = outer.querySelector<HTMLButtonElement>(".table-expand-btn");
        hintEl = outer.querySelector<HTMLSpanElement>(".table-toolbar-hint");
      }

      if (outer && viewport && wrapper) {
        const outerEl = outer;
        const viewportEl = viewport;
        const wrapperEl = wrapper;
        const hintNode = hintEl;

        const updateScrollIndicators = () => {
          const maxScroll = wrapperEl.scrollWidth - wrapperEl.clientWidth;
          const hasOverflow = maxScroll > 2;
          const canScrollLeft = hasOverflow && wrapperEl.scrollLeft > 2;
          const canScrollRight =
            hasOverflow && wrapperEl.scrollLeft < maxScroll - 2;

          outerEl.setAttribute("data-overflow", hasOverflow ? "true" : "false");
          viewportEl.setAttribute(
            "data-overflow",
            hasOverflow ? "true" : "false"
          );
          viewportEl.setAttribute(
            "data-can-scroll-left",
            canScrollLeft ? "true" : "false"
          );
          viewportEl.setAttribute(
            "data-can-scroll-right",
            canScrollRight ? "true" : "false"
          );

          if (hintNode) {
            hintNode.textContent = hasOverflow
              ? `${cols} cột · Cuộn ngang để xem thêm`
              : `${cols} cột`;
          }
        };

        updateScrollIndicators();

        wrapperEl.addEventListener("scroll", updateScrollIndicators, {
          passive: true,
        });
        cleanups.push(() =>
          wrapperEl.removeEventListener("scroll", updateScrollIndicators)
        );

        if (typeof ResizeObserver !== "undefined") {
          const ro = new ResizeObserver(() => updateScrollIndicators());
          ro.observe(wrapperEl);
          ro.observe(table);
          cleanups.push(() => ro.disconnect());
        } else {
          window.addEventListener("resize", updateScrollIndicators, {
            passive: true,
          });
          cleanups.push(() =>
            window.removeEventListener("resize", updateScrollIndicators)
          );
        }

        if (expandBtn) {
          const buttonEl = expandBtn;
          const onExpand = () => {
            const clone = table.cloneNode(true) as HTMLTableElement;
            clone
              .querySelectorAll<HTMLTableCellElement>("th, td")
              .forEach((cell) => {
                cell.style.maxWidth = "";
              });
            setExpandedTable({
              html: clone.outerHTML,
              title: findPrecedingHeadingText(outerEl),
              cols,
            });
          };
          buttonEl.addEventListener("click", onExpand);
          cleanups.push(() => buttonEl.removeEventListener("click", onExpand));
        }
      }
    });

    // 3. Inject Copy button into every <pre> block
    const preBlocks = container.querySelectorAll<HTMLPreElement>("pre");
    preBlocks.forEach((pre) => {
      let btn = pre.querySelector<HTMLButtonElement>(".code-copy-btn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "code-copy-btn";
        btn.textContent = "Sao chép";
        btn.setAttribute("aria-label", "Sao chép đoạn mã");
        pre.appendChild(btn);
      }

      const copyBtn = btn;
      let timerId: number | null = null;
      const onClick = async () => {
        const codeEl = pre.querySelector("code");
        const rawText = codeEl ? codeEl.innerText : pre.innerText;
        const ok = await copyTextToClipboard(rawText.replace(/\n$/, ""));
        if (ok) {
          copyBtn.textContent = "Đã chép";
          copyBtn.setAttribute("data-copied", "true");
          if (timerId !== null) window.clearTimeout(timerId);
          timerId = window.setTimeout(() => {
            copyBtn.textContent = "Sao chép";
            copyBtn.removeAttribute("data-copied");
          }, 1800);
        }
      };

      copyBtn.addEventListener("click", onClick);
      cleanups.push(() => {
        if (timerId !== null) window.clearTimeout(timerId);
        copyBtn.removeEventListener("click", onClick);
      });
    });

    // 4. Enable interactive task-list checkboxes
    const checkboxes = container.querySelectorAll<HTMLInputElement>(
      'input[type="checkbox"]'
    );
    checkboxes.forEach((input, idx) => {
      input.disabled = false;
      input.removeAttribute("disabled");
      input.dataset.checkboxIndex = String(idx);
      if (!input.getAttribute("aria-label")) {
        const itemText = input.parentElement?.textContent?.trim() || "";
        input.setAttribute(
          "aria-label",
          itemText
            ? `Đánh dấu mục: ${itemText.slice(0, 80)}`
            : `Mục kiểm tra ${idx + 1}`
        );
      }

      const onChange = () => {
        toggleRef.current(slugKey, idx);
      };

      input.addEventListener("change", onChange);
      cleanups.push(() => {
        input.removeEventListener("change", onChange);
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [html, slugKey, router]);

  // Effect 2: Sync checkbox visual states with ProgressProvider
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const checkboxes = container.querySelectorAll<HTMLInputElement>(
      'input[type="checkbox"]'
    );
    checkboxes.forEach((input, idx) => {
      const checked = Boolean(state.checkedItems[`${slugKey}::${idx}`]);
      input.checked = checked;
      const li = input.closest("li");
      if (li) {
        li.setAttribute("data-checked", checked ? "true" : "false");
      }
    });
  }, [state.checkedItems, slugKey, html]);

  // Effect 3: Lazy-load & render Mermaid diagrams only once theme is resolved and diagram nears viewport
  useEffect(() => {
    if (!themeReady) return;
    const container = containerRef.current;
    if (!container) return;

    const nodes = Array.from(
      container.querySelectorAll<HTMLDivElement>(
        "div.mermaid-placeholder[data-mermaid]"
      )
    );
    if (nodes.length === 0) return;

    let cancelled = false;
    let started = false;

    async function renderAllMermaid() {
      if (started || cancelled) return;
      started = true;
      try {
        if (document.fonts?.ready) {
          await document.fonts.ready;
        }
        const mermaidModule = await import("mermaid");
        const mermaid = mermaidModule.default;
        if (cancelled) return;

        const isDark = resolvedTheme === "dark";
        mermaid.initialize({
          startOnLoad: false,
          theme: isDark ? "dark" : "neutral",
          securityLevel: "strict",
          fontFamily: "'Be Vietnam Pro', system-ui, -apple-system, sans-serif",
          flowchart: {
            useMaxWidth: true,
            htmlLabels: true,
            curve: "basis",
          },
        });

        for (let i = 0; i < nodes.length; i++) {
          if (cancelled) return;
          const el = nodes[i];
          const encoded = el.getAttribute("data-mermaid");
          if (!encoded) continue;

          try {
            const code = decodeBase64Utf8(encoded);
            renderCounterRef.current += 1;
            const diagramId = `mermaid-diagram-${renderCounterRef.current}-${i}`;
            const { svg } = await mermaid.render(diagramId, code);
            if (!cancelled) {
              el.innerHTML = svg;
              const zoomBtn = document.createElement("button");
              zoomBtn.type = "button";
              zoomBtn.className = "mermaid-zoom-btn";
              zoomBtn.textContent = "Phóng to";
              zoomBtn.setAttribute("aria-label", "Phóng to sơ đồ");
              zoomBtn.addEventListener("click", () => setZoomedSvg(svg));
              el.appendChild(zoomBtn);
            }
          } catch {
            if (!cancelled) {
              try {
                const rawCode = decodeBase64Utf8(encoded);
                const pre = document.createElement("pre");
                pre.style.margin = "0";
                pre.style.width = "100%";
                pre.textContent = rawCode;
                el.innerHTML = "";
                el.appendChild(pre);
              } catch {
                el.textContent = "Không thể hiển thị sơ đồ Mermaid.";
              }
            }
          }
        }
      } catch {
        // Mermaid dynamic import failed
      }
    }

    if (typeof IntersectionObserver !== "undefined") {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            observer.disconnect();
            renderAllMermaid();
          }
        },
        { rootMargin: "320px 0px" }
      );
      nodes.forEach((n) => observer.observe(n));
      return () => {
        cancelled = true;
        observer.disconnect();
      };
    }

    renderAllMermaid();
    return () => {
      cancelled = true;
    };
  }, [html, resolvedTheme, themeReady]);

  // Close open modal on Escape and lock body scroll while open
  useEffect(() => {
    if (!zoomedSvg && !expandedTable) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setZoomedSvg(null);
        setExpandedTable(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [zoomedSvg, expandedTable]);

  // Handle internal SPA links directly inside the expanded table modal
  const handleModalTableClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
    if (!anchor) return;

    const href = anchor.getAttribute("href") || "";
    if (!isInternalSpaHref(href)) return;

    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    event.preventDefault();
    setExpandedTable(null);
    router.push(href);
  };

  return (
    <>
      <RawMarkdownHtml ref={containerRef} html={html} />

      {expandedTable ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-[2px] dark:bg-black/75"
          role="dialog"
          aria-modal="true"
          aria-label={expandedTable.title}
          onClick={() => setExpandedTable(null)}
        >
          <div
            className="relative flex max-h-[88vh] w-full max-w-[94vw] flex-col overflow-hidden rounded-xl border border-border bg-card shadow-2xl xl:max-w-[1280px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-border bg-surface/70 px-5 py-3.5">
              <div className="min-w-0">
                <div className="truncate font-serif text-sm font-semibold text-ink">
                  {expandedTable.title}
                </div>
                <div className="mt-0.5 text-[11.5px] text-ink-muted tabular-nums">
                  {expandedTable.cols} cột · Bấm Esc hoặc nền ngoài để đóng
                </div>
              </div>
              <button
                type="button"
                onClick={() => setExpandedTable(null)}
                className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border bg-card px-2.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                aria-label="Đóng khung mở rộng bảng"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Đóng</span>
              </button>
            </div>

            <div className="flex-1 overflow-auto p-4 sm:p-5">
              <div
                onClick={handleModalTableClick}
                className="prose-academic table-modal-prose"
                dangerouslySetInnerHTML={{ __html: expandedTable.html }}
              />
            </div>
          </div>
        </div>
      ) : null}

      {zoomedSvg ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-[2px] dark:bg-black/75"
          role="dialog"
          aria-modal="true"
          aria-label="Xem phóng to sơ đồ"
          onClick={() => setZoomedSvg(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-6xl overflow-auto rounded-xl border border-border bg-card p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between border-b border-border pb-3">
              <span className="text-xs font-medium text-ink-muted">
                Chế độ xem phóng to sơ đồ (bấm Esc hoặc nền ngoài để đóng)
              </span>
              <button
                type="button"
                onClick={() => setZoomedSvg(null)}
                className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-ink hover:border-accent hover:text-accent"
                aria-label="Đóng khung phóng to"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Đóng</span>
              </button>
            </div>
            <div
              className="flex min-w-fit justify-center py-2 [&_svg]:h-auto [&_svg]:max-w-none"
              dangerouslySetInnerHTML={{ __html: zoomedSvg }}
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
