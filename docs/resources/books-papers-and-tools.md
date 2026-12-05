---
title: "Sách giáo khoa chuẩn mực, 30 bài báo đột phá và bộ công cụ thực hành AI"
shortTitle: "Sách, bài báo & công cụ AI"
description: "Tổng hợp 15 đầu sách giáo khoa AI/ML chuẩn mực (ưu tiên bản đọc miễn phí hợp pháp), 30 bài báo khoa học kinh điển xuyên suốt 4 kỷ nguyên AI, hệ sinh thái công cụ tiêu chuẩn công nghiệp và quy trình đọc bài báo 3 lượt."
category: "resources"
level: "all"
estimatedHours: 3
order: 1
tags: ["Sách giáo khoa AI", "Bài báo khoa học", "Công cụ AI", "PyTorch", "LLM", "arXiv", "Đọc bài báo"]
prerequisites:
  - "Nắm khái niệm cơ bản về lập trình Python và mong muốn xây dựng danh mục đọc học thuật dài hạn"
lastVerified: "2026-12-05"
sources:
  - title: "Mathematics for Machine Learning"
    organization: "Marc Peter Deisenroth, A. Aldo Faisal & Cheng Soon Ong (Cambridge University Press)"
    url: "https://mml-book.com"
    type: "open-textbook"
    license: "Bản PDF trực tuyến miễn phí từ tác giả (biên soạn & giới thiệu có trích dẫn nguồn)"
  - title: "Dive into Deep Learning (D2L)"
    organization: "Aston Zhang, Zachary C. Lipton, Mu Li & Alexander J. Smola"
    url: "https://d2l.ai"
    type: "open-textbook"
    license: "Giáo trình tương tác mã nguồn mở (Apache 2.0 / CC BY-SA 4.0)"
  - title: "Understanding Deep Learning (UDL)"
    organization: "Simon J. D. Prince (MIT Press)"
    url: "https://udlbook.github.io/udlbook/"
    type: "open-textbook"
    license: "Bản PDF và sổ tay thực hành công khai từ tác giả"
  - title: "Speech and Language Processing (3rd Edition)"
    organization: "Daniel Jurafsky & James H. Martin — Stanford University"
    url: "https://web.stanford.edu/~jurafsky/slp3/"
    type: "open-textbook"
    license: "Bản thảo giáo trình đọc trực tuyến miễn phí từ tác giả tại Đại học Stanford"
  - title: "Reinforcement Learning: An Introduction (2nd Edition)"
    organization: "Richard S. Sutton & Andrew G. Barto (MIT Press)"
    url: "http://incompleteideas.net/book/the-book-2nd.html"
    type: "open-textbook"
    license: "Bản PDF hoàn chỉnh miễn phí từ tác giả"
  - title: "arXiv — Kho Lưu trữ Bài báo Khoa học Mở ngành AI và Khoa học Máy tính"
    organization: "Cornell University / arXiv"
    url: "https://arxiv.org/"
    type: "paper"
    license: "Kho tiền ấn phẩm khoa học truy cập mở (Open Access)"
---

# Sách giáo khoa chuẩn mực, 30 bài báo đột phá và bộ công cụ thực hành AI

Tài liệu này tổng hợp danh mục **sách giáo khoa AI và Học máy chuẩn mực** (ưu tiên các đầu sách được tác giả và nhà xuất bản phát hành bản đọc miễn phí hợp pháp), **30 bài báo khoa học kinh điển theo dòng lịch sử** (từ 2012 đến kỷ nguyên Mô hình Suy luận và Tác tử AI) cùng **hệ sinh thái công cụ thực hành tiêu chuẩn công nghiệp** dành cho kỹ sư và nhà nghiên cứu AI.

> **Mẹo tra cứu song ngữ khi đọc sách và bài báo:** Mở song song [Từ điển thuật ngữ AI Anh–Việt](./ai-glossary-vi.md) để tra nhanh định nghĩa trực quan, ngữ cảnh sử dụng và tên tiếng Anh chuẩn của các khái niệm toán học, kiến trúc mạng nơ-ron và hệ thống LLM.

---

## 1. Kho sách giáo khoa AI và Học máy chuẩn mực

### A. Toán nền tảng và Thống kê

