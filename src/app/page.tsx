import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  Compass,
  GraduationCap,
  Library,
} from "lucide-react";
import { getAllDocsMeta } from "@/lib/docs";
import { COURSE_CATALOG, type CourseCatalogItem } from "@/lib/courses-data";
import { HomeContinueBanner } from "@/components/interactive/HomeContinueBanner";

interface RoadmapStagePreview {
  step: string;
  slugKey: string;
  href: string;
  title: string;
  scope: string;
  keyCourses: string[];
  fallbackHours: number;
}

const ROADMAP_STAGES: RoadmapStagePreview[] = [
  {
    step: "00",
    slugKey: "roadmap/00-ai-roadmap-overview",
    href: "/docs/roadmap/00-ai-roadmap-overview/",
    title: "Tổng quan bản đồ năng lực & chọn nhánh chuyên sâu",
    scope:
      "Định vị 4 vai trò cốt lõi (AI Engineer, ML Engineer, Research Engineer, ML Systems), sơ đồ tiên quyết và chiến lược học có đầu ra dự án.",
    keyCourses: ["Bản đồ tổng thể", "Tiêu chuẩn tự đánh giá"],
    fallbackHours: 3,
  },
  {
    step: "01",
    slugKey: "roadmap/01-foundations-math-and-programming",
    href: "/docs/roadmap/01-foundations-math-and-programming/",
    title: "Nền tảng Toán học, Xác suất & Lập trình Python khoa học",
    scope:
      "Đại số tuyến tính (SVD, phép chiếu), giải tích nhiều biến, xác suất Bayes, lập trình vector hóa với NumPy/PyTorch và thực hành Git/Linux.",
    keyCourses: ["MIT 18.06", "MIT 18.065", "MIT 6.0001"],
    fallbackHours: 60,
  },
  {
    step: "02",
    slugKey: "roadmap/02-machine-learning-core",
    href: "/docs/roadmap/02-machine-learning-core/",
    title: "Học máy Cốt lõi (Classical & Statistical Machine Learning)",
    scope:
      "Hồi quy tuyến tính/logistic, GLM, SVM, cây quyết định & Gradient Boosting, đánh đổi Bias–Variance, học không giám sát và kiểm định chéo chuẩn mực.",
    keyCourses: ["Stanford CS229", "CMU 10-601", "Berkeley CS188"],
    fallbackHours: 70,
  },
  {
    step: "03",
    slugKey: "roadmap/03-deep-learning-and-specializations",
    href: "/docs/roadmap/03-deep-learning-and-specializations/",
    title: "Học sâu & các chuyên ngành Thị giác, Ngôn ngữ, Học tăng cường",
    scope:
      "Tự cài đặt Autograd, CNN/ResNet, ViT, Attention & Transformer, học đa phương thức và Học tăng cường Sâu (Policy Gradients, Actor-Critic).",
    keyCourses: ["MIT 6.S191", "Stanford CS231n", "Stanford CS224n", "Berkeley CS285"],
    fallbackHours: 90,
  },
  {
    step: "04",
    slugKey: "roadmap/04-llms-genai-and-agents",
    href: "/docs/roadmap/04-llms-genai-and-agents/",
    title: "Mô hình Ngôn ngữ Lớn (LLM), AI Tạo sinh & AI Agents",
    scope:
      "Xây dựng LLM từ con số 0 (BPE, FlashAttention, Scaling Laws, GRPO), Diffusion & Flow Matching, RAG, MCP và Tác tử AI tự cải thiện.",
    keyCourses: ["Stanford CS336", "Stanford CS329A", "MIT 6.S184", "Berkeley CS294-196"],
    fallbackHours: 100,
  },
  {
    step: "05",
    slugKey: "roadmap/05-ml-systems-mlops-and-production",
    href: "/docs/roadmap/05-ml-systems-mlops-and-production/",
    title: "Hệ thống Học máy, Tối ưu GPU/CUDA, Lượng tử hóa & MLOps",
    scope:
      "Tự xây dựng framework học sâu với C++/CUDA, cắt tỉa & lượng tử hóa INT4/AWQ, vLLM, kiểm thử đánh giá (Evals) và vận hành sản phẩm bền vững.",
    keyCourses: ["CMU 10-714", "MIT 6.5940", "Made With ML"],
    fallbackHours: 80,
  },
];

interface InstitutionShowcase {
  id: string;
  name: string;
  subtitle: string;
  catalogHref: string;
  courses: CourseCatalogItem[];
}

