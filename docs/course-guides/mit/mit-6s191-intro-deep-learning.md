---
title: "MIT 6.S191: Nhập môn Học sâu (Introduction to Deep Learning)"
shortTitle: "MIT 6.S191: Nhập môn Học sâu"
description: "Hướng dẫn tự học khóa nhập môn Học sâu cô đọng và cập nhật hàng năm của MIT — bao quát trực quan từ Mạng nơ-ron, Transformer, Thị giác Máy tính, Mô hình Tạo sinh, Học tăng cường đến Mô hình Ngôn ngữ Lớn kèm bài tập PyTorch."
category: "course-guide"
institution: "MIT"
courseCode: "6.S191"
level: "beginner"
estimatedHours: 35
order: 3
tags: ["Deep Learning", "PyTorch", "Transformer", "Generative AI", "MIT IAP"]
prerequisites:
  - "Thành thạo lập trình Python cơ bản và thao tác mảng đa chiều với NumPy"
  - "Nắm vững nền tảng Đại số tuyến tính (MIT 18.06) và Đạo hàm nhiều biến / Quy tắc dây chuyền"
lastVerified: "2026-12-05"
sources:
  - title: "MIT 6.S191: Introduction to Deep Learning"
    organization: "Massachusetts Institute of Technology — Alexander Amini & Ava Amini"
    url: "https://introtodeeplearning.com/"
    type: "official-course"
    license: "Tài liệu khóa học công khai của MIT 6.S191 (biên soạn & Việt hóa có trích dẫn nguồn)"
  - title: "Kho bài thực hành chính thức MIT 6.S191 (PyTorch & TensorFlow Labs)"
    organization: "MIT Deep Learning (GitHub)"
    url: "https://github.com/MITDeepLearning/introtodeeplearning"
    type: "documentation"
    license: "Mã nguồn mở học thuật MIT 6.S191 (xem điều khoản giấy phép tại kho lưu trữ gốc)"
---

# MIT 6.S191: Nhập môn Học sâu (Introduction to Deep Learning)

## 1. Tổng quan & Giá trị cốt lõi của khóa học

**MIT 6.S191: Nhập môn Học sâu (Introduction to Deep Learning)** do **Alexander Amini** và **Ava Amini** tổ chức định kỳ vào học kỳ mùa đông IAP (Independent Activities Period — tháng 1 hằng năm) là khóa học tổng quan về Học sâu **trực quan, hiện đại và cô đọng bậc nhất thế giới**. Điểm đặc biệt khiến 6.S191 vượt trội hơn các giáo trình cũ là toàn bộ slide, bài giảng video và bài lab PyTorch đều được làm mới mỗi năm để phản ánh đúng tiến bộ mới nhất về **Kiến trúc Transformer**, **Mô hình Ngôn ngữ Lớn (LLMs)**, **Suy luận (Reasoning)** và **An toàn AI**.

* **Đối tượng phù hợp:** Người mới bước từ lập trình Python hoặc Machine Learning cổ điển sang Deep Learning; kỹ sư phần mềm cần nắm toàn cảnh các họ kiến trúc Học sâu hiện đại chỉ trong 2–3 tuần.
* **Thời lượng ước tính:** ~35 giờ (10 bài giảng video súc tích kèm 3 bộ bài lab thực hành chuyên sâu trên Google Colab/PyTorch).
* **Vị trí trong lộ trình học:** Cửa ngõ lý tưởng bước vào [Giai đoạn 3: Học sâu & Các chuyên ngành](../../roadmap/03-deep-learning-and-specializations.md), thuộc nhóm cốt lõi của [Danh mục Khóa học AI của MIT](../../courses/mit-ai-courses.md) và tạo đà trực tiếp để lên [MIT 6.5940: Học sâu hiệu quả](./mit-65940-efficient-ml.md) hoặc [MIT 6.S184: Khớp dòng chảy & Khuếch tán](./mit-6s184-flow-matching-diffusion.md).
* **Giá trị thực chiến:** Mỗi buổi lý thuyết đều gắn chặt với một bài thực hành lập trình thực tế (tự sinh bản nhạc bằng mạng chuỗi, xây dựng mô hình phát hiện khuôn mặt có khử thiên kiến dữ liệu và tinh chỉnh mô hình ngôn ngữ lớn).

