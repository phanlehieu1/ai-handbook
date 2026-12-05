---
title: "Stanford CS336: Xây dựng Mô hình Ngôn ngữ Lớn từ con số 0 (Language Modeling from Scratch)"
shortTitle: "CS336: Xây dựng LLM từ đầu"
description: "Cẩm nang tự học chuyên sâu Stanford CS336 — khóa học kỹ thuật LLM toàn diện nhất về BPE, Transformer hiện đại, FlashAttention Triton, Scaling Laws, Dữ liệu và GRPO."
category: "course-guide"
institution: "Stanford"
courseCode: "CS336"
level: "frontier"
estimatedHours: 90
order: 4
tags: ["LLM", "Systems", "Triton", "FlashAttention", "Scaling Laws", "GRPO", "Stanford"]
prerequisites:
  - "Thành thạo PyTorch và lập trình hướng hiệu năng (Profiling, thao tác bộ nhớ tensor)"
  - "Nắm vững kiến trúc Transformer và tiền huấn luyện LLM (tương đương Stanford CS224n)"
  - "Kiến thức nền tảng về kiến trúc máy tính, GPU và tính toán song song cơ bản"
lastVerified: "2026-12-05"
sources:
  - title: "CS336: Language Modeling from Scratch — Trang chủ Khóa học & Đề cương"
    organization: "Stanford University (Percy Liang, Tatsunori Hashimoto)"
    url: "https://cs336.stanford.edu/"
    type: "official-course"
    license: "Tài liệu khóa học công khai của Đại học Stanford (biên soạn & Việt hóa có trích dẫn nguồn, không sao chép trái phép tài liệu có bản quyền)"
  - title: "Chuỗi bài giảng CS336 trên kênh Stanford Online"
    organization: "Stanford Online (YouTube)"
    url: "https://www.youtube.com/@StanfordOnline"
    type: "open-course"
    license: "Video bài giảng công khai của Stanford Online (sử dụng phục vụ tự học, có trích dẫn nguồn)"
---

# Stanford CS336: Xây dựng Mô hình Ngôn ngữ Lớn từ con số 0 (Language Modeling from Scratch)

> **Thuộc hệ thống:** [Danh mục Khóa học AI của Đại học Stanford](../../courses/stanford-ai-courses.md) · **Giai đoạn đề xuất:** [Giai đoạn 4: LLM, GenAI & Agents](../../roadmap/04-llms-genai-and-agents.md) & [Giai đoạn 5: Hệ thống ML](../../roadmap/05-ml-systems-mlops-and-production.md)

## 1. Tổng quan & Giá trị cốt lõi của khóa học

**CS336: Xây dựng Mô hình Ngôn ngữ Lớn từ con số 0 (Language Modeling from Scratch)** do hai Giáo sư Percy Liang và Tatsunori Hashimoto xây dựng là khóa học đột phá và thực chất nhất về **kỹ nghệ xây dựng LLM toàn trình (Full-Stack LLM Engineering)** từng được công khai ở bậc đại học. Môn học ra đời với triết lý: kỹ sư AI hiện đại không thể chỉ gọi API hay thư viện đóng hộp, mà phải hiểu đến từng byte bộ nhớ GPU, từng FLOPs tính toán và từng bộ lọc dữ liệu.

- **Đối tượng phù hợp:** Kỹ sư LLM, Kỹ sư Hệ thống AI (ML Systems Engineer) và nhà nghiên cứu muốn nắm trọn 5 trụ cột thực tế mà các phòng lab tiên phong (OpenAI, Anthropic, DeepMind, Meta) dùng để tạo ra mô hình nền tảng.
- **Thời lượng tự học ước tính:** **90 giờ** (10–12 tuần cường độ cao, bao gồm chuỗi bài giảng chuyên sâu và 5 bài tập lập trình cốt lõi không dùng thư viện wrapper cấp cao).
- **Giá trị cốt lõi:** Bạn sẽ tự tay xây dựng mọi mảnh ghép từ **BPE Tokenizer**, **khối Transformer hiện đại (RMSNorm, RoPE, SwiGLU)**, **nhân GPU FlashAttention bằng Triton**, **thí nghiệm Luật mở rộng (Scaling Laws)**, **đường ống lọc dữ liệu CommonCrawl**, cho tới **hậu huấn luyện suy luận bằng GRPO**.

