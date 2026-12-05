import path from "node:path";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkRehype from "remark-rehype";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import { visit } from "unist-util-visit";

export interface TocItem {
  id: string;
  text: string;
  shortText: string;
  depth: 2 | 3;
}

export interface RenderedMarkdown {
  html: string;
  toc: TocItem[];
  checkboxCount: number;
}

interface AstNode {
  type: string;
  depth?: number;
  tagName?: string;
  value?: string;
  url?: string;
  lang?: string;
  checked?: boolean | null;
  properties?: Record<string, unknown>;
  children?: AstNode[];
}

function extractNodeText(nodes: AstNode[] = []): string {
  let out = "";
  for (const node of nodes) {
    if (typeof node.value === "string") {
      out += node.value;
    } else if (Array.isArray(node.children)) {
      out += extractNodeText(node.children);
    }
  }
  return out.trim();
}

const TOC_EXCLUDED_HEADING_RE = /^(?:Điều hướng tiếp theo|Nguồn bản gốc)\b/i;

const VIETNAMESE_ACCENT_RE =
  /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;

const YEAR_OR_NUMBER_RE = /^[\d\s.,%+\-–—/]+(?:[kKmMbB])?$/;

const COURSE_CODE_RE =
  /^(?:(?:CS|EE|ECE|STAT|MATH|MIT|CMU)\s*)?\d{1,3}(?:[.-][A-Za-z0-9]+)+(?:\s*[/,]\s*(?:(?:CS|EE|ECE|STAT|MATH)\s*)?\d{1,3}(?:[.-][A-Za-z0-9]+)+)*$/i;

function formatTocHeadingText(raw: string): string {
  return raw
    .replace(/\$([^$]+)\$/g, "$1")
    .replace(/\\mathcal\{([^}]+)\}/g, "$1")
    .replace(/\\mathbb\{([^}]+)\}/g, "$1")
    .replace(/\\mathrm\{([^}]+)\}/g, "$1")
    .replace(/\\mathbf\{([^}]+)\}/g, "$1")
    .replace(/\\text\{([^}]+)\}/g, "$1")
    .replace(/\\operatorname\{([^}]+)\}/g, "$1")
    .replace(/\\times/g, "×")
    .replace(/\\(?:to|rightarrow)/g, "→")
    .replace(/\\cdot/g, "·")
    .replace(/\\(?:leq|le)\b/g, "≤")
    .replace(/\\(?:geq|ge)\b/g, "≥")
    .replace(/\\approx\b/g, "≈")
    .replace(/\^\{\*\}/g, "*")
    .replace(/\^\*/g, "*")
    .replace(/\^\{([^}]+)\}/g, "^$1")
    .replace(/_\{([^}]+)\}/g, "_$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function formatShortTocText(fullText: string): string {
  const shortened = fullText
    .replace(/\s*(?:\*\(([^()]*)\)\*|\(([^()]*)\))/g, (match, g1, g2) => {
      const inner = String(g1 ?? g2 ?? "").trim();
      if (!inner) return "";

      const hasVietnamese = VIETNAMESE_ACCENT_RE.test(inner);
      const isYearOrNumber = YEAR_OR_NUMBER_RE.test(inner);
      const isCourseCode = COURSE_CODE_RE.test(inner);
      const isLongOrCompound = inner.length > 5 || /[\s/–—]/.test(inner);

      if (
        !hasVietnamese &&
        !isYearOrNumber &&
        !isCourseCode &&
        isLongOrCompound
      ) {
        return "";
      }
      return match;
    })
    .replace(/\s+([,.;:!?])/g, "$1")
    .replace(/\s{2,}/g, " ")
    .trim();

  return shortened || fullText;
}

function resolveDocHref(currentRelPath: string, rawHref: string): string {
  if (
    !rawHref ||
    rawHref.startsWith("http://") ||
    rawHref.startsWith("https://") ||
    rawHref.startsWith("#") ||
    rawHref.startsWith("mailto:") ||
    rawHref.startsWith("/")
  ) {
    return rawHref;
  }

  const hashIdx = rawHref.indexOf("#");
  const beforeHash = hashIdx >= 0 ? rawHref.slice(0, hashIdx) : rawHref;
  const hashPart = hashIdx >= 0 ? rawHref.slice(hashIdx + 1) : "";

  const queryIdx = beforeHash.indexOf("?");
  const filePart = queryIdx >= 0 ? beforeHash.slice(0, queryIdx) : beforeHash;
  const queryPart = queryIdx >= 0 ? beforeHash.slice(queryIdx) : "";

  if (!filePart || !filePart.endsWith(".md")) {
    return rawHref;
  }

  const currentDir = path.posix.dirname(currentRelPath.replace(/\\/g, "/"));
  const normalized = path.posix.normalize(path.posix.join(currentDir, filePart));
  if (normalized.startsWith("..")) {
    return rawHref;
  }

  const withoutExt = normalized.replace(/\.md$/, "");
  const parts = withoutExt.split("/").filter((p) => p && p !== ".");
  if (parts[parts.length - 1]?.toLowerCase() === "readme") {
    parts.pop();
  }

  const baseRoute = parts.length === 0 ? "/docs/" : `/docs/${parts.join("/")}/`;
  return `${baseRoute}${queryPart}${hashPart ? `#${hashPart}` : ""}`;
}