---

## 2. Đề cương chi tiết đã Việt hóa

Cấu trúc điển hình của phiên bản MIT 6.S191 hiện đại gồm các bài giảng cốt lõi, bài giảng chuyên đề tiên phong và 3 bài thực hành chính thức:

| Bài giảng / Thực hành | Chủ đề chính | Kiến thức trọng tâm & Sản phẩm đầu ra |
| :--- | :--- | :--- |
| **Bài 1** | Nhập môn Học sâu (Intro to Deep Learning) | Perceptron, hàm kích hoạt phi tuyến, mạng đa tầng (MLP), **Lan truyền ngược (Backpropagation)**, tối ưu hóa thích nghi (Adam) và điều chuẩn (Dropout, Early Stopping). |
| **Bài 2** | Mô hình hóa Chuỗi, Chú ý & Transformer | Hạn chế của mạng hồi quy (RNN/LSTM), **Cơ chế Tự chú ý (Self-Attention)**, chú ý đa đầu (Multi-Head Attention), mã hóa vị trí và kiến trúc **Transformer**. |
| **Bài 3** | Thị giác Máy tính Sâu (Deep Computer Vision) | Phép tích chập 2D, tầng gộp (Pooling), mạng CNN kinh điển, bài toán Phát hiện vật thể (Object Detection), Phân đoạn ngữ nghĩa và Vision Transformer (ViT). |
| **Bài 4** | Mô hình Tạo sinh Sâu (Deep Generative Modeling) | Học biểu diễn tiềm ẩn không giám sát, **Bộ mã hóa tự động biến phân (VAE)**, Mạng đối kháng tạo sinh (GAN), thủ thuật tái tham số hóa và giới thiệu Diffusion. |
| **Bài 5** | Học tăng cường Sâu (Deep Reinforcement Learning) | Quá trình quyết định Markov (MDP), Deep Q-Network (DQN), Policy Gradients (REINFORCE), Actor–Critic và PPO cho điều khiển & căn chỉnh mô hình. |
| **Bài 6** | Mô hình Ngôn ngữ Lớn (Large Language Models) | Tokenization, tiền huấn luyện dự đoán token tiếp theo, Quy luật mở rộng (Scaling Laws), tinh chỉnh chỉ dẫn (SFT), học tăng cường từ phản hồi người dùng (RLHF) và suy luận. |
| **Bài 7** | Học sâu An toàn & Đáng tin cậy | Khử thiên kiến dữ liệu (Debiasing), ước lượng độ bất định (Uncertainty Estimation), tấn công đối kháng (Adversarial Attacks) và kiểm soát ảo giác. |
| **Bài 8–10** | Chuyên đề Tiên phong & Diễn giả Khách mời | AI trong Sinh học phân tử / Thiết kế thuốc, Robotics đa phương thức, Tác tử AI và góc nhìn từ các phòng nghiên cứu hàng đầu. |
| **Bộ 3 Bài Lab** | Thực hành lập trình PyTorch chính thức | **Lab 1:** PyTorch & Sinh nhạc chuỗi; **Lab 2:** Nhận diện khuôn mặt CNN & Khử thiên kiến bằng DB-VAE; **Lab 3:** Tinh chỉnh LLM & Đánh giá an toàn. |

---

## 3. Bản đồ kiến thức & Công thức toán học trọng tâm

Sơ đồ dưới đây tổng hợp bức tranh toàn cảnh bốn trụ cột kiến trúc và mục tiêu huấn luyện xuyên suốt MIT 6.S191:

```mermaid
flowchart TD
    I["Dữ liệu đa dạng - Văn bản, Hình ảnh, Chuỗi thời gian, Trạng thái"] --> E["Khối trích xuất biểu diễn sâu"]
    E --> E1["Mạng tích chập CNN - Dữ liệu lưới & Hình ảnh"]
    E --> E2["Kiến trúc Transformer - Chuỗi & Ngôn ngữ tự nhiên"]
    E --> E3["Không gian tiềm ẩn VAE - Phân phối tạo sinh"]
    E1 --> L["Hàm mất mát & Lan truyền ngược"]
    E2 --> L
    E3 --> L
    L --> O["Tối ưu hóa AdamW, Dropout & Chống quá khớp"]
    O --> A["Ứng dụng - Thị giác, Sinh nội dung, LLMs & Học tăng cường"]
```

### 3.1. Lan truyền tiến & Lan truyền ngược

Tại tầng thứ $l$ với ma trận trọng số $W^{(l)}$, vector độ lệch $b^{(l)}$ và hàm kích hoạt phi tuyến $\sigma(\cdot)$, đầu ra và đạo hàm hàm mất mát $\mathcal{L}$ theo trọng số được tính bằng quy tắc dây chuyền (Chain Rule):

$$z^{(l)} = W^{(l)} a^{(l-1)} + b^{(l)}, \qquad a^{(l)} = \sigma\!\left(z^{(l)}\right)$$

$$\delta^{(l)} = \frac{\partial \mathcal{L}}{\partial z^{(l)}} = \left(\left(W^{(l+1)}\right)^T \delta^{(l+1)}\right) \odot \sigma'\!\left(z^{(l)}\right), \qquad \frac{\partial \mathcal{L}}{\partial W^{(l)}} = \delta^{(l)} \left(a^{(l-1)}\right)^T$$

### 3.2. Cơ chế Tự chú ý chuẩn hóa (Attention)

Thay vì xử lý tuần tự từng bước thời gian như RNN, Transformer tính trọng số chú ý song song giữa mọi cặp vị trí thông qua ba phép chiếu Truy vấn ($Q$), Khóa ($K$) và Giá trị ($V$):

$$\operatorname{Attention}(Q, K, V) = \operatorname{softmax}\!\left(\frac{Q K^T}{\sqrt{d_k}}\right) V$$

Hệ số chia $\sqrt{d_k}$ giữ phương sai của tích vô hướng ổn định, ngăn hàm $\operatorname{softmax}$ rơi vào vùng bão hòa có đạo hàm gần bằng $0$.

### 3.3. Hàm mục tiêu ELBO của VAE

Để huấn luyện mô hình tạo sinh biến ẩn liên tục $z$ mà không cần tính trực tiếp tích phân khó giải $p_\theta(x)$, VAE cực đại hóa **Bằng chứng Cận dưới (Evidence Lower Bound — ELBO)**:

$$\mathcal{L}_{\text{ELBO}}(\theta, \phi; x) = \mathbb{E}_{q_\phi(z \mid x)}[\log p_\theta(x \mid z)] - D_{\text{KL}}\!\left(q_\phi(z \mid x) \,\|\, p(z)\right)$$

Thành phần thứ nhất buộc bộ giải mã tái tạo ảnh trung thực; thành phần phân kỳ Kullback–Leibler ($D_{\text{KL}}$) ép phân phối biến ẩn gần chuẩn $\mathcal{N}(0, I)$, giúp lấy mẫu mượt mà (và được ứng dụng trực tiếp để phát hiện mẫu hiếm trong Lab 2 DB-VAE).

### 3.4. Hàm mất mát Cross-Entropy cho LLM

Mô hình ngôn ngữ lớn phân rã xác suất đồng thời của chuỗi token $(w_1, \dots, w_T)$ theo quy tắc chuỗi xác suất và cực tiểu hóa **Độ đo Cross-Entropy âm log hợp lý (Negative Log-Likelihood)**:

$$\mathcal{L}_{\text{LM}}(\theta) = -\frac{1}{T} \sum_{t=1}^{T} \log P_\theta\!\left(w_t \mid w_1, \dots, w_{t-1}\right)$$

---

