---
title: "Giai đoạn 4: Mô hình Ngôn ngữ Lớn (LLM), Suy luận & Tác tử AI"
shortTitle: "GĐ 4: LLM, Suy luận & Tác tử"
description: "Làm chủ trọn vòng đời của một Mô hình Ngôn ngữ Lớn từ tiền huấn luyện, hậu huấn luyện căn chỉnh và suy luận đa bước đến kỹ nghệ RAG, ngữ cảnh, giao thức MCP, đánh giá định lượng và Tác tử AI."
category: "roadmap"
level: "advanced"
estimatedHours: 160
order: 4
tags: ["LLM", "Tiền huấn luyện", "Hậu huấn luyện", "DPO", "GRPO", "RAG", "Tác tử AI", "MCP", "Đánh giá AI"]
prerequisites:
  - "Hoàn thành Giai đoạn 3: Học sâu cốt lõi & Các chuyên ngành Trí tuệ Nhân tạo"
  - "Thành thạo PyTorch và hiểu rõ kiến trúc Transformer chỉ Bộ giải mã (Decoder-only)"
lastVerified: "2026-12-05"
sources:
  - title: "CS336: Language Modeling from Scratch"
    organization: "Đại học Stanford (Percy Liang & Tatsu Hashimoto)"
    url: "https://cs336.stanford.edu/"
    type: "official-course"
    license: "Tài liệu khóa học công khai (biên soạn & Việt hóa có trích dẫn nguồn)"
  - title: "CS329A: Self-Improving AI Agents"
    organization: "Đại học Stanford"
    url: "https://cs329a.stanford.edu/"
    type: "official-course"
    license: "Tài liệu khóa học công khai (biên soạn & Việt hóa có trích dẫn nguồn)"
  - title: "11-711: Advanced Natural Language Processing"
    organization: "Đại học Carnegie Mellon (CMU)"
    url: "https://cmu-l3.github.io/anlp-spring2026/"
    type: "official-course"
    license: "Tài liệu khóa học công khai (biên soạn & Việt hóa có trích dẫn nguồn)"
  - title: "CS294-196: Large Language Model Agents"
    organization: "UC Berkeley RDI"
    url: "https://agenticai-learning.org/f25"
    type: "open-course"
    license: "Khóa học trực tuyến mở công khai (UC Berkeley RDI)"
  - title: "Hugging Face LLM, Agents & MCP Courses"
    organization: "Hugging Face"
    url: "https://huggingface.co/learn"
    type: "open-course"
    license: "Tài liệu giáo dục mã nguồn mở (Apache 2.0 / công khai)"
---

# Giai đoạn 4: Mô hình Ngôn ngữ Lớn (LLM), Suy luận & Tác tử AI

> **Thời lượng ước tính:** 10–16 tuần (15–20 giờ/tuần — khoảng 160 giờ tự học trọng tâm)  
> **Cấp độ:** Nâng cao (Advanced)  
> **Tiền đề:** Hoàn thành [Giai đoạn 3: Học sâu cốt lõi & Các chuyên ngành Trí tuệ Nhân tạo](./03-deep-learning-and-specializations.md) (nắm vững PyTorch & Transformer)  
> **Mục tiêu:** Làm chủ trọn vòng đời của một Mô hình Ngôn ngữ Lớn (Tiền huấn luyện → Hậu huấn luyện → Suy luận → Đánh giá) và xây dựng được các hệ thống ứng dụng AI đáng tin cậy (Tạo sinh tăng cường truy xuất nâng cao, Kỹ nghệ ngữ cảnh, Sử dụng công cụ, Giao thức MCP & Tác tử AI).

---

## 1. Vòng đời Xây dựng một Mô hình Ngôn ngữ Lớn Hiện đại

```mermaid
flowchart TD
    subgraph P1["Pha 1: Xây dựng Mô hình Nền tảng"]
        direction LR
        D["1. Đường ống Dữ liệu - Thu thập, Khử trùng lặp, Lọc"] --> PT["2. Tiền huấn luyện - Dự đoán token, Scaling Laws, MoE"]
        PT --> MT["3. Huấn luyện giai đoạn giữa - Ngữ cảnh dài, Code & Toán"]
    end
    subgraph P2["Pha 2: Hậu huấn luyện, Suy luận & Sản xuất"]
        direction LR
        SFT["4. Tinh chỉnh SFT - Chỉ dẫn & Định dạng công cụ"] --> RL["5. Căn chỉnh & Suy luận - DPO, PPO, GRPO/RLVR"]
        RL --> EV["6. Đánh giá & An toàn - Bộ chuẩn đo, Phục vụ thực tế"]
    end
    MT --> SFT
```

