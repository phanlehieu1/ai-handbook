---
title: "Andrej Karpathy — Neural Networks: Zero to Hero (Từ con số 0 đến GPT-2)"
shortTitle: "Karpathy: Mạng nơ-ron từ đầu"
description: "Hướng dẫn tự học chuỗi bài giảng lập trình từng dòng code kinh điển của Andrej Karpathy: từ động cơ đạo hàm tự động micrograd, chuỗi makemore, bộ tách từ BPE đến tự huấn luyện lại GPT-2 (124M) bằng PyTorch."
category: "course-guide"
institution: "Global"
courseCode: "Karpathy"
level: "intermediate"
estimatedHours: 45
order: 4
tags: ["Deep Learning", "PyTorch", "Backpropagation", "micrograd", "Transformer", "GPT-2", "BPE"]
prerequisites:
  - "Thành thạo lập trình Python (hướng đối tượng, đọc ghi tệp) và giải tích đạo hàm cơ bản"
  - "Nắm nền tảng Đại số tuyến tính, Xác suất tại Giai đoạn 1 và làm quen cơ bản PyTorch"
lastVerified: "2026-12-05"
sources:
  - title: "Neural Networks: Zero to Hero"
    organization: "Andrej Karpathy"
    url: "https://github.com/karpathy/nn-zero-to-hero"
    type: "open-course"
    license: "MIT License — Khóa học mở và bộ Jupyter Notebooks công khai"
  - title: "micrograd — A tiny scalar-valued autograd engine"
    organization: "Andrej Karpathy"
    url: "https://github.com/karpathy/micrograd"
    type: "open-course"
    license: "MIT License"
  - title: "build-nanogpt — Reproducing GPT-2 (124M) from scratch"
    organization: "Andrej Karpathy"
    url: "https://github.com/karpathy/build-nanogpt"
    type: "open-course"
    license: "MIT License"
---

# Andrej Karpathy — Neural Networks: Zero to Hero (Từ con số 0 đến GPT-2)

## 1. Tổng quan & Giá trị cốt lõi của khóa học

**Neural Networks: Zero to Hero** của **Andrej Karpathy** (đồng sáng lập OpenAI, cựu Giám đốc AI của Tesla, giảng viên huyền thoại từng xây dựng Stanford CS231n) là chuỗi bài giảng thực hành lập trình Học sâu được giới kỹ sư AI đánh giá là **bắt buộc phải học và tự gõ lại từng dòng mã**. Không dùng slide hàn lâm dày đặc, Karpathy mở thẳng trình soạn thảo trống và dẫn dắt người học xây dựng mọi khái niệm cốt lõi từ viên gạch đầu tiên: từ một phép nhân vô hướng có đạo hàm tự động (`micrograd`) cho đến việc tái hiện hoàn chỉnh mô hình **GPT-2 (124 triệu tham số)** đạt điểm chuẩn HellaSwag vượt bản gốc của OpenAI.

Lý do chuỗi bài giảng này tạo ra bước nhảy vọt về năng lực thực chiến:
- **Xóa bỏ hoàn toàn "hộp đen" Deep Learning:** Sau khi tự viết `backward()` bằng ~100 dòng Python và tự lấy đạo hàm thủ công qua tầng Cross-Entropy & BatchNorm, lời gọi `loss.backward()` của PyTorch trở nên hoàn toàn trong suốt.
- **Kỹ năng chẩn đoán huấn luyện như kỹ sư đầu ngành:** Bài giảng `makemore` Phần 3 dạy cách đọc biểu đồ phân phối giá trị kích hoạt (*activations*), gradient và tỷ lệ cập nhật trọng số — kỹ năng hiếm giáo trình đại học nào dạy tỉ mỉ đến vậy.
- **Hiểu tận gốc những chi tiết sống còn của LLM hiện đại:** Tự viết bộ tách từ **Byte-Pair Encoding (BPE)** giải thích tại sao LLM hay tính sai số học hay lỗi khi gặp khoảng trắng, và tự tối ưu tốc độ huấn luyện GPT-2 bằng `bfloat16`, `torch.compile`, FlashAttention và **DDP (Distributed Data Parallel)**.

