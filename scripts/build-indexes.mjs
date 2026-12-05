import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const ROOT = process.cwd();
const DOCS_DIR = path.join(ROOT, "docs");
const PUBLIC_DIR = path.join(ROOT, "public");

function stripVietnameseAccents(input) {
  return String(input || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

function walkMarkdownFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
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

function filePathToSlug(filePath) {
  const rel = path.relative(DOCS_DIR, filePath).replace(/\\/g, "/");
  const noExt = rel.replace(/\.md$/, "");
  const parts = noExt.split("/");
  if (parts[parts.length - 1]?.toLowerCase() === "readme") {
    parts.pop();
  }
  return parts;
}

function stripOriginalSourcesSection(md) {
  const idx = md.search(/^##\s+Nguồn bản gốc\b/m);
  return idx >= 0 ? md.slice(0, idx) : md;
}

function cleanMarkdownForExcerpt(md) {
  return stripOriginalSourcesSection(md)
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/[*_~>|]/g, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/\$[^$\n]+\$/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function buildCompactUniqueSearchText(rawText) {
  const normalized = stripVietnameseAccents(rawText);
  // Keep full phrase order for first ~2500 chars AND append every unique token from the rest of the doc
  const prefix = normalized.slice(0, 2500);
  const rest = normalized.slice(2500);
  if (!rest) return prefix;
  const seen = new Set(prefix.split(/[^a-z0-9]+/).filter((w) => w.length >= 2));
  const extraTokens = [];
  for (const token of rest.split(/[^a-z0-9]+/)) {
    if (token.length >= 2 && !seen.has(token)) {
      seen.add(token);
      extraTokens.push(token);
    }
  }
  return extraTokens.length > 0 ? `${prefix} ${extraTokens.join(" ")}` : prefix;
}

function extractHeadings(md) {
  const headings = [];
  const noCode = stripOriginalSourcesSection(md).replace(/```[\s\S]*?```/g, "");
  for (const m of noCode.matchAll(/^#{2,3}\s+(.+)$/gm)) {
    const clean = m[1]
      .replace(/[*_`]/g, "")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .trim();
    if (clean && !/^Nguồn bản gốc\b/i.test(clean)) {
      headings.push(clean);
    }
  }
  return headings;
}

function splitMarkdownTableRow(line) {
  const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  const cells = [];
  let current = "";
  let inMath = false;
  for (let i = 0; i < trimmed.length; i++) {
    const ch = trimmed[i];
    if (ch === "\\" && trimmed[i + 1] === "|") {
      current += "|";
      i += 1;
      continue;
    }
    if (ch === "$") {
      inMath = !inMath;
      current += ch;
      continue;
    }
    if (ch === "|" && !inMath) {
      cells.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

function parseGlossary(filePath) {
  if (!fs.existsSync(filePath)) return { categories: [], items: [] };
  const { content } = matter(fs.readFileSync(filePath, "utf8"));
  const lines = stripOriginalSourcesSection(content).split(/\r?\n/);
  let currentCategory = null;
  let expectingTableHeader = false;
  let seenSeparator = false;
  const categoriesSet = new Set();
  const items = [];

  const cleanCell = (s) =>
    s
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\*([^*]+)\*/g, "$1")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/\$([^$]+)\$/g, "$1")
      .trim();

  for (const line of lines) {
    const h2 = line.match(/^##\s+(\d+\.\s*.+)$/);
    if (h2) {
      currentCategory = h2[1].replace(/^\d+\.\s*/, "").trim();
      expectingTableHeader = true;
      seenSeparator = false;
      continue;
    }
    if (/^##\s+/.test(line)) {
      currentCategory = null;
      expectingTableHeader = false;
      seenSeparator = false;
      continue;
    }
    if (!currentCategory) continue;

    if (!line.trim().startsWith("|")) {
      if (seenSeparator) {
        expectingTableHeader = true;
        seenSeparator = false;
      }
      continue;
    }

    const cells = splitMarkdownTableRow(line);
    if (cells.length < 3) continue;

    if (cells.every((c) => /^:?-{2,}:?$/.test(c))) {
      seenSeparator = true;
      expectingTableHeader = false;
      continue;
    }

    if (expectingTableHeader && !seenSeparator) {
      // Skip header row immediately preceding separator
      continue;
    }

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

fs.mkdirSync(PUBLIC_DIR, { recursive: true });

const files = walkMarkdownFiles(DOCS_DIR);
const searchItems = [];

for (const filePath of files) {
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const slug = filePathToSlug(filePath);
  const href = slug.length === 0 ? "/docs/" : `/docs/${slug.join("/")}/`;
  const headings = extractHeadings(content);
  const plainText = cleanMarkdownForExcerpt(content);
  const tags = Array.isArray(data.tags) ? data.tags : [];

  const title = data.title || path.basename(filePath, ".md");
  const shortTitle = data.shortTitle || title;
  const description = data.description || plainText.slice(0, 180);
  const category = data.category || "overview";
  const institution = data.institution || "";
  const courseCode = data.courseCode || "";
  const compactCode = courseCode.replace(/[-.\s/]+/g, "");
  const level = data.level || "all";

  const combinedForSearch = [
    title,
    shortTitle,
    description,
    courseCode,
    compactCode,
    institution,
    tags.join(" "),
    headings.join(" "),
    plainText,
  ].join(" ");

  searchItems.push({
    slug: slug.join("/"),
    href,
    title,
    shortTitle,
    description,
    category,
    institution,
    courseCode,
    level,
    tags,
    headings: headings.slice(0, 14),
    excerpt: plainText.slice(0, 220),
    searchNormalized: buildCompactUniqueSearchText(combinedForSearch),
  });
}

// Minified JSON for fast client transfer
fs.writeFileSync(
  path.join(PUBLIC_DIR, "search-index.json"),
  JSON.stringify(searchItems),
  "utf8"
);

const glossary = parseGlossary(
  path.join(DOCS_DIR, "resources", "ai-glossary-vi.md")
);
fs.writeFileSync(
  path.join(PUBLIC_DIR, "glossary-index.json"),
  JSON.stringify(glossary),
  "utf8"
);

const searchKB = (
  fs.statSync(path.join(PUBLIC_DIR, "search-index.json")).size / 1024
).toFixed(1);
const glossaryKB = (
  fs.statSync(path.join(PUBLIC_DIR, "glossary-index.json")).size / 1024
).toFixed(1);

console.log(
  `Đã tạo public/search-index.json (${searchItems.length} tài liệu, ${searchKB} KB) và public/glossary-index.json (${glossary.items.length} thuật ngữ, ${glossaryKB} KB).`
);
