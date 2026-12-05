import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const ROOT = process.cwd();
const DOCS_DIR = path.join(ROOT, "docs");

const VALID_CATEGORIES = new Set([
  "overview",
  "roadmap",
  "courses",
  "course-guide",
  "resources",
  "study-plans",
]);

const VALID_LEVELS = new Set([
  "all",
  "beginner",
  "intermediate",
  "advanced",
  "frontier",
]);

const VALID_INSTITUTIONS = new Set([
  "Stanford",
  "MIT",
  "CMU",
  "UC Berkeley",
  "Global",
]);

const VALID_SOURCE_TYPES = new Set([
  "official-course",
  "open-textbook",
  "roadmap",
  "open-course",
  "documentation",
  "paper",
]);

function walkMarkdownFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith("_")) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkMarkdownFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      results.push(fullPath);
    }
  }
  return results.sort();
}

function filePathToSlugKey(filePath) {
  const rel = path.relative(DOCS_DIR, filePath).replace(/\\/g, "/");
  const noExt = rel.replace(/\.md$/, "");
  const parts = noExt.split("/");
  if (parts[parts.length - 1]?.toLowerCase() === "readme") {
    parts.pop();
  }
  return parts.join("/") || "index";
}

function stripCodeBlocksAndInlineCode(md) {
  return md
    .replace(/```[\s\S]*?```/g, "")
    .replace(/~~~[\s\S]*?~~~/g, "")
    .replace(/`[^`\n]+`/g, "");
}

const files = walkMarkdownFiles(DOCS_DIR);
const errors = [];
let totalSources = 0;
const slugMap = new Map();
const validRoutes = new Set(["/docs/"]);

for (const filePath of files) {
  const relPath = path.relative(ROOT, filePath).replace(/\\/g, "/");
  const slugKey = filePathToSlugKey(filePath);
  if (slugMap.has(slugKey)) {
    errors.push(
      `[${relPath}] Trùng slugKey "${slugKey}" với "${slugMap.get(slugKey)}".`
    );
  } else {
    slugMap.set(slugKey, relPath);
    validRoutes.add(slugKey === "index" ? "/docs/" : `/docs/${slugKey}/`);
  }
}

for (const filePath of files) {
  const relPath = path.relative(ROOT, filePath).replace(/\\/g, "/");
  const raw = fs.readFileSync(filePath, "utf8");

  let parsed;
  try {
    parsed = matter(raw);
  } catch (err) {
    errors.push(`[${relPath}] Lỗi phân tích YAML Frontmatter: ${err.message}`);
    continue;
  }

  const data = parsed.data || {};
  const body = parsed.content || "";

  // 1. Required frontmatter fields
  for (const field of [
    "title",
    "shortTitle",
    "description",
    "category",
    "level",
    "lastVerified",
  ]) {
    if (data[field] instanceof Date) {
      errors.push(
        `[${relPath}] Trường "${field}" phải là chuỗi có ngoặc kép (ví dụ "2026-12-05"), không để YAML parse thành Date.`
      );
    } else if (
      !data[field] ||
      typeof data[field] !== "string" ||
      !data[field].trim()
    ) {
      errors.push(
        `[${relPath}] Thiếu hoặc rỗng trường frontmatter bắt buộc: "${field}"`
      );
    }
  }

  if (typeof data.order !== "number" || Number.isNaN(data.order)) {
    errors.push(`[${relPath}] Trường frontmatter "order" phải là số.`);
  }

  if (
    data.estimatedHours !== undefined &&
    (typeof data.estimatedHours !== "number" || data.estimatedHours <= 0)
  ) {
    errors.push(
      `[${relPath}] Trường frontmatter "estimatedHours" phải là số dương.`
    );
  }

  if (data.category && !VALID_CATEGORIES.has(data.category)) {
    errors.push(`[${relPath}] Giá trị category không hợp lệ: "${data.category}"`);
  }

  if (data.level && !VALID_LEVELS.has(data.level)) {
    errors.push(`[${relPath}] Giá trị level không hợp lệ: "${data.level}"`);
  }

  if (data.institution && !VALID_INSTITUTIONS.has(data.institution)) {
    errors.push(
      `[${relPath}] Giá trị institution không hợp lệ: "${data.institution}"`
    );
  }

  // 2. Mandatory sources in frontmatter
  const sourceUrls = [];
  if (!Array.isArray(data.sources) || data.sources.length === 0) {
    errors.push(
      `[${relPath}] Thiếu mảng "sources" (nguồn bản gốc) trong frontmatter.`
    );
  } else {
    for (const [idx, src] of data.sources.entries()) {
      totalSources += 1;
      if (!src || typeof src !== "object") {
        errors.push(`[${relPath}] sources[${idx}] không hợp lệ.`);
        continue;
      }
      for (const sf of ["title", "organization", "url", "type", "license"]) {
        if (!src[sf] || typeof src[sf] !== "string" || !src[sf].trim()) {
          errors.push(`[${relPath}] sources[${idx}] thiếu trường "${sf}".`);
        }
      }
      if (src.url && !/^https?:\/\//.test(src.url)) {
        errors.push(`[${relPath}] sources[${idx}].url không hợp lệ: "${src.url}"`);
      }
      if (
        src.url &&
        /vertexaisearch|stanford\.id|princeton\.codes/.test(src.url)
      ) {
        errors.push(
          `[${relPath}] sources[${idx}].url chứa liên kết chuyển hướng/không chuẩn: "${src.url}"`
        );
      }
      if (src.url) {
        sourceUrls.push(src.url);
      }
      if (src.type && !VALID_SOURCE_TYPES.has(src.type)) {
        errors.push(
          `[${relPath}] sources[${idx}].type không hợp lệ: "${src.type}"`
        );
      }
    }
  }

  // 3. Mandatory trailing "## Nguồn bản gốc" as the LAST H2 heading
  const bodyNoFences = body
    .replace(/```[\s\S]*?```/g, "")
    .replace(/~~~[\s\S]*?~~~/g, "");
  const h2Matches = [...bodyNoFences.matchAll(/^##\s+(.+)$/gm)];
  if (h2Matches.length === 0) {
    errors.push(`[${relPath}] Thiếu tiêu đề cấp 2 và mục "## Nguồn bản gốc".`);
  } else {
    const lastH2 = h2Matches[h2Matches.length - 1][1].trim();
    const sourcesH2Count = h2Matches.filter((m) =>
      /^Nguồn bản gốc\b/i.test(m[1].trim())
    ).length;
    if (sourcesH2Count === 0) {
      errors.push(`[${relPath}] Thiếu mục "## Nguồn bản gốc" ở cuối tệp Markdown.`);
    } else if (!/^Nguồn bản gốc\b/i.test(lastH2)) {
      errors.push(
        `[${relPath}] Mục "## Nguồn bản gốc" phải là tiêu đề cấp 2 CUỐI CÙNG (hiện mục cuối là "## ${lastH2}").`
      );
    }
  }

  // 4. Balanced code fences
  const fenceMatches = body.match(/^```/gm) || [];
  if (fenceMatches.length % 2 !== 0) {
    errors.push(
      `[${relPath}] Số lượng dấu mở/đóng khối mã (\`\`\`) không cân bằng (${fenceMatches.length}).`
    );
  }

  // 5. No HTML tags inside Mermaid blocks
  const mermaidBlocks = body.matchAll(/```mermaid\r?\n([\s\S]*?)```/g);
  for (const m of mermaidBlocks) {
    if (/<\/?(?:br|b|i|strong|em|span|div|p|a|ul|li|sub|sup)\b[^>]*>/i.test(m[1])) {
      errors.push(
        `[${relPath}] Khối Mermaid chứa thẻ HTML không được phép (ví dụ <br/>).`
      );
    }
  }

  // 6. Verify all internal relative & /docs/ links
  const bodyNoCode = stripCodeBlocksAndInlineCode(body);
  const linkRegex = /(?<!!)\[[^\]]*\]\(([^)\s]+(?:\([^)]*\)[^)\s]*)*)(?:\s+"[^"]*")?\)/g;
  for (const match of bodyNoCode.matchAll(linkRegex)) {
    const href = match[1].trim();
    if (/^https?:\/\//.test(href)) {
      if (/vertexaisearch|stanford\.id|princeton\.codes/.test(href)) {
        errors.push(`[${relPath}] Liên kết ngoài không chuẩn: "${href}"`);
      }
      continue;
    }
    if (href.startsWith("#") || href.startsWith("mailto:")) {
      continue;
    }
    if (href.startsWith("/docs/")) {
      const normalizedRoute = href.split("#")[0].split("?")[0].replace(/\/?$/, "/");
      if (!validRoutes.has(normalizedRoute)) {
        errors.push(`[${relPath}] Liên kết tuyệt đối nội bộ không tồn tại: "${href}"`);
      }
      continue;
    }
    if (href.startsWith("/")) {
      continue;
    }
    const targetOnly = href.split("#")[0].split("?")[0];
    if (!targetOnly) continue;
    const resolved = path.resolve(path.dirname(filePath), targetOnly);
    if (!fs.existsSync(resolved)) {
      errors.push(`[${relPath}] Liên kết nội bộ gãy: "${href}"`);
    }
  }
}