---

## 2. Đề cương chi tiết đã Việt hóa

| Tuần | Trụ cột & Học phần (Việt hóa & Thuật ngữ gốc) | Trọng tâm học thuật & Sản phẩm đầu ra |
| :--- | :--- | :--- |
| **Tuần 1** | Trụ cột 1 — Tách từ (Tokenization) & Kiến trúc lõi | Mã hóa cặp byte (Byte-Pair Encoding — BPE) từ con số 0, tiền tách từ bằng regex, tỷ lệ nén token và chuẩn bị vòng lặp huấn luyện. |
| **Tuần 2** | Trụ cột 1 — Kiến trúc Transformer hiện đại & Tối ưu hóa | Chuẩn hóa tiền khối `RMSNorm`, mã hóa vị trí quay `RoPE`, mạng truyền thẳng `SwiGLU`, thuật toán `AdamW`, lịch tốc độ học Cosine và ổn định số học. |
| **Tuần 3** | Trụ cột 2 — Kiến trúc GPU & Lập trình nhân (GPU Kernels) | Phân cấp bộ nhớ HBM vs. SRAM, mô hình mái nhà (Roofline Model), cường độ số học, hợp nhất phép tính (Kernel Fusion) và tự viết **FlashAttention-2 bằng Triton**. |
| **Tuần 4** | Trụ cột 2 — Song song hóa & Huấn luyện phân tán | Tính toán độ chính xác hỗn hợp (`bf16`/`fp8`), song song dữ liệu (DDP), phân mảnh trạng thái bộ tối ưu (ZeRO / FSDP), song song Tensor và Đường ống (Pipeline). |
| **Tuần 5** | Trụ cột 3 — Luật mở rộng (Scaling Laws) & Tính toán FLOPs | Ước lượng ngân sách tính toán $C \approx 6ND$, Luật mở rộng Chinchilla, phương pháp ngoại suy siêu tham số tối ưu từ các mô hình nhỏ (`muP` / IsoFLOPs). |
| **Tuần 6** | Trụ cột 3 — Kiến trúc thưa & Tối ưu hóa Suy luận (Inference) | Hỗn hợp chuyên gia (Mixture of Experts — MoE), định tuyến cân bằng tải, bộ nhớ đệm KV Cache, PagedAttention, lượng tử hóa và giải mã suy đoán (Speculative Decoding). |
| **Tuần 7** | Trụ cột 4 — Khai thác & Lọc dữ liệu tiền huấn luyện (Data) | Xử lý kho web CommonCrawl, trích xuất văn bản sạch, phát hiện ngôn ngữ, lọc chất lượng bằng bộ phân loại và loại bỏ thông tin định danh cá nhân (PII). |
| **Tuần 8** | Trụ cột 4 — Khử trùng lặp (Deduplication) & Pha trộn dữ liệu | Khử trùng lặp chính xác và khử trùng lặp mờ quy mô lớn với MinHash LSH, cân bằng tỷ lệ miền dữ liệu (web, mã nguồn, toán học, sách) và kiểm tra rò rỉ tập đánh giá. |
| **Tuần 9** | Trụ cột 5 — Căn chỉnh (Alignment: SFT, RLHF & DPO) | Tinh chỉnh theo chỉ dẫn (SFT), tạo dữ liệu đối thoại chất lượng cao, phân tích sự đánh đổi của RLHF so với DPO và đánh giá toàn diện năng lực LLM. |
| **Tuần 10** | Trụ cột 5 — Học tăng cường cho Suy luận (RLVR & GRPO) | Học tăng cường với phần thưởng kiểm chứng được (RLVR), thuật toán **GRPO (Group Relative Policy Optimization)** huấn luyện LLM tự giải toán và kiểm chứng mã nguồn. |