### A. Tiền huấn luyện & Định luật mở rộng quy mô
* **Kỹ nghệ dữ liệu (*Pre-training Data Engineering*):** Thu thập dữ liệu web quy mô lớn (CommonCrawl/FineWeb), lọc chất lượng kết hợp luật kinh nghiệm (*heuristic*) và bộ phân loại học máy (*classifier*), khử trùng lặp chính xác và gần đúng (*MinHash LSH*, *Exact Deduplication*), thiết kế tỉ lệ pha trộn dữ liệu (Mã nguồn, Toán học, Sách, Web, Dữ liệu tổng hợp *Synthetic Data*).
* **Phân tách mã hiệu hiện đại (Tokenization):** Mã hóa cặp byte cấp độ byte (*Byte-level BPE*), đánh đổi kích thước bộ từ vựng (*vocab size tradeoffs*), và tác động trực tiếp của bộ tách từ tới chi phí nén và độ chính xác với tiếng Việt, toán học cũng như lập trình.
* **Định luật mở rộng quy mô (Scaling Laws):** So sánh định luật Kaplan với **Định luật Chinchilla** (cân bằng tối ưu số tham số $N$ và số token huấn luyện $D$ theo ngân sách tính toán $C$), và tư duy mở rộng tối ưu cho suy luận (*Inference-optimal scaling* — chủ động huấn luyện vượt chuẩn các mô hình nhỏ như LLaMA/Qwen/Gemma để giảm mạnh chi phí vận hành thực tế).
* **Kiến trúc thực chiến:** Họ kiến trúc chuẩn LLaMA (Pre-RMSNorm, mã hóa vị trí xoay RoPE kết hợp YaRN để mở rộng cửa sổ ngữ cảnh, hàm kích hoạt SwiGLU, Chú ý truy vấn nhóm GQA), kiến trúc **Hỗn hợp Chuyên gia thưa (Sparse MoE)** và dự đoán đa token (*Multi-Token Prediction — MTP*).

### B. Hậu huấn luyện, Tinh chỉnh & Mô hình Suy luận
* **Tinh chỉnh tiết kiệm tham số (*Post-training & PEFT — Parameter-Efficient Fine-Tuning*):** **LoRA**, **QLoRA** (lượng tử hóa 4-bit NormalFloat kết hợp LoRA) và DoRA — cho phép tinh chỉnh các mô hình 7B–70B trên phần cứng GPU khiêm tốn.
* **Tinh chỉnh có giám sát (SFT — Supervised Fine-Tuning):** Thiết kế tập dữ liệu hội thoại chất lượng cao (nguyên lý LIMA: chất lượng và độ đa dạng quan trọng hơn số lượng thô), sinh dữ liệu tổng hợp và chưng cất tri thức (*Distillation / Synthetic Data Generation*).
* **Tối ưu hóa Ưu tiên & Căn chỉnh (Preference Optimization & Alignment):**
  * **Học tăng cường từ phản hồi con người (RLHF với PPO):** Huấn luyện Mô hình Phần thưởng (*Reward Model*), điều tiết bằng phạt phân kỳ KL (*KL penalty*) để ngăn mô hình gian lận phần thưởng (*reward hacking*).
  * **Tối ưu hóa Ưu tiên Trực tiếp (DPO — Direct Preference Optimization)**, ORPO, SimPO — tối ưu trực tiếp trên từng cặp câu trả lời *(được chọn — chosen, bị từ chối — rejected)* mà không cần huấn luyện Mô hình Phần thưởng tách biệt.