const GLOSSARY_PREVIEW = [
  {
    en: "Attention Mechanism",
    vi: "Cơ chế Chú ý",
    note: "Gán trọng số động giữa mọi vị trí trong chuỗi dữ liệu.",
  },
  {
    en: "Backpropagation",
    vi: "Lan truyền ngược",
    note: "Tính đạo hàm hàm mất mát theo từng tham số qua quy tắc dây chuyền.",
  },
  {
    en: "KV Cache",
    vi: "Bộ nhớ đệm Khóa–Giá trị",
    note: "Lưu trạng thái Key/Value đã tính để tăng tốc sinh token tự hồi quy.",
  },
  {
    en: "Flow Matching",
    vi: "Khớp dòng chảy",
    note: "Học trường vận tốc ODE biến đổi nhiễu thành phân phối dữ liệu sạch.",
  },
  {
    en: "RLHF / DPO / GRPO",
    vi: "Căn chỉnh bằng Học tăng cường",
    note: "Điều chỉnh hành vi và năng lực suy luận của LLM ở giai đoạn hậu huấn luyện.",
  },
];

const STUDY_TRACKS_PREVIEW = [
  {
    duration: "6 tháng",
    label: "Lộ trình Cấp tốc",
    pace: "18–22 giờ/tuần",
    focus:
      "Dành cho kỹ sư phần mềm muốn chuyển hướng nhanh sang AI/LLM Engineer với 3 dự án thực chiến.",
  },
  {
    duration: "12 tháng",
    label: "Lộ trình Tiêu chuẩn",
    pace: "10–12 giờ/tuần",
    focus:
      "Cân bằng toán nền tảng, giáo trình đại học Stanford/MIT/CMU, tự lập trình thuật toán và triển khai.",
  },
  {
    duration: "18 tháng",
    label: "Lộ trình Nghiên cứu & Hệ thống",
    pace: "6–8 giờ/tuần",
    focus:
      "Chiều sâu nghiên cứu: tự xây dựng Needle (10-714), huấn luyện LLM từ đầu (CS336), đọc và tái hiện bài báo.",
  },
];

