"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Menu, Moon, Search, Sun, X } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { SearchCommand } from "@/components/interactive/SearchCommand";

interface TopNavItem {
  label: string;
  href: string;
  match: (pathname: string) => boolean;
}

const NAV_ITEMS: TopNavItem[] = [
  {
    label: "Lộ trình",
    href: "/docs/roadmap/00-ai-roadmap-overview/",
    match: (p) => p.startsWith("/docs/roadmap"),
  },
  {
    label: "Tài liệu",
    href: "/docs/",
    match: (p) => p.startsWith("/docs") && !p.startsWith("/docs/roadmap"),
  },
  {
    label: "Khóa học",
    href: "/courses/explore/",
    match: (p) => p.startsWith("/courses"),
  },
  {
    label: "Từ điển",
    href: "/glossary/",
    match: (p) => p.startsWith("/glossary"),
  },
  {
    label: "Tiến độ",
    href: "/progress/",
    match: (p) => p.startsWith("/progress"),
  },
];

export function Header() {
  const pathname = usePathname() || "/";
  const { toggleTheme } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-bg/92 backdrop-blur-md">
        <div className="mx-auto flex h-15 max-w-[1520px] items-center justify-between gap-4 px-4 sm:px-6 xl:px-7 min-[1440px]:px-8">
          <div className="flex items-center gap-7">
            <Link
              href="/"
              className="flex items-center gap-2.5 text-ink transition-opacity hover:opacity-85"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-card text-accent">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-serif text-[15px] font-semibold tracking-tight text-ink">
                  Sổ Tay AI
                </span>
                <span className="mt-0.5 hidden text-[10.5px] text-ink-muted sm:inline">
                  Học liệu &amp; Giáo trình Mở
                </span>
              </span>
            </Link>

            <nav
              aria-label="Điều hướng chính"
              className="hidden items-center gap-1 md:flex"
            >
              {NAV_ITEMS.map((item) => {
                const active = item.match(pathname);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={
                      active
                        ? "rounded-md bg-accent-soft px-3 py-1.5 text-sm font-medium text-accent transition-colors"
                        : "rounded-md px-3 py-1.5 text-sm font-medium text-ink-muted transition-colors hover:bg-surface hover:text-ink"
                    }
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-2.5 py-1.5 text-xs text-ink-muted transition-colors hover:border-accent hover:text-ink sm:px-3"
              aria-label="Mở hộp tìm kiếm (Ctrl+K)"
            >
              <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Tìm tài liệu...</span>
              <kbd className="hidden rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] text-ink-muted lg:inline">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-md border border-border bg-card text-ink-muted transition-colors hover:border-accent hover:text-ink"
              aria-label="Chuyển đổi giao diện Sáng / Tối"
              title="Chuyển đổi giao diện Sáng / Tối"
            >
              <Sun className="hidden h-4 w-4 dark:block" aria-hidden="true" />
              <Moon className="block h-4 w-4 dark:hidden" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-md border border-border bg-card text-ink-muted transition-colors hover:text-ink md:hidden"
              aria-label={mobileMenuOpen ? "Đóng menu" : "Mở menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen ? (
          <nav
            aria-label="Điều hướng di động"
            className="border-t border-border bg-bg px-4 py-3 md:hidden"
          >
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = item.match(pathname);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={
                        active
                          ? "block rounded-md bg-accent-soft px-3 py-2 text-sm font-medium text-accent"
                          : "block rounded-md px-3 py-2 text-sm font-medium text-ink-muted hover:bg-surface hover:text-ink"
                      }
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        ) : null}
      </header>

      <SearchCommand open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