* **Mô hình Suy luận (Reasoning Models) & Mở rộng Tính toán Thời điểm Kiểm thử (Test-Time Compute Scaling):**
  * Học tăng cường với phần thưởng kiểm chứng được (**RLVR / GRPO — Group Relative Policy Optimization**) dành cho toán học, lập trình và bài toán suy luận đa bước.
  * Mở rộng tính toán khi suy luận (*Test-Time Scaling*): Tự phát sinh chuỗi tư duy (*Chain-of-Thought — CoT*), chiến lược Chọn tốt nhất trong N (*Best-of-N*) kết hợp Mô hình Phần thưởng Quá trình/Kết quả (*PRM/ORM*), tìm kiếm cây (*Tree Search*) và vòng lặp tự xác minh.

---

## 2. Trực giác toán học: Mở rộng quy mô, Căn chỉnh & Suy luận

Ba phương trình trụ cột dưới đây chi phối toàn bộ quyết định kỹ thuật từ khâu phân bổ ngân sách GPU tiền huấn luyện đến việc kiến tạo khả năng suy luận của LLM hiện đại.

### Định luật mở rộng Chinchilla (Scaling Law)
Hàm mất mát Entropy chéo kỳ vọng $L(N, D)$ của một mô hình Transformer dày đặc gồm $N$ tham số huấn luyện trên $D$ token tuân theo định luật lũy thừa, với tổng ngân sách tính toán xấp xỉ $C$:

$$L(N, D) = E + \frac{A}{N^{\alpha}} + \frac{B}{D^{\beta}}, \qquad C \approx 6ND$$

* **Trực giác học tập:** $E$ là Entropy nội tại không thể giảm thêm của ngôn ngữ tự nhiên; số hạng $\frac{A}{N^\alpha}$ phản ánh sai số do thiếu dung lượng mô hình và $\frac{B}{D^\beta}$ phản ánh sai số do thiếu dữ liệu (với ước lượng thực nghiệm Chinchilla $\alpha \approx 0{,}34$, $\beta \approx 0{,}28$). Hệ số $6ND$ xuất phát từ xấp xỉ $2N$ phép tính dấu phẩy động (FLOPs) cho mỗi token ở lượt lan truyền xuôi và $4N$ ở lượt lan truyền ngược. Muốn tối ưu độ chính xác theo ngân sách huấn luyện $C$, cần tăng $N$ và $D$ theo tỷ lệ gần tương đương (xấp xỉ $20$ token mỗi tham số); còn muốn tối ưu chi phí phục vụ lâu dài, các nhóm kỹ sư sẽ huấn luyện vượt chuẩn ($D \gg 20N$) trên mô hình nhỏ gọn hơn.

### Tối ưu hóa ưu tiên trực tiếp (DPO)
Từ bài toán tối ưu RLHF có ràng buộc phân kỳ KL với mô hình tham chiếu $\pi_{\text{ref}}$ (mô hình sau SFT), **Tối ưu hóa ưu tiên trực tiếp (*Direct Preference Optimization — DPO*)** rút gọn nghiệm đóng của hàm phần thưởng để tối ưu trực tiếp chính sách $\pi_{\theta}$ trên bộ dữ liệu ưu tiên $\mathcal{D} = \{(x, y_w, y_l)\}$:

$$\mathcal{L}_{\text{DPO}}(\pi_{\theta}; \pi_{\text{ref}}) = -\mathbb{E}_{(x, y_w, y_l) \sim \mathcal{D}} \left[ \log \sigma\!\left( \beta \log \frac{\pi_{\theta}(y_w \mid x)}{\pi_{\text{ref}}(y_w \mid x)} - \beta \log \frac{\pi_{\theta}(y_l \mid x)}{\pi_{\text{ref}}(y_l \mid x)} \right) \right]$$

* **Trực giác học tập:** Hàm mục tiêu đẩy tăng xác suất tương đối của câu trả lời được ưu tiên $y_w$ (*chosen*) và hạ xác suất tương đối của câu trả lời bị từ chối $y_l$ (*rejected*) so với mốc tham chiếu $\pi_{\text{ref}}$. Tham số $\beta$ kiểm soát mức độ "neo giữ" để mô hình không trôi khỏi phân phối ngôn ngữ chuẩn. DPO ổn định như huấn luyện phân loại nhị phân và giảm đáng kể chi phí hạ tầng so với vòng lặp PPO 4 mô hình.

