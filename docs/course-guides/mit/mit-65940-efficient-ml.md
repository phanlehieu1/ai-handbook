---
title: "MIT 6.5940: Học sâu Hiệu năng cao & TinyML (EfficientML)"
shortTitle: "MIT 6.5940: Học sâu hiệu quả"
description: "Giáo trình hàng đầu thế giới của GS. Song Han về tối ưu hóa hiệu năng và nén mô hình AI: Cắt tỉa, Lượng tử hóa INT8/INT4 (SmoothQuant, AWQ), Chưng cất tri thức, tối ưu KV Cache, suy luận LLM và tăng tốc Diffusion."
category: "course-guide"
institution: "MIT"
courseCode: "6.5940"
level: "advanced"
estimatedHours: 70
order: 4
tags: ["EfficientML", "Quantization", "Pruning", "LLM Systems", "ML Systems"]
prerequisites:
  - "Thành thạo PyTorch và hiểu rõ kiến trúc CNN, Transformer, LLM và Mô hình Khuếch tán"
  - "Kiến thức cơ bản về kiến trúc phần cứng (SRAM/HBM, băng thông bộ nhớ, kiểu số FP16/BF16/INT8)"
  - "Hoàn thành Giai đoạn 3 (Học sâu) hoặc tương đương MIT 6.S191"
lastVerified: "2026-12-05"
sources:
  - title: "MIT 6.5940: TinyML and Efficient Deep Learning Computing (EfficientML.ai)"
    organization: "Massachusetts Institute of Technology — HAN Lab (Prof. Song Han)"
    url: "https://efficientml.ai/"
    type: "official-course"
    license: "Tài liệu khóa học công khai của MIT 6.5940 / HAN Lab (biên soạn & Việt hóa có trích dẫn nguồn)"
  - title: "MIT HAN Lab — Trang nghiên cứu chính thức (AWQ, SmoothQuant, TinyChat, StreamingLLM)"
    organization: "MIT EECS — HAN Lab"
    url: "https://hanlab.mit.edu/"
    type: "documentation"
    license: "Tài liệu học thuật công khai của phòng thí nghiệm MIT HAN Lab"
---

# MIT 6.5940: Học sâu Hiệu năng cao & TinyML (EfficientML)

## 1. Tổng quan & Giá trị cốt lõi của khóa học

**MIT 6.5940: Học máy Nhỏ gọn và Tính toán Học sâu Hiệu quả (TinyML and Efficient Deep Learning Computing — EfficientML.ai)** do Giáo sư **Song Han** (MIT EECS & NVIDIA) giảng dạy là giáo trình **số 1 thế giới** về kỹ nghệ nén mô hình và tối ưu hệ thống AI. Khi các Mô hình Ngôn ngữ Lớn (LLMs) và mô hình tạo ảnh/video tăng kích thước lên hàng chục đến hàng trăm tỷ tham số, nút cổ chai lớn nhất không còn nằm ở tốc độ nhân ma trận mà ở **băng thông bộ nhớ (Memory Wall)** và chi phí điện năng trên mỗi token.

* **Đối tượng phù hợp:** Kỹ sư Học máy (ML Engineer), Kỹ sư Hạ tầng AI (AI Systems / Inference Engineer) và nhà nghiên cứu muốn triển khai LLM, Vision hay Diffusion nhanh gấp 2–8 lần với chi phí phần cứng tối thiểu.
* **Thời lượng ước tính:** ~70 giờ (trọn bộ video bài giảng YouTube chất lượng cao, slide cực chi tiết và 5 bài lab tối ưu mô hình trên GPU).
* **Vị trí trong lộ trình học:** Trụ cột kỹ nghệ tối ưu hóa của [Giai đoạn 5: Hệ thống ML, MLOps & Triển khai](../../roadmap/05-ml-systems-mlops-and-production.md), liên kết mật thiết với [Giai đoạn 4: LLMs & AI Tạo sinh](../../roadmap/04-llms-genai-and-agents.md) và [Danh mục Khóa học AI của MIT](../../courses/mit-ai-courses.md).
* **Đột phá đồng thiết kế (Algorithm–Hardware Co-design):** Khóa học không dạy các mẹo nén tách rời phần cứng mà gắn chặt thuật toán (AWQ, SmoothQuant, 2:4 Sparsity, FlashAttention, StreamingLLM) với hành vi thực của GPU Tensor Cores, bộ nhớ HBM/SRAM và thiết bị biên (Mobile/MCU).

