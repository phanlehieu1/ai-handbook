---
title: "Stanford CS224n: Xử lý Ngôn ngữ Tự nhiên với Học sâu (NLP with Deep Learning)"
shortTitle: "CS224n: Xử lý ngôn ngữ sâu"
description: "Cẩm nang tự học chi tiết Stanford CS224n — giáo trình chuẩn học thuật về Vector từ, Cơ chế Chú ý, Transformer, Tiền huấn luyện, Hậu huấn luyện (RLHF/DPO) và RAG."
category: "course-guide"
institution: "Stanford"
courseCode: "CS224n"
level: "advanced"
estimatedHours: 75
order: 3
tags: ["NLP", "Transformer", "Attention", "LLM", "RLHF", "DPO", "Stanford"]
prerequisites:
  - "Lập trình Python tốt và có kinh nghiệm cơ bản với PyTorch"
  - "Đại số tuyến tính, giải tích nhiều biến và xác suất thống kê (entropy chéo, MLE)"
  - "Hiểu cơ bản về mạng nơ-ron và lan truyền ngược (tương đương CS229 hoặc CS231n)"
lastVerified: "2026-12-05"
sources:
  - title: "CS224n: Natural Language Processing with Deep Learning — Trang chủ Khóa học"
    organization: "Stanford University (Christopher Manning, Diyi Yang, Tatsunori Hashimoto)"
    url: "https://web.stanford.edu/class/cs224n/"
    type: "official-course"
    license: "Tài liệu khóa học công khai của Đại học Stanford (biên soạn & Việt hóa có trích dẫn nguồn, không sao chép trái phép tài liệu có bản quyền)"
  - title: "Chuỗi bài giảng CS224n trên kênh Stanford Online"
    organization: "Stanford Online (YouTube)"
    url: "https://www.youtube.com/@StanfordOnline"
    type: "open-course"
    license: "Video bài giảng công khai của Stanford Online (sử dụng phục vụ tự học, có trích dẫn nguồn)"
---

# Stanford CS224n: Xử lý Ngôn ngữ Tự nhiên với Học sâu (NLP with Deep Learning)

> **Thuộc hệ thống:** [Danh mục Khóa học AI của Đại học Stanford](../../courses/stanford-ai-courses.md) · **Giai đoạn đề xuất:** [Giai đoạn 3: Học sâu & Các hướng chuyên ngành](../../roadmap/03-deep-learning-and-specializations.md)

## 1. Tổng quan & Giá trị cốt lõi của khóa học

**CS224n: Xử lý Ngôn ngữ Tự nhiên với Học sâu (Natural Language Processing with Deep Learning)** do Giáo sư Christopher Manning dẫn dắt cùng Diyi Yang và Tatsunori Hashimoto là chuẩn mực vàng toàn cầu cho lĩnh vực NLP và nền tảng Mô hình Ngôn ngữ Lớn (LLM). Khóa học được cập nhật sát sao mỗi năm để phản ánh chính xác tiến bộ nghiên cứu mới nhất từ tiền huấn luyện đến căn chỉnh hành vi LLM.

- **Đối tượng phù hợp:** Kỹ sư AI, nhà nghiên cứu NLP/LLM và sinh viên muốn hiểu trọn vẹn tiến trình từ biểu diễn từ rời rạc đến kiến trúc **Transformer**, **Hậu huấn luyện (Post-training)** và **Tạo sinh tăng cường truy xuất (RAG)**.
- **Thời lượng tự học ước tính:** **75 giờ** (8–10 tuần, bao gồm bài giảng video, tài liệu đọc theo tuần và 4 bài tập PyTorch chuyên sâu).
- **Giá trị cốt lõi:** CS224n mang lại cái nhìn vừa sâu sắc về mặt ngôn ngữ học tính toán, vừa chặt chẽ về kiến trúc học sâu. Hoàn thành khóa này là điều kiện lý tưởng để bạn bước sang khóa kỹ thuật hệ thống LLM đỉnh cao [CS336](./cs336-llm-from-scratch.md) và [Giai đoạn 4: LLM, GenAI & Agents](../../roadmap/04-llms-genai-and-agents.md).