### Tối ưu hóa chính sách tương đối theo nhóm (GRPO)
Để huấn luyện năng lực suy luận đa bước mà không tốn thêm một mạng Phê bình (*Critic / Value Network*) khổng lồ như PPO, **GRPO (*Group Relative Policy Optimization*)** lấy mẫu một nhóm $G$ câu trả lời $\{o_1, \dots, o_G\}$ cho cùng câu hỏi $q$, chấm điểm phần thưởng kiểm chứng được $r_i$ rồi chuẩn hóa trong nhóm để tính lợi thế tương đối $A_i$:

$$A_i = \frac{r_i - \operatorname{mean}(\{r_1, \dots, r_G\})}{\operatorname{std}(\{r_1, \dots, r_G\}) + \varepsilon}$$

$$\mathcal{J}_{\text{GRPO}}(\theta) = \mathbb{E}_{q, \{o_i\}_{i=1}^{G}} \left[ \frac{1}{G} \sum_{i=1}^{G} \frac{1}{|o_i|} \sum_{t=1}^{|o_i|} \left( \min\!\left(\rho_{i,t} A_i,\, \operatorname{clip}(\rho_{i,t}, 1-\epsilon, 1+\epsilon) A_i\right) - \beta \, \mathbb{D}_{\text{KL}}(\pi_{\theta} \,\|\, \pi_{\text{ref}}) \right) \right]$$

* **Trực giác học tập:** Trong đó $\rho_{i,t} = \frac{\pi_{\theta}(o_{i,t} \mid q, o_{i,<t})}{\pi_{\theta_{\text{old}}}(o_{i,t} \mid q, o_{i,<t})}$ là tỷ số xác suất cập nhật ở từng token. Nhờ dùng chính trung bình nhóm làm đường cơ sở (*baseline*), GRPO tiết kiệm gần một nửa bộ nhớ VRAM so với PPO, đồng thời khuyến khích mô hình tự khám phá các chiến lược suy luận dài, tự kiểm tra và sửa sai khi chỉ cần bộ kiểm chứng đúng/sai tự động (toán học, kiểm thử đơn vị phần mềm).

---

## 3. Kỹ nghệ Ứng dụng AI (Applied AI / AI Engineering)

### A. Thiết kế câu lệnh & Kỹ nghệ ngữ cảnh
* **Đầu ra có cấu trúc (Structured Outputs):** Ép kiểu theo lược đồ JSON (*JSON Schema*), giải mã ràng buộc theo văn phạm (*Grammar-constrained decoding* / Outlines / Pydantic) để tích hợp an toàn với hệ thống phần mềm.
* **Kỹ nghệ ngữ cảnh (Context Engineering):** Hoạch định ngân sách cửa sổ ngữ cảnh (*context window budgeting*), nén và tóm tắt lịch sử hội thoại (*compaction / summarization*), phân tầng bộ nhớ ngắn hạn và dài hạn (*Bộ nhớ sự kiện — Episodic, Bộ nhớ ngữ nghĩa — Semantic, Bộ nhớ quy trình — Procedural Memory*), thiết kế chỉ dẫn hệ thống mô-đun hóa và phòng thủ trước tấn công tiêm lệnh (*Prompt Injection*).

### B. Tạo sinh tăng cường truy xuất (RAG) sản xuất
* **Phân đoạn tài liệu thông minh (Chunking):** Phân đoạn theo ngữ nghĩa (*Semantic chunking*), phân đoạn phân cấp Cha–Con (*Hierarchical / Parent–Child chunking*), trích xuất tài liệu phức tạp (tệp PDF chứa bảng biểu, sơ đồ, hình ảnh dùng VLM hoặc bộ phân tích bố cục *Layout Parser*).
* **Lập chỉ mục & Tìm kiếm (Indexing & Search):** **Tìm kiếm Lai (Hybrid Search)** kết hợp truy xuất thưa BM25 với truy xuất dày đặc (*Dense Embeddings*) qua thuật toán hợp nhất xếp hạng nghịch đảo (*Reciprocal Rank Fusion — RRF*), lọc siêu dữ liệu (*Metadata Filtering*) và cơ sở dữ liệu vector (`Qdrant`, `pgvector`, `Milvus`, `Weaviate`).
* **Biến đổi truy vấn & Xếp hạng lại (Query Transformation & Reranking):** Giả lập tài liệu trả lời (*HyDE*), phân rã truy vấn phức tạp (*Query Decomposition*), mở rộng đa truy vấn (*Multi-query retrieval*), **Bộ xếp hạng lại Mã hóa chéo (Cross-Encoder Reranker: Cohere/BGE/Qwen Reranker)** và **RAG Tác tử (Agentic RAG)** — nơi mô hình tự đánh giá độ đầy đủ của ngữ cảnh và chủ động truy vấn lại.
* **Đánh giá hệ thống RAG:** Tách bạch rõ tầng Truy xuất (*Recall@K*, *MRR*, *NDCG*) với tầng Tạo sinh (*Độ trung thực/bám sát nguồn — Faithfulness/Groundedness*, *Độ liên quan câu trả lời — Answer Relevance*, *Độ chính xác ngữ cảnh — Context Precision*).

