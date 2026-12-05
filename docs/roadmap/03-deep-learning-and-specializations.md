---
title: "Giai đoạn 3: Học sâu cốt lõi & Các chuyên ngành Trí tuệ Nhân tạo"
shortTitle: "GĐ 3: Học sâu & Chuyên ngành"
description: "Làm chủ cơ chế toán học và lập trình mạng nơ-ron sâu bằng PyTorch, hiểu thấu kiến trúc Transformer và chọn đào sâu 1–2 chuyên ngành mũi nhọn như Thị giác Máy tính, NLP, Đa phương thức, Học tăng cường hoặc Học máy trên Đồ thị."
category: "roadmap"
level: "intermediate"
estimatedHours: 160
order: 3
tags: ["Học sâu", "Deep Learning", "PyTorch", "Transformer", "Thị giác Máy tính", "NLP", "Diffusion", "Học tăng cường"]
prerequisites:
  - "Hoàn thành Giai đoạn 2: Học máy cốt lõi (Classical Machine Learning)"
  - "Nắm vững Giải tích ma trận, Xác suất – Lý thuyết thông tin và Python/NumPy"
lastVerified: "2026-12-05"
sources:
  - title: "CS231n: Deep Learning for Computer Vision"
    organization: "Đại học Stanford"
    url: "https://cs231n.stanford.edu/"
    type: "official-course"
    license: "Tài liệu khóa học công khai (biên soạn & Việt hóa có trích dẫn nguồn)"
  - title: "CS224n: Natural Language Processing with Deep Learning"
    organization: "Đại học Stanford"
    url: "https://web.stanford.edu/class/cs224n/"
    type: "official-course"
    license: "Tài liệu khóa học công khai (biên soạn & Việt hóa có trích dẫn nguồn)"
  - title: "6.S191: Introduction to Deep Learning"
    organization: "Viện Công nghệ Massachusetts (MIT)"
    url: "https://introtodeeplearning.com/"
    type: "official-course"
    license: "Tài liệu khóa học mở công khai (MIT 6.S191)"
  - title: "11-785: Introduction to Deep Learning"
    organization: "Đại học Carnegie Mellon (CMU)"
    url: "https://deeplearning.cs.cmu.edu/"
    type: "official-course"
    license: "Tài liệu khóa học công khai (biên soạn & Việt hóa có trích dẫn nguồn)"
  - title: "Neural Networks: Zero to Hero"
    organization: "Andrej Karpathy"
    url: "https://github.com/karpathy/nn-zero-to-hero"
    type: "open-course"
    license: "MIT License (mã nguồn và bài giảng công khai)"
---

# Giai đoạn 3: Học sâu cốt lõi & Các chuyên ngành Trí tuệ Nhân tạo

> **Thời lượng ước tính:** 12–16 tuần (15–20 giờ/tuần — khoảng 160 giờ tự học trọng tâm)  
> **Cấp độ:** Trung cấp → Nâng cao (Intermediate → Advanced)  
> **Tiền đề:** Hoàn thành [Giai đoạn 2: Học máy cốt lõi](./02-machine-learning-core.md)  
> **Mục tiêu:** Hiểu thấu cơ chế toán học và lập trình bên dưới mạng nơ-ron sâu bằng PyTorch, nắm vững kiến trúc **Transformer**, sau đó chọn đào sâu 1–2 chuyên ngành mũi nhọn (Thị giác Máy tính, Xử lý Ngôn ngữ Tự nhiên, Mô hình Tạo sinh, Học tăng cường, Học máy trên Đồ thị hoặc AI Đa phương thức).

---