---

## 2. Đề cương chi tiết đã Việt hóa

| Tuần | Học phần (Việt hóa & Thuật ngữ gốc) | Trọng tâm học thuật & Kiến thức đầu ra |
| :--- | :--- | :--- |
| **Tuần 1** | Biểu diễn từ (Word Vectors) — Word2Vec & GloVe | Giả thuyết phân bố ngữ nghĩa, mô hình Skip-gram, lấy mẫu âm (Negative Sampling), phân tích ma trận đồng xuất hiện GloVe và đánh giá tương đồng ngữ nghĩa. |
| **Tuần 2** | Lan truyền ngược, Phân tích cú pháp & Thực hành PyTorch | Lan truyền ngược qua các lớp nhúng (Embedding), mạng nơ-ron cho phân tích cú pháp phụ thuộc (Dependency Parsing) và chuẩn hóa quy trình huấn luyện trên PyTorch. |
| **Tuần 3** | Mạng nơ-ron hồi quy (RNN, LSTM, GRU) & Mô hình ngôn ngữ | Mô hình ngôn ngữ tự hồi quy, độ hỗn loạn (Perplexity), vấn đề triệt tiêu/bùng nổ gradient, cơ chế cổng nhớ LSTM/GRU và cắt tỉa gradient. |
| **Tuần 4** | Dịch máy nơ-ron (Seq2Seq) & Cơ chế Chú ý (Attention) | Kiến trúc Mã hóa – Giải mã (Encoder–Decoder), nút thắt thông tin cố định, cơ chế chú ý Bahdanau/Luong và tìm kiếm chùm (Beam Search) khi giải mã. |
| **Tuần 5** | Kiến trúc Transformer & Tiền huấn luyện (Pre-training) | Tự chú ý đa đầu (Multi-Head Self-Attention), mã hóa vị trí, khối Encoder-only (BERT), Decoder-only (GPT), Encoder–Decoder (T5) và tách từ phụ (Subword/BPE). |
| **Tuần 6** | Mô hình Ngôn ngữ Lớn (LLMs), Luật mở rộng & Nhắc lệnh | Hành vi nổi lên theo quy mô, Học trong ngữ cảnh (In-Context Learning), Chuỗi suy nghĩ (Chain-of-Thought) và Tinh chỉnh tiết kiệm tham số (LoRA / PEFT). |
| **Tuần 7** | Hậu huấn luyện & Căn chỉnh (Post-training: SFT, RLHF, DPO) | Tinh chỉnh theo chỉ dẫn (Instruction Tuning), Mô hình phần thưởng (Reward Modeling), học tăng cường PPO từ phản hồi con người (RLHF) và tối ưu hóa trực tiếp DPO. |
| **Tuần 8** | Tạo sinh tăng cường truy xuất (RAG) & Đánh giá LLM | Biểu diễn truy xuất dày đặc (Dense Retrieval), kết nối tri thức ngoài để giảm ảo giác (Hallucination), chuẩn đánh giá tự động và kiểm định độ trung thực. |
| **Tuần 9** | Suy luận (Reasoning), Lập trình & Khả năng diễn giải cơ chế | Tác tử sử dụng công cụ, mô hình sinh mã nguồn, phân tích mạch bên trong Transformer (Mechanistic Interpretability — Induction Heads, Probing). |
| **Tuần 10** | Đa ngôn ngữ, Đạo đức AI & Đồ án nghiên cứu cuối khóa | Chuyển giao đa ngôn ngữ (Multilingual NLP), thiên kiến xã hội, an toàn mô hình và triển khai đồ án nghiên cứu hoàn chỉnh (tự huấn luyện hoặc cải tiến LLM). |