export default function HomePage() {
  const allDocs = getAllDocsMeta();
  const docBySlug = new Map(allDocs.map((d) => [d.slugKey, d]));

  const flagshipCourses = COURSE_CATALOG.filter((c) => c.hasDeepGuide);

  const institutions: InstitutionShowcase[] = [
    {
      id: "stanford",
      name: "Đại học Stanford",
      subtitle: "Chuẩn mực toàn cầu về Machine Learning, CV, NLP, LLM từ con số 0 và Agents",
      catalogHref: "/docs/courses/stanford-ai-courses/",
      courses: flagshipCourses.filter((c) => c.institution === "Stanford"),
    },
    {
      id: "mit",
      name: "Học viện Công nghệ MIT",
      subtitle: "Nền tảng Đại số tuyến tính, Học sâu thực hành, EfficientML và Flow Matching",
      catalogHref: "/docs/courses/mit-ai-courses/",
      courses: flagshipCourses.filter((c) => c.institution === "MIT"),
    },
    {
      id: "cmu",
      name: "Đại học Carnegie Mellon (CMU)",
      subtitle: "Thế mạnh tuyệt đối về Hệ thống Học sâu, NLP nâng cao và AI Đa phương thức",
      catalogHref: "/docs/courses/cmu-ai-courses/",
      courses: flagshipCourses.filter((c) => c.institution === "CMU"),
    },
    {
      id: "global",
      name: "UC Berkeley & Học liệu Mở Hàng đầu",
      subtitle: "AI nền tảng Pac-Man, Deep RL, LLM Agents cùng chuỗi lập trình từ đầu của Karpathy & Hugging Face",
      catalogHref: "/docs/courses/other-top-universities-and-moocs/",
      courses: flagshipCourses.filter(
        (c) =>
          c.institution === "UC Berkeley" || c.institution === "Nguồn mở & MOOC"
      ),
    },
  ];

  return (
    <main className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* 1. Editorial Academic Hero */}
      <section className="border-b border-border pb-10">
        <div className="max-w-3xl">
          <h1 className="font-serif text-3xl leading-[1.18] font-semibold tracking-tight text-ink sm:text-[2.65rem]">
            Nền tảng tự học Trí tuệ Nhân tạo theo giáo trình đại học hàng đầu —
            bằng tiếng Việt
          </h1>

          <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
            Hệ thống hóa trọn vẹn lộ trình từ Toán học, Học máy, Học sâu đến Mô
            hình Ngôn ngữ Lớn và Hệ thống GPU. Mỗi học liệu đều được biên soạn
            sâu sắc bằng tiếng Việt từ giáo trình mở của Stanford, MIT, CMU và
            UC Berkeley, kèm công thức toán học, sơ đồ trực quan, checklist tự
            kiểm tra và liên kết nguồn gốc đã xác minh.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/docs/roadmap/00-ai-roadmap-overview/"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:text-[#111315]"
            >
              <span>Bắt đầu Lộ trình AI</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/courses/explore/"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <Compass className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>Khám phá {COURSE_CATALOG.length} khóa học</span>
            </Link>

            <Link
              href="/docs/"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:text-accent"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Thư viện tài liệu</span>
            </Link>
          </div>
        </div>

        {/* Clean Academic Ledger Strip */}
        <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border pt-6 sm:grid-cols-4">
          <div>
            <dt className="text-xs text-ink-muted">Tài liệu chuyên sâu</dt>
            <dd className="mt-1 font-sans text-xl font-semibold tracking-tight text-ink tabular-nums">
              {allDocs.length} bài
            </dd>
          </div>
          <div>
            <dt className="text-xs text-ink-muted">Học liệu khóa flagship</dt>
            <dd className="mt-1 font-sans text-xl font-semibold tracking-tight text-ink tabular-nums">
              {flagshipCourses.length} môn học
            </dd>
          </div>
          <div>
            <dt className="text-xs text-ink-muted">Danh mục khóa đại học</dt>
            <dd className="mt-1 font-sans text-xl font-semibold tracking-tight text-ink tabular-nums">
              {COURSE_CATALOG.length} khóa học
            </dd>
          </div>
          <div>
            <dt className="text-xs text-ink-muted">Minh bạch học thuật</dt>
            <dd className="mt-1 font-sans text-xl font-semibold tracking-tight text-accent tabular-nums">
              100% nguồn gốc
            </dd>
          </div>
        </dl>

        <HomeContinueBanner totalDocs={allDocs.length} />
      </section>

      {/* 2. 6-Stage Curriculum Syllabus List */}
      <section aria-labelledby="roadmap-heading" className="py-12">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2
              id="roadmap-heading"
              className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]"
            >
              Bản đồ 6 giai đoạn từ con số 0 đến Chuyên gia AI
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-muted">
              Cấu trúc tuần tự theo phụ thuộc kiến thức thực tế. Mỗi giai đoạn
              chỉ rõ điều kiện tiên quyết, khóa học đại học tương ứng và sản
              phẩm thực hành cần hoàn thiện.
            </p>
          </div>

          <Link
            href="/docs/roadmap/00-ai-roadmap-overview/"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent hover:underline"
          >
            <span>Xem toàn bộ lộ trình</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ol className="mt-6 divide-y divide-border border-y border-border">
          {ROADMAP_STAGES.map((stage) => {
            const doc = docBySlug.get(stage.slugKey);
            const hours = doc?.estimatedHours ?? stage.fallbackHours;
            return (
              <li key={stage.step}>
                <Link
                  href={stage.href}
                  className="group grid grid-cols-1 gap-3 py-5 transition-colors hover:bg-surface/55 sm:grid-cols-[56px_minmax(0,1fr)_auto] sm:items-baseline sm:gap-6 sm:px-3"
                >
                  <span className="font-mono text-sm font-semibold text-accent tabular-nums">
                    {stage.step}
                  </span>

                  <div className="min-w-0 space-y-1.5">
                    <h3 className="font-serif text-lg font-semibold text-ink transition-colors group-hover:text-accent">
                      {stage.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {stage.scope}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-0.5 text-xs text-ink-muted">
                      <span className="font-medium text-ink">Trọng tâm:</span>
                      {stage.keyCourses.map((courseName, idx) => (
                        <span key={courseName} className="inline-flex items-center gap-2">
                          {idx > 0 ? <span aria-hidden="true">·</span> : null}
                          <span className="font-mono text-[11.5px]">
                            {courseName}
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:justify-center">
                    <span className="font-mono text-xs text-ink-muted tabular-nums">
                      ~{hours} giờ
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-accent">
                      <span>Mở giai đoạn</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      {/* 3. Flagship Courses by Institution */}
      <section
        aria-labelledby="flagship-heading"
        className="border-t border-border py-12"
      >
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2
              id="flagship-heading"
              className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]"
            >
              Học liệu chuyên sâu các khóa học đại học tiêu biểu
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-muted">
              Biên soạn riêng bằng tiếng Việt cho {flagshipCourses.length} môn
              học có ảnh hưởng lớn nhất trong ngành AI — bao gồm cấu trúc bài
              giảng, cốt lõi toán học, bài tập lập trình và nguồn gốc chính thức.
            </p>
          </div>

          <Link
            href="/courses/explore/"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent hover:underline"
          >
            <span>Lọc tất cả {COURSE_CATALOG.length} khóa học</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {institutions.map((group) => (
            <div
              key={group.id}
              className="flex flex-col justify-between rounded-lg border border-border bg-card p-5 sm:p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3 border-b border-border pb-4">
                  <div>
                    <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-ink">
                      <GraduationCap
                        className="h-4.5 w-4.5 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{group.name}</span>
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="divide-y divide-border">
                  {group.courses.map((course) => (
                    <li key={course.id}>
                      <Link
                        href={course.guideHref || course.catalogHref}
                        className="group flex items-start justify-between gap-3 py-3.5 transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="flex items-baseline gap-2.5">
                            <span className="shrink-0 font-mono text-xs font-semibold text-accent">
                              {course.code}
                            </span>
                            <span className="text-sm font-medium leading-snug text-ink transition-colors group-hover:text-accent">
                              {course.titleVi}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate text-xs text-ink-muted">
                            {course.instructors}
                          </p>
                        </div>

                        <ArrowRight
                          className="mt-1 h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-3 border-t border-border pt-3.5">
                <Link
                  href={group.catalogHref}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-accent"
                >
                  <span>Xem đầy đủ danh mục {group.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Glossary + 6/12/18 Month Study Plans */}
      <section
        aria-label="Từ điển thuật ngữ AI và Kế hoạch học tập"
        className="grid grid-cols-1 gap-8 border-t border-border py-12 lg:grid-cols-12"
      >
        <div className="flex flex-col justify-between rounded-lg border border-border bg-card p-6 lg:col-span-6">
          <div>
            <div className="flex items-center gap-2 text-accent">
              <Library className="h-4.5 w-4.5" aria-hidden="true" />
              <h2 className="font-serif text-xl font-semibold text-ink">
                Từ điển Thuật ngữ AI Anh–Việt
              </h2>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Chuẩn hóa cách hiểu giữa tài liệu tiếng Anh và tiếng Việt để bạn
              đọc bài báo khoa học, theo dõi bài giảng đại học và trao đổi kỹ
              thuật không bị lệch nghĩa. Hỗ trợ tra cứu không dấu.
            </p>

            <dl className="mt-5 divide-y divide-border border-y border-border text-sm">
              {GLOSSARY_PREVIEW.map((term) => (
                <div
                  key={term.en}
                  className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-[155px_minmax(0,1fr)] sm:gap-4"
                >
                  <dt className="font-mono text-xs font-semibold text-ink">
                    {term.en}
                  </dt>
                  <dd className="text-xs leading-relaxed text-ink-muted">
                    <span className="font-medium text-accent">{term.vi}</span> —{" "}
                    {term.note}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Link
              href="/glossary/"
              className="inline-flex items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:text-[#111315]"
            >
              <span>Mở Từ điển tra cứu nhanh</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/docs/resources/books-papers-and-tools/"
              className="text-xs font-medium text-ink-muted hover:text-accent"
            >
              Sách &amp; Bài báo kinh điển →
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-lg border border-border bg-card p-6 lg:col-span-6">
          <div>
            <div className="flex items-center gap-2 text-accent">
              <CalendarClock className="h-4.5 w-4.5" aria-hidden="true" />
              <h2 className="font-serif text-xl font-semibold text-ink">
                Kế hoạch học tập 6 / 12 / 18 tháng
              </h2>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Lịch trình phân bổ theo quỹ thời gian thực tế mỗi tuần, gắn liền
              với mốc kiểm chứng năng lực và hệ thống theo dõi tiến độ lưu cục
              bộ ngay trên trình duyệt.
            </p>

            <div className="mt-5 divide-y divide-border border-y border-border">
              {STUDY_TRACKS_PREVIEW.map((track) => (
                <div key={track.duration} className="py-3.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <span className="font-sans text-sm font-semibold text-accent tabular-nums">
                        {track.duration}
                      </span>
                      <span className="text-sm font-semibold text-ink">
                        {track.label}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-ink-muted tabular-nums">
                      {track.pace}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {track.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Link
              href="/docs/study-plans/learning-tracks-and-schedule/"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <span>Xem lịch học chi tiết</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/progress/"
              className="text-xs font-medium text-accent hover:underline"
            >
              Theo dõi &amp; xuất tiến độ JSON →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
