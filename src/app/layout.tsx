import type { Metadata } from "next";
import Link from "next/link";
import { Be_Vietnam_Pro, JetBrains_Mono, Lora } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { ProgressProvider } from "@/components/providers/ProgressProvider";
import { Header } from "@/components/layout/Header";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const lora = Lora({
  subsets: ["vietnamese", "latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sổ Tay AI — Lộ trình & Giáo trình AI Đại học Mở",
    template: "%s | Sổ Tay AI",
  },
  description:
    "Sổ Tay AI — Nền tảng tự học Trí tuệ nhân tạo (AI) tiếng Việt toàn diện dựa trên lộ trình 0 → Chuyên gia và các khóa học mở chuẩn mực từ Stanford, MIT, CMU và UC Berkeley.",
  openGraph: {
    siteName: "Sổ Tay AI",
    locale: "vi_VN",
    type: "website",
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('studyai_theme');var d=t==='dark'||((!t||t==='system')&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${beVietnamPro.variable} ${lora.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col bg-bg font-sans text-ink antialiased">
        <ThemeProvider>
          <ProgressProvider>
            <Header />
            <div className="flex-1">{children}</div>
            <footer className="border-t border-border bg-bg">
              <div className="mx-auto flex max-w-[1520px] flex-col justify-between gap-6 px-4 py-8 text-xs text-ink-muted sm:px-6 md:flex-row md:items-center xl:px-7 min-[1440px]:px-8">
                <div className="max-w-xl space-y-1">
                  <div className="font-serif text-sm font-semibold text-ink">
                    Sổ Tay AI
                  </div>
                  <p className="leading-relaxed">
                    Học liệu &amp; Giáo trình Mở bằng tiếng Việt phục vụ tự học
                    và nghiên cứu phi thương mại, luôn trích dẫn minh bạch nguồn
                    bản gốc từ Stanford, MIT, CMU, UC Berkeley và cộng đồng mã
                    nguồn mở.
                  </p>
                </div>

                <nav
                  aria-label="Liên kết chân trang"
                  className="flex flex-wrap items-center gap-x-5 gap-y-2 font-medium"
                >
                  <Link
                    href="/docs/roadmap/00-ai-roadmap-overview/"
                    className="hover:text-accent"
                  >
                    Lộ trình AI
                  </Link>
                  <Link href="/courses/explore/" className="hover:text-accent">
                    Khóa học
                  </Link>
                  <Link href="/glossary/" className="hover:text-accent">
                    Từ điển
                  </Link>
                  <Link
                    href="/docs/resources/books-papers-and-tools/"
                    className="hover:text-accent"
                  >
                    Sách &amp; Bài báo
                  </Link>
                  <Link href="/progress/" className="hover:text-accent">
                    Tiến độ
                  </Link>
                </nav>
              </div>
            </footer>
          </ProgressProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