---

## 3. Bản đồ kiến thức & Công thức toán học trọng tâm

CS224n tổ chức kiến thức theo tiến trình phát triển của các mô hình ngôn ngữ hiện đại — từ biểu diễn từ tĩnh đến hệ thống LLM hoàn chỉnh có khả năng căn chỉnh và tra cứu tri thức.

```mermaid
flowchart LR
    A["Văn bản thô và Tách từ phụ (Subword)"] --> B["Vector từ tĩnh - Word2Vec và GloVe"]
    B --> C["Mô hình chuỗi - RNN, LSTM và Cơ chế chú ý"]
    C --> D["Kiến trúc Transformer - Tự chú ý đa đầu"]
    D --> E["Tiền huấn luyện tự hồi quy - LLM Nền tảng"]
    E --> F["Hậu huấn luyện - SFT, RLHF và DPO"]
    F --> G["Ứng dụng - RAG, Suy luận CoT và Đánh giá"]
```

### Các công thức toán học cốt lõi

1. **Hàm mục tiêu Word2Vec Skip-gram với Lấy mẫu âm (Negative Sampling):** Thay vì tính mẫu số Softmax trên toàn bộ từ điển $|V|$ tốn kém, mô hình tối đa hóa xác suất cặp từ thật $(c, o)$ và giảm xác suất của $K$ từ nhiễu:

$$\mathcal{J}_{\text{neg}}(v_c, o, U) = -\log \sigma(u_o^\top v_c) - \sum_{k=1}^{K} \mathbb{E}_{j \sim P(w)} \left[ \log \sigma(-u_j^\top v_c) \right]$$

2. **Hàm mất mát Mô hình ngôn ngữ tự hồi quy và Chỉ số Perplexity (PPL):** Đo lường mức độ bất ngờ trung bình của mô hình khi dự đoán token kế tiếp $x_t$ dựa trên ngữ cảnh quá khứ $x_{<t}$:

$$\mathcal{L}_{\text{LM}}(\theta) = -\frac{1}{T}\sum_{t=1}^{T} \log P_\theta(x_t \mid x_{<t}), \qquad \text{PPL} = \exp\!\left(\mathcal{L}_{\text{LM}}(\theta)\right)$$

3. **Cơ chế Chú ý Tích vô hướng Chuẩn hóa (Scaled Dot-Product Attention):** Chia cho $\sqrt{d_k}$ nhằm giữ phương sai tích vô hướng ổn định, tránh làm bão hòa hàm Softmax; ma trận mặt nạ $M$ đặt $-\infty$ cho các vị trí tương lai trong Decoder:

$$\text{Attention}(Q, K, V) = \text{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}} + M\right) V$$

4. **Hàm mất mát Tối ưu hóa Sở thích Trực tiếp (DPO — Direct Preference Optimization):** Loại bỏ bước huấn luyện mô hình phần thưởng riêng lẻ và vòng lặp RL phức tạp bằng nghiệm đóng gắn với chính sách tham chiếu $\pi_{\text{ref}}$:

$$\mathcal{L}_{\text{DPO}}(\pi_\theta; \pi_{\text{ref}}) = -\mathbb{E}_{(x, y_w, y_l)} \left[ \log \sigma\!\left( \beta \log \frac{\pi_\theta(y_w \mid x)}{\pi_{\text{ref}}(y_w \mid x)} - \beta \log \frac{\pi_\theta(y_l \mid x)}{\pi_{\text{ref}}(y_l \mid x)} \right) \right]$$

---

## 4. Đoạn mã minh họa thực hành (Python / PyTorch)

Đoạn mã dưới đây cài đặt hoàn chỉnh **Cơ chế Chú ý Đa đầu Nhân quả (Causal Scaled Dot-Product Multi-Head Attention)** bằng `PyTorch` — trái tim của mọi mô hình ngôn ngữ GPT/Llama — kèm kiểm chứng tính chất nhân quả (thay đổi token tương lai không làm thay đổi biểu diễn của các token trước đó).