> **Vị trí trong lộ trình:** Đây là cầu nối thực hành vàng nằm giữa [Giai đoạn 3: Học sâu](../../roadmap/03-deep-learning-and-specializations.md) và [Giai đoạn 4: LLMs & AI Agents](../../roadmap/04-llms-genai-and-agents.md). Xem thêm vị trí khóa học tại [Danh mục Khóa học Đại học Khác & Nguồn mở](../../courses/other-top-universities-and-moocs.md).

---

## 2. Đề cương chi tiết đã Việt hóa

| Tập / Bài | Tên bài giảng gốc & Việt hóa | Chủ đề cốt lõi đã Việt hóa | Khái niệm & Kỹ thuật trọng tâm |
| :---: | :--- | :--- | :--- |
| **Bài 1** | *The spelled-out intro to neural networks and backpropagation* (Nhập môn mạng nơ-ron & lan truyền ngược — `micrograd`) | Động cơ đạo hàm tự động & Lan truyền ngược từ con số 0 | Đồ thị tính toán (DAG), Quy tắc dây chuyền, sắp xếp topo (*Topological Sort*), xây MLP 2 tầng bằng Python thuần |
| **Bài 2** | *The spelled-out intro to language modeling* (Nhập môn mô hình ngôn ngữ — `makemore` Phần 1) | Nhập môn mô hình ngôn ngữ Bigram | Đếm tần suất xác suất, hàm mất mát Log-Likelihood âm (*NLL*), chuyển đổi tương đương sang mạng tuyến tính + `softmax` |
| **Bài 3** | *Building `makemore` Part 2: MLP* (Xây dựng mô hình ngôn ngữ MLP) | Mô hình ngôn ngữ mạng nơ-ron đa tầng (Bengio et al., 2003) | Bảng nhúng ký tự (*Embedding Lookup Table*), phân chia tập `train/val/test`, tìm tốc độ học (*Learning Rate Finder*) |
| **Bài 4** | *Building `makemore` Part 3: Activations, Gradients, BatchNorm* (Kích hoạt, Gradient & Chuẩn hóa theo lô) | Chẩn đoán mạng sâu & Chuẩn hóa theo lô | Bão hòa hàm `tanh` (*dead neurons*), khởi tạo **Kaiming Init**, **BatchNorm**, biểu đồ tỷ lệ `update / data` |
| **Bài 5** | *Building `makemore` Part 4: Becoming a Backprop Ninja* (Thành thạo Lan truyền ngược thủ công) | Tự giải tích & cài đặt Lan truyền ngược thủ công | Đạo hàm ma trận tường minh qua `cross_entropy`, `BatchNorm`, tầng tuyến tính; kiểm tra chéo với `autograd` |
| **Bài 6** | *Building `makemore` Part 5: Building a WaveNet* (Xây dựng kiến trúc phân cấp WaveNet) | Kiến trúc phân cấp giãn nở & đóng gói kiểu `torch.nn` | Tích chập giãn nở (*Dilated Causal Conv*), gộp ngữ cảnh phân cấp, tổ chức lớp `Module` chuẩn PyTorch |
| **Bài 7** | *Let's build GPT: from scratch, in code* (Tự lập trình GPT từ con số 0) | Tự xây dựng Transformer Giải mã (*Decoder-only GPT*) | **Causal Self-Attention**, Chú ý đa đầu (*Multi-Head Attention*), Kết nối dư (*Residual*), `LayerNorm`, mã hóa vị trí |
| **Bài 8** | *Let's build the GPT Tokenizer* (Tự xây dựng bộ tách từ BPE cho GPT) | Giải mã & tự viết bộ tách từ BPE (`minbpe`) | Mã hóa UTF-8, thuật toán ghép cặp **Byte-Pair Encoding (BPE)**, Regex tách từ kiểu GPT-4, token đặc biệt & các lỗi LLM do Tokenizer |
| **Bài 9** | *Let's reproduce GPT-2 (124M)* (Tái hiện huấn luyện GPT-2 124M) | Kỹ nghệ huấn luyện LLM tốc độ cao cấp độ sản xuất | Tải trọng số GPT-2, **Mixed Precision (`bf16`)**, `torch.compile`, **FlashAttention**, *Weight Tying*, *Gradient Accumulation*, **DDP**, đánh giá HellaSwag |

