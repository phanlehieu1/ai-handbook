---
title: "CMU 11-711: Xử lý Ngôn ngữ Tự nhiên Nâng cao (Advanced NLP — ANLP)"
shortTitle: "CMU 11-711: NLP nâng cao"
description: "Hướng dẫn tự học khóa 11-711 của Viện LTI CMU (Sean Welleck, Graham Neubig): làm chủ kiến trúc LLM từ đầu, thuật toán giải mã, suy luận và mở rộng tính toán lúc suy luận (Test-Time Scaling), RAG và AI Agents."
category: "course-guide"
institution: "CMU"
courseCode: "11-711"
level: "advanced"
estimatedHours: 70
order: 4
tags: ["NLP", "LLM", "Decoding", "Test-Time Scaling", "RAG", "AI Agents", "CMU"]
prerequisites:
  - "Thành thạo PyTorch, Học sâu và kiến trúc Transformer cơ bản (tương đương CMU 11-785)"
  - "Hiểu vững xác suất chuỗi, tối ưu hóa bằng Gradient Descent và quy trình đánh giá mô hình NLP"
lastVerified: "2026-12-05"
sources:
  - title: "CMU 11-711: Advanced Natural Language Processing (Spring 2026)"
    organization: "Sean Welleck, Language Technologies Institute, Carnegie Mellon University"
    url: "https://cmu-l3.github.io/anlp-spring2026/"
    type: "official-course"
    license: "Tài liệu khóa học đại học công khai (biên soạn & Việt hóa có trích dẫn nguồn chính thức)"
  - title: "CMU 11-711: Advanced Natural Language Processing Archive (Fall 2024)"
    organization: "Graham Neubig, Language Technologies Institute, Carnegie Mellon University"
    url: "https://www.phontron.com/class/anlp-fall2024/"
    type: "official-course"
    license: "Bài giảng video và slide mở của nhóm NeuLab / CMU LTI (biên soạn & Việt hóa có trích dẫn nguồn)"
---

# CMU 11-711: Xử lý Ngôn ngữ Tự nhiên Nâng cao (Advanced NLP — ANLP)

> **Đơn vị giảng dạy:** Viện Công nghệ Ngôn ngữ (LTI), Đại học Carnegie Mellon  
> **Giảng viên tiêu biểu:** Sean Welleck (Spring 2026), Graham Neubig (Fall 2024), Lei Li  
> **Vị trí trong lộ trình:** Môn học chủ lực của [Giai đoạn 4: LLMs, GenAI & AI Agents](../../roadmap/04-llms-genai-and-agents.md) trong [hệ thống khóa học AI CMU](../../courses/cmu-ai-courses.md)

---

## 1. Tổng quan & Giá trị cốt lõi của khóa học

**CMU 11-711 (Advanced Natural Language Processing — ANLP)** là khóa học sau đại học tiêu biểu nhất của Viện LTI CMU, nổi tiếng vì khả năng **cập nhật sát sườn biên giới nghiên cứu NLP và Mô hình Ngôn ngữ Lớn (LLMs)** qua từng học kỳ. Nếu các khóa nhập môn tập trung vào nền tảng *Word2Vec* hay *Transformer* cơ bản, thì `11-711` đi thẳng vào các bài toán định hình thế hệ LLM mới: **tự cài đặt kiến trúc LLaMA từ đầu**, **thuật toán giải mã & tìm kiếm (Decoding & Search)**, **suy luận & mở rộng tính toán lúc suy luận (*Test-Time Scaling*)**, **RAG**, **Tác tử AI (*Coding / Web Agents*)** và **khoa học đánh giá mô hình**.