### C. Tác tử AI, Sử dụng công cụ & Giao thức MCP
* **Kiến trúc Tác tử cốt lõi (*AI Agents & Tool Use*):**
  * Gọi hàm & Sử dụng công cụ (*Function Calling / Tool Use*): thiết kế lược đồ tham số công cụ rõ ràng, xử lý lỗi, thử lại thông minh (*retry*) và trả thông báo lỗi có ích cho mô hình tự phục hồi.
  * Các mẫu thiết kế quy trình tác tử (*Agentic Workflow Patterns* theo kinh nghiệm thực chiến từ Anthropic & UC Berkeley): Định tuyến (*Routing*), Song song hóa (*Parallelization*), Điều phối–Thừa hành (*Orchestrator–Workers*), Đánh giá–Tối ưu (*Evaluator–Optimizer*), vòng lặp Suy luận–Hành động (*ReAct loop*) và Lập kế hoạch–Thực thi (*Plan-and-Execute*).
  * **Hệ thống Đa Tác tử (Multi-Agent Systems):** Phân rã vai trò rành mạch, bàn giao ngữ cảnh gọn nhẹ (*handoff*), thiết lập giới hạn vòng lặp vô hạn và kiểm soát ngân sách token.
* **Giao thức chuẩn hóa:** **Giao thức Ngữ cảnh Mô hình (MCP — Model Context Protocol)** giúp kết nối thống nhất LLM với công cụ và nguồn dữ liệu bên ngoài; các Tác tử thực thi mã trong hộp cát an toàn (*Sandboxed Code-Execution Agents*, *Computer Use*, *Coding Agents*).
* **Con người trong vòng lặp (Human-in-the-Loop — HITL) & Rào chắn An toàn (Guardrails):** Phê duyệt hành động nhạy cảm, áp dụng nguyên tắc đặc quyền tối thiểu (*least privilege*), kiểm duyệt đầu ra và phát hiện ảo giác (*Hallucination Detection*).

### D. Đánh giá AI (AI Evals)
* Kỹ năng quyết định sản phẩm thành hay bại: hiểu rõ vì sao không thể chỉ dựa vào kiểm tra cảm tính (*"vibe check"*) hay bảng xếp hạng công khai (vốn dễ bị nhiễm dữ liệu kiểm thử — *data contamination*).
* Xây dựng **Bộ Dữ liệu Chuẩn Vàng (Golden Dataset)** từ nhật ký người dùng thực tế đi kèm **Bảng phân loại lỗi (Error Taxonomy)**.
* Triển khai hệ thống chấm điểm 3 tầng: Bộ chấm xác định bằng mã (*Deterministic / Code-based graders*) → **Mô hình làm Giám khảo (LLM-as-a-Judge)** (bắt buộc đối chuẩn với chuyên gia để khử thiên lệch độ dài và vị trí) → Đánh giá bởi con người (*Human evaluation*).
* Tích hợp kiểm thử hồi quy tự động (*Regression testing*) mỗi khi thay đổi câu lệnh hệ thống, phiên bản mô hình hoặc bộ truy xuất.

---

## 4. Các Khóa học Hàng đầu cho Giai đoạn 4

