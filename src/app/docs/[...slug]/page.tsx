import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Building2,
  ChevronRight,
  Clock,
  GraduationCap,
  Layers,
} from "lucide-react";
import {
  getAllDocSlugParams,
  getDocBySlug,
  getNavigationSections,
} from "@/lib/docs";
import {
  CATEGORY_LABELS,
  LEVEL_LABELS,
  stripLeadingCourseCode,
} from "@/lib/vietnamese";
import { DocsShell } from "@/components/layout/DocsShell";
import { LessonProgressBar } from "@/components/reader/LessonProgressBar";
import { MarkdownContent } from "@/components/reader/MarkdownContent";
import { OriginalSourcesCard } from "@/components/reader/OriginalSourcesCard";
import { PrevNextNav } from "@/components/reader/PrevNextNav";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllDocSlugParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = await getDocBySlug(slug);
  if (!doc) {
    return {
      title: "Không tìm thấy tài liệu",
    };
  }
  const cleanShort = stripLeadingCourseCode(
    doc.meta.shortTitle,
    doc.meta.courseCode
  );
  const prefix = doc.meta.courseCode ? `${doc.meta.courseCode}: ` : "";
  return {
    title: `${prefix}${cleanShort}`,
    description: doc.meta.description,
  };
}

export default async function DocDetailPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const [doc, sections] = await Promise.all([
    getDocBySlug(slug),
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
        <Link href="/docs/" className="hover:text-accent">
          Tài liệu
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{categoryLabel}</span>
        {meta.institution ? (
          <>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-ink">{meta.institution}</span>
          </>
        ) : null}
      </nav>

      <header className="mb-6 border-b border-border pb-6">
        <h1 className="font-serif text-[1.75rem] leading-[1.24] font-semibold tracking-tight text-ink sm:text-[2rem]">
          {meta.title}
        </h1>

        {meta.description ? (
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            {meta.description}
          </p>
        ) : null}

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-muted tabular-nums">
          {meta.courseCode ? (
            <span className="font-mono font-semibold text-accent">
              {meta.courseCode}
            </span>
          ) : null}

          {meta.institution ? (
            <span className="inline-flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
              <span className="font-medium text-ink">{meta.institution}</span>
            </span>
          ) : null}

          <span className="inline-flex items-center gap-1.5">
            <GraduationCap
              className="h-3.5 w-3.5 text-ink-muted"
              aria-hidden="true"
            />
            <span>{levelLabel}</span>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
            <span>
              Đọc ~{meta.readingMinutes} phút · Tự học ~{meta.estimatedHours} giờ
            </span>
          </span>
        </div>

        {meta.prerequisites.length > 0 ? (
          <div className="mt-3.5 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1 font-medium text-ink">
              <Layers className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
              Kiến thức tiên quyết:
            </span>
            <span>{meta.prerequisites.join(" · ")}</span>
          </div>
        ) : null}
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