```mermaid
flowchart TD
    Core["Học sâu Nền tảng - Vi phân tự động, Lan truyền ngược, PyTorch"] --> Trans["Kiến trúc Chuỗi & Transformer - Chú ý đa đầu, RoPE, RMSNorm, MoE"]
    Trans --> A["Nhánh A: Thị giác Máy tính & Tạo sinh - CNN, ViT, Khuếch tán, Khớp dòng chảy"]
    Trans --> B["Nhánh B: Xử lý Ngôn ngữ Tự nhiên - Tách mã, Vector nhúng, Truy xuất"]
    Trans --> C["Nhánh C: AI Đa phương thức - CLIP, VLM, Giọng nói, Mô hình Thế giới"]
    Trans --> D["Nhánh D: Học tăng cường Sâu & Rô-bốt - MDP, PPO, Học ngoại tuyến, VLA"]
    Trans --> E["Nhánh E: Học máy Đồ thị & AI cho Khoa học - GNN, Protein, Vật lý"]
```

---

## 1. Học sâu Nền tảng (Bắt buộc cho mọi nhánh)

### Cơ chế cốt lõi của mạng nơ-ron sâu
* **Perceptron & Mạng Nơ-ron Đa tầng (MLP — Multi-Layer Perceptron):** Các hàm kích hoạt phi tuyến (`ReLU`, `GELU`, `SiLU`/`SwiGLU`) và Định lý Xấp xỉ Phổ quát (*Universal Approximation Theorem*).
* **Đồ thị Tính toán (Computational Graph) & Lan truyền Ngược (Backpropagation):** Cơ chế vi phân tự động chế độ ngược (*Reverse-mode Autodiff*), chẩn đoán và xử lý triệt để lỗi triệt tiêu đạo hàm (*Vanishing Gradients*) và bùng nổ đạo hàm (*Exploding Gradients*).
* **Kỹ thuật ổn định & tối ưu hóa huấn luyện:**
  * Khởi tạo trọng số (*Weight Initialization*): Phương pháp Xavier/Glorot và Kaiming/He giúp giữ ổn định phương sai tín hiệu qua nhiều tầng.
  * Chuẩn hóa (*Normalization*): Chuẩn hóa theo lô (**BatchNorm**), chuẩn hóa theo tầng (**LayerNorm**), chuẩn hóa căn bậc hai trung bình bình phương (**RMSNorm** — tiêu chuẩn của các Mô hình Ngôn ngữ Lớn hiện đại), so sánh kiến trúc chuẩn hóa trước (*Pre-Norm*) và chuẩn hóa sau (*Post-Norm*).
  * Kết nối tắt (**Residual Connections / Skip Connections**): Tạo đường truyền trực tiếp cho đạo hàm trong mạng siêu sâu.
  * Điều chuẩn (*Regularization*): Tắt ngẫu nhiên nơ-ron (*Dropout*), suy giảm trọng số tách rời (*Weight Decay* với **AdamW**), làm mịn nhãn (*Label Smoothing*), tăng cường dữ liệu (*Data Augmentation*: Mixup, CutMix), dừng sớm (*Early Stopping*).
  * Cắt ngưỡng đạo hàm (*Gradient Clipping*) và huấn luyện độ chính xác hỗn hợp (*Mixed Precision Training*: `fp16`, **`bf16`**).

### Khung lập trình bắt buộc: PyTorch
* Làm chủ `torch.Tensor`, bộ máy vi phân tự động `autograd`, xây dựng tầng mạng với `nn.Module`, đường ống nạp dữ liệu `Dataset` & `DataLoader`, và tự viết vòng lặp huấn luyện tùy chỉnh (*custom training loop*).
* Tối ưu hóa thực chiến: biên dịch đồ thị `torch.compile`, đo đạc hiệu năng cơ bản (`torch.profiler`), quản lý bộ nhớ đồ họa VRAM (xử lý lỗi tràn bộ nhớ OOM, tích lũy đạo hàm *Gradient Accumulation*, lưu điểm kiểm tra kích hoạt *Activation Checkpointing*).

