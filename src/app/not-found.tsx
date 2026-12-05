import Link from "next/link";
import { ArrowLeft, Compass, BookOpen, Library } from "lucide-react";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col items-start px-4 py-20 sm:px-6">
      <div className="font-mono text-sm font-semibold text-accent">404</div>
      <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink">
        Không tìm thấy trang học liệu này
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
        Đường dẫn bạn truy cập có thể đã được di chuyển hoặc không tồn tại trong
        hệ thống tài liệu hiện tại. Bạn có thể quay lại trang chủ hoặc chọn một
        trong các lối tắt học liệu bên dưới.
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:text-[#111315]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Về trang chủ</span>
        </Link>

        <Link
          href="/docs/roadmap/00-ai-roadmap-overview/"
          className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-ink hover:border-accent hover:text-accent"
        >
          <BookOpen className="h-4 w-4 text-accent" aria-hidden="true" />
          <span>Lộ trình AI</span>
        </Link>

        <Link
          href="/courses/explore/"
          className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-ink hover:border-accent hover:text-accent"
        >
          <Compass className="h-4 w-4 text-accent" aria-hidden="true" />
          <span>Khám phá khóa học</span>
        </Link>

        <Link
          href="/glossary/"
          className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-ink hover:border-accent hover:text-accent"
        >
          <Library className="h-4 w-4 text-accent" aria-hidden="true" />
          <span>Từ điển AI</span>
        </Link>
      </div>
    </main>
  );
}
