# Sổ Tay AI — Học liệu & Giáo trình Mở

Nền tảng tự học **Trí tuệ Nhân tạo (AI)** bằng tiếng Việt theo lộ trình có hệ thống từ con số 0 đến Chuyên gia, được biên soạn dựa trên các giáo trình đại học hàng đầu thế giới (**Stanford, MIT, CMU, UC Berkeley, Harvard, NYU, Princeton, Cornell, DeepMind**) cùng các khóa học thực chiến mã nguồn mở (**Andrej Karpathy, Fast.ai, Hugging Face, Made With ML**).

Toàn bộ thư mục `docs/` đóng vai trò **Single Source of Truth** (vừa đọc tốt trực tiếp trên GitHub/VS Code, vừa tự động biên dịch thành website học tập tĩnh siêu nhẹ với Next.js Static Export).

---

## Điểm nổi bật của Sổ Tay AI

* **35 tài liệu tiếng Việt chuẩn học thuật** kèm **122 nguồn bản gốc đã xác minh** cố định ở cuối mỗi trang:
  * **Lộ trình 6 giai đoạn (`docs/roadmap/`):** Từ Toán nền tảng & Python → Học máy cổ điển → Học sâu & Chuyên ngành → LLM, Suy luận & Tác tử AI → Hệ thống ML, GPU & MLOps.
  * **20 cẩm nang khóa học flagship (`docs/course-guides/`):** Đề cương Việt hóa, công thức toán KaTeX, sơ đồ kiến trúc Mermaid, đoạn mã Python/PyTorch có chú thích tiếng Việt, chiến lược làm Labs và danh sách tự kiểm tra cho các môn tiêu biểu (*Stanford CS229, CS231n, CS224n, CS336, CS329A; MIT 18.06, 18.065, 6.S191, 6.5940, 6.S184; CMU 10-601, 10-714, 11-785, 11-711, 11-777; UC Berkeley CS188, CS285, CS294-196; Karpathy Zero to Hero; Hugging Face Learn*).
  * **Danh mục 71 khóa học đại học & nền tảng mở** có bộ lọc đa tiêu chí tại `/courses/explore/`.
  * **Từ điển 135 thuật ngữ AI Anh–Việt** chuẩn hóa tại `/glossary/`.
  * **Kế hoạch học tập 6 / 12 / 18 tháng** kèm 30 bài báo đột phá và sách giáo khoa miễn phí.
* **Trải nghiệm học tập tập trung (Editorial Academic UI):**
  * Chế độ Sáng / Tối (không chớp màn hình), kiểu chữ tối ưu tiếng Việt (`Be Vietnam Pro`, `Lora`, `JetBrains Mono`).
  * **Tìm kiếm tức thì (`Ctrl+K`):** Hỗ trợ tiếng Việt có dấu & không dấu trên cả 35 tài liệu lẫn 135 thuật ngữ Từ điển.
  * **Lưu tiến độ học tập cục bộ (`localStorage`):** Đánh dấu hoàn thành từng bài học, từng ô checklist, đồng bộ đa tab và Xuất/Nhập tệp JSON tại `/progress/`.
  * **Mục lục thông minh:** Hiển thị tiếng Việt gọn gàng 1–2 dòng, di chuột hiện Floating Tooltip đầy đủ tiêu đề gốc song ngữ; hỗ trợ phóng to sơ đồ Mermaid và mở rộng bảng dữ liệu toàn khung.

---

## Cấu trúc dự án

```text
.
├── docs/                       # 35 tệp Markdown tiếng Việt (Single Source of Truth)
│   ├── roadmap/                # Lộ trình từ Giai đoạn 0 đến Giai đoạn 5
│   ├── courses/                # Danh mục khóa học theo trường đại học & MOOCs
│   ├── course-guides/          # 20 cẩm nang tự học chi tiết (Stanford, MIT, CMU, Global)
│   ├── resources/              # Sách, 30 bài báo đột phá & Từ điển 135 thuật ngữ AI
│   └── study-plans/            # Lịch học 6 / 12 / 18 tháng & checklist Portfolio
├── scripts/
│   ├── validate-docs.mjs       # Kiểm định Frontmatter, link nội bộ & Nguồn bản gốc bắt buộc
│   └── build-indexes.mjs       # Sinh chỉ mục tìm kiếm tiếng Việt & Từ điển JSON
├── src/                        # Ứng dụng Next.js 15 App Router + Tailwind CSS v4
├── Dockerfile                  # Multi-stage build (Node 24 -> Nginx Alpine)
├── nginx.conf                  # Cấu hình Nginx cho Static Export (gzip, cache, clean 404)
├── docker-compose.yml          # Triển khai 1 lệnh cho VPS
└── DEPLOYMENT.md               # Hướng dẫn triển khai VPS Oracle, Vercel, GitHub Pages
```

---

## Khởi chạy cục bộ

Yêu cầu **Node.js 20+** (khuyến nghị Node 24) và **pnpm**.

```bash
# 1. Cài đặt thư viện
pnpm install

# 2. Chạy môi trường phát triển (http://localhost:3000)
pnpm dev

# 3. Kiểm định toàn bộ 35 tài liệu & kiểm tra TypeScript
pnpm validate:docs
pnpm typecheck

# 4. Build bản xuất tĩnh ra thư mục out/ và xem thử
pnpm build
pnpm preview
```

## Triển khai lên VPS (Docker + Nginx)

```bash
docker compose up -d --build
```

Xem hướng dẫn chi tiết cài HTTPS Reverse Proxy (Caddy/Nginx), trỏ tên miền trên **VPS Oracle**, hoặc deploy lên **Vercel / GitHub Pages** trong [DEPLOYMENT.md](./DEPLOYMENT.md).

---

## Minh bạch Học thuật & Bản quyền

Mọi trang trên **Sổ Tay AI** đều đính kèm mục **Nguồn bản gốc & Ghi nhận Bản quyền** ở chân trang nhằm phục vụ tự học và nghiên cứu phi thương mại:
* Các tài nguyên mang giấy phép mở (như **MIT OpenCourseWare CC BY-NC-SA 4.0**, **Hugging Face Apache 2.0**, **Google ML Glossary CC BY 4.0**, **D2L CC BY-SA 4.0**) được chuyển ngữ tuân thủ đầy đủ điều khoản ghi công và dẫn chiếu giấy phép gốc.
* Các cẩm nang khóa học đại học (Stanford, CMU, UC Berkeley...) được biên soạn độc lập bằng tiếng Việt dựa trên đề cương công khai và luôn dẫn trực tiếp về trang chủ chính thức của trường/giảng viên.