* **Đối tượng phù hợp:** Kỹ sư LLM, nghiên cứu sinh NLP/AI hoặc học viên đã hoàn thành [CMU 11-785](./cmu-11785-intro-deep-learning.md) muốn bước vào nghiên cứu và xây dựng hệ thống LLM hiện đại.
* **Kiến thức tiền đề:** Vững PyTorch, *Self-Attention*, hàm mất mát *Cross-Entropy* cho mô hình ngôn ngữ và kỹ năng đọc bài báo nghiên cứu ACL/NeurIPS/ICML.
* **Thời lượng tự học ước tính:** Khoảng **70 giờ** (10–12 tuần, gồm chuỗi bài giảng mới nhất của Sean Welleck kết hợp kho bài giảng YouTube kinh điển của Graham Neubig và 3–4 đồ án thực hành).
* **Lý do khóa học nổi tiếng:** LTI CMU là cái nôi của hàng loạt nghiên cứu mở về đánh giá LLM, *Coding Agents* (*OpenHands/SWE-bench*), *RAG* và *Test-Time Compute*; bài tập `11-711` buộc học viên vừa lập trình sát tầng lõi mô hình, vừa làm **phân tích lỗi định tính – định lượng (*Error Analysis*)** chuẩn bài báo khoa học.

---

## 2. Đề cương chi tiết đã Việt hóa

| Học phần | Tuần | Chủ đề trọng tâm (Song ngữ) | Nội dung & Thực hành cốt lõi |
| :--- | :---: | :--- | :--- |
| **Phần 1** | 1–2 | Mô hình Ngôn ngữ Tự hồi quy & Kiến trúc *LLaMA* | *BPE Tokenization*, *RoPE*, *RMSNorm*, *SwiGLU*, *GQA*. **Bài tập 1:** Tự lập trình *Build Your Own LLaMA* bằng PyTorch. |
| **Phần 2** | 3–4 | Thuật toán Giải mã (*Decoding*) & Tìm kiếm (*Search*) | *Greedy*, *Beam Search*, *Top-$k$*, *Nucleus (Top-$p$)*, *Temperature*, giải mã có ràng buộc và *Speculative Decoding*. |
| **Phần 3** | 5–6 | Tiền huấn luyện (*Pre-training*), Dữ liệu & Hiệu năng | Định luật Mở rộng (*Scaling Laws*), tuyển chọn & lọc dữ liệu quy mô lớn, *KV-Cache* và quản lý bộ nhớ suy luận. |
| **Phần 4** | 7–8 | Hậu huấn luyện (*Post-training*) & Căn chỉnh (*Alignment*) | Tinh chỉnh theo chỉ dẫn (*SFT*), *RLHF*, *DPO* và Học tăng cường với phần thưởng kiểm chứng được (*RLVR / GRPO*). |
| **Phần 5** | 9–10 | Suy luận (*Reasoning*) & Mở rộng lúc suy luận (*Test-Time Scaling*) | Chuỗi tư duy (*Chain-of-Thought*), *Best-of-$N$*, bộ kiểm chứng quá trình (*Process Reward Models — PRM*) và tìm kiếm trên cây (*Tree Search*). |
| **Phần 6** | 11 | Sinh tăng cường Truy xuất (*RAG*) & Ngữ cảnh dài | Truy xuất dày đặc (*Dense Retrieval*), bộ xếp hạng lại (*Reranker*), đánh giá độ trung thực trích dẫn và nén ngữ cảnh. |
| **Phần 7** | 12–13 | Tác tử AI (*AI Agents*) & Sử dụng công cụ (*Tool Use*) | Vòng lặp *ReAct*, *Coding Agents*, *Web Agents*, lập kế hoạch nhiều bước và môi trường thực thi cách ly (*Sandbox*). |
| **Phần 8** | 14 | Đánh giá khoa học, Mô hình Khuếch tán ngôn ngữ & Đa ngôn ngữ | Kiểm định ý nghĩa thống kê (*Bootstrap Resampling*), *LLM-as-a-Judge*, NLP đa ngôn ngữ, *Diffusion LMs* và an toàn AI. |

---

## 3. Bản đồ kiến thức & Công thức toán học trọng tâm

Trọng tâm chuyển dịch của `11-711` hiện đại là mở rộng trí tuệ mô hình ngôn ngữ không chỉ bằng **tăng kích thước lúc huấn luyện (*Train-Time Compute*)** mà còn bằng **tìm kiếm, kiểm chứng và tương tác công cụ lúc suy luận (*Test-Time Compute*)**.