### Kiến trúc Chuỗi & Transformer (Trái tim của AI hiện đại)
* **Tiền đề xử lý chuỗi:** Biểu diễn từ nhúng (*Word Embeddings*: Word2Vec, GloVe), mạng nơ-ron hồi quy (*RNN*, *LSTM*, *GRU*) và nút thắt cổ chai ngữ cảnh khi nén toàn bộ chuỗi vào một vector cố định.
* **Cơ chế Chú ý (Attention Mechanism) & Kiến trúc Transformer (*Attention Is All You Need*):**
  * Chú ý tích vô hướng có chia tỉ lệ (*Scaled Dot-Product Attention*), Chú ý đa đầu (**Multi-Head Attention — MHA**) và Mặt nạ nhân quả (*Causal Masking*).
  * Mã hóa vị trí (*Positional Encoding*): Hàm lượng giác (*Sinusoidal*), tham số học được (*Learned*), **Mã hóa Vị trí Xoay (RoPE — Rotary Position Embeddings)** và độ lệch tuyến tính theo khoảng cách (*ALiBi*).
  * Các biến thể tiết kiệm bộ nhớ hiệu năng cao: **Chú ý Truy vấn Nhóm (MQA / GQA — Grouped-Query Attention)** và **Chú ý Tiềm ẩn Đa đầu (MLA — Multi-Head Latent Attention)**.
  * Phân biệt 3 họ kiến trúc: Chỉ Bộ mã hóa (*Encoder-only*: BERT/ModernBERT), Chỉ Bộ giải mã (*Decoder-only*: GPT/LLaMA/Qwen), Bộ mã hóa–Bộ giải mã (*Encoder–Decoder*: T5/Whisper).
  * Kiến trúc kích hoạt thưa: **Hỗn hợp Chuyên gia (MoE — Mixture of Experts)** cùng cơ chế định tuyến (*routing*) và cân bằng tải (*load balancing*).
  * Mô hình Không gian Trạng thái (*State Space Models — SSM*) thế hệ mới: **Mamba / Lai ghép Attention–SSM** (kiến thức mở rộng cho ngữ cảnh siêu dài).

---

## 2. Trực giác Toán học Cốt lõi của Học sâu

Thay vì xem mạng nơ-ron như một "hộp đen", ba công thức nền tảng dưới đây giải thích trọn vẹn cách mạng học từ dữ liệu, cách thông tin tương tác trong Transformer và lý do các mạng hàng trăm tầng vẫn hội tụ ổn định.

### Hàm mất mát Entropy chéo (Cross-Entropy Loss) & Softmax
Trong cả phân loại đa lớp lẫn mô hình hóa ngôn ngữ (dự đoán token tiếp theo $y_t$ dựa trên ngữ cảnh $y_{<t}$), mạng xuất ra vector điểm thô (*logits*) $z$, chuẩn hóa thành phân phối xác suất qua hàm `softmax`, rồi cực tiểu hóa kỳ vọng âm log-xác suất của nhãn đúng:

$$\mathcal{L}_{\text{CE}}(\theta) = -\frac{1}{T} \sum_{t=1}^{T} \log P_{\theta}(y_t \mid y_{<t}, x), \qquad P_{\theta}(y = k \mid z) = \frac{e^{z_k}}{\sum_{j=1}^{K} e^{z_j}}$$

* **Trực giác học tập:** Cực tiểu hóa Entropy chéo tương đương với cực đại hóa khả năng hợp lý (*Maximum Likelihood Estimation — MLE*) và giảm tối đa phân kỳ KL giữa phân phối dự đoán của mô hình với phân phối thực tế của dữ liệu. Khi mô hình đoán sai với độ tự tin cao ($P_\theta \to 0$), hình phạt $-\log P_\theta \to +\infty$ tạo ra lực đạo hàm mạnh buộc trọng số điều chỉnh tức thì.

