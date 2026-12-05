import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { NavItem } from "@/lib/docs";
import { stripLeadingCourseCode } from "@/lib/vietnamese";

interface PrevNextNavProps {
  prev: NavItem | null;
  next: NavItem | null;
}

export function PrevNextNav({ prev, next }: PrevNextNavProps) {
  if (!prev && !next) return null;

  return (
    <nav
      aria-label="Điều hướng bài trước và bài tiếp theo"
      className="mt-10 grid grid-cols-1 gap-3 border-t border-border pt-6 sm:grid-cols-2"
    >
      {prev ? (
        <Link
          href={prev.href}
          className="group flex flex-col justify-between rounded-lg border border-border bg-card p-4 text-left transition-colors hover:border-accent"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            Bài trước
          </span>
          <span className="mt-1.5 text-sm font-semibold text-ink group-hover:text-accent">
            {prev.courseCode ? (
              <span className="mr-1.5 font-mono text-xs font-medium text-ink-muted">
                {prev.courseCode}
              </span>
            ) : null}
            {stripLeadingCourseCode(prev.shortTitle, prev.courseCode)}
          </span>
        </Link>
      ) : (
        <div className="hidden sm:block" />
      )}

      {next ? (
        <Link
          href={next.href}
          className="group flex flex-col items-end justify-between rounded-lg border border-border bg-card p-4 text-right transition-colors hover:border-accent"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
            Bài tiếp theo
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
          <span className="mt-1.5 text-sm font-semibold text-ink group-hover:text-accent">
            {next.courseCode ? (
              <span className="mr-1.5 font-mono text-xs font-medium text-ink-muted">
                {next.courseCode}
              </span>
            ) : null}
            {stripLeadingCourseCode(next.shortTitle, next.courseCode)}
          </span>
        </Link>
      ) : null}
    </nav>
  );
}
