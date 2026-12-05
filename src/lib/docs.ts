import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { renderMarkdown, type TocItem } from "./markdown";

const DOCS_DIR = path.join(process.cwd(), "docs");

export interface DocSource {
  title: string;
  organization: string;
  url: string;
  type:
    | "official-course"
    | "open-textbook"
    | "roadmap"
    | "open-course"
    | "documentation"
    | "paper";
  license: string;
}

export interface DocMeta {
  slug: string[];
  slugKey: string;
  href: string;
  relPath: string;
  title: string;
  shortTitle: string;
  description: string;
  category:
    | "overview"
    | "roadmap"
    | "courses"
    | "course-guide"
    | "resources"
    | "study-plans";
  institution?: string;
  courseCode?: string;
  level: "all" | "beginner" | "intermediate" | "advanced" | "frontier";
  estimatedHours: number;
  readingMinutes: number;
  order: number;
  tags: string[];
  prerequisites: string[];
  lastVerified: string;
  sources: DocSource[];
}

export interface NavItem {
  slugKey: string;
  href: string;
  title: string;
  shortTitle: string;
  courseCode?: string;
  level: DocMeta["level"];
  category: DocMeta["category"];
}

export interface NavSection {
  id: string;
  title: string;
  items: NavItem[];
}

export interface DocPageData {
  meta: DocMeta;
  html: string;
  toc: TocItem[];
  checkboxCount: number;
  prev: NavItem | null;
  next: NavItem | null;
}

function walkDocs(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith("_")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkDocs(full));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      results.push(full);
    }
  }
  return results.sort();
}

function filePathToSlug(filePath: string): string[] {
  const rel = path.relative(DOCS_DIR, filePath).replace(/\\/g, "/");
  const noExt = rel.replace(/\.md$/, "");
  const parts = noExt.split("/");
  if (parts[parts.length - 1]?.toLowerCase() === "readme") {
    parts.pop();
  }
  return parts;
}

function slugToHref(slug: string[]): string {
  return slug.length === 0 ? "/docs/" : `/docs/${slug.join("/")}/`;
}

function estimateReadingMinutes(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(3, Math.round(words / 200));
}

function parseDocFile(filePath: string): { meta: DocMeta; content: string } {
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const relPath = path.relative(DOCS_DIR, filePath).replace(/\\/g, "/");
  const slug = filePathToSlug(filePath);
  const slugKey = slug.join("/") || "index";

  const meta: DocMeta = {
    slug,
    slugKey,
    href: slugToHref(slug),
    relPath,
    title: String(data.title || path.basename(filePath, ".md")),
    shortTitle: String(data.shortTitle || data.title || path.basename(filePath, ".md")),
    description: String(data.description || ""),
    category: (data.category || "overview") as DocMeta["category"],
    institution: data.institution ? String(data.institution) : undefined,
    courseCode: data.courseCode ? String(data.courseCode) : undefined,
    level: (data.level || "all") as DocMeta["level"],
    estimatedHours: typeof data.estimatedHours === "number" ? data.estimatedHours : 4,
    readingMinutes: estimateReadingMinutes(content),
    order: typeof data.order === "number" ? data.order : 99,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    prerequisites: Array.isArray(data.prerequisites) ? data.prerequisites.map(String) : [],
    lastVerified: String(data.lastVerified || "2026-12-05"),
    sources: Array.isArray(data.sources) ? (data.sources as DocSource[]) : [],
  };

  return { meta, content };
}

export function getAllDocsMeta(): DocMeta[] {
  const files = walkDocs(DOCS_DIR);
  return files.map((f) => parseDocFile(f).meta);
}

export function getNavigationSections(): NavSection[] {
  const docs = getAllDocsMeta();
  const toNav = (d: DocMeta): NavItem => ({
    slugKey: d.slugKey,
    href: d.href,
    title: d.title,
    shortTitle: d.shortTitle,
    courseCode: d.courseCode,
    level: d.level,
    category: d.category,
  });

  const byOrder = (a: DocMeta, b: DocMeta) =>
    a.order - b.order || a.relPath.localeCompare(b.relPath);

  const sections: NavSection[] = [
    {
      id: "overview",
      title: "Tổng quan Nền tảng",
      items: docs.filter((d) => d.category === "overview").sort(byOrder).map(toNav),
    },
    {
      id: "roadmap",
      title: "Lộ trình học AI",
      items: docs.filter((d) => d.category === "roadmap").sort(byOrder).map(toNav),
    },
    {
      id: "courses",
      title: "Danh mục Khóa học Đại học",
      items: docs.filter((d) => d.category === "courses").sort(byOrder).map(toNav),
    },
    {
      id: "guides-stanford",
      title: "Chuyên sâu: Stanford",
      items: docs
        .filter((d) => d.relPath.startsWith("course-guides/stanford/"))
        .sort(byOrder)
        .map(toNav),
    },
    {
      id: "guides-mit",
      title: "Chuyên sâu: MIT",
      items: docs
        .filter((d) => d.relPath.startsWith("course-guides/mit/"))
        .sort(byOrder)
        .map(toNav),
    },
    {
      id: "guides-cmu",
      title: "Chuyên sâu: CMU",
      items: docs
        .filter((d) => d.relPath.startsWith("course-guides/cmu/"))
        .sort(byOrder)
        .map(toNav),
    },
    {
      id: "guides-global",
      title: "Berkeley & Nguồn mở",
      items: docs
        .filter((d) => d.relPath.startsWith("course-guides/global/"))
        .sort(byOrder)
        .map(toNav),
    },
    {
      id: "resources",
      title: "Sách, Bài báo & Từ điển",
      items: docs.filter((d) => d.category === "resources").sort(byOrder).map(toNav),
    },
    {
      id: "study-plans",
      title: "Kế hoạch & Lịch học",
      items: docs.filter((d) => d.category === "study-plans").sort(byOrder).map(toNav),
    },
  ];

  return sections.filter((s) => s.items.length > 0);
}

export function getFlatOrderedNav(): NavItem[] {
  return getNavigationSections().flatMap((s) => s.items);
}

export function getAllDocSlugParams(): { slug: string[] }[] {
  return getAllDocsMeta()
    .filter((d) => d.slug.length > 0)
    .map((d) => ({ slug: d.slug }));
}

export async function getDocBySlug(slug: string[]): Promise<DocPageData | null> {
  const files = walkDocs(DOCS_DIR);
  const targetKey = slug.join("/") || "index";

  let matchedFile: string | null = null;
  for (const f of files) {
    const s = filePathToSlug(f);
    const key = s.join("/") || "index";
    if (key === targetKey) {
      matchedFile = f;
      break;
    }
  }

  if (!matchedFile) return null;

  const { meta, content } = parseDocFile(matchedFile);
  const rendered = await renderMarkdown(content, meta.relPath);

  const flat = getFlatOrderedNav();
  const idx = flat.findIndex((item) => item.slugKey === meta.slugKey);
  const prev = idx > 0 ? flat[idx - 1] : null;
  const next = idx >= 0 && idx < flat.length - 1 ? flat[idx + 1] : null;

  return {
    meta,
    html: rendered.html,
    toc: rendered.toc,
    checkboxCount: rendered.checkboxCount,
    prev,
    next,
  };
}