---

## 3. Bản đồ kiến thức & Công thức toán học trọng tâm

CS336 kết nối 5 lớp kỹ thuật sống còn tạo nên năng lực thực sự của một Mô hình Ngôn ngữ Lớn hiện đại:

```mermaid
flowchart LR
    A["Dữ liệu Web - CommonCrawl, Lọc chất lượng và MinHash"] --> B["Tách từ BPE và Kiến trúc - RMSNorm, RoPE, SwiGLU"]
    B --> C["Hệ thống GPU - Triton FlashAttention và DDP/FSDP"]
    C --> D["Định luật mở rộng - IsoFLOPs và Định luật Chinchilla"]
    D --> E["LLM Nền tảng"]
    E --> F["Hậu huấn luyện - SFT, DPO và RLVR/GRPO"]
```

### Các công thức toán học cốt lõi

1. **Chuẩn hóa căn bậc hai trung bình bình phương (RMSNorm):** Bỏ bước trừ trung bình như LayerNorm giúp giảm chi phí đọc/ghi bộ nhớ mà vẫn giữ nguyên độ ổn định huấn luyện:

$$\text{RMSNorm}(x) = \frac{x}{\sqrt{\frac{1}{d}\sum_{i=1}^{d} x_i^2 + \epsilon}} \odot g$$

2. **Khối truyền thẳng có cổng SwiGLU:** Sử dụng 3 ma trận trọng số $(W_1, W_3, W_2)$ với hàm kích hoạt $\text{SiLU}(u) = u \cdot \sigma(u)$, cải thiện rõ rệt perplexity trên cùng ngân sách tham số:

$$\text{SwiGLU}(x) = \left(\text{SiLU}(xW_1) \odot (xW_3)\right) W_2$$

3. **Mã hóa vị trí quay (RoPE — Rotary Position Embedding):** Xoay từng cặp tọa độ $(2m, 2m+1)$ của vector $q, k$ ở vị trí $p$ theo góc $p\theta_m$ sao cho tích vô hướng $\langle \tilde{q}_p, \tilde{k}_r \rangle$ chỉ phụ thuộc vào khoảng cách tương đối $(p - r)$:

$$R_{\Theta, p}^{(m)} \begin{pmatrix} q_{2m} \\ q_{2m+1} \end{pmatrix} = \begin{pmatrix} \cos(p\theta_m) & -\sin(p\theta_m) \\ \sin(p\theta_m) & \cos(p\theta_m) \end{pmatrix} \begin{pmatrix} q_{2m} \\ q_{2m+1} \end{pmatrix}, \qquad \theta_m = \Theta^{-2m/d}$$

4. **Luật mở rộng tối ưu theo tính toán (Chinchilla) & Lợi thế nhóm trong GRPO:** Với $N$ tham số và $D$ token huấn luyện, chi phí tính toán $C \approx 6ND$; trong pha hậu huấn luyện suy luận GRPO, lợi thế của mẫu thứ $i$ trong nhóm $G$ câu trả lời được chuẩn hóa trực tiếp không cần mạng Critic:

$$L(N, D) = E + \frac{A}{N^\alpha} + \frac{B}{D^\beta}, \qquad \hat{A}_i = \frac{r_i - \text{mean}(\{r_1, \dots, r_G\})}{\text{std}(\{r_1, \dots, r_G\}) + \epsilon}$$

---

## 4. Đoạn mã minh họa thực hành (Python / PyTorch)

Đoạn mã dưới đây tự cài đặt từ con số 0 bộ ba thành phần kiến trúc cốt lõi đúng theo đặc tả **Assignment 1 của CS336**: `RMSNorm`, `RoPE` (mã hóa vị trí quay) và `SwiGLU`, sẵn sàng lắp ghép vào khối Transformer chuẩn Llama/Qwen.