## 4. Đoạn mã minh họa thực hành (PyTorch)

Đoạn mã PyTorch tự chạy dưới đây cài đặt hai hạt nhân cốt lõi của MIT 6.S191: khối **Tự chú ý nhân quả (Causal Self-Attention)** dùng trong Transformer/LLM và thủ thuật tái tham số hóa (**Reparameterization Trick**) kèm hàm mất mát **ELBO** của VAE.

```python
import math
import torch
import torch.nn as nn
import torch.nn.functional as F


class CausalSelfAttention(nn.Module):
    """Khối Tự chú ý đa đầu có mặt nạ nhân quả cho mô hình ngôn ngữ tự hồi quy."""

    def __init__(self, d_model: int, n_heads: int):
        super().__init__()
        assert d_model % n_heads == 0, "d_model phải chia hết cho số đầu chú ý n_heads"
        self.n_heads = n_heads
        self.d_head = d_model // n_heads
        self.qkv_proj = nn.Linear(d_model, 3 * d_model)
        self.out_proj = nn.Linear(d_model, d_model)

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        B, T, C = x.shape
        qkv = self.qkv_proj(x).view(B, T, 3, self.n_heads, self.d_head)
        q, k, v = qkv.unbind(dim=2)                       # Mỗi tensor: (B, T, H, d_head)
        q, k, v = q.transpose(1, 2), k.transpose(1, 2), v.transpose(1, 2)

        # Tính điểm chú ý đã chuẩn hóa bởi sqrt(d_head) và che các token tương lai
        scores = (q @ k.transpose(-2, -1)) / math.sqrt(self.d_head)
        causal_mask = torch.triu(torch.ones(T, T, device=x.device, dtype=torch.bool), diagonal=1)
        scores = scores.masked_fill(causal_mask, float("-inf"))
        weights = F.softmax(scores, dim=-1)

        out = (weights @ v).transpose(1, 2).contiguous().view(B, T, C)
        return self.out_proj(out)


def vae_reparameterize_and_loss(
    x: torch.Tensor, x_recon: torch.Tensor, mu: torch.Tensor, logvar: torch.Tensor, beta: float = 1.0
):
    """Thủ thuật tái tham số hóa z = mu + sigma * eps và hàm mất mát -ELBO cho VAE."""
    std = torch.exp(0.5 * logvar)
    z = mu + std * torch.randn_like(std)                  # Cho phép truyền gradient qua z
    recon_loss = F.mse_loss(x_recon, x, reduction="mean")
    kl_div = -0.5 * torch.mean(1.0 + logvar - mu.pow(2) - logvar.exp())
    return z, recon_loss + beta * kl_div


if __name__ == "__main__":
    torch.manual_seed(0)
    tokens = torch.randn(2, 16, 64)                       # Batch=2, Độ dài chuỗi=16, d_model=64
    attn = CausalSelfAttention(d_model=64, n_heads=4)
    y = attn(tokens)
    print("Kích thước đầu ra CausalSelfAttention:", tuple(y.shape))

    x_img = torch.rand(8, 784)
    z_sample, loss_vae = vae_reparameterize_and_loss(x_img, x_img * 0.9, torch.zeros(8, 16), torch.zeros(8, 16))
    print(f"Biến ẩn z: {tuple(z_sample.shape)} | Hàm mất mát VAE (-ELBO): {loss_vae.item():.4f}")
```

---

## 5. Chiến lược tự học & Hướng dẫn làm Bài tập / Labs

* **Lịch tự học khuyến nghị trong 3 tuần (~12 giờ/tuần):**
  * **Tuần 1 (Bài 1–2 + Lab 1):** Học kỹ Lan truyền ngược (Backpropagation), RNN và Transformer; hoàn thành Lab 1 trên PyTorch để thành thạo vòng lặp huấn luyện `zero_grad() -> backward() -> step()` và lấy mẫu chuỗi theo nhiệt độ (Temperature Sampling).
  * **Tuần 2 (Bài 3–4 + Lab 2):** Học CNN và VAE; tự tay cài đặt thuật toán **DB-VAE (Debiasing VAE)** trong Lab 2 để hiểu cách trọng số hóa lấy mẫu giảm thiên kiến trong bài toán nhận diện khuôn mặt.
  * **Tuần 3 (Bài 5–7 + Lab 3):** Khám phá Học tăng cường sâu, LLMs và An toàn AI; hoàn thiện Lab 3 về tinh chỉnh mô hình ngôn ngữ lớn kèm đánh giá chất lượng câu trả lời.