### Cơ chế Chú ý tích vô hướng (Scaled Dot-Product Attention)
Mỗi token tạo ra ba biểu diễn: Truy vấn ($Q$ — *Query*), Khóa ($K$ — *Key*) và Giá trị ($V$ — *Value*). Mức độ liên quan giữa mọi cặp vị trí trong chuỗi được tính song song bằng phép nhân ma trận:

$$\operatorname{Attention}(Q, K, V) = \operatorname{softmax}\!\left(\frac{QK^{\top}}{\sqrt{d_k}} + M\right) V$$

* **Trực giác học tập:** Nếu các phần tử của $Q, K$ có trung bình $0$ và phương sai $1$, tích vô hướng trong không gian $d_k$ chiều sẽ có phương sai bằng $d_k$. Việc chia cho $\sqrt{d_k}$ kéo phương sai trở lại mức $1$, ngăn các giá trị quá lớn làm bão hòa hàm `softmax` (nơi đạo hàm xấp xỉ $0$). Ma trận mặt nạ $M$ gán giá trị $-\infty$ cho các vị trí tương lai trong Bộ giải mã tự hồi quy (*Causal Decoder*), đảm bảo mô hình không "nhìn trộm" đáp án phía sau. Cái giá của tương tác toàn cục này là độ phức tạp tính toán và bộ nhớ $O(N^2)$ theo độ dài chuỗi $N$.

### Chuẩn hóa RMSNorm & Đường cao tốc Đạo hàm (Pre-Norm Residual)
Các mạng Transformer hiện đại ưu tiên đặt tầng chuẩn hóa **RMSNorm** (*Root Mean Square Layer Normalization*) trước khối biến đổi phi tuyến $F_l$ và bao bọc bằng kết nối tắt:

$$\operatorname{RMSNorm}(x) = \frac{x}{\sqrt{\frac{1}{d}\sum_{i=1}^{d} x_i^2 + \varepsilon}} \odot \gamma, \qquad x_{l+1} = x_l + F_l\!\left(\operatorname{RMSNorm}(x_l)\right)$$

* **Trực giác học tập:** So với LayerNorm truyền thống, RMSNorm bỏ qua bước trừ giá trị trung bình mà vẫn giữ được tính bất biến tỉ lệ, giúp giảm chi phí tính toán trên GPU. Kết hợp với phương trình kết nối tắt $x_{l+1} = x_l + F_l(\dots)$, đạo hàm từ tầng cuối có thể truyền thẳng ngược về tầng đầu qua thành phần đồng nhất $\frac{\partial x_{l+1}}{\partial x_l} = I + \frac{\partial F_l}{\partial x_l}$, xóa bỏ nút thắt triệt tiêu đạo hàm khi chồng hàng chục đến hàng trăm tầng.

---

## 3. Năm Chuyên ngành Sâu (Chọn 1–2 nhánh trọng tâm)

### Nhánh A: Thị giác Máy tính & Mô hình Tạo sinh
* **Kiến trúc cổ điển & hiện đại (*Computer Vision*):** Mạng tích chập (*CNN*: ResNet, ConvNeXt), **Transformer Thị giác (ViT — Vision Transformer)**, Swin Transformer.
* **Các bài toán thị giác cốt lõi:** Phân loại ảnh (*Image Classification*), phát hiện vật thể (*Object Detection*: YOLO, DETR), phân đoạn ngữ nghĩa & thực thể (*Semantic & Instance Segmentation*: Mask R-CNN, **SAM — Segment Anything**), nhận dạng ký tự & phân tích tài liệu (*OCR / Document Parsing*), Thị giác 3D (*NeRF*, **3D Gaussian Splatting**).
* **Học tự giám sát (SSL — Self-Supervised Learning) cho thị giác:** Học tương phản (*Contrastive Learning*: SimCLR, MoCo), Bộ tự mã hóa có che khuất (**MAE — Masked Autoencoders**), **DINOv2**, kiến trúc dự đoán nhúng chung (**JEPA — I-JEPA / V-JEPA**).
* **Mô hình Tạo sinh Sâu (Deep Generative Models — Đột phá tạo ảnh/video):**
  * Bộ tự mã hóa biến phân (**VAE — Variational Autoencoders**), Mạng đối kháng tạo sinh (*GAN* — nền tảng lịch sử), Luồng chuẩn hóa (*Normalizing Flows*), Sinh ảnh tự hồi quy (*Autoregressive Image Generation*).
  * **Mô hình Khuếch tán (Diffusion Models: DDPM, DDIM, Score-based SDEs)**, Khuếch tán trong không gian tiềm ẩn (*Latent Diffusion* / Stable Diffusion), **Transformer Khuếch tán (DiT — Diffusion Transformers)** và **Khớp dòng chảy (Flow Matching)** — tiêu chuẩn hiện đại nhất cho sinh ảnh và video độ trung thực cao.