| Tên sách | Tác giả | Điểm nổi bật | Nguồn |
| :--- | :--- | :--- | :--- |
| **Toán học cho Học máy** *(Mathematics for Machine Learning)* | M. Deisenroth, A. Faisal, C. S. Ong | Gói gọn đúng trọng tâm Đại số tuyến tính, Giải tích ma trận, Xác suất và Tối ưu hóa cho Học máy | [PDF miễn phí](https://mml-book.com) |
| **Nhập môn Xác suất** *(Introduction to Probability)* | J. K. Blitzstein, J. Hwang | Đồng hành cùng Harvard Stat 110, rèn trực giác xác suất sắc bén | [Đọc miễn phí](http://probabilitybook.net/) |
| **Nhập môn Học thống kê** *(ISLP / ISLR)* | G. James, D. Witten, T. Hastie, R. Tibshirani | Chuẩn mực nhập môn học thống kê, có phiên bản thực hành Python (`ISLP`) | [PDF miễn phí](https://www.statlearning.com) |
| **Các Nguyên lý của Học thống kê** *(ESL)* | T. Hastie, R. Tibshirani, J. Friedman | Phiên bản toán học cao cấp của ISLR, cẩm nang tra cứu lý thuyết thống kê | [PDF miễn phí](https://hastie.su.domains/ElemStatLearn/) |
| **Tối ưu hóa Lồi** *(Convex Optimization)* | Stephen Boyd, Lieven Vandenberghe | Giáo trình kinh điển về Tối ưu hóa lồi của Đại học Stanford | [PDF miễn phí](https://web.stanford.edu/~boyd/cvxbook/) |

### B. Học máy (Machine Learning) và Học sâu (Deep Learning)

| Tên sách | Tác giả | Điểm nổi bật | Nguồn |
| :--- | :--- | :--- | :--- |
| **Khám phá sâu về Học sâu** *(Dive into Deep Learning — D2L)* | A. Zhang, Z. Lipton, M. Li, A. Smola | Sách tương tác kèm mã `PyTorch` / `JAX` / `TensorFlow`, dùng tại 500+ đại học | [Đọc miễn phí](https://d2l.ai) |
| **Hiểu sâu về Học sâu** *(Understanding Deep Learning — UDL)* | Simon J. D. Prince | Sách Học sâu hiện đại trực quan (Transformer, Khuếch tán, GNN, RL) kèm sổ tay | [PDF miễn phí](https://udlbook.github.io/udlbook/) |
| **Học sâu: Nền tảng và Khái niệm** *(Bishop, 2024)* | C. M. Bishop, H. Bishop | Giáo trình mới từ tác giả *PRML*, trình bày chặt chẽ dưới lăng kính xác suất | [Trang sách](https://www.bishopbook.com/) |
| **Học sâu** *(Deep Learning Book)* | I. Goodfellow, Y. Bengio, A. Courville | Cuốn sách kinh điển về lịch sử tư tưởng và nền tảng toán học Học sâu | [Đọc miễn phí](http://www.deeplearningbook.org/) |
| **Học máy Xác suất — Tập 1 & 2** *(Probabilistic ML)* | Kevin P. Murphy | Bách khoa toàn thư hiện đại nhất về Học máy xác suất và Mô hình tạo sinh sâu | [Tập 1](https://probml.github.io/book1/) · [Tập 2](https://probml.github.io/book2/) |
| **Thực hành Học máy với Scikit-Learn & PyTorch** *(Hands-On ML)* | Aurélien Géron | Sách thực chiến dễ áp dụng nhất từ Học máy cổ điển đến Học sâu | O'Reilly Media |

### C. Xử lý Ngôn ngữ Tự nhiên, Học tăng cường và Kỹ nghệ Hệ thống AI

| Tên sách | Tác giả | Điểm nổi bật | Nguồn |
| :--- | :--- | :--- | :--- |
| **Xử lý Tiếng nói và Ngôn ngữ — Ấn bản 3** *(SLP3)* | D. Jurafsky, J. H. Martin | Giáo trình NLP chuẩn vàng của Stanford, liên tục cập nhật chương mới về LLM & Transformer | [PDF miễn phí](https://web.stanford.edu/~jurafsky/slp3/) |
| **Học tăng cường: Nhập môn — Ấn bản 2** *(Sutton & Barto)* | R. S. Sutton, A. G. Barto | Cuốn sách gối đầu giường đặt nền móng cho toàn ngành Học tăng cường | [PDF miễn phí](http://incompleteideas.net/book/the-book-2nd.html) |
| **Thiết kế Hệ thống Học máy** *(Designing ML Systems)* | Chip Huyen | Tài liệu chuẩn mực về kiến trúc hệ thống ML sản xuất (Dữ liệu, Huấn luyện, Giám sát) | O'Reilly Media |
| **Kỹ nghệ AI** *(AI Engineering)* | Chip Huyen | Sách định chuẩn vai trò Kỹ sư AI: Đánh giá (`Evals`), `RAG`, Tinh chỉnh, Tác tử & Tối ưu suy luận | O'Reilly Media |

---

## 2. Danh sách 30 bài báo đột phá theo dòng lịch sử

Đọc tuần tự theo 4 kỷ nguyên dưới đây giúp bạn nắm trọn **mạch tiến hóa ý tưởng cốt lõi** của toàn ngành AI hiện đại (toàn bộ bài báo đều có thể tìm đọc miễn phí trên kho tiền ấn phẩm [arXiv.org](https://arxiv.org/)):

### Kỷ nguyên 1: Đặt nền móng Học sâu (2012–2016)
1. **AlexNet** — *Phân loại ảnh ImageNet bằng mạng nơ-ron tích chập sâu* (*ImageNet Classification with Deep Convolutional Neural Networks*, Krizhevsky et al., 2012): Mở màn kỷ nguyên Học sâu huấn luyện trên GPU.
2. **Word2Vec** — *Ước lượng hiệu quả biểu diễn từ trong không gian vector* (*Efficient Estimation of Word Representations in Vector Space*, Mikolov et al., 2013): Khai mở kỹ thuật nhúng từ ngữ nghĩa bằng vector dày đặc (Dense Embeddings).
3. **VAE** — *Suy diễn Bayes biến phân tự mã hóa* (*Auto-Encoding Variational Bayes*, Kingma & Welling, 2013): Nền tảng suy diễn biến phân (Variational Inference) và mô hình tạo sinh biến ẩn.
4. **Bộ tối ưu Adam** — *Phương pháp tối ưu hóa ngẫu nhiên thích ứng* (*Adam: A Method for Stochastic Optimization*, Kingma & Ba, 2014): Thuật toán tối ưu hóa phổ biến bậc nhất trong Học sâu.
5. **Seq2Seq + Chú ý Bahdanau** — *Dịch máy nơ-ron kết hợp học căn chỉnh và dịch* (*Neural Machine Translation by Jointly Learning to Align and Translate*, Bahdanau et al., 2014): Khai sinh cơ chế Chú ý (Attention) giúp vượt nút thắt cổ chai độ dài chuỗi.
6. **Chuẩn hóa theo lô và theo tầng** — *Batch Normalization* (Ioffe & Szegedy, 2015) và *Layer Normalization* (Ba et al., 2016): Ổn định phân phối kích hoạt để huấn luyện mạng nhiều lớp hiệu quả.
7. **ResNet** — *Học phần dư sâu cho nhận dạng ảnh* (*Deep Residual Learning for Image Recognition*, He et al., 2015): Phát minh kết nối tắt (Skip Connection) cho phép huấn luyện mạng sâu hàng trăm tầng.
8. **DQN & PPO** — *Chơi trò Atari bằng Học tăng cường Sâu* (*Playing Atari with Deep Reinforcement Learning*, Mnih et al., 2013/2015) và *Tối ưu hóa chính sách lân cận* (*Proximal Policy Optimization Algorithms*, Schulman et al., 2017): Hai cột mốc nền móng của Học tăng cường Sâu hiện đại.

### Kỷ nguyên 2: Cuộc Cách mạng Transformer và Tiền huấn luyện (2017–2020)
9. **Transformer** — *Chú ý là tất cả những gì bạn cần* (*Attention Is All You Need*, Vaswani et al., 2017): Kiến trúc tự chú ý (Self-Attention) tái định hình toàn bộ ngành AI.
10. **BERT & GPT-2 / GPT-3** — *Mô hình ngôn ngữ là bộ học ít mẫu* (*BERT*, Devlin et al., 2018; *Language Models are Few-Shot Learners*, Brown et al., 2020): Khẳng định sức mạnh của Tiền huấn luyện quy mô lớn (Pre-training) và Học trong ngữ cảnh (In-Context Learning).
11. **Bộ biến đổi Thị giác (ViT)** — *Một bức ảnh đáng giá 16×16 từ* (*An Image is Worth 16x16 Words*, Dosovitskiy et al., 2020): Đưa kiến trúc Transformer thống nhất mảng Thị giác máy tính.
12. **DDPM** — *Mô hình xác suất khuếch tán khử nhiễu* (*Denoising Diffusion Probabilistic Models*, Ho et al., 2020): Khởi nguồn làn sóng mô hình khuếch tán tạo sinh ảnh và video chất lượng cao.
13. **RAG** — *Tạo sinh tăng cường truy xuất cho tác vụ NLP giàu tri thức* (*Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks*, Lewis et al., 2020): Kết hợp kho tri thức truy xuất bên ngoài với mô hình ngôn ngữ lớn.
14. **Định luật Mở rộng & Chinchilla** — *Scaling Laws* (Kaplan et al., 2020) và *Huấn luyện LLM tối ưu theo ngân sách tính toán* (*Training Compute-Optimal Large Language Models*, Hoffmann et al., 2022): Thiết lập quy luật định lượng cân bằng giữa số tham số, lượng token và năng lực tính toán.

### Kỷ nguyên 3: AI Đa phương thức, Tối ưu Hiệu năng và Tinh chỉnh (2021–2023)
15. **CLIP** — *Học biểu diễn thị giác có khả năng chuyển giao từ giám sát ngôn ngữ tự nhiên* (*Learning Transferable Visual Models From Natural Language Supervision*, Radford et al., 2021): Cầu nối căn chỉnh không gian chung giữa ảnh và văn bản.
16. **RoPE** — *Mã hóa vị trí xoay cho Transformer* (*RoFormer: Enhanced Transformer with Rotary Position Embedding*, Su et al., 2021): Chuẩn mã hóa vị trí tương đối phổ biến trong hầu hết LLM hiện đại.
17. **LoRA & QLoRA** — *Thích nghi hạng thấp cho LLM* (*Low-Rank Adaptation of Large Language Models*, Hu et al., 2021; *QLoRA*, Dettmers et al., 2023): Dân chủ hóa việc tinh chỉnh mô hình lớn trên GPU dung lượng khiêm tốn.
18. **Khuếch tán Không gian ẩn & Khớp dòng chảy** — *Latent Diffusion / Stable Diffusion* (Rombach et al., 2022) và *Khớp dòng chảy cho mô hình tạo sinh* (*Flow Matching for Generative Modeling*, Lipman et al., 2022): Giảm mạnh chi phí tạo sinh và thống nhất khung toán học của mô hình tạo sinh liên tục.
19. **FlashAttention & FlashAttention-2** — *Cơ chế chú ý nhận thức vào/ra bộ nhớ* (Dao et al., 2022 & 2023): Tăng tốc độ và giảm mức dùng bộ nhớ khi tính Attention nhờ tối ưu phân cấp SRAM/HBM trên GPU.
20. **InstructGPT (RLHF) & DPO** — *Học tăng cường từ phản hồi con người* (Ouyang et al., 2022) và *Tối ưu hóa ưu tiên trực tiếp* (*Direct Preference Optimization*, Rafailov et al., 2023): Đặt chuẩn cho bước hậu huấn luyện và căn chỉnh hành vi mô hình.
21. **Họ mô hình LLaMA (1 / 2 / 3)** — (Touvron / Meta AI, 2023–2024): Chuẩn hóa kiến trúc mở (RMSNorm, SwiGLU, RoPE, GQA) và công thức huấn luyện LLM cộng đồng.
22. **PagedAttention / vLLM** — (Kwon et al., 2023): Áp dụng tư duy phân trang bộ nhớ hệ điều hành vào quản lý bộ nhớ đệm `KV Cache`, tạo đột phá về thông lượng phục vụ LLM.

### Kỷ nguyên 4: Suy luận Sâu, Hỗn hợp Chuyên gia và Tác tử AI (2022–2026)
23. **Chuỗi Suy nghĩ (CoT) & ReAct** — *Chain-of-Thought* (Wei et al., 2022) và *Kết hợp Suy luận và Hành động trong Mô hình Ngôn ngữ* (*Synergizing Reasoning and Acting in Language Models*, Yao et al., 2022): Nền móng vòng lặp tư duy – gọi công cụ cho Tác tử AI.
24. **Hỗn hợp Chuyên gia (Mixture of Experts — MoE)** — (*Switch Transformers* / *Mixtral* / *DeepSeek-V3*): Kiến trúc kích hoạt thưa giúp mở rộng dung lượng tri thức mà vẫn giữ chi phí suy luận thấp.
25. **Giải mã suy đoán (Speculative Decoding)** — (Leviathan et al., 2023): Dùng mô hình nhỏ dự đoán nháp và mô hình lớn xác minh song song để tăng tốc sinh chữ mà không làm sai lệch phân phối xác suất gốc.
26. **Mở rộng Tính toán Thời điểm Kiểm thử** — *Tối ưu hóa ngân sách tính toán lúc suy luận có thể hiệu quả hơn mở rộng tham số* (*Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters*, Snell et al., 2024): Định hình trục mở rộng mới ở pha suy luận.
27. **DeepSeek-R1 & GRPO** — *Khuyến khích năng lực suy luận của LLM bằng Học tăng cường* (*Incentivizing Reasoning Capability in LLMs via Reinforcement Learning*, DeepSeek-AI, 2025): Bước ngoặt mở nguồn cho Học tăng cường với phần thưởng kiểm chứng được (`RLVR`) và thuật toán `GRPO`.
28. **SWE-bench & Thiết kế Tác tử Hiệu quả** — *SWE-bench* (Jimenez et al., 2024) và *Building Effective Agents* (Anthropic Engineering, 2024): Bộ thước đo và nguyên lý kỹ nghệ cốt lõi cho Tác tử lập trình và Tác tử sản xuất.
29. **Khả năng Diễn giải Cơ chế (Mechanistic Interpretability)** — *Hướng tới tính đơn nghĩa và mở rộng phân tích khái niệm* (*Towards Monosemanticity / Scaling Monosemanticity*, Anthropic, 2023–2024): Giải mã các đặc trưng khái niệm bên trong LLM bằng Bộ tự mã hóa thưa (Sparse Autoencoders).
30. **JEPA (I-JEPA / V-JEPA)** — (Yann LeCun / Meta FAIR, 2023–2025): Kiến trúc dự đoán nhúng chung mở đường cho Mô hình Thế giới (World Models) học biểu diễn trong không gian ẩn thay vì tái tạo từng điểm ảnh.

---

## 3. Bộ công cụ và nền tảng thực hành tiêu chuẩn

| Nhóm công cụ | Lựa chọn chuẩn công nghiệp |
| :--- | :--- |
| **Ngôn ngữ và Quản lý gói** | `Python 3.11+`, `uv` (quản lý môi trường và cài gói tốc độ cao), `ruff`, `pytest`, `C++`/`CUDA`/`Triton` (cho mảng Hệ thống AI) |
| **Tính toán Khoa học và Học máy Cổ điển** | `NumPy`, `Pandas` / `Polars`, `scikit-learn`, `XGBoost`, `LightGBM`, `CatBoost`, `Optuna`, `SHAP` |
| **Nền tảng Học sâu Cốt lõi** | **`PyTorch`** (tiêu chuẩn số 1), **`JAX`** (mạnh cho nghiên cứu toán học và TPU), `einops`, `timm` (Thị giác máy tính), `PyTorch Geometric` (Mạng đồ thị) |
| **Huấn luyện và Căn chỉnh LLM** | Hệ sinh thái Hugging Face (`transformers`, `datasets`, `peft`, `trl`, `accelerate`), `Unsloth`, `Axolotl`, `DeepSpeed`, `Megatron-LM`, `verl` / `OpenRLHF` |
| **Suy luận và Phục vụ Mô hình (Inference & Serving)** | **`vLLM`**, **`SGLang`**, **`TensorRT-LLM`**, `llama.cpp`, `Ollama`, `ONNX Runtime` |
| **Truy xuất Tri thức (RAG), Cơ sở dữ liệu Vector và Tác tử AI** | `Qdrant`, `pgvector`, `Milvus`, `Rank-BM25`, **`MCP` (Giao thức Ngữ cảnh Mô hình)**, `PydanticAI`, `LangGraph`, `OpenAI Agents SDK` / `Anthropic Agent SDK`, `DSPy` |
| **Theo dõi Thí nghiệm, Đánh giá (Evals) và Giám sát (Observability)** | `Weights & Biases (W&B)`, `MLflow`, `Langfuse`, `Arize Phoenix`, `Promptfoo`, `Inspect AI`, `lm-evaluation-harness` |
| **Nền tảng GPU và Dữ liệu Thực hành** | **Google Colab**, **Kaggle Notebooks** (cấp GPU miễn phí hằng tuần), **Hugging Face Spaces**, **Modal / RunPod / Lambda Labs / Vast.ai** (thuê GPU tối ưu chi phí cho huấn luyện lớn) |

---

## 4. Phương pháp đọc bài báo AI theo quy trình 3 lượt

Áp dụng phương pháp 3 lượt (do Giáo sư S. Keshav đề xuất) khi đọc bất kỳ bài báo nghiên cứu AI nào — kết hợp tra cứu [Từ điển thuật ngữ AI Anh–Việt](./ai-glossary-vi.md) khi gặp khái niệm mới:

1. **Lượt 1 (5–10 phút — Quét toàn cảnh):** Đọc Tiêu đề (Title), Tóm tắt (Abstract), Phần mở đầu (Introduction), tiêu đề các mục, hình vẽ kiến trúc chính (Hình 1–2) và Kết luận (Conclusion). Tự trả lời 3 câu hỏi: *Bài báo giải quyết vấn đề gì? Ý tưởng đột phá cốt lõi là gì? Có xứng đáng dành thời gian đọc sâu không?*
2. **Lượt 2 (30–60 phút — Nắm vững kỹ thuật):** Đọc kỹ mục Phương pháp (Method) và các bảng thí nghiệm loại trừ thành phần (*Ablation Studies* — phần giá trị nhất giúp phân biệt yếu tố nào thực sự mang lại cải thiện), đồng thời ghi chú lại những chỗ còn vướng mắc.
3. **Lượt 3 (2–4 giờ — Tái tạo và Phản biện):** Tự chứng minh lại các phương trình cốt lõi, đối chiếu với mã nguồn chính thức (nếu công bố) và tự chất vấn: *Giả định ẩn của tác giả là gì? Phương pháp này sẽ gặp giới hạn hoặc thất bại trong kịch bản dữ liệu nào?*

---

## Nguồn bản gốc

- **Tài liệu gốc:**
  - [Mathematics for Machine Learning](https://mml-book.com) — *M. P. Deisenroth, A. A. Faisal & C. S. Ong*
  - [Dive into Deep Learning (D2L)](https://d2l.ai) — *Aston Zhang, Zachary C. Lipton, Mu Li & Alexander J. Smola*
  - [Understanding Deep Learning (UDL)](https://udlbook.github.io/udlbook/) — *Simon J. D. Prince*
  - [Speech and Language Processing (3rd Edition)](https://web.stanford.edu/~jurafsky/slp3/) — *Daniel Jurafsky & James H. Martin, Đại học Stanford*
  - [Reinforcement Learning: An Introduction (2nd Edition)](http://incompleteideas.net/book/the-book-2nd.html) — *Richard S. Sutton & Andrew G. Barto*
  - [arXiv.org](https://arxiv.org/) — *Kho Lưu trữ Bài báo Khoa học Mở, Đại học Cornell*
- **Loại nguồn:** Sách giáo khoa mở chính thức, kho bài báo khoa học truy cập mở và hệ sinh thái phần mềm nguồn mở ngành AI.
- **Giấy phép & Bản quyền:** Bản quyền từng cuốn sách và bài báo khoa học thuộc về tác giả và nhà xuất bản gốc; mọi đường dẫn sách miễn phí đều là bản phát hành hợp pháp chính thức từ tác giả hoặc nhà xuất bản.
- **Lưu ý chuyển ngữ:** Trang học liệu này được biên soạn và Việt hóa phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; vui lòng truy cập đường dẫn gốc để đọc toàn văn sách giáo khoa, bài báo và cập nhật ấn bản mới nhất.
