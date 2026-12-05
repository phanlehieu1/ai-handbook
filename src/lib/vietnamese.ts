export function stripVietnameseAccents(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

export const CATEGORY_LABELS: Record<string, string> = {
  overview: "Tổng quan",
  roadmap: "Lộ trình học",
  courses: "Danh mục khóa học",
  "course-guide": "Học liệu chuyên sâu",
  resources: "Tài nguyên & Sách",
  "study-plans": "Kế hoạch học tập",
};

export const LEVEL_LABELS: Record<string, string> = {
  all: "Mọi cấp độ",
  beginner: "Nhập môn",
  intermediate: "Trung cấp",
  advanced: "Nâng cao",
  frontier: "Tiên phong",
};

export const SOURCE_TYPE_LABELS: Record<string, string> = {
  "official-course": "Khóa học đại học chính thức",
  "open-textbook": "Sách giáo khoa mở",
  roadmap: "Lộ trình chuẩn công nghiệp",
  "open-course": "Khóa học mở thực chiến",
  documentation: "Tài liệu kỹ thuật chính thức",
  paper: "Bài báo khoa học",
};

function buildCourseCodePattern(raw: string): string {
  return raw
    .trim()
    .split(/(\s*\/\s*|\s+|[-–—]+)/)
    .filter(Boolean)
    .map((token) => {
      if (/^\s*\/\s*$/.test(token)) return "\\s*/\\s*";
      if (/^(?:\s+|[-–—]+)$/.test(token)) return "[\\s\\-–—]+";
      return token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    })
    .join("");
}

export function stripLeadingCourseCode(
  label: string,
  courseCode?: string
): string {
  const trimmedLabel = label.trim();
  if (!courseCode || !trimmedLabel) return trimmedLabel;

  const fullCode = courseCode.trim();
  const splitParts = fullCode
    .split("/")
    .map((part) => part.trim())
    .filter(Boolean);

  const candidates = Array.from(new Set([fullCode, ...splitParts])).sort(
    (a, b) => b.length - a.length
  );

  for (const candidate of candidates) {
    const pattern = buildCourseCodePattern(candidate);
    if (!pattern) continue;

    const patterns = [
      new RegExp(
        `^(?:(?:MIT|CMU|Stanford|UC\\s+Berkeley|Berkeley)\\s+)?(?:[A-Z0-9.-]+\\s*/\\s*)?${pattern}(?:\\s*/\\s*[A-Z0-9.-]+)?\\s*[:\\-–—]\\s*`,
        "i"
      ),
      new RegExp(
        `^(?:(?:MIT|CMU|Stanford|UC\\s+Berkeley|Berkeley)\\s+)?(?:[A-Z0-9.-]+\\s*/\\s*)?${pattern}(?:\\s*/\\s*[A-Z0-9.-]+)?\\s+`,
        "i"
      ),
    ];

    for (const re of patterns) {
      const next = trimmedLabel.replace(re, "").trim();
      if (next && next !== trimmedLabel) {
        return next;
      }
    }
  }

  return trimmedLabel;
}