```python
import math
import torch
import torch.nn as nn
import torch.nn.functional as F

class CausalMultiHeadAttention(nn.Module):
    """Cơ chế Chú ý Đa đầu Tích vô hướng Chuẩn hóa có Mặt nạ Nhân quả (Decoder-only)."""

    def __init__(self, d_model: int, num_heads: int, max_seq_len: int = 512, dropout: float = 0.1):
        super().__init__()
        assert d_model % num_heads == 0, "d_model phải chia hết cho num_heads."
        self.d_model = d_model
        self.num_heads = num_heads
        self.d_k = d_model // num_heads

        # Gộp 3 phép chiếu tuyến tính Q, K, V thành một phép nhân ma trận tối ưu hơn
        self.qkv_proj = nn.Linear(d_model, 3 * d_model, bias=False)
        self.out_proj = nn.Linear(d_model, d_model, bias=False)
        self.attn_drop = nn.Dropout(dropout)

        # Lưu mặt nạ tam giác dưới (1 = được phép nhìn, 0 = che giấu tương lai)
        mask = torch.tril(torch.ones(max_seq_len, max_seq_len, dtype=torch.bool))
        self.register_buffer("causal_mask", mask.view(1, 1, max_seq_len, max_seq_len))

    def forward(self, x: torch.Tensor) -> tuple[torch.Tensor, torch.Tensor]:
        B, T, D = x.shape
        # Tách Q, K, V và đổi kích thước sang (B, num_heads, T, d_k)
        qkv = self.qkv_proj(x).view(B, T, 3, self.num_heads, self.d_k)
        q, k, v = qkv.unbind(dim=2)
        q, k, v = q.transpose(1, 2), k.transpose(1, 2), v.transpose(1, 2)

        # Tính điểm chú ý chuẩn hóa: (B, H, T, T)
        scores = (q @ k.transpose(-2, -1)) / math.sqrt(self.d_k)
        scores = scores.masked_fill(~self.causal_mask[:, :, :T, :T], float("-inf"))
        attn_weights = self.attn_drop(F.softmax(scores, dim=-1))

        # Tổng hợp giá trị V và gộp lại các đầu chú ý về (B, T, D)
        context = (attn_weights @ v).transpose(1, 2).contiguous().view(B, T, D)
        return self.out_proj(context), attn_weights

if __name__ == "__main__":
    torch.manual_seed(42)
    mha = CausalMultiHeadAttention(d_model=128, num_heads=4, dropout=0.0).eval()
    x = torch.randn(2, 10, 128)
    out_1, weights = mha(x)

    # Kiểm chứng tính nhân quả: thay đổi token cuối cùng không được ảnh hưởng tới 9 token đầu
    x_mod = x.clone()
    x_mod[:, -1, :] += 5.0
    out_2, _ = mha(x_mod)
    leak = (out_1[:, :-1, :] - out_2[:, :-1, :]).abs().max().item()

    print(f"Đầu ra MHA: {tuple(out_1.shape)}, Trọng số chú ý: {tuple(weights.shape)}")
    print(f"Độ rò rỉ thông tin tương lai (phải bằng 0): {leak:.2e}")
```

---

## 5. Chiến lược tự học & Hướng dẫn làm Bài tập / Labs