// 7. Cross-verify src/lib/courses-data.ts guideHref & catalogHref against docs/
const coursesDataPath = path.join(ROOT, "src", "lib", "courses-data.ts");
if (fs.existsSync(coursesDataPath)) {
  const coursesSrc = fs.readFileSync(coursesDataPath, "utf8");
  for (const m of coursesSrc.matchAll(/(?:guideHref|catalogHref):\s*"([^"]+)"/g)) {
    const route = m[1].split("#")[0].replace(/\/?$/, "/");
    if (route.startsWith("/docs/") && !validRoutes.has(route)) {
      errors.push(
        `[src/lib/courses-data.ts] Đường dẫn không tồn tại trong docs/: "${m[1]}"`
      );
    }
  }
}

console.log(`=== KIỂM ĐỊNH TÀI LIỆU studyAIPlatform ===`);
console.log(`Tổng số tệp Markdown kiểm tra: ${files.length}`);
console.log(`Tổng số mục nguồn bản gốc đã xác minh: ${totalSources}`);

if (errors.length > 0) {
  console.error(`\nPhát hiện ${errors.length} lỗi cần sửa:\n`);
  for (const e of errors) {
    console.error(`  - ${e}`);
  }
  process.exit(1);
}

console.log(
  `Kết quả: 0 lỗi — 100% tài liệu hợp lệ, không trùng slug và có đầy đủ nguồn bản gốc!`
);