---

## 2. Đề cương chi tiết đã Việt hóa

Chương trình MIT 6.5940 được cập nhật liên tục theo từng năm học, chia thành **12 tuần học thuật chuyên sâu**:

| Tuần học | Chủ đề chính | Kiến thức trọng tâm & Thuật toán tiêu biểu |
| :--- | :--- | :--- |
| **Tuần 1** | Giới thiệu EfficientML & Phân tích Hiệu năng | Độ phức tạp MACs/FLOPs, **Mô hình Mái nhà (Roofline Model)**, giới hạn tính toán (Compute-bound) so với giới hạn băng thông bộ nhớ (Memory-bound). |
| **Tuần 2–3** | Cắt tỉa Mạng & Độ thưa (Pruning & Sparsity) | Cắt tỉa phi cấu trúc so với cắt tỉa theo kênh (Channel Pruning), độ thưa bán cấu trúc **2:4 Sparsity** hỗ trợ bởi NVIDIA Tensor Cores, tiêu chuẩn độ nhạy và tinh chỉnh hồi phục. |
| **Tuần 4–5** | Lượng tử hóa (Quantization) Cốt lõi & Hiện đại | Lượng tử hóa K-Means, lượng tử hóa tuyến tính **INT8/INT4**, hậu huấn luyện (**PTQ**) so với nhận biết lượng tử hóa (**QAT**), và các thuật toán LLM: **SmoothQuant**, **AWQ**, **GPTQ**. |
| **Tuần 6** | Tìm kiếm Kiến trúc (NAS) & Chưng cất Tri thức | **Chưng cất tri thức (Knowledge Distillation)** truyền xác suất mềm từ mô hình thầy sang trò, Once-for-All (OFA) Supernet và tìm kiếm kiến trúc theo giới hạn độ trễ phần cứng. |
| **Tuần 7–8** | Động cơ Suy luận & Biên dịch Toán tử | Hợp nhất toán tử (Operator Fusion), phân mảnh vòng lặp (Loop Tiling), tối ưu bộ nhớ đệm SRAM, hệ thống **MCUNet / TinyEngine** cho vi điều khiển siêu nhỏ. |
| **Tuần 9–10** | Hệ thống Suy luận Mô hình Ngôn ngữ Lớn | Khác biệt giữa pha Tiền điền (Prefill) và Giải mã (Decoding), tối ưu **KV Cache**, **PagedAttention**, **StreamingLLM** (Attention Sinks), giải mã suy đoán (**Speculative Decoding**). |
| **Tuần 11** | Tối ưu Thị giác & Mô hình Tạo sinh | Mạng ViT tuyến tính hiệu quả (EfficientViT), tăng tốc mô hình Diffusion/Video với nén kích hoạt **SVDQuant**, tái sử dụng đặc trưng giữa các bước khử nhiễu (DeepCache / Sparse Diffusion). |
| **Tuần 12** | Huấn luyện Hiệu quả & Phân tán Đa GPU | Huấn luyện trên thiết bị biên (On-Device Training), tinh chỉnh hiệu quả tham số (**LoRA / QLoRA**), cắt giảm bộ nhớ kích hoạt (Gradient Checkpointing), song song dữ liệu/mô hình (**ZeRO / FSDP**). |

---

## 3. Bản đồ kiến thức & Công thức toán học trọng tâm

Sơ đồ dưới đây hệ thống hóa chuỗi tối ưu hóa từ mô hình độ chính xác đầy đủ đến hệ thống suy luận hiệu năng cao trong MIT 6.5940:

```mermaid
flowchart TD
    M["Mô hình gốc FP16 / BF16 - Nặng bộ nhớ & Tốn băng thông"] --> C1["Nén trọng số - Cắt tỉa (Pruning) & Độ thưa 2:4"]
    M --> C2["Giảm độ chính xác - Lượng tử hóa INT8 / INT4, SmoothQuant, AWQ"]
    M --> C3["Tái thiết kế kiến trúc - Chưng cất tri thức & NAS"]
    C1 --> S["Tối ưu Suy luận - Hợp nhất toán tử, Paged KV Cache, Giải mã suy đoán"]
    C2 --> S
    C3 --> S
    S --> H1["Triển khai GPU Trung tâm dữ liệu - Thông lượng Token/s cao"]
    S --> H2["Triển khai Thiết bị biên - Laptop, Điện thoại, TinyML MCU"]
```

