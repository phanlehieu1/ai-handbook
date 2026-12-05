# Quy chuẩn Biên soạn, Việt hóa & Trích dẫn Nguồn bản gốc (`studyAIPlatform`)

Tài liệu này là tiêu chuẩn bắt buộc cho **toàn bộ 35 tệp Markdown** trong thư mục `docs/` nhằm đảm bảo sự nhất quán học thuật, khả năng phân tích tự động bởi pipeline Web Next.js và tuân thủ đầy đủ trích dẫn nguồn bản gốc.

---

## 1. Quy chuẩn Việt hóa Nội dung

1. **Tiếng Việt tự nhiên, chính xác học thuật:**
   * Mọi tiêu đề (`#`, `##`, `###`), tiêu đề cột bảng, nhãn sơ đồ Mermaid và câu dẫn đều viết hoàn toàn bằng **tiếng Việt có dấu chuẩn mực**.
   * Không để lẫn tiêu đề thuần tiếng Anh (ví dụ: không viết `Quick Directory`, `Milestone Projects`, `Checklist`, `Quick Selection Guide` → thay bằng `Danh mục nhanh`, `Dự án cột mốc bắt buộc`, `Danh sách tự kiểm tra`, `Hướng dẫn chọn nhanh`).
2. **Quy tắc thuật ngữ song ngữ Anh–Việt:**
   * Lần đầu xuất hiện trong bài hoặc ở các mục quan trọng, ghi dạng **Thuật ngữ tiếng Việt (English Term)** để người đọc hiểu sâu bản chất nhưng vẫn dễ tra cứu bài báo và tài liệu quốc tế. Ví dụ:
     * *Học có giám sát (Supervised Learning)*
     * *Lan truyền ngược (Backpropagation)*
     * *Cơ chế chú ý đa đầu (Multi-Head Attention)*
     * *Lượng tử hóa (Quantization)*
     * *Tối ưu hóa chính sách tương đối theo nhóm (GRPO — Group Relative Policy Optimization)*
   * Giữ nguyên mã môn quốc tế (`CS229`, `CS336`, `6.S191`, `10-714`), tên riêng thư viện/công cụ (`PyTorch`, `NumPy`, `vLLM`, `Triton`, `Qdrant`), nhưng luôn kèm tên môn đã Việt hóa (ví dụ: `CS229: Học máy (Machine Learning)`).
3. **Sơ đồ Mermaid & Công thức Toán KaTeX:**
   * Công thức toán nội dòng dùng `$...$`, công thức khối đặt trên dòng riêng `$$...$$`.
   * Sơ đồ Mermaid dùng cú pháp `flowchart TD` / `flowchart LR` với nhãn trong ngoặc kép `"..."`, **tuyệt đối KHÔNG dùng thẻ HTML** (`<br/>`, `<b>`, `<i>`) trong nhãn Mermaid. Dùng `\n` hoặc dấu gạch ngang ` - ` để ngắt ý gọn gàng.

---

## 2. Cấu trúc YAML Frontmatter Bắt buộc

Mọi tệp `.md` trong `docs/` (trừ thư mục `docs/_meta/`) **bắt buộc** bắt đầu bằng YAML Frontmatter đầy đủ các trường sau:

```yaml
---
title: "Tiêu đề đầy đủ bằng tiếng Việt"
shortTitle: "Tiêu đề gọn cho thanh bên (Sidebar)"
description: "Mô tả ngắn gọn 1–2 câu bằng tiếng Việt về giá trị bài học."
category: "roadmap" # Một trong: overview | roadmap | courses | course-guide | resources | study-plans
institution: "Stanford" # Tùy chọn (chỉ dùng cho category: course-guide hoặc courses theo trường): Stanford | MIT | CMU | UC Berkeley | Global
courseCode: "CS336" # Tùy chọn (dùng cho course-guide)
level: "advanced" # Một trong: all | beginner | intermediate | advanced | frontier
estimatedHours: 40 # Số giờ tự học ước tính (số nguyên dương)
order: 1 # Thứ tự sắp xếp trong nhóm (số nguyên)
tags: ["LLM", "Transformer", "PyTorch"]
prerequisites:
  - "Hoàn thành Giai đoạn trước hoặc nắm vững Python/PyTorch"
lastVerified: "2026-12-05"
sources:
  - title: "Tên tài liệu hoặc khóa học gốc chính thức"
    organization: "Trường đại học / Tổ chức / Tác giả"
    url: "https://duong-dan-chinh-thuc"
    type: "official-course" # Một trong: official-course | open-textbook | roadmap | open-course | documentation | paper
    license: "Ví dụ: MIT OCW (CC BY-NC-SA 4.0) hoặc Tài liệu khóa học công khai (biên soạn & Việt hóa có trích dẫn nguồn)"
---
```