---

## 3. Bản đồ kiến thức & Công thức toán học trọng tâm

### 3.1. Quy tắc dây chuyền trong Lan truyền ngược

Khi một biến vô hướng $x_i$ tham gia tạo ra nhiều nút trung gian $y_j$ trong đồ thị tính toán, gradient tổng hợp chảy ngược về $x_i$ là tổng đóng góp từ mọi nhánh đi ra (đó là lý do trong `micrograd` phải dùng phép cộng dồn `+=` thay vì gán đè `=`):

$$\frac{\partial \mathcal{L}}{\partial x_i} = \sum_{j \in \text{out}(i)} \frac{\partial \mathcal{L}}{\partial y_j} \cdot \frac{\partial y_j}{\partial x_i}$$

### 3.2. Hàm mất mát Mô hình Ngôn ngữ Tự hồi quy

Từ `makemore` đến GPT-2, toàn bộ bài toán tiền huấn luyện quy về cực tiểu hóa **Log-Likelihood âm (Negative Log-Likelihood)** khi dự đoán token tiếp theo $x_t$ dựa trên các token quá khứ $x_{<t}$:

$$\mathcal{L}(\theta) = -\frac{1}{T} \sum_{t=1}^{T} \log P_\theta\!\left(x_t \mid x_1, x_2, \dots, x_{t-1}\right)$$

### 3.3. Cơ chế Tự chú ý Nhân quả (Causal Self-Attention)

Trong mỗi đầu chú ý của GPT, mặt nạ tam giác dưới $M$ chặn mọi token tại vị trí $i$ không được nhìn thấy các token tương lai $j > i$, kết hợp chia tỉ lệ $\sqrt{d_k}$ nhằm giữ phương sai logit ổn định trước `softmax`:

$$\text{Attention}(Q, K, V) = \text{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}} + M\right) V, \qquad M_{ij} = \begin{cases} 0, & j \le i \\ -\infty, & j > i \end{cases}$$

### 3.4. Chuẩn hóa kích hoạt & Khởi tạo bảo toàn phương sai

Để tránh bùng nổ hoặc triệt tiêu gradient khi mạng sâu dần (trọng tâm `makemore` Phần 3), cần kết hợp khởi tạo **Kaiming** ($\sigma = \frac{\text{gain}}{\sqrt{\text{fan\_in}}}$) với chuẩn hóa theo lô (**BatchNorm**) hoặc chuẩn hóa theo tầng (**LayerNorm** trong GPT):

$$\hat{x}_i = \frac{x_i - \mu}{\sqrt{\sigma^2 + \varepsilon}}, \qquad y_i = \gamma \hat{x}_i + \beta$$

### 3.5. Sơ đồ tiến hóa từ micrograd đến GPT-2

```mermaid
flowchart LR
    M1["1. micrograd - Vi phân tự động và Lan truyền ngược"] --> M2["2. makemore Bigram và MLP - Nhúng từ và Cross-Entropy"]
    M2 --> M3["3. Chẩn đoán Mạng sâu - Khởi tạo Kaiming, BatchNorm, Lan truyền ngược thủ công"]
    M3 --> M4["4. WaveNet - Ngữ cảnh phân cấp và Thiết kế Module PyTorch"]
    M4 --> M5["5. minbpe - Bộ tách từ Byte-Pair Encoding trên UTF-8"]
    M5 --> M6["6. nanoGPT - Tự chú ý nhân quả và Khối Transformer"]
    M6 --> M7["7. GPT-2 124M - bf16, FlashAttention, torch.compile và DDP"]
```

---

## 4. Đoạn mã minh họa thực hành (Python / PyTorch)

Đoạn mã dưới đây ghép hai mảnh kiến trúc biểu tượng nhất của chuỗi *Zero to Hero*: **(1) Nút `Value` của `micrograd`** thể hiện trọn vẹn phép lan truyền ngược theo thứ tự topo, và **(2) Khối `CausalSelfAttention` của `nanoGPT`** bằng PyTorch sạch đẹp.