### 3.1. Lượng tử hóa Bất đối xứng & Đối xứng INT8 / INT4

Ánh xạ giá trị thực $x \in \mathbb{R}$ sang số nguyên $b$-bit $q \in [q_{\min}, q_{\max}]$ dùng **hệ số tỷ lệ (Scale)** $S$ và **điểm không (Zero-Point)** $Z$, rồi giải lượng tử hóa về $\hat{x}$:

$$q = \operatorname{clip}\!\left(\left\lfloor \frac{x}{S} \right\rceil + Z,\; q_{\min},\; q_{\max}\right), \qquad \hat{x} = S \cdot (q - Z)$$

* **Lượng tử hóa bất đối xứng (Asymmetric / Affine)** với phạm vi không dấu $[0, 2^b - 1]$ (ví dụ INT4 $\in [0, 15]$, phù hợp cho kích hoạt sau ReLU bị lệch một phía):
  $$S = \frac{x_{\max} - x_{\min}}{2^b - 1}, \qquad Z = \operatorname{clip}\!\left(\left\lfloor -\frac{x_{\min}}{S} \right\rceil,\; 0,\; 2^b - 1\right)$$
* **Lượng tử hóa đối xứng (Symmetric)** với phạm vi có dấu $[-2^{b-1}+1, 2^{b-1}-1]$ (ví dụ INT8 $\in [-127, 127]$, loại bỏ phép trừ $Z$ nên tính nhân ma trận nhanh hơn):
  $$Z = 0, \qquad S = \frac{\max(|x|)}{2^{b-1} - 1}$$

### 3.2. SmoothQuant & Lượng tử hóa AWQ cho LLM

Trong LLM quy mô lớn, kích hoạt $X$ xuất hiện các **giá trị ngoại lai hệ thống (Systematic Outliers)** ở một số kênh cố định khiến lượng tử hóa W8A8 bị mất chính xác. **SmoothQuant** nhân cân bằng theo từng kênh bằng vector đường chéo $s$ để chuyển độ khó sang ma trận trọng số $W$ mà đầu ra không đổi:

$$Y = X W = \left(X \operatorname{diag}(s)^{-1}\right)\left(\operatorname{diag}(s) W\right), \qquad s_j = \frac{\max(|X_j|)^{\alpha}}{\max(|W_j|)^{1 - \alpha}}$$

Với lượng tử hóa chỉ nén trọng số **W4A16**, **AWQ (Activation-aware Weight Quantization)** tìm hệ số phóng đại $s^*$ bảo vệ 1% kênh trọng số quan trọng (tương ứng kích hoạt lớn) trước khi làm tròn 4-bit:

$$s^* = \arg\min_{s} \left\| Q\!\left(W \cdot \operatorname{diag}(s)\right)\left(\operatorname{diag}(s)^{-1} X\right) - W X \right\|_F$$

### 3.3. Cường độ Số học & Dung lượng KV Cache

Trong giai đoạn giải mã từng token của LLM (batch nhỏ), hiệu năng bị chặn bởi băng thông đọc trọng số và **Bộ nhớ đệm Khóa–Giá trị (KV Cache)**:

$$\text{AI} = \frac{\text{FLOPs}}{\text{Bytes}}, \qquad \text{Mem}_{\text{KV}} = 2 \cdot n_{\text{layers}} \cdot n_{\text{kv\_heads}} \cdot d_{\text{head}} \cdot L \cdot B \cdot b_{\text{bytes}}$$

Trong đó $\text{AI}$ là tỷ lệ giữa tổng số phép tính dấu phẩy động (FLOPs) và tổng lượng dữ liệu truyền tải từ bộ nhớ (Bytes); còn $L$ là độ dài ngữ cảnh, $B$ là kích thước lô (Batch Size) và $b_{\text{bytes}}$ là số byte cho mỗi phần tử KV Cache.

### 3.4. Hàm mất mát Chưng cất Tri thức

Truyền "tri thức ẩn" về quan hệ giữa các lớp từ phân phối xác suất mềm của mô hình thầy ($z_T$) sang mô hình trò ($z_S$) ở nhiệt độ làm mịn $T > 1$:

$$\mathcal{L}_{\text{KD}} = (1 - \alpha)\,\mathcal{L}_{\text{CE}}(y, p_S) + \alpha T^2 \, D_{\text{KL}}\!\left(\operatorname{softmax}(z_T / T) \,\|\, \operatorname{softmax}(z_S / T)\right)$$

---

## 4. Đoạn mã minh họa thực hành (Python / PyTorch)

Đoạn mã PyTorch dưới đây cài đặt từ đầu: (1) Lượng tử hóa **Đối xứng INT8 theo kênh**, (2) Lượng tử hóa **Bất đối xứng INT4 theo nhóm (Group-wise, cỡ nhóm 128)** chuẩn W4A16, và (3) Minh họa cơ chế phóng đại kênh nổi trội theo tinh thần **AWQ** giúp giảm mạnh sai số đầu ra khi kích hoạt có ngoại lai.

```python
import torch


def quantize_symmetric_int8_per_channel(w: torch.Tensor) -> tuple[torch.Tensor, torch.Tensor]:
    """Lượng tử hóa đối xứng INT8 theo từng hàng đầu ra (per-channel) với Z = 0."""
    qmax = 127
    scale = w.abs().amax(dim=-1, keepdim=True).clamp(min=1e-8) / qmax
    q = torch.round(w / scale).clamp(-qmax, qmax).to(torch.int8)
    w_hat = q.float() * scale
    return q, w_hat


def quantize_asymmetric_int4_groupwise(w: torch.Tensor, group_size: int = 128) -> torch.Tensor:
    """Lượng tử hóa bất đối xứng INT4 [0, 15] theo từng nhóm trọng số (W4A16)."""
    out_dim, in_dim = w.shape
    assert in_dim % group_size == 0, "in_dim phải chia hết cho group_size"
    w_g = w.view(out_dim, in_dim // group_size, group_size)
    w_min = w_g.amin(dim=-1, keepdim=True)
    w_max = w_g.amax(dim=-1, keepdim=True)
    scale = (w_max - w_min).clamp(min=1e-8) / 15.0
    zero_point = torch.round(-w_min / scale).clamp(0, 15)
    q = torch.round(w_g / scale + zero_point).clamp(0, 15)
    w_hat = (q - zero_point) * scale
    return w_hat.view(out_dim, in_dim)


if __name__ == "__main__":
    torch.manual_seed(42)
    # Tạo tầng Linear giả lập có kích hoạt chứa giá trị ngoại lai (Outliers) tại 4 kênh đầu
    X = torch.randn(32, 512)
    X[:, :4] *= 15.0                                     # Mô phỏng kênh kích hoạt ngoại lai của LLM
    W = torch.randn(256, 512) * 0.05
    Y_ref = X @ W.T

    # 1. So sánh INT8 đối xứng và INT4 bất đối xứng chuẩn (group_size=128)
    _, W_int8 = quantize_symmetric_int8_per_channel(W)
    W_int4 = quantize_asymmetric_int4_groupwise(W, group_size=128)

    # 2. Áp dụng cân bằng thang đo nhận biết kích hoạt kiểu AWQ trước khi lượng tử hóa INT4
    act_scale = X.abs().mean(dim=0).pow(0.5).clamp(min=1e-4)  # Phóng đại kênh trọng số nổi trội
    W_awq = quantize_asymmetric_int4_groupwise(W * act_scale, group_size=128) / act_scale

    print(f"MSE đầu ra - INT8 đối xứng         : {((X @ W_int8.T) - Y_ref).pow(2).mean().item():.6e}")
    print(f"MSE đầu ra - INT4 nhóm (RTN thường): {((X @ W_int4.T) - Y_ref).pow(2).mean().item():.6e}")
    print(f"MSE đầu ra - INT4 nhận biết AWQ    : {((X @ W_awq.T) - Y_ref).pow(2).mean().item():.6e}")
```

---

## 5. Chiến lược tự học & Hướng dẫn làm Bài tập / Labs