```python
import torch
import torch.nn as nn
import torch.nn.functional as F

class RMSNorm(nn.Module):
    """Chuẩn hóa RMSNorm không trừ trung bình, tính ở float32 để tránh tràn số."""

    def __init__(self, d_model: int, eps: float = 1e-5):
        super().__init__()
        self.eps = eps
        self.weight = nn.Parameter(torch.ones(d_model))

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        x_fp32 = x.float()
        rms = torch.rsqrt(x_fp32.pow(2).mean(dim=-1, keepdim=True) + self.eps)
        return (x_fp32 * rms).to(x.dtype) * self.weight

def apply_rope(x: torch.Tensor, theta: float = 10000.0) -> torch.Tensor:
    """Áp dụng Mã hóa vị trí quay (RoPE) lên tensor Q hoặc K có dạng (B, H, T, d_k)."""
    _, _, T, d_k = x.shape
    assert d_k % 2 == 0, "Chiều d_k phải là số chẵn để xoay theo cặp."
    half = d_k // 2
    freqs = 1.0 / (theta ** (torch.arange(0, d_k, 2, device=x.device).float() / d_k))
    positions = torch.arange(T, device=x.device).float()
    angles = torch.outer(positions, freqs)  # (T, d_k/2)
    cos_a = angles.cos()[None, None, :, :]
    sin_a = angles.sin()[None, None, :, :]

    x_even, x_odd = x[..., 0::2], x[..., 1::2]
    out_even = x_even * cos_a - x_odd * sin_a
    out_odd = x_even * sin_a + x_odd * cos_a
    return torch.stack([out_even, out_odd], dim=-1).flatten(-2)

class SwiGLU(nn.Module):
    """Khối truyền thẳng SwiGLU dùng 3 phép chiếu tuyến tính không bias."""

    def __init__(self, d_model: int, d_ff: int):
        super().__init__()
        self.w1 = nn.Linear(d_model, d_ff, bias=False)
        self.w3 = nn.Linear(d_model, d_ff, bias=False)
        self.w2 = nn.Linear(d_ff, d_model, bias=False)

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        return self.w2(F.silu(self.w1(x)) * self.w3(x))

if __name__ == "__main__":
    torch.manual_seed(0)
    B, H, T, d_k = 2, 4, 16, 32
    d_model = H * d_k
    norm = RMSNorm(d_model)
    ffn = SwiGLU(d_model, d_ff=int(8 * d_model / 3))

    hidden = torch.randn(B, T, d_model)
    q = torch.randn(B, H, T, d_k)
    q_rot = apply_rope(q)
    out = hidden + ffn(norm(hidden))

    # Kiểm chứng RoPE bảo toàn chuẩn Euclid của từng vector truy vấn
    norm_diff = (q.norm(dim=-1) - q_rot.norm(dim=-1)).abs().max().item()
    print(f"Đầu ra khối RMSNorm + SwiGLU: {tuple(out.shape)}")
    print(f"Sai khác chuẩn vector sau RoPE (phải xấp xỉ 0): {norm_diff:.2e}")
```

---

## 5. Chiến lược tự học & Hướng dẫn làm Bài tập / Labs

- **Tập trung vào bộ 5 bài tập công khai của CS336 theo đúng thứ tự:**
  1. *Assignment 1 (Basics):* Tự viết BPE Tokenizer (tối ưu tốc độ hợp nhất cặp byte), kiến trúc Transformer chuẩn hiện đại và huấn luyện mô hình mini trên bộ dữ liệu TinyStories/OpenWebText.
  2. *Assignment 2 (Systems):* Đo hiệu năng với PyTorch Profiler/NVTX, tự viết nhân FlashAttention-2 bằng Triton và cài đặt tối ưu phân mảnh tham số kiểu ZeRO-1/DDP.
  3. *Assignment 3 (Scaling):* Phân tích đường cong IsoFLOPs để chọn kích thước mô hình tối ưu cho ngân sách tính toán cố định.
  4. *Assignment 4 (Data):* Xây dựng bộ lọc chất lượng và thuật toán khử trùng lặp MinHash cho dữ liệu web thực tế.
  5. *Assignment 5 (Alignment & Reasoning):* Cài đặt SFT, DPO và vòng lặp **GRPO** trên bài toán suy luận toán học có kiểm chứng đáp án tự động.