```python
import math
import torch
import torch.nn as nn
import torch.nn.functional as F

# --- PHẦN A: Động cơ Autograd vô hướng tối giản (tinh thần micrograd) ---
class Value:
    def __init__(self, data, _children=()):
        self.data = float(data)
        self.grad = 0.0
        self._backward = lambda: None
        self._prev = set(_children)

    def __mul__(self, other):
        other = other if isinstance(other, Value) else Value(other)
        out = Value(self.data * other.data, (self, other))
        def _backward():
            # Cộng dồn (+=) theo quy tắc dây chuyền đa nhánh
            self.grad += other.data * out.grad
            other.grad += self.data * out.grad
        out._backward = _backward
        return out

    def backward(self):
        topo, visited = [], set()
        def build_topo(node):
            if node not in visited:
                visited.add(node)
                for child in node._prev:
                    build_topo(child)
                topo.append(node)
        build_topo(self)
        self.grad = 1.0
        for node in reversed(topo):
            node._backward()


# --- PHẦN B: Khối Tự chú ý Nhân quả Đa đầu (Causal Self-Attention trong GPT) ---
class CausalSelfAttention(nn.Module):
    def __init__(self, n_embd: int, n_head: int, block_size: int):
        super().__init__()
        assert n_embd % n_head == 0
        self.n_head = n_head
        self.c_attn = nn.Linear(n_embd, 3 * n_embd)  # Chiếu chung Q, K, V
        self.c_proj = nn.Linear(n_embd, n_embd)
        # Đăng ký mặt nạ tam giác dưới (không phải tham số cần học)
        self.register_buffer("mask", torch.tril(torch.ones(block_size, block_size)).view(1, 1, block_size, block_size))

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        B, T, C = x.shape  # Batch, Độ dài chuỗi, Số chiều nhúng
        q, k, v = self.c_attn(x).split(C, dim=2)
        head_dim = C // self.n_head
        q = q.view(B, T, self.n_head, head_dim).transpose(1, 2)
        k = k.view(B, T, self.n_head, head_dim).transpose(1, 2)
        v = v.view(B, T, self.n_head, head_dim).transpose(1, 2)

        att = (q @ k.transpose(-2, -1)) * (1.0 / math.sqrt(head_dim))
        att = F.softmax(att.masked_fill(self.mask[:, :, :T, :T] == 0, float("-inf")), dim=-1)
        return self.c_proj((att @ v).transpose(1, 2).contiguous().view(B, T, C))


if __name__ == "__main__":
    a, b = Value(3.0), Value(-4.0)
    (a * b).backward()
    print(f"micrograd -> dc/da={a.grad}, dc/db={b.grad}")
    out = CausalSelfAttention(n_embd=64, n_head=4, block_size=16)(torch.randn(2, 10, 64))
    print("Kích thước đầu ra CausalSelfAttention:", tuple(out.shape))
```

---

## 5. Chiến lược tự học & Hướng dẫn làm Bài tập / Labs

1. **Nguyên tắc vàng — Gõ lại từng dòng, tuyệt đối không chỉ xem video:**
   - Mở một Jupyter Notebook hoặc tệp `.py` trống song song với video của Karpathy, tạm dừng sau mỗi 10–15 phút để tự viết lại ý tưởng trước khi xem tiếp.
   - Kết thúc mỗi bài giảng trong kho `nn-zero-to-hero`, hãy giải trọn vẹn các bài tập mở rộng (ví dụ: thêm hàm `tanh`/`exp` vào `micrograd`, dùng bộ dữ liệu tên tiếng Việt cho `makemore`, hoặc huấn luyện `nanoGPT` trên truyện Kiều/tin tức tiếng Việt).
2. **Phân bổ lịch học 4–5 tuần (~10 giờ/tuần):**
   - **Tuần 1:** Bài 1 (`micrograd`) + Bài 2–3 (`makemore` Bigram & MLP).
   - **Tuần 2:** Bài 4–5 (Chẩn đoán BatchNorm & *Backprop Ninja*) — đây là tuần "khai sáng" nhất về toán lan truyền ngược, tuyệt đối không bỏ qua Bài 5.
   - **Tuần 3:** Bài 6 (WaveNet) + Bài 7 (`Let's build GPT`) — dựng hoàn chỉnh mini-GPT sinh văn bản trên GPU miễn phí Colab.
   - **Tuần 4–5:** Bài 8 (`minbpe` Tokenizer) + Bài 9 (`GPT-2 124M`) — đo thực tế tốc độ `tokens/sec` khi bật lần lượt TF32, `bf16`, `torch.compile`, FlashAttention và làm tròn kích thước từ vựng về bội số của 64 (`50257 -> 50304`).
