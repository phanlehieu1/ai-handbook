import { BookMarked, ExternalLink, CalendarCheck, Scale } from "lucide-react";
import type { DocSource } from "@/lib/docs";
import { SOURCE_TYPE_LABELS } from "@/lib/vietnamese";

interface OriginalSourcesCardProps {
  sources: DocSource[];
  lastVerified: string;
}

function getLicenseUrl(license: string): string | null {
  const lower = license.toLowerCase();
  if (lower.includes("cc by-nc-sa 4.0")) {
    return "https://creativecommons.org/licenses/by-nc-sa/4.0/";
  }
  if (lower.includes("cc by-sa 4.0") || lower.includes("cc by-sa")) {
    return "https://creativecommons.org/licenses/by-sa/4.0/";
  }
  if (lower.includes("cc by 4.0")) {
    return "https://creativecommons.org/licenses/by/4.0/";
  }
  if (lower.includes("apache 2.0")) {
    return "https://www.apache.org/licenses/LICENSE-2.0";
  }
  if (lower.includes("mit license") || lower.includes("giấy phép mit")) {
    return "https://opensource.org/licenses/MIT";
  }
  return null;
}

export function OriginalSourcesCard({
  sources,
  lastVerified,
}: OriginalSourcesCardProps) {
  return (
    <section
      aria-labelledby="original-sources-heading"
      className="mt-12 rounded-lg border border-border bg-surface/65 p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
        <div className="flex items-center gap-2.5">
          <BookMarked
            className="h-4.5 w-4.5 shrink-0 text-accent"
            aria-hidden="true"
          />
          <h2
            id="original-sources-heading"
            className="font-serif text-lg font-semibold tracking-tight text-ink"
          >
            Nguồn bản gốc &amp; Ghi nhận Bản quyền
          </h2>
        </div>

        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted tabular-nums">
          <CalendarCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>Xác minh: {lastVerified}</span>
        </span>
      </div>

      {sources.length > 0 ? (
        <ul className="divide-y divide-border">
          {sources.map((source, idx) => {
            const typeLabel = SOURCE_TYPE_LABELS[source.type] || source.type;
            const licenseUrl = source.license
              ? getLicenseUrl(source.license)
              : null;

            return (
              <li
                key={`${source.url}-${idx}`}
                className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-start"
              >
                <div className="min-w-0 space-y-1">
                  <div className="text-sm font-semibold text-ink">
                    {source.title}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-ink-muted">
                    <span className="font-medium text-ink">
                      {source.organization}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{typeLabel}</span>
                    {source.license ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Scale className="h-3 w-3 shrink-0" aria-hidden="true" />
                          {licenseUrl ? (
                            <a
                              href={licenseUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline decoration-border underline-offset-4 hover:text-accent hover:decoration-accent"
                            >
                              {source.license}
                            </a>
                          ) : (
                            <span>{source.license}</span>
                          )}
                        </span>
                      </>
                    ) : null}
                  </div>
                </div>

                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <span>Mở nguồn gốc</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="py-4 text-sm text-ink-muted">
          Tài liệu tổng hợp từ hệ thống giáo trình đại học mở chính thức và các
          nguồn học thuật đã được xác minh trong nền tảng.
        </p>
      )}

      <p className="mt-3 border-t border-border pt-3.5 text-xs leading-relaxed text-ink-muted">
        Trang này là cẩm nang tự học tiếng Việt biên soạn độc lập dựa trên đề
        cương công khai (với các khóa học đại học) hoặc bản chuyển ngữ tuân thủ
        đầy đủ điều khoản ghi công &amp; chia sẻ tương tự (với học liệu mở mang
        giấy phép Creative Commons / Apache / MIT), phục vụ mục đích học tập phi
        thương mại. Vui lòng truy cập trực tiếp liên kết nguồn gốc ở trên để xem
        video bài giảng, đề bài tập và cập nhật mới nhất từ trường/tác giả.
      </p>
    </section>
  );
}