function remarkStripFirstH1() {
  return (tree: AstNode) => {
    const children = tree.children;
    if (!children || children.length === 0) return;
    const first = children[0];
    if (first && first.type === "heading" && first.depth === 1) {
      children.shift();
    }
  };
}

function remarkStripOriginalSourcesSection() {
  return (tree: AstNode) => {
    const children = tree.children;
    if (!children) return;
    for (let i = 0; i < children.length; i++) {
      const node = children[i];
      if (node.type === "heading" && node.depth === 2) {
        const text = extractNodeText(node.children);
        if (/^Nguồn bản gốc\b/i.test(text)) {
          const cutIndex =
            i > 0 && children[i - 1]?.type === "thematicBreak" ? i - 1 : i;
          children.splice(cutIndex);
          break;
        }
      }
    }
  };
}

function remarkCountCheckboxes(counter: { count: number }) {
  return () => (tree: AstNode) => {
    visit(tree as never, "listItem", (node: AstNode) => {
      if (typeof node.checked === "boolean") {
        counter.count += 1;
      }
    });
  };
}

function remarkRewriteDocLinks(currentRelPath: string) {
  return () => (tree: AstNode) => {
    visit(tree as never, "link", (node: AstNode) => {
      if (typeof node.url === "string") {
        node.url = resolveDocHref(currentRelPath, node.url);
      }
    });
  };
}

function remarkTransformMermaid() {
  return (tree: AstNode) => {
    visit(
      tree as never,
      "code",
      (node: AstNode, index: number | undefined, parent: AstNode | undefined) => {
        if (
          node.lang === "mermaid" &&
          typeof node.value === "string" &&
          parent?.children &&
          typeof index === "number"
        ) {
          const encoded = Buffer.from(node.value.trim(), "utf8").toString(
            "base64"
          );
          parent.children[index] = {
            type: "html",
            value: `<div class="mermaid-placeholder" data-mermaid="${encoded}"></div>`,
          };
        }
      }
    );
  };
}

// Runs right AFTER rehypeSlug and BEFORE rehypeKatex so TOC IDs match DOM 100%
function rehypeExtractToc(toc: TocItem[]) {
  return () => (tree: AstNode) => {
    visit(tree as never, "element", (node: AstNode) => {
      if (node.tagName === "h2" || node.tagName === "h3") {
        const id =
          typeof node.properties?.id === "string" ? node.properties.id : "";
        const rawText = extractNodeText(node.children);
        const text = formatTocHeadingText(rawText);
        if (id && text && !TOC_EXCLUDED_HEADING_RE.test(text)) {
          toc.push({
            id,
            text,
            shortText: formatShortTocText(text),
            depth: node.tagName === "h2" ? 2 : 3,
          });
        }
      }
    });
  };
}

function normalizeDisplayMathBlocks(md: string): string {
  const lines = md.split(/\r?\n/);
  const out: string[] = [];
  let inFence = false;

  for (const line of lines) {
    if (/^\s*(?:```|~~~)/.test(line)) {
      inFence = !inFence;
      out.push(line);
      continue;
    }
    if (!inFence) {
      const m = line.match(/^([ \t]*)\$\$([^$\n]+?)\$\$[ \t]*$/);
      if (m) {
        const indent = m[1];
        const expr = m[2].trim();
        if (out.length > 0 && out[out.length - 1].trim() !== "") {
          out.push("");
        }
        out.push(`${indent}$$`);
        out.push(`${indent}${expr}`);
        out.push(`${indent}$$`);
        continue;
      }
    }
    out.push(line);
  }
  return out.join("\n");
}

export async function renderMarkdown(
  markdownContent: string,
  currentRelPath: string
): Promise<RenderedMarkdown> {
  const toc: TocItem[] = [];
  const checkboxCounter = { count: 0 };
  const normalizedMarkdown = normalizeDisplayMathBlocks(markdownContent);

  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkStripFirstH1)
    .use(remarkStripOriginalSourcesSection)
    .use(remarkCountCheckboxes(checkboxCounter))
    .use(remarkRewriteDocLinks(currentRelPath))
    .use(remarkTransformMermaid)
    .use(remarkRehype, { allowDangerousHtml: true })
    // Run rehypeSlug & TOC extraction BEFORE rehypeKatex so math spans never corrupt heading IDs
    .use(rehypeSlug)
    .use(rehypeExtractToc(toc))
    .use(rehypeAutolinkHeadings, {
      behavior: "append",
      properties: {
        className: ["heading-anchor"],
        ariaLabel: "Liên kết tới mục này",
      },
      content: {
        type: "text",
        value: "#",
      },
    })
    .use(rehypeKatex, { strict: false, throwOnError: false })
    .use(rehypePrettyCode, {
      theme: {
        light: "github-light",
        dark: "github-dark-dimmed",
      },
      keepBackground: false,
      defaultLang: "plaintext",
    })
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(normalizedMarkdown);

  return {
    html: String(file),
    toc,
    checkboxCount: checkboxCounter.count,
  };
}