| Khóa học | Trường / Nguồn | Điểm nổi bật | Học liệu tiếng Việt | Đường dẫn gốc |
| :--- | :--- | :--- | :--- | :--- |
| **CS336: Xây dựng Mô hình Ngôn ngữ từ đầu (*Language Modeling from Scratch*)** | Stanford (Percy Liang & Tatsu Hashimoto) | **Đỉnh cao nhất hiện nay** về tự xây LLM từ con số 0 (tách từ, kiến trúc, nhân GPU, định luật mở rộng, dữ liệu, RLHF/RLVR) | [Hướng dẫn tự học](../course-guides/stanford/cs336-llm-from-scratch.md) | [cs336.stanford.edu](https://cs336.stanford.edu/) |
| **CS329A: Tác tử AI Tự cải thiện (*Self-Improving AI Agents*)** | Stanford | Chuyên sâu Tác tử AI tự cải thiện, cơ chế xác minh và mở rộng tính toán thời điểm suy luận | [Hướng dẫn tự học](../course-guides/stanford/cs329a-self-improving-agents.md) | [cs329a.stanford.edu](https://cs329a.stanford.edu/) |
| **CS25: Chuỗi Chuyên đề Transformer (*Transformers United*)** | Stanford | Chuỗi hội thảo quy tụ các tác giả và nhà nghiên cứu hàng đầu về Transformer & LLMs | — | [cs25.stanford.edu](https://cs25.stanford.edu/) |
| **CS224r: Học tăng cường Sâu (*Deep Reinforcement Learning*)** | Stanford | Học tăng cường hiện đại với trọng tâm cập nhật sâu về Học tăng cường cho LLMs | — | [cs224r.stanford.edu](https://cs224r.stanford.edu/) |
| **11-667: Mô hình Ngôn ngữ Lớn: Phương pháp & Ứng dụng (*LLMs: Methods & Applications*)** | CMU | Toàn diện về phương pháp huấn luyện, hậu huấn luyện và ứng dụng LLM thực tế | — | [cmu-llms.org](https://cmu-llms.org/) |
| **11-711: Xử lý Ngôn ngữ Tự nhiên Nâng cao (*Advanced NLP*)** | CMU (Graham Neubig / Sean Welleck) | NLP hiện đại, suy luận trên LLM, đánh giá, đa ngôn ngữ và Tác tử AI | [Hướng dẫn tự học](../course-guides/cmu/cmu-11711-advanced-nlp.md) | [cmu-l3.github.io/anlp-spring2026](https://cmu-l3.github.io/anlp-spring2026/) |
| **CS294-196: Tác tử Mô hình Ngôn ngữ Lớn (*Large Language Model Agents*)** | UC Berkeley RDI | Khóa học trực tuyến mở hàng đầu thế giới về lý thuyết và kỹ nghệ Tác tử AI | [Hướng dẫn tự học](../course-guides/global/berkeley-cs294-196-llm-agents.md) | [agenticai-learning.org/f25](https://agenticai-learning.org/f25) |
| **Chuỗi khóa học LLM, Tác tử AI & MCP (*Hugging Face Courses*)** | Hugging Face | Miễn phí, thực hành ngay với hệ sinh thái mã nguồn mở và giao thức MCP | [Hướng dẫn tự học](../course-guides/global/huggingface-llm-agents-mcp.md) | [huggingface.co/learn](https://huggingface.co/learn) |
| **Nền tảng Nghiên cứu AI (*AI Research Foundations*)** | Google DeepMind | Chuỗi 8 học phần bài bản từ mô hình ngôn ngữ nhỏ (SLM), Transformer đến căn chỉnh an toàn | — | [skills.google/paths/3135](https://www.skills.google/paths/3135) / [GitHub](https://github.com/google-deepmind/ai-foundations) |

---

## 5. Dự án Cột mốc Bắt buộc

1. **Tinh chỉnh & Căn chỉnh một Mô hình Ngôn ngữ Mã nguồn mở (SLM/LLM):** Sử dụng `TRL`, `Unsloth` hoặc `Axolotl` để thực hiện SFT kết hợp DPO hoặc GRPO trên một mô hình cỡ 3B–8B (như Qwen hoặc Llama) cho một tác vụ chuyên biệt (ví dụ chuyển câu hỏi tiếng Việt tự nhiên thành truy vấn SQL, hoặc giải bài toán logic/lập trình), kèm báo cáo đánh giá định lượng so sánh trước và sau huấn luyện.
2. **Hệ thống RAG Tác tử Tìm kiếm Lai (Hybrid Agentic RAG) Cấp độ Sản xuất:** Xây dựng hệ thống hỏi đáp trên kho tài liệu kỹ thuật/PDF lớn tích hợp Tìm kiếm Lai (BM25 + Vector dày đặc), Bộ xếp hạng lại (*Reranker*), trích dẫn nguồn chính xác từng đoạn và bộ **Đánh giá tự động (AI Evals)** gồm tối thiểu 100 câu hỏi kiểm thử đo lường `Recall@K` và độ trung thực (*Faithfulness*).
3. **Tác tử AI Lập trình / Nghiên cứu sử dụng Giao thức MCP:** Xây dựng một Tác tử AI có khả năng kết nối công cụ chuẩn hóa qua **MCP**, tự lập kế hoạch, thực thi mã trong hộp cát (*sandbox*) an toàn, tự kiểm tra lỗi, đặt giới hạn số vòng lặp/ngân sách token và ghi vết (*tracing*) đầy đủ mọi bước suy luận.

---

## 6. Danh sách Tự kiểm tra Hoàn thành Giai đoạn 4

- [ ] Hiểu trọn vẹn 3 pha huấn luyện: **Tiền huấn luyện (Pre-training)**, **Tinh chỉnh có giám sát (SFT)** và **Hậu huấn luyện Học tăng cường (DPO/PPO/GRPO)** — biết đánh giá chính xác khi nào chỉ cần Kỹ nghệ câu lệnh/ngữ cảnh, khi nào cần RAG và khi nào thực sự cần Tinh chỉnh trọng số.
- [ ] Giải thích được bản chất toán học của Định luật Mở rộng Quy mô Chinchilla, hàm mất mát DPO và cơ chế chuẩn hóa lợi thế theo nhóm trong GRPO.
- [ ] Tự thiết kế được bộ đánh giá định lượng **AI Evals** (Bộ dữ liệu Chuẩn Vàng, phân loại lỗi, bộ chấm tự động đối chuẩn với con người) thay vì đánh giá cảm tính.
- [ ] Xây dựng thành thạo hệ thống RAG Tìm kiếm Lai có Xếp hạng lại (*Reranking*), phát hiện và giảm thiểu ảo giác ở tầng sản xuất.
- [ ] Nắm vững nguyên tắc thiết kế lược đồ công cụ (*Tool Schema*), Kỹ nghệ ngữ cảnh, giao thức **MCP** và kiểm soát an toàn vòng lặp cho Tác tử AI.

---

## Nguồn bản gốc

- **Tài liệu gốc:**
  - [CS336: Language Modeling from Scratch](https://cs336.stanford.edu/) — *Đại học Stanford (Percy Liang & Tatsu Hashimoto)*
  - [CS329A: Self-Improving AI Agents](https://cs329a.stanford.edu/) — *Đại học Stanford*
  - [11-711: Advanced Natural Language Processing](https://cmu-l3.github.io/anlp-spring2026/) — *Đại học Carnegie Mellon (CMU)*
  - [CS294-196: Large Language Model Agents](https://agenticai-learning.org/f25) — *UC Berkeley RDI*
  - [Hugging Face LLM, Agents & MCP Courses](https://huggingface.co/learn) — *Hugging Face*
- **Loại nguồn:** Giáo trình khóa học đại học chính thức & khóa học trực tuyến mở công khai
- **Giấy phép & Bản quyền:** Bản quyền bài giảng đại học thuộc các trường tương ứng (Stanford, CMU, UC Berkeley RDI); tài liệu Hugging Face phát hành mở phục vụ cộng đồng. Lộ trình này được tổng hợp, biên soạn và Việt hóa có trích dẫn đầy đủ nguồn chính thức.
- **Lưu ý chuyển ngữ:** Trang học liệu này được biên soạn và Việt hóa phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; vui lòng truy cập các đường dẫn gốc để theo dõi bài giảng, bài tập và bản cập nhật mới nhất từ nhà trường và tác giả.