```mermaid
flowchart TD
    Q["Truy vấn phức tạp từ Người dùng"] --> R["Truy xuất Tri thức - Bộ truy xuất dày đặc và Tái xếp hạng (RAG)"]
    R --> G["Bộ sinh Ứng viên LLM - Lấy mẫu hạt nhân hoặc Tìm kiếm chùm"]
    G --> E["Thực thi và Kiểm chứng - Trình biên dịch, Bộ kiểm chứng hoặc PRM"]
    E --> S["Chọn lọc và Tinh chỉnh - Best-of-N hoặc Tìm kiếm trên cây"]
    S -->|"Chưa đạt ngưỡng tin cậy"| G
    S -->|"Đạt kiểm chứng"| A["Câu trả lời cuối cùng có độ tin cậy cao"]
```

### Ba công thức nền tảng về Giải mã & Mở rộng lúc Suy luận

1. **Tìm kiếm Chùm chuẩn hóa độ dài (*Length-Normalized Beam Search*):** Do tích xác suất $\prod_t P_\theta(y_t \mid \mathbf{y}_{<t}, \mathbf{x})$ luôn giảm khi chuỗi dài hơn, giải mã chùm chuẩn hóa theo hệ số phạt độ dài $\alpha \in [0.6, 1.0]$ để tránh thiên lệch về câu quá ngắn:
$$\mathbf{y}^* = \arg\max_{\mathbf{y}} \frac{1}{|\mathbf{y}|^\alpha} \sum_{t=1}^{|\mathbf{y}|} \log P_\theta(y_t \mid \mathbf{y}_{<t}, \mathbf{x})$$