### Nhánh B: Xử lý Ngôn ngữ Tự nhiên (NLP)
* **Phân tách từ/mã hiệu (*Natural Language Processing — Tokenization*):** Mã hóa cặp byte (**BPE — Byte-Pair Encoding**), WordPiece, SentencePiece, mô hình ngôn ngữ Unigram.
* **Biểu diễn ngữ nghĩa & Truy xuất thông tin (Retrieval):** Vector nhúng dày đặc (*Dense Embeddings*), so sánh Bộ mã hóa kép (*Bi-Encoder*) với Bộ mã hóa chéo (*Cross-Encoder*), Bộ xếp hạng lại (*Rerankers*), kết hợp tìm kiếm từ khóa BM25 với tìm kiếm ngữ nghĩa (*Hybrid Search*).
* **Các bài toán cốt lõi:** Gán nhãn chuỗi (*Sequence Labeling*), trích xuất thông tin (*Information Extraction*), tóm tắt văn bản (*Summarization*), dịch máy (*Machine Translation*), sinh đầu ra có cấu trúc (*Structured Output Generation*).
* *(Chuyển tiếp trực tiếp sang [Giai đoạn 4: Mô hình Ngôn ngữ Lớn, Suy luận & Tác tử AI](./04-llms-genai-and-agents.md)).*

### Nhánh C: AI Đa phương thức (Multimodal AI)
* **Liên kết không gian biểu diễn liên phương thức:** **CLIP**, SigLIP (căn chỉnh không gian nhúng giữa hình ảnh và văn bản).
* **Mô hình Thị giác–Ngôn ngữ (VLMs — Vision-Language Models):** Kiến trúc Bộ mã hóa thị giác (*Vision Encoder*) + Bộ chiếu (*Projector*) + LLM (LLaVA, Qwen-VL, và các mô hình đa phương thức bản địa kiểu Gemini/GPT-4o).
* **Âm thanh & Giọng nói (Audio & Speech):** Nhận dạng giọng nói tự động (**Whisper**), Tổng hợp giọng nói từ văn bản (*TTS* dùng Bộ giải mã âm thanh nơ-ron *Neural Audio Codecs* và *Flow-based TTS*), AI đàm thoại giọng nói thời gian thực (*Real-time Voice AI*).
* **Hiểu Video & Mô hình Thế giới (Video Understanding & World Models):** Mô hình hóa động lực học không–thời gian từ luồng video.