- **Khai thác trọn vẹn 4 bài tập lập trình (Assignments) của CS224n:**
  1. *A1 (Khám phá Vector từ):* Hiểu trực giác không gian nhúng, phương pháp giảm chiều SVD và hiện tượng thiên kiến trong vector từ.
  2. *A2 (Chứng minh & cài đặt Word2Vec + Phân tích cú pháp):* Tự đạo hàm công thức Negative Sampling bằng tay trước khi viết code — bài tập rất sát đề thi lý thuyết.
  3. *A3 (Dịch máy nơ-ron Seq2Seq + Attention bằng PyTorch):* Nắm vững cơ chế padding, mask chiều dài câu và thuật toán Beam Search.
  4. *A4 (Tự xây dựng & Tiền huấn luyện Transformer Decoder-only):* Trải nghiệm trực tiếp Causal Self-Attention, tiền huấn luyện và tinh chỉnh (fine-tuning) trên bài toán suy luận kiến thức.
- **Kết hợp đọc bài báo kinh điển song song:** Đọc kỹ 4 bài báo xương sống của khóa học gồm *Attention Is All You Need*, *BERT*, *InstructGPT* và *Direct Preference Optimization (DPO)* (tham khảo thêm danh mục bài báo trong [Tài nguyên Sách & Bài báo](../../resources/books-papers-and-tools.md)).
- **Bẫy thường gặp cần tránh:** Quên áp mặt nạ đệm (`padding mask`) hoặc mặt nạ nhân quả (`causal mask`) khiến mô hình "nhìn trộm" đáp án tương lai và đạt độ chính xác giả tạo khi huấn luyện nhưng sụp đổ hoàn toàn lúc sinh văn bản tự do.

---

## 6. Danh sách tự kiểm tra năng lực

- [ ] Tự dẫn xuất được gradient của hàm mất mát Word2Vec Negative Sampling đối với cả vector từ trung tâm và vector từ ngữ cảnh.
- [ ] Giải thích rõ nguyên nhân triệt tiêu/bùng nổ gradient trong RNN và cơ chế khắc phục của cổng nhớ (LSTM) cũng như kết nối trực tiếp của Self-Attention.
- [ ] Cài đặt hoàn chỉnh khối Multi-Head Causal Self-Attention bằng PyTorch mà không dùng `nn.MultiheadAttention`, đảm bảo không rò rỉ thông tin tương lai.
- [ ] Phân biệt được cấu trúc, mục tiêu tiền huấn luyện và bài toán phù hợp của ba họ Transformer: Encoder-only (BERT), Decoder-only (GPT) và Encoder–Decoder (T5).
- [ ] So sánh được quy trình, ưu điểm và đánh đổi giữa Tinh chỉnh có giám sát (SFT), RLHF (PPO + Reward Model) và Tối ưu hóa sở thích trực tiếp (DPO).
- [ ] Thiết kế được luồng Tạo sinh tăng cường truy xuất (RAG) cơ bản và phân biệt các nguyên nhân gây ảo giác (Hallucination) trong LLM.
- [ ] Tính toán và diễn giải được chỉ số Perplexity, BLEU/ROUGE và các tiêu chí đánh giá LLM hiện đại cho đồ án NLP.

---

## Nguồn bản gốc

- **Tài liệu gốc:** [CS224n: Natural Language Processing with Deep Learning](https://web.stanford.edu/class/cs224n/) — *Đại học Stanford (Christopher Manning, Diyi Yang, Tatsunori Hashimoto)*
- **Video bài giảng chính thức:** [Stanford Online YouTube Channel](https://www.youtube.com/@StanfordOnline) — *Stanford Online*
- **Loại nguồn:** Khóa học đại học chính thức & Slide/Ghi chú/Bài tập công khai
- **Giấy phép & Bản quyền:** Bản quyền slide, ghi chú và bộ bài tập thuộc về Đại học Stanford và nhóm giảng viên CS224n. Trang học liệu này được biên soạn mới và Việt hóa có trích dẫn nguồn, không sao chép trái phép tài liệu có bản quyền.
- **Lưu ý chuyển ngữ:** Nội dung được hệ thống hóa phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; vui lòng truy cập trang chủ CS224n chính thức để cập nhật lịch giảng, đề bài PyTorch và danh mục bài báo mới nhất.