* **Bẫy thường gặp cần tránh:**
  * *Chỉ nhấn "Run All" trên Google Colab:* Bộ lab trên GitHub đặt sẵn các ô `# TODO` rất khoa học — hãy tự viết lại phần tính mất mát, mặt nạ chú ý và thủ thuật tái tham số hóa thay vì chép đáp án.
  * *Dừng lại ở mức bề mặt:* Vì 6.S191 là khóa IAP cấp tốc, nó giỏi tạo bản đồ tổng thể nhưng chưa đi sâu vào chi tiết hệ thống hay toán chứng minh. Ngay sau khóa này, bạn nên chọn chuyên sâu theo [Giai đoạn 4: LLMs, AI Tạo sinh & Tác tử](../../roadmap/04-llms-genai-and-agents.md), tối ưu suy luận ở [MIT 6.5940](./mit-65940-efficient-ml.md) hoặc nền tảng tạo sinh ở [MIT 6.S184](./mit-6s184-flow-matching-diffusion.md).

---

## 6. Danh sách tự kiểm tra năng lực

- [ ] Viết được vòng lặp huấn luyện PyTorch đầy đủ (lan truyền tiến, tính hàm mất mát, lan truyền ngược, cập nhật tối ưu hóa và đánh giá trên tập kiểm định).
- [ ] Giải thích được nguyên nhân triệt tiêu/bùng nổ gradient (Vanishing/Exploding Gradients) trong mạng sâu và cách ReLU, Residual Connections cùng chuẩn hóa khắc phục.
- [ ] Tự cài đặt được cơ chế Scaled Dot-Product Attention có mặt nạ nhân quả và giải thích vai trò của hệ số $\sqrt{d_k}$.
- [ ] Phân biệt được cấu trúc và thiên kiến quy nạp (Inductive Bias) giữa MLP, CNN và Transformer.
- [ ] Trình bày được ý nghĩa hai thành phần trong hàm mất mát ELBO của VAE và lý do cần thủ thuật tái tham số hóa.
- [ ] Mô tả được chuỗi huấn luyện một Mô hình Ngôn ngữ Lớn từ Tiền huấn luyện (Pre-training) đến Tinh chỉnh chỉ dẫn (SFT) và Căn chỉnh (RLHF).
- [ ] Hoàn thành trọn vẹn cả 3 bài Lab PyTorch chính thức trên kho GitHub của MIT 6.S191.

---

## Nguồn bản gốc

- **Tài liệu gốc:** [MIT 6.S191: Introduction to Deep Learning](https://introtodeeplearning.com/) — *Massachusetts Institute of Technology (Alexander Amini & Ava Amini)*
- **Kho mã nguồn thực hành:** [GitHub MITDeepLearning/introtodeeplearning](https://github.com/MITDeepLearning/introtodeeplearning) — *MIT Deep Learning*
- **Loại nguồn:** Khóa học đại học công khai hàng năm (MIT IAP) kèm bài tập lập trình PyTorch
- **Giấy phép & Bản quyền:** Tài liệu khóa học công khai của MIT 6.S191 (biên soạn & Việt hóa có trích dẫn nguồn chính thức; vui lòng xem giấy phép mã nguồn trong kho GitHub gốc).
- **Lưu ý chuyển ngữ:** Trang học liệu này được biên soạn và Việt hóa phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; vui lòng truy cập website và GitHub chính thức của MIT 6.S191 để cập nhật bài giảng phiên bản mới nhất từng năm.