### Nhánh D: Học tăng cường sâu & Rô-bốt
* **Nền tảng lý thuyết (*Deep Reinforcement Learning & Robotics*):** Quá trình quyết định Markov (*MDP — Markov Decision Process*), Phương trình Bellman (*Bellman Equations*), Quy hoạch động (*Dynamic Programming*), Phương pháp Monte Carlo, Sai phân theo thời gian (*TD — Temporal Difference*), học giá trị hành động (*Q-Learning*).
* **Học tăng cường sâu:** Mạng Q sâu (**DQN** và gói cải tiến Rainbow), Đạo hàm chính sách (*Policy Gradients* — REINFORCE), Kiến trúc Diễn viên–Phê bình (**A2C/A3C**), **Tối ưu hóa Chính sách Gần kề (PPO — Proximal Policy Optimization)** (đặc biệt quan trọng cho RLHF), **SAC**, TD3.
* **Học tăng cường nâng cao:** Học tăng cường dựa trên mô hình (*Model-based RL*), **Học tăng cường ngoại tuyến (Offline RL)**, Học bắt chước (*Imitation Learning*), Học tăng cường ngược (*Inverse RL*), mô hình Thị giác–Ngôn ngữ–Hành động (**VLA — Vision-Language-Action**) cho Rô-bốt.
* **Giao điểm Học tăng cường × LLM:** Học tăng cường từ phản hồi con người (**RLHF**) và Học tăng cường với phần thưởng kiểm chứng được (**RLVR / GRPO**) để kiến tạo năng lực suy luận đa bước (*Reasoning*).

### Nhánh E: Học máy trên Đồ thị & AI cho Khoa học
* **Biểu diễn dữ liệu đồ thị (*Graph ML & AI for Science*):** Các bài toán cấp nút (*Node-level*), cấp cạnh/liên kết (*Link-level*) và cấp toàn đồ thị (*Graph-level*).
* **Kiến trúc Mạng Nơ-ron Đồ thị (GNNs — Graph Neural Networks):** GCN, GraphSAGE, GAT, Mạng truyền thông điệp (*MPNN — Message Passing Neural Networks*), Transformer Đồ thị (*Graph Transformers*).
* **Ứng dụng mũi nhọn:** Hệ thống gợi ý quy mô hàng tỷ cạnh, phát hiện gian lận mạng lưới tài chính, dự đoán cấu trúc protein & thiết kế thuốc (*học sâu hình học kiểu AlphaFold*), mô phỏng vật lý (*Mạng Nơ-ron Tích hợp Vật lý — Physics-Informed Neural Networks*).

---

## 4. Các Khóa học Hàng đầu cho Giai đoạn 3