* **Lịch tự học 8 tuần (~8–10 giờ/tuần):**
  * **Tuần 1–2:** Nắm chắc Mô hình Roofline, cách đo độ trễ thực tế (`torch.cuda.Event`) thay vì chỉ nhìn FLOPs; thực hành **Lab 1 (Pruning)** trên mạng CNN.
  * **Tuần 3–4:** Dành trọng tâm cho **Lab 2 (Quantization)** — tự tay cài đặt lượng tử hóa K-Means, lượng tử hóa tuyến tính INT8 và hiểu rõ việc gấp gộp BatchNorm (BatchNorm Folding) trước khi suy luận.
  * **Tuần 5–6:** Học tuần về NAS, Chưng cất tri thức và **Lab 4 (LLM Quantization)** với SmoothQuant và AWQ trên mô hình mã nguồn mở (như Llama / OPT) để đo trực tiếp mức giảm VRAM và tốc độ sinh token.
  * **Tuần 7–8:** Tìm hiểu PagedAttention, Speculative Decoding, tăng tốc Diffusion và đào sâu hệ thống sản xuất tại [Giai đoạn 5: Hệ thống ML & MLOps](../../roadmap/05-ml-systems-mlops-and-production.md).
* **Bẫy thường gặp cần tránh:**
  * *Đánh đồng giảm FLOPs với tăng tốc thực tế:* Cắt tỉa phi cấu trúc 70% có thể giảm mạnh số phép tính lý thuyết nhưng lại chạy **chậm hơn** mô hình đặc trên GPU nếu không có kernel hỗ trợ độ thưa phần cứng (như 2:4 Sparsity).
  * *Lượng tử hóa toàn tensor cho LLM:* Dùng chung một hệ số $S$ cho cả ma trận trọng số hoặc kích hoạt sẽ khiến các giá trị ngoại lai phá hủy độ phân giải của 99% phần tử bình thường — luôn sử dụng lượng tử hóa theo nhóm (Group-wise) và kỹ thuật AWQ/SmoothQuant.
* **Khuyến nghị tài nguyên đồng hành:** Đọc thêm các bài báo gốc của HAN Lab được liệt kê tại [Sách, Bài báo & Công cụ AI](../../resources/books-papers-and-tools.md).

---

## 6. Danh sách tự kiểm tra năng lực

- [ ] Vẽ và giải thích được Mô hình Mái nhà (Roofline Model), phân biệt được pha Prefill (Compute-bound) và pha Decoding (Memory-bound) của LLM.
- [ ] Tính được chính xác dung lượng VRAM chiếm dụng bởi trọng số mô hình và bộ nhớ đệm KV Cache ở các định dạng FP16, INT8 và INT4.
- [ ] Tự cài đặt được thuật toán lượng tử hóa đối xứng INT8 và bất đối xứng INT4 theo nhóm (Group-wise) bằng PyTorch.
- [ ] Giải thích rõ nguyên nhân giá trị ngoại lai kích hoạt (Activation Outliers) làm sụp đổ chất lượng LLM lượng tử hóa và cách SmoothQuant / AWQ xử lý.
- [ ] Phân biệt được cắt tỉa phi cấu trúc, cắt tỉa có cấu trúc theo kênh và độ thưa bán cấu trúc 2:4 trên phần cứng hiện đại.
- [ ] Trình bày được nguyên lý hoạt động của Speculative Decoding và lý do nó tăng tốc sinh token mà vẫn bảo toàn chính xác phân phối đầu ra của mô hình mục tiêu.
- [ ] Tự đo đạc (benchmark) được độ trễ (latency), thông lượng (tokens/s) và sai số Perplexity trước và sau khi nén một mô hình thực tế.

---

## Nguồn bản gốc

- **Tài liệu gốc:** [MIT 6.5940: TinyML and Efficient Deep Learning Computing (EfficientML.ai)](https://efficientml.ai/) — *Massachusetts Institute of Technology — HAN Lab (Prof. Song Han)*
- **Phòng thí nghiệm nghiên cứu:** [MIT HAN Lab](https://hanlab.mit.edu/) — *MIT EECS*
- **Loại nguồn:** Khóa học đại học chính thức công khai (Video bài giảng, Slide và hướng dẫn Lab thực hành)
- **Giấy phép & Bản quyền:** Tài liệu khóa học công khai của MIT 6.5940 / HAN Lab (biên soạn & Việt hóa có trích dẫn nguồn chính thức).
- **Lưu ý chuyển ngữ:** Trang học liệu này được biên soạn và Việt hóa phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; vui lòng truy cập [efficientml.ai](https://efficientml.ai/) để xem trọn bộ bài giảng video, slide và tài liệu lab cập nhật hằng năm từ GS. Song Han.