- **Mẹo tự học khi không có cụm H100:** Toàn bộ Assignment 1, 3, 4 và phần cốt lõi của Assignment 5 đều có thể chạy kiểm thử đơn vị (unit tests) và thí nghiệm quy mô nhỏ trên 1 GPU tiêu dùng (RTX 3090/4090) hoặc GPU L4/A100 thuê theo giờ. Với Assignment 2, hãy ưu tiên chạy các bài tập Triton kernel trên 1 GPU trước khi mô phỏng đa tiến trình DDP.
- **Bẫy thường gặp cần tránh:** Tách từ BPE viết theo kiểu duyệt lại toàn bộ kho văn bản ở mỗi bước sẽ chậm hàng trăm lần — cần lập chỉ mục cặp byte (pair index) và cập nhật cục bộ. Trong cài đặt FlashAttention, hãy luôn duy trì thống kê Softmax trực tuyến (*online softmax* giữ biến cực đại `m` và tổng chuẩn hóa `l`) ở `float32` để tránh sai số số học.

---

## 6. Danh sách tự kiểm tra năng lực

- [ ] Tự cài đặt được thuật toán huấn luyện và mã hóa/giải mã BPE Tokenizer mà không dùng thư viện tách từ dựng sẵn.
- [ ] Cài đặt hoàn chỉnh khối Transformer hiện đại gồm `RMSNorm`, `RoPE`, `SwiGLU`, `AdamW` và lịch trình tốc độ học Cosine Warmup.
- [ ] Tính toán chính xác tổng số FLOPs, băng thông bộ nhớ và dung lượng VRAM cần thiết cho trọng số, gradient, trạng thái bộ tối ưu và kích hoạt (activations).
- [ ] Giải thích cơ chế chia khối (tiling) giữa HBM và SRAM cùng thuật toán online softmax giúp FlashAttention giảm độ phức tạp bộ nhớ xuống $O(T)$.
- [ ] Phân biệt được cách phân mảnh dữ liệu/tham số và chi phí giao tiếp All-Reduce/All-Gather giữa DDP, ZeRO/FSDP và Tensor Parallelism.
- [ ] Thiết kế được thí nghiệm IsoFLOPs để ngoại suy kích thước mô hình $N$ và số token $D$ tối ưu theo ngân sách tính toán $C$.
- [ ] Xây dựng được quy trình lọc chất lượng, khử trùng lặp mờ MinHash LSH cho dữ liệu tiền huấn luyện và cài đặt vòng lặp hậu huấn luyện GRPO có bộ kiểm chứng.

---

## Nguồn bản gốc

- **Tài liệu gốc:** [CS336: Language Modeling from Scratch](https://cs336.stanford.edu/) — *Đại học Stanford (Percy Liang, Tatsunori Hashimoto)*
- **Video bài giảng chính thức:** [Stanford Online YouTube Channel](https://www.youtube.com/@StanfordOnline) — *Stanford Online*
- **Loại nguồn:** Khóa học đại học tiên phong chính thức & Bộ bài tập lập trình công khai
- **Giấy phép & Bản quyền:** Bản quyền bài giảng, đề cương và bài tập gốc thuộc về Đại học Stanford và nhóm giảng viên CS336. Trang học liệu này được biên soạn mới và Việt hóa có trích dẫn nguồn, không sao chép trái phép tài liệu có bản quyền.
- **Lưu ý chuyển ngữ:** Tài liệu được biên soạn phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; người học vui lòng truy cập trang chủ chính thức `cs336.stanford.edu` để xem mã khung bài tập, bài giảng mới nhất và yêu cầu chi tiết từng học kỳ.