3. **Bẫy thường gặp khi tự thực hành:**
   - **Lệch `shape` hoặc quên `zero_grad()`:** Quên đặt lại `p.grad = 0` sau mỗi bước cập nhật trong `micrograd` hoặc vòng lặp PyTorch sẽ khiến gradient cộng dồn vô hạn và loss lập tức nổ thành `NaN`.
   - **Đánh giá `BatchNorm` sai chế độ:** Khi suy luận (`eval`), bắt buộc dùng `running_mean` và `running_var` thay vì thống kê của một mẫu đơn lẻ (`batch_size = 1`).
   - **Bỏ qua bài Tokenizer (`minbpe`):** Rất nhiều lỗi khó hiểu của LLM trên tiếng Việt (tốn nhiều token hơn tiếng Anh gấp 2–3 lần, cắt nhầm ký tự có dấu) chỉ có thể giải thích tường tận khi bạn tự cài đặt BPE trên chuỗi byte UTF-8.

---

## 6. Danh sách tự kiểm tra năng lực

- [ ] Tự viết lại hoàn chỉnh động cơ đạo hàm tự động `micrograd` (~100 dòng Python) hỗ trợ `+`, `*`, `**`, `tanh`/`ReLU`, `backward()` và kiểm tra khớp số học với PyTorch.
- [ ] Giải thích được vì sao khởi tạo trọng số quá lớn khiến hàm `tanh` bão hòa và mất tín hiệu gradient ngay từ bước huấn luyện đầu tiên.
- [ ] Tự dẫn xuất và cài đặt thủ công công thức lan truyền ngược qua tầng `Cross-Entropy` ($\frac{\partial \mathcal{L}}{\partial z} = p - y$) và tầng `BatchNorm` mà không dùng `loss.backward()`.
- [ ] Xây dựng từ đầu một mô hình **Decoder-only Transformer (nanoGPT)** bằng PyTorch, giải thích rõ vai trò của `mask`, `1/sqrt(d_k)`, `Residual Connection` và `Pre-LayerNorm`.
- [ ] Tự cài đặt bộ tách từ **Byte-Pair Encoding (`minbpe`)** chạy trên văn bản UTF-8 (bao gồm tiếng Việt có dấu) và thực hiện mã hóa/giải mã không mất mát dữ liệu.
- [ ] Hiểu và áp dụng được các kỹ thuật tăng tốc huấn luyện hiện đại của bài GPT-2 (`bfloat16`, `FlashAttention`, `torch.compile`, *Gradient Accumulation* và *Cosine Learning Rate Decay*).
- [ ] Biết đọc nhật ký huấn luyện (loss khởi tạo kỳ vọng $-\ln(1/V)$, *grad norm*, *tokens/sec*) để phát hiện sớm lỗi mã nguồn trước khi đốt nhiều giờ GPU.

---

## Nguồn bản gốc

- **Tài liệu gốc:** [Neural Networks: Zero to Hero](https://github.com/karpathy/nn-zero-to-hero) — *Andrej Karpathy*
- **Kho mã nguồn thành phần chính thức:** [micrograd](https://github.com/karpathy/micrograd) và [build-nanogpt](https://github.com/karpathy/build-nanogpt) — *Andrej Karpathy*
- **Loại nguồn:** Khóa học mở & Chuỗi bài giảng lập trình trực tiếp công khai
- **Giấy phép & Bản quyền:** Mã nguồn mở theo **MIT License**; chuỗi video bài giảng được tác giả Andrej Karpathy phát hành miễn phí cho cộng đồng. Trang này biên soạn và Việt hóa có trích dẫn nguồn gốc đầy đủ.
- **Lưu ý chuyển ngữ:** Trang học liệu này được biên soạn và Việt hóa phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; vui lòng truy cập kho GitHub gốc `nn-zero-to-hero` để lấy bộ Jupyter Notebooks, bài tập mở rộng và liên kết video đầy đủ.
