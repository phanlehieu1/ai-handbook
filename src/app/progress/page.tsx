import type { Metadata } from "next";
import { getAllDocsMeta } from "@/lib/docs";
import { ProgressDashboard } from "@/components/interactive/ProgressDashboard";

export const metadata: Metadata = {
  title: "Bảng Theo dõi Tiến độ Học tập",
  description:
    "Theo dõi tỷ lệ hoàn thành lộ trình AI, tổng giờ tự học, chọn mục tiêu 6/12/18 tháng và sao lưu hoặc khôi phục tiến độ dưới dạng tệp JSON.",
};

export default function ProgressPage() {
  const docs = getAllDocsMeta();

  return (
    <main className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8 border-b border-border pb-6">
        <div className="max-w-3xl">
          <h1 className="font-serif text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-[2.2rem]">
            Bảng Theo dõi Tiến độ Tự học
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
            Quản lý tiến độ hoàn thành từng giai đoạn lộ trình và học liệu đại
            học. Toàn bộ dữ liệu được lưu riêng tư ngay trên trình duyệt và có
            thể xuất sao lưu JSON bất kỳ lúc nào.
          </p>
        </div>
      </header>

      <ProgressDashboard docs={docs} />
    </main>
  );
}
