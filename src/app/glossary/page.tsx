import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import matter from "gray-matter";
import { stripVietnameseAccents } from "@/lib/vietnamese";
import {
  GlossaryBrowser,
  type GlossaryIndexData,
  type GlossaryItem,
} from "@/components/interactive/GlossaryBrowser";

export const metadata: Metadata = {
  title: "Từ điển Thuật ngữ AI Anh–Việt",
  description:
    "Tra cứu nhanh thuật ngữ Trí tuệ Nhân tạo, Học máy, Học sâu, LLM, AI Agents và ML Systems chuẩn Anh–Việt có hỗ trợ tìm kiếm không dấu.",
};

function parseGlossaryMarkdownFallback(filePath: string): GlossaryIndexData {
  if (!fs.existsSync(filePath)) return { categories: [], items: [] };
  const { content } = matter(fs.readFileSync(filePath, "utf8"));
  const lines = content.split(/\r?\n/);

  let currentCategory = "Tổng quát";
  const categoriesSet = new Set<string>();
  const items: GlossaryItem[] = [];

  const cleanCell = (s: string) =>
    s
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .trim();

  for (const line of lines) {
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      const cat = h2[1].trim();
      if (cat === "Nguồn bản gốc") break;
      if (!/^Cách sử dụng|^Giới thiệu/i.test(cat)) {
        currentCategory = cat.replace(/^\d+\.\s*/, "");
      }
      continue;
    }

    if (!line.trim().startsWith("|")) continue;
    const cells = line
      .split("|")
      .slice(1, -1)
      .map((c) => c.trim());
    if (cells.length < 3) continue;
    if (/^:?-{2,}:?$/.test(cells[0])) continue;
    if (/Thuật ngữ|Tiếng Anh|English/i.test(cells[0])) continue;

    const termEn = cleanCell(cells[0]);
    const termVi = cleanCell(cells[1]);
    const explanation = cleanCell(cells[2]);
    const context = cells[3] ? cleanCell(cells[3]) : "";

    if (!termEn || !termVi) continue;
    categoriesSet.add(currentCategory);
    items.push({
      termEn,
      termVi,
      explanation,
      context,
      category: currentCategory,
      searchNormalized: stripVietnameseAccents(
        `${termEn} ${termVi} ${explanation} ${context} ${currentCategory}`
      ),
    });
  }

  return {
    categories: Array.from(categoriesSet),
    items,
  };
}

function loadGlossaryData(): GlossaryIndexData {
  const indexPath = path.join(process.cwd(), "public", "glossary-index.json");
  if (fs.existsSync(indexPath)) {
    try {
      const parsed = JSON.parse(
        fs.readFileSync(indexPath, "utf8")
      ) as GlossaryIndexData;
      if (parsed && Array.isArray(parsed.items) && parsed.items.length > 0) {
        return parsed;
      }
    } catch {
      // Fallback to direct markdown parsing
    }
  }

  const mdPath = path.join(
    process.cwd(),
    "docs",
    "resources",
    "ai-glossary-vi.md"
  );
  return parseGlossaryMarkdownFallback(mdPath);
}

export default function GlossaryPage() {
  const initialData = loadGlossaryData();

  return (
    <main className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8 border-b border-border pb-6">
        <div className="max-w-3xl">
          <h1 className="font-serif text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-[2.2rem]">
            Từ điển Thuật ngữ AI Anh–Việt
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
            Tra cứu nhanh thuật ngữ học thuật và kỹ thuật cốt lõi trong Toán
            học, Học máy, Học sâu, Mô hình Ngôn ngữ Lớn, AI Agents và Hệ thống
            GPU. Hỗ trợ tìm kiếm tức thì cả tiếng Anh lẫn tiếng Việt không dấu.
          </p>
        </div>
      </header>

      <GlossaryBrowser initialData={initialData} />
    </main>
  );
}