| Khóa học | Trường / Nguồn | Trọng tâm | Học liệu tiếng Việt | Đường dẫn gốc |
| :--- | :--- | :--- | :--- | :--- |
| **Mạng Nơ-ron: Từ con số 0 đến Chuyên gia (*Neural Networks: Zero to Hero*)** | Andrej Karpathy | Tự lập trình bộ vi phân tự động (`micrograd`) cho đến GPT-2 bằng PyTorch từ con số 0 | [Hướng dẫn tự học](../course-guides/global/karpathy-zero-to-hero.md) | [github.com/karpathy/nn-zero-to-hero](https://github.com/karpathy/nn-zero-to-hero) |
| **Học sâu Thực chiến cho Lập trình viên (*Practical Deep Learning for Coders*)** | Fast.ai | Thực chiến theo tư duy từ trên xuống (*Top-Down*), xây dựng sản phẩm chạy được rất nhanh | — | [course.fast.ai](https://course.fast.ai/) |
| **6.S191: Nhập môn Học sâu (*Intro to Deep Learning*)** | MIT | Tổng quan ngắn gọn, sắc nét, cập nhật kiến trúc mới hàng năm | [Hướng dẫn tự học](../course-guides/mit/mit-6s191-intro-deep-learning.md) | [introtodeeplearning.com](https://introtodeeplearning.com/) |
| **11-785: Nhập môn Học sâu (*Intro to Deep Learning*)** | CMU | Cực kỳ bài bản với chuỗi bài tập tự xây dựng thư viện (MyTorch) từ gốc | [Hướng dẫn tự học](../course-guides/cmu/cmu-11785-intro-deep-learning.md) | [deeplearning.cs.cmu.edu](https://deeplearning.cs.cmu.edu/) |
| **CS231n: Học sâu cho Thị giác Máy tính (*Deep Learning for Computer Vision*)** | Stanford | Chuẩn vàng thế giới về CNN, ViT, Thị giác máy tính và Tạo sinh ảnh | [Hướng dẫn tự học](../course-guides/stanford/cs231n-computer-vision.md) | [cs231n.stanford.edu](https://cs231n.stanford.edu/) |
| **CS224n: Xử lý Ngôn ngữ Tự nhiên với Học sâu (*NLP with Deep Learning*)** | Stanford | Chuẩn vàng thế giới về NLP, Cơ chế Chú ý, Transformer & LLMs | [Hướng dẫn tự học](../course-guides/stanford/cs224n-nlp-deep-learning.md) | [web.stanford.edu/class/cs224n](https://web.stanford.edu/class/cs224n/) |
| **CS236: Mô hình Tạo sinh Sâu (*Deep Generative Models*)** | Stanford | Lý thuyết và nền tảng toán học đầy đủ về VAE, GAN, Flow và Khuếch tán | — | [cs236.stanford.edu](https://cs236.stanford.edu/) |
| **6.S184: Khớp dòng chảy & Mô hình Khuếch tán (*Flow Matching & Diffusion Models*)** | MIT | Chuyên sâu phương trình vi phân ngẫu nhiên (SDE), Khớp dòng chảy & Khuếch tán hiện đại | [Hướng dẫn tự học](../course-guides/mit/mit-6s184-flow-matching-diffusion.md) | [diffusion.csail.mit.edu](https://diffusion.csail.mit.edu/) |
| **6.S978: Mô hình Tạo sinh Sâu (*Deep Generative Models*)** | MIT (Kaiming He) | Góc nhìn tiên phong về tạo sinh sâu từ tác giả ResNet và MAE | — | [mit-6s978.github.io](https://mit-6s978.github.io/) |
| **CS285: Học tăng cường Sâu (*Deep Reinforcement Learning*)** | UC Berkeley (Sergey Levine) | Giáo trình Học tăng cường sâu toàn diện nhất thế giới | [Hướng dẫn tự học](../course-guides/global/berkeley-cs285-deep-rl.md) | [rail.eecs.berkeley.edu/deeprlcourse](http://rail.eecs.berkeley.edu/deeprlcourse/) |
| **CS224w: Học máy trên Đồ thị (*ML with Graphs*)** | Stanford (Jure Leskovec) | Chuẩn vàng học thuật về Mạng Nơ-ron Đồ thị (GNN) | — | [snap.stanford.edu/class/cs224w](http://snap.stanford.edu/class/cs224w/) |
| **11-777: Học máy Đa phương thức (*Multimodal Machine Learning*)** | CMU | Giáo trình toàn diện nhất thế giới về AI đa phương thức | [Hướng dẫn tự học](../course-guides/cmu/cmu-11777-multimodal-ml.md) | [cmu-multicomp-lab.github.io/mmml-course](https://cmu-multicomp-lab.github.io/mmml-course/) |

---

## 5. Dự án Cột mốc Bắt buộc

1. **Bộ vi phân tự động (Autograd Engine) & Mini-GPT từ con số 0:** Tự viết lại một động cơ vi phân tự động kiểu `micrograd`, sau đó cài đặt hoàn chỉnh kiến trúc Transformer chỉ Bộ giải mã (*Decoder-only*) tích hợp RoPE, RMSNorm, SwiGLU và bộ đệm KV Cache bằng PyTorch thuần, rồi huấn luyện sinh văn bản hoặc mã nguồn trên một tập dữ liệu vừa phải.
2. **Tái hiện một bài báo kinh điển (Paper Reimplementation):** Chọn ít nhất 1 trong các bài báo nền tảng dưới đây và tự cài đặt lại từ đầu trên PyTorch kèm bảng so sánh định lượng:
   * *ResNet* hoặc *Vision Transformer (ViT)* cho phân loại ảnh (Nhánh Thị giác Máy tính).
   * *DDPM* hoặc *Khớp dòng chảy (Flow Matching)* sinh ảnh trên bộ dữ liệu MNIST/CIFAR-10 (Nhánh Tạo sinh).
   * *PPO* giải các môi trường điều khiển chuẩn trong Gymnasium/MuJoCo (Nhánh Học tăng cường).
3. **Ứng dụng Đa phương thức (Multimodal) hoặc Thị giác Thực tế:** Tinh chỉnh (*fine-tune*) một mô hình Thị giác hoặc Mô hình Thị giác–Ngôn ngữ (VLM) cho bài toán thực tế — ví dụ trích xuất dữ liệu có cấu trúc từ hóa đơn/tài liệu tiếng Việt, hoặc xây dựng hệ thống tìm kiếm hình ảnh bằng truy vấn văn bản dùng CLIP/SigLIP.

---

## 6. Danh sách Tự kiểm tra Hoàn thành Giai đoạn 3

- [ ] Tự viết được vòng lặp huấn luyện (*training loop*) chuẩn bằng PyTorch mà không phụ thuộc hoàn toàn vào lớp bọc có sẵn; biết gỡ lỗi hàm mất mát ra `NaN`, triệt tiêu đạo hàm và tràn bộ nhớ GPU (OOM).
- [ ] Giải thích trôi chảy công thức Chú ý Tích vô hướng có Chia tỉ lệ (*Scaled Dot-Product Attention*), Chú ý Đa đầu (*Multi-Head Attention*), RoPE, LayerNorm/RMSNorm và nguyên nhân dẫn tới độ phức tạp $O(N^2)$ theo độ dài ngữ cảnh.
- [ ] Phân biệt rõ bản chất toán học và ưu/nhược điểm giữa VAE, GAN, Mô hình Khuếch tán (*Diffusion*) và Khớp dòng chảy (*Flow Matching*) (nếu theo hướng Tạo sinh/Thị giác) hoặc giữa MDP, phương pháp dựa trên giá trị (*Value-based*) và dựa trên chính sách (*Policy-based*) (nếu theo hướng Học tăng cường).
- [ ] Tái hiện thành công ít nhất 1 kiến trúc từ bài báo khoa học gốc trên PyTorch, ghi nhận đường cong huấn luyện và báo cáo kết quả thực nghiệm minh bạch.

---

## Nguồn bản gốc

- **Tài liệu gốc:**
  - [CS231n: Deep Learning for Computer Vision](https://cs231n.stanford.edu/) — *Đại học Stanford*
  - [CS224n: Natural Language Processing with Deep Learning](https://web.stanford.edu/class/cs224n/) — *Đại học Stanford*
  - [6.S191: Introduction to Deep Learning](https://introtodeeplearning.com/) — *Viện Công nghệ Massachusetts (MIT)*
  - [11-785: Introduction to Deep Learning](https://deeplearning.cs.cmu.edu/) — *Đại học Carnegie Mellon (CMU)*
  - [Neural Networks: Zero to Hero](https://github.com/karpathy/nn-zero-to-hero) — *Andrej Karpathy*
- **Loại nguồn:** Giáo trình khóa học đại học chính thức & khóa học mở công khai
- **Giấy phép & Bản quyền:** Các khóa học đại học giữ bản quyền theo quy định công khai của từng trường (Stanford, MIT, CMU, UC Berkeley); kho mã `nn-zero-to-hero` phát hành theo giấy phép MIT License. Tài liệu lộ trình này được tổng hợp, biên soạn và Việt hóa có trích dẫn đầy đủ nguồn chính thức.
- **Lưu ý chuyển ngữ:** Trang học liệu này được biên soạn và Việt hóa phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; vui lòng truy cập các đường dẫn gốc để theo dõi bài giảng, bài tập và bản cập nhật mới nhất từ nhà trường và tác giả.