2. **Lấy mẫu Hạt nhân (*Nucleus / Top-$p$ Sampling*) với nhiệt độ $\tau$:** Cắt bỏ phần đuôi xác suất nhiễu bằng cách chỉ giữ tập từ vựng nhỏ nhất $V^{(p)} \subseteq V$ có tổng xác suất tích lũy đạt ít nhất $p$, sau đó chuẩn hóa lại phân phối:
$$V^{(p)} = \arg\min_{V' \subseteq V}\left\{ |V'| : \sum_{v \in V'} P_\tau(v \mid \mathbf{y}_{<t}) \ge p \right\}, \qquad \tilde{P}(v) = \frac{\mathbb{I}[v \in V^{(p)}] \cdot \exp(z_v / \tau)}{\sum_{v' \in V^{(p)}} \exp(z_{v'} / \tau)}$$

3. **Mở rộng Tính toán lúc Suy luận qua Bộ kiểm chứng (*Test-Time Scaling — Best-of-$N$*):** Thay vì lấy một câu trả lời duy nhất, mô hình sinh $N$ quỹ đạo suy luận độc lập $\mathbf{y}^{(1)}, \dots, \mathbf{y}^{(N)} \sim P_\theta(\cdot \mid \mathbf{x})$ và dùng hàm chấm điểm kiểm chứng $R_\phi$ (ví dụ *Outcome/Process Verifier* hoặc bộ kiểm thử đơn vị) để chọn phương án tốt nhất:
$$\hat{\mathbf{y}}_{\text{BoN}} = \arg\max_{k \in \{1, \dots, N\}} R_\phi\!\left(\mathbf{x}, \mathbf{y}^{(k)}\right)$$

---

## 4. Đoạn mã minh họa thực hành (Python / PyTorch)

Đoạn mã dưới đây minh họa trực tiếp hai thành phần trọng tâm của `11-711`: hàm lọc **Lấy mẫu hạt nhân Top-$p$ (*Nucleus Sampling*) có nhiệt độ $\tau$** viết chuẩn PyTorch và bộ kiểm chứng **Best-of-$N$ (*Best-of-$N$ Verifier* / *Test-Time Scaling*)**.

```python
import torch
import torch.nn.functional as F


def sample_top_p(logits: torch.Tensor, temperature: float = 0.8, top_p: float = 0.9) -> int:
    """Lấy mẫu một token theo phân phối nhiệt độ kết hợp lọc hạt nhân (Top-p / Nucleus)."""
    if temperature <= 0.0:
        return int(torch.argmax(logits, dim=-1).item())

    # 1. Điều chỉnh nhiệt độ và sắp xếp xác suất giảm dần
    scaled_logits = logits / temperature
    sorted_logits, sorted_indices = torch.sort(scaled_logits, descending=True)
    sorted_probs = F.softmax(sorted_logits, dim=-1)
    cumulative_probs = torch.cumsum(sorted_probs, dim=-1)

    # 2. Tạo mặt nạ loại bỏ các token vượt quá ngưỡng tích lũy top_p (luôn giữ ít nhất token đầu tiên)
    remove_mask = cumulative_probs > top_p
    remove_mask[..., 1:] = remove_mask[..., :-1].clone()
    remove_mask[..., 0] = False

    # 3. Chuẩn hóa lại xác suất trên tập hạt nhân V^(p) và rút mẫu
    filtered_logits = sorted_logits.masked_fill(remove_mask, float("-inf"))
    filtered_probs = F.softmax(filtered_logits, dim=-1)
    sampled_pos = torch.multinomial(filtered_probs, num_samples=1)
    return int(sorted_indices.gather(-1, sampled_pos).item())


def best_of_n_rerank(
    candidates: list[str], verifier_fn
) -> tuple[str, float, list[tuple[str, float]]]:
    """Chiến lược Test-Time Scaling: chấm điểm N ứng viên bằng bộ kiểm chứng và chọn ứng viên tối ưu."""
    scored = [(cand, float(verifier_fn(cand))) for cand in candidates]
    best_cand, best_score = max(scored, key=lambda item: item[1])
    return best_cand, best_score, scored


if __name__ == "__main__":
    torch.manual_seed(42)
    # Kiểm thử Nucleus Sampling trên từ vựng giả lập 10 token
    demo_logits = torch.tensor([3.2, 2.8, 1.5, 0.4, -0.5, -1.2, -2.0, -2.5, -3.0, -4.0])
    chosen = [sample_top_p(demo_logits, temperature=0.8, top_p=0.9) for _ in range(5)]
    print("Các chỉ số token được lấy mẫu theo Top-p:", chosen)

    # Kiểm thử Best-of-N với bộ kiểm chứng đơn giản (ưu tiên chuỗi có cấu trúc suy luận và đáp án đúng)
    traces = [
        "Đáp án là 40",
        "Bước 1: 6 * 7 = 42. Kết luận: 42",
        "Bước 1: 6 + 7 = 13. Kết luận: 13",
    ]
    verifier = lambda text: (1.0 if "Bước 1:" in text else 0.0) + (2.0 if "42" in text else 0.0)
    winner, score, _ = best_of_n_rerank(traces, verifier)
    print(f"Ứng viên Best-of-N thắng cuộc (điểm={score:.1f}): {winner}")
```

---

## 5. Chiến lược tự học & Hướng dẫn làm Bài tập / Labs

1. **Kết hợp hai nguồn học liệu chính thức mạnh nhất của `11-711`:** Dùng lộ trình cập nhật của **Spring 2026 (Sean Welleck)** để nắm *Build Your Own LLaMA*, *Test-Time Scaling*, *Reasoning* và *Diffusion LMs*, đồng thời xem lại chuỗi video bài giảng công khai cực kỳ chi tiết của **Fall 2024 (Graham Neubig)** về kỹ thuật *Prompting*, *RAG*, *Coding Agents* và *Phân tích lỗi NLP*.
2. **Hoàn thành Bài tập 1 (*Build Your Own LLaMA*) không bỏ bước:** Tự cài đặt `RMSNorm`, `Rotary Positional Embedding (RoPE)`, `Grouped-Query Attention` và `KV-Cache`, sau đó nạp trọng số có sẵn (*pretrained weights*) để kiểm chứng đầu ra khớp tuyệt đối với bản gốc.
3. **Bẫy thường gặp cần tránh:**
   * *Đánh giá bằng một điểm trung bình duy nhất:* Trong tinh thần `11-711`, không bao giờ kết luận mô hình A hơn mô hình B khi chưa kiểm định thống kê (*Paired Bootstrap*) và chưa phân loại lỗi thủ công trên tối thiểu 50–100 mẫu thất bại.
   * *Rò rỉ ngữ cảnh hoặc sai lệch đánh giá RAG:* Luôn tách riêng chất lượng của *Retriever* (`Recall@K`, `NDCG@K`) và *Generator* (độ trung thực *Faithfulness*) để biết nút thắt nằm ở khâu truy xuất hay khâu sinh văn bản.
4. **Kết nối tiếp theo trong hệ CMU:** Mở rộng khả năng hiểu ngôn ngữ sang ảnh, video và âm thanh với [CMU 11-777: Học máy Đa phương thức](./cmu-11777-multimodal-ml.md) hoặc tối ưu hạ tầng chạy LLM thực tế với [CMU 10-714: Hệ thống Học sâu](./cmu-10714-deep-learning-systems.md) và [Danh mục khóa học CMU](../../courses/cmu-ai-courses.md).

---

## 6. Danh sách tự kiểm tra năng lực

- [ ] Tự cài đặt trọn vẹn kiến trúc *LLaMA* (`RMSNorm`, `RoPE`, `SwiGLU`, `Attention + KV-Cache`) bằng PyTorch và sinh văn bản khớp trọng số tham chiếu.
- [ ] Cài đặt và so sánh định lượng sự đánh đổi giữa chất lượng và độ đa dạng của *Greedy*, *Beam Search*, *Top-$k$* và *Nucleus (Top-$p$) Sampling*.
- [ ] Giải thích cơ chế toán học và sự khác biệt giữa *SFT*, *RLHF (PPO)*, *DPO* và *RLVR / GRPO* trong hậu huấn luyện LLM.
- [ ] Thiết kế và triển khai một thí nghiệm *Test-Time Scaling* (*Best-of-$N$* hoặc *Majority Voting* kết hợp *Verifier*) đo đường cong độ chính xác theo ngân sách token suy luận.
- [ ] Xây dựng hoàn chỉnh một hệ thống *RAG* gồm *Dense Retrieval + Reranker* và đánh giá độc lập cả *Recall@K* lẫn độ trung thực câu trả lời.
- [ ] Thực hiện được quy trình *Error Analysis* và kiểm định *Bootstrap Resampling* để đánh giá độ tin cậy của kết quả thực nghiệm NLP.
- [ ] Thiết kế vòng lặp *Tool-Using Agent* có kiểm soát vòng lặp vô hạn, xử lý ngoại lệ công cụ và đánh giá trên tác vụ lập trình hoặc tìm kiếm thực tế.

---

## Nguồn bản gốc

- **Tài liệu gốc (Bản mới nhất):** [CMU 11-711: Advanced Natural Language Processing (Spring 2026)](https://cmu-l3.github.io/anlp-spring2026/) — *Sean Welleck, Language Technologies Institute, Carnegie Mellon University*
- **Kho lưu trữ bài giảng mở:** [CMU 11-711: Advanced Natural Language Processing Archive (Fall 2024)](https://www.phontron.com/class/anlp-fall2024/) — *Graham Neubig, Language Technologies Institute, Carnegie Mellon University*
- **Loại nguồn:** Khóa học đại học chính thức (*Official University Course*)
- **Giấy phép & Bản quyền:** Đề cương, slide và video bài giảng được Viện LTI CMU và nhóm nghiên cứu công bố công khai; trang này được biên soạn và Việt hóa có trích dẫn nguồn gốc.
- **Lưu ý chuyển ngữ:** Trang học liệu này được biên soạn và Việt hóa phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; vui lòng truy cập đường dẫn gốc để theo dõi bài giảng, bài tập và bản cập nhật mới nhất từ nhà trường.