---

## 3. Quy chuẩn Khối "Nguồn bản gốc" Cuối Mọi Trang

Để đảm bảo dù đọc trên Web hay đọc trực tiếp tệp Markdown thô trên GitHub/VS Code đều thấy rõ xuất xứ, **mọi tệp `.md` PHẢI kết thúc bằng mục `## Nguồn bản gốc`** (có ít nhất 1 liên kết chính thức trùng khớp với mảng `sources` ở Frontmatter):

```markdown
---

## Nguồn bản gốc

- **Tài liệu gốc:** [Tên khóa học/tài liệu gốc](https://url-chinh-thuc) — *Tên Trường / Tác giả*
- **Loại nguồn:** Khóa học đại học chính thức / Giáo trình mở / Sách tham khảo
- **Giấy phép & Bản quyền:** Ghi rõ giấy phép mở (ví dụ: CC BY-NC-SA 4.0, Apache 2.0) hoặc ghi chú biên soạn/Việt hóa có dẫn nguồn chính thức.
- **Lưu ý chuyển ngữ:** Trang học liệu này được biên soạn và Việt hóa phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; vui lòng truy cập đường dẫn gốc để theo dõi bài giảng, bài tập và bản cập nhật mới nhất từ nhà trường/tác giả.
```

> Trên giao diện Web, bộ phân tích Markdown sẽ tự động trích xuất trường `sources` từ Frontmatter để hiển thị thành **Thẻ Nguồn bản gốc học thuật (`<OriginalSourcesCard />`)** đồng nhất ở chân trang và loại bỏ sự lặp lại thô của mục cuối bài, trong khi bản `.md` gốc vẫn giữ nguyên trọn vẹn mục `## Nguồn bản gốc`.

---

## 4. Khung chuẩn 7 phần cho 20 Trang Học liệu Khóa Flagship (`docs/course-guides/`)

Mỗi trang hướng dẫn tự học khóa flagship cần dài tối thiểu **140–220 dòng** với 7 phần rõ ràng:
1. **Tổng quan & Giá trị cốt lõi của khóa học** (Đối tượng phù hợp, kiến thức tiền đề, thời lượng ước tính, lý do khóa học nổi tiếng).
2. **Đề cương chi tiết đã Việt hóa** (Bảng chia theo tuần/học phần dịch từ syllabus gốc, kèm trọng tâm từng phần).
3. **Bản đồ kiến thức & Khái niệm toán học trọng tâm** (Giải thích dễ hiểu bằng tiếng Việt, kèm 2–4 công thức KaTeX tiêu biểu và 1 sơ đồ Mermaid tổng quan kiến trúc/luồng thuật toán).
4. **Đoạn mã minh họa thực hành (Python / PyTorch)** (1–2 đoạn mã chạy được, sạch đẹp, có chú thích giải thích bằng tiếng Việt).
5. **Chiến lược tự học & Hướng dẫn làm Bài tập / Labs** (Cách phân bổ thời gian, bẫy thường gặp cần tránh, cách chọn bài tập quan trọng nhất nếu tự học).
6. **Danh sách tự kiểm tra năng lực (`- [ ] ...`)** (5–8 tiêu chí cụ thể có thể tích chọn lưu tiến độ ngay trên web).
7. **Nguồn bản gốc** (`## Nguồn bản gốc` với đầy đủ trang chủ khóa học, video/notes/GitHub chính thức và thông tin giấy phép).
