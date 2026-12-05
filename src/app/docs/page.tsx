import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Clock, GraduationCap } from "lucide-react";
import { getDocBySlug, getNavigationSections } from "@/lib/docs";
import { CATEGORY_LABELS, LEVEL_LABELS } from "@/lib/vietnamese";
import { DocsShell } from "@/components/layout/DocsShell";
import { LessonProgressBar } from "@/components/reader/LessonProgressBar";
import { MarkdownContent } from "@/components/reader/MarkdownContent";
import { OriginalSourcesCard } from "@/components/reader/OriginalSourcesCard";
import { PrevNextNav } from "@/components/reader/PrevNextNav";

export async function generateMetadata(): Promise<Metadata> {
  const doc = await getDocBySlug([]);
  if (!doc) {
    return {
      title: "Thư viện Tài liệu Học AI",
    };
  }
  return {
    title: doc.meta.title,
    description: doc.meta.description,
  };
}

export default async function DocsIndexPage() {
  const [doc, sections] = await Promise.all([
    getDocBySlug([]),
    Promise.resolve(getNavigationSections()),
  ]);

  if (!doc) {
    notFound();
  }

  const { meta } = doc;
  const categoryLabel = CATEGORY_LABELS[meta.category] || meta.category;
  const levelLabel = LEVEL_LABELS[meta.level] || meta.level;

  return (
    <DocsShell
      sections={sections}
      currentSlugKey={meta.slugKey}
      toc={doc.toc}
    >
      <nav
        aria-label="Đường dẫn vị trí"
        className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-ink-muted"
      >
        <Link href="/" className="hover:text-accent">
          Trang chủ
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="text-ink">{categoryLabel}</span>
      </nav>

      <header className="mb-6 border-b border-border pb-6">
        <h1 className="font-serif text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-[2.1rem]">
          {meta.title}
        </h1>

        {meta.description ? (
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            {meta.description}
          </p>
        ) : null}

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-ink-muted tabular-nums">
          <span className="inline-flex items-center gap-1.5">
            <GraduationCap className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>{levelLabel}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>
              Đọc ~{meta.readingMinutes} phút · Tự học ~{meta.estimatedHours} giờ
            </span>
          </span>
        </div>
      </header>

      <LessonProgressBar
        slugKey={meta.slugKey}
        href={meta.href}
        title={meta.title}
        checkboxCount={doc.checkboxCount}
      />

      <MarkdownContent html={doc.html} slugKey={meta.slugKey} />

      <OriginalSourcesCard
        sources={meta.sources}
        lastVerified={meta.lastVerified}
      />

      <PrevNextNav prev={doc.prev} next={doc.next} />
    </DocsShell>
  );
}
