---
title: "Stanford CS231n: Học sâu cho Thị giác Máy tính (Deep Learning for Computer Vision)"
shortTitle: "CS231n: Thị giác máy tính"
description: "Cẩm nang tự học chuyên sâu Stanford CS231n — giáo trình chuẩn vàng về Lan truyền ngược, Mạng tích chập CNN, Vision Transformer (ViT), Phát hiện vật thể và Mô hình khuếch tán."
category: "course-guide"
institution: "Stanford"
courseCode: "CS231n"
level: "advanced"
estimatedHours: 75
order: 2
tags: ["Computer Vision", "Deep Learning", "CNN", "ViT", "Backpropagation", "Stanford"]
prerequisites:
  - "Lập trình Python thành thạo, sử dụng tốt NumPy và làm quen PyTorch"
  - "Đại số tuyến tính và giải tích nhiều biến (quy tắc dây chuyền, ma trận Jacobian)"
  - "Nền tảng học máy cơ bản (tương đương nửa đầu CS229 hoặc Giai đoạn 2)"
lastVerified: "2026-12-05"
sources:
  - title: "CS231n: Deep Learning for Computer Vision — Trang chủ Khóa học & Course Notes"
    organization: "Stanford University (Fei-Fei Li, Justin Johnson, Serena Yeung, Ehsan Adeli)"
    url: "https://cs231n.stanford.edu/"
    type: "official-course"
    license: "Tài liệu khóa học công khai của Đại học Stanford (biên soạn & Việt hóa có trích dẫn nguồn, không sao chép trái phép tài liệu có bản quyền)"
  - title: "Chuỗi bài giảng CS231n trên kênh Stanford Online"
    organization: "Stanford Online (YouTube)"
    url: "https://www.youtube.com/@StanfordOnline"
    type: "open-course"
    license: "Video bài giảng công khai của Stanford Online (sử dụng phục vụ tự học, có trích dẫn nguồn)"
---

# Stanford CS231n: Học sâu cho Thị giác Máy tính (Deep Learning for Computer Vision)

> **Thuộc hệ thống:** [Danh mục Khóa học AI của Đại học Stanford](../../courses/stanford-ai-courses.md) · **Giai đoạn đề xuất:** [Giai đoạn 3: Học sâu & Các hướng chuyên ngành](../../roadmap/03-deep-learning-and-specializations.md)

## 1. Tổng quan & Giá trị cốt lõi của khóa học

**CS231n: Học sâu cho Thị giác Máy tính (Deep Learning for Computer Vision)** do Giáo sư Fei-Fei Li khởi xướng cùng các giảng viên nổi tiếng như Justin Johnson, Serena Yeung, Ehsan Adeli (và Andrej Karpathy trong các khóa đầu tiên) được cộng đồng AI toàn cầu công nhận là **khóa học nhập môn Học sâu thực chiến hay nhất lịch sử**.

- **Đối tượng phù hợp:** Sinh viên và kỹ sư muốn hiểu thấu đáo từng phép tính tensor bên trong mạng nơ-ron sâu, không chỉ cho chuyên ngành Thị giác Máy tính (Computer Vision) mà còn làm bệ phóng cho AI Đa phương thức (Multimodal AI) và Mô hình tạo sinh hình ảnh/video.
- **Thời lượng tự học ước tính:** **75 giờ** (8–10 tuần, gồm xem bài giảng, đọc bộ *CS231n Course Notes* và hoàn thành 3 bộ bài tập lập trình lớn).
- **Giá trị cốt lõi:** CS231n nổi tiếng nhờ triết lý *hiểu sâu bằng cách tự cài đặt thủ công* — bạn sẽ tự viết lan truyền xuôi/ngược cho tầng tuyến tính, BatchNorm, Dropout, tầng tích chập CNN bằng NumPy thuần, trước khi chuyển sang PyTorch để xây dựng **Vision Transformer (ViT)**, mô hình học tự giám sát và mô hình tạo sinh ảnh.

---

## 2. Đề cương chi tiết đã Việt hóa

| Tuần | Học phần (Việt hóa & Thuật ngữ gốc) | Trọng tâm học thuật & Kiến thức đầu ra |
| :--- | :--- | :--- |
| **Tuần 1** | Nhập môn Thị giác Máy tính & Phân loại ảnh (Image Classification) | Khoảng cách ngữ nghĩa (Semantic Gap), $k$-NN, bộ phân loại tuyến tính, hàm mất mát SVM đa lớp, Softmax Cross-Entropy và điều chuẩn trọng số. |
| **Tuần 2** | Tối ưu hóa (Optimization) & Lan truyền ngược (Backpropagation) | Đồ thị tính toán (Computational Graphs), đạo hàm cục bộ vs. đạo hàm ngược dòng, SGD, Momentum, RMSProp, Adam/AdamW và mạng nơ-ron nhiều lớp. |
| **Tuần 3** | Mạng tích chập (CNNs) & Kiến trúc thị giác kinh điển | Tích chập 2D, trường tiếp nhận (Receptive Field), tầng gộp (Pooling), tiến hóa kiến trúc từ AlexNet, VGG, GoogLeNet đến ResNet (kết nối tắt) và ConvNeXt. |
| **Tuần 4** | Kỹ thuật huấn luyện mạng sâu (Training Neural Networks) | Hàm kích hoạt (ReLU, GELU), khởi tạo trọng số Kaiming/Xavier, Chuẩn hóa theo lô/lớp (BatchNorm, LayerNorm), Dropout, tăng cường dữ liệu và theo dõi quá trình học. |
| **Tuần 5** | Cơ chế chú ý & Vision Transformer (ViT) | Chia ảnh thành chuỗi mảnh (Patch Embedding), mã hóa vị trí 2D, Tự chú ý (Self-Attention) cho ảnh, so sánh thiên kiến quy nạp (Inductive Bias) giữa CNN và ViT. |
| **Tuần 6** | Hiểu Video & Kiến trúc không-thời gian (Video Understanding) | Mạng tích chập 3D, dòng quang học (Optical Flow), kiến trúc SlowFast và mở rộng Transformer cho dữ liệu chuỗi khung hình dài. |
| **Tuần 7** | Phát hiện vật thể & Phân đoạn ảnh (Detection & Segmentation) | Định vị hộp giới hạn, Faster R-CNN, YOLO, DETR (Transformer cho phát hiện vật thể); Phân đoạn ngữ nghĩa (U-Net), Phân đoạn thực thể (Mask R-CNN) và SAM. |
| **Tuần 8** | Học tự giám sát (Self-Supervised Learning) trong Thị giác | Học tương phản (Contrastive Learning: SimCLR, MoCo), tự chưng cất không nhãn (DINO/DINOv2) và Bộ tự mã hóa che khuất (Masked Autoencoders — MAE). |
| **Tuần 9** | Mô hình tạo sinh thị giác (Generative Models for Vision) | Tự mã hóa biến phân (VAE), Mạng đối nghịch tạo sinh (GAN), Mô hình Khuếch tán (Diffusion Models — DDPM, Latent Diffusion) và tạo ảnh theo văn bản. |
| **Tuần 10** | Thị giác 3D, Đa phương thức (Vision-Language) & Đồ án cuối khóa | Biểu diễn cảnh 3D (NeRF, 3D Gaussian Splatting), căn chỉnh ảnh–văn bản (CLIP), Mô hình Ngôn ngữ – Thị giác (VLM) và kiểm tra tính diễn giải (Saliency Maps). |

---

## 3. Bản đồ kiến thức & Công thức toán học trọng tâm

CS231n xây dựng một mạch tư duy xuyên suốt từ phép biến đổi điểm ảnh cục bộ (CNN) đến tương tác ngữ cảnh toàn cục (ViT) và nhận thức đa phương thức.

```mermaid
flowchart LR
    A["Ảnh đầu vào (H x W x C)"] --> B["Nhánh CNN - Tích chập cục bộ và ResNet"]
    A --> C["Nhánh ViT - Chia mảnh ảnh và Tự chú ý"]
    B --> D["Bản đồ đặc trưng đa tỷ lệ"]
    C --> D
    D --> E1["Phân loại và Phát hiện vật thể"]
    D --> E2["Phân đoạn ảnh và Hiểu video"]
    D --> E3["Học tự giám sát - MAE, DINO, CLIP"]
    E3 --> F["Thị giác tạo sinh - Khuếch tán và VLM"]
```

### Các công thức toán học cốt lõi

1. **Quy tắc tính kích thước không gian đầu ra của lớp Tích chập 2D (Conv2D):** Với chiều cao đầu vào $H$, đệm viền $P$, kích thước bộ lọc $K$ và bước nhảy $S$:

$$H_{\text{out}} = \left\lfloor \frac{H + 2P - K}{S} \right\rfloor + 1, \qquad W_{\text{out}} = \left\lfloor \frac{W + 2P - K}{S} \right\rfloor + 1$$

2. **Quy tắc dây chuyền tại một nút tính toán $z = f(x, y)$ trong Lan truyền ngược:** Mỗi nút nhận đạo hàm ngược dòng $\frac{\partial \mathcal{L}}{\partial z}$ và nhân với đạo hàm cục bộ để truyền về đầu vào:

$$\frac{\partial \mathcal{L}}{\partial x} = \frac{\partial \mathcal{L}}{\partial z} \cdot \frac{\partial z}{\partial x}, \qquad \frac{\partial \mathcal{L}}{\partial y} = \frac{\partial \mathcal{L}}{\partial z} \cdot \frac{\partial z}{\partial y}$$

3. **Chuẩn hóa theo lô (Batch Normalization):** Ổn định phân phối kích hoạt trong mỗi mini-batch $\mathcal{B}$ với hai tham số học được là tỷ lệ $\gamma$ và độ dịch $\beta$:

$$\hat{x}_i = \frac{x_i - \mu_{\mathcal{B}}}{\sqrt{\sigma_{\mathcal{B}}^2 + \epsilon}}, \qquad y_i = \gamma \hat{x}_i + \beta$$

4. **Chuyển đổi ảnh thành chuỗi token trong Vision Transformer (ViT):** Ảnh kích thước $H \times W \times C$ được chia thành $N = \frac{HW}{P^2}$ mảnh kích thước $P \times P$, chiếu tuyến tính qua ma trận $E$, ghép token `[CLS]` và cộng mã hóa vị trí $E_{\text{pos}}$:

$$z_0 = \left[x_{\text{cls}};\; x_p^1 E;\; x_p^2 E;\; \dots;\; x_p^N E\right] + E_{\text{pos}}, \qquad E \in \mathbb{R}^{(P^2 C) \times D}$$

---

## 4. Đoạn mã minh họa thực hành (Python / PyTorch)

Đoạn mã sau minh họa hai kỹ thuật trọng tâm của CS231n: (1) cài đặt **lớp ViT Patch Embedding bằng tầng tích chập Conv2D bước nhảy $P$** (cách làm tối ưu thực tế trong PyTorch) và (2) viết hàm **kiểm chứng đạo hàm số (Numerical Gradient Check)** dùng sai phân trung tâm — kỹ thuật gỡ lỗi lan truyền ngược kinh điển nhất của khóa học.

```python
import torch
import torch.nn as nn

class ViTPatchEmbedding(nn.Module):
    """Chuyển ảnh (B, C, H, W) thành chuỗi token mảnh (B, N + 1, D) cho Vision Transformer."""

    def __init__(self, img_size: int = 32, patch_size: int = 8, in_chans: int = 3, embed_dim: int = 64):
        super().__init__()
        assert img_size % patch_size == 0, "Kích thước ảnh phải chia hết cho patch_size."
        self.num_patches = (img_size // patch_size) ** 2
        # Dùng Conv2D với kernel_size = stride = patch_size tương đương chiếu tuyến tính từng mảnh không chồng lấp
        self.proj = nn.Conv2d(in_chans, embed_dim, kernel_size=patch_size, stride=patch_size)
        # Token [CLS] học được và mã hóa vị trí cho (N + 1) token
        self.cls_token = nn.Parameter(torch.randn(1, 1, embed_dim) * 0.02)
        self.pos_embed = nn.Parameter(torch.randn(1, self.num_patches + 1, embed_dim) * 0.02)

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        B = x.shape[0]
        # (B, C, H, W) -> (B, D, H/P, W/P) -> (B, N, D)
        patches = self.proj(x).flatten(2).transpose(1, 2)
        cls_tokens = self.cls_token.expand(B, -1, -1)
        tokens = torch.cat([cls_tokens, patches], dim=1)
        return tokens + self.pos_embed

def numerical_gradient_check(module: nn.Module, x: torch.Tensor, eps: float = 1e-5) -> float:
    """Kiểm chứng đạo hàm giải tích (autograd) bằng sai phân trung tâm theo tinh thần CS231n."""
    x_var = x.clone().detach().double().requires_grad_(True)
    module_d = module.double()
    out = module_d(x_var)
    loss = (out ** 2).mean()
    loss.backward()
    analytic_grad = x_var.grad.detach()

    # Tính đạo hàm số cho 5 phần tử ngẫu nhiên để kiểm tra nhanh độ chính xác
    max_rel_err = 0.0
    flat_x = x_var.detach().view(-1)
    flat_grad = analytic_grad.view(-1)
    for idx in [0, 7, 19, 42, 100]:
        orig = flat_x[idx].item()
        flat_x[idx] = orig + eps
        loss_pos = (module_d(flat_x.view_as(x_var)) ** 2).mean().item()
        flat_x[idx] = orig - eps
        loss_neg = (module_d(flat_x.view_as(x_var)) ** 2).mean().item()
        flat_x[idx] = orig

        num_grad = (loss_pos - loss_neg) / (2 * eps)
        ana_grad = flat_grad[idx].item()
        rel_err = abs(num_grad - ana_grad) / max(1e-8, abs(num_grad) + abs(ana_grad))
        max_rel_err = max(max_rel_err, rel_err)
    return max_rel_err

if __name__ == "__main__":
    torch.manual_seed(0)
    patch_embed = ViTPatchEmbedding(img_size=32, patch_size=8, in_chans=3, embed_dim=64)
    images = torch.randn(2, 3, 32, 32)
    tokens = patch_embed(images)
    err = numerical_gradient_check(patch_embed, images)
    print(f"Đầu vào ảnh: {tuple(images.shape)} -> Chuỗi token ViT: {tuple(tokens.shape)}")
    print(f"Sai số tương đối lớn nhất giữa đạo hàm số & autograd: {err:.2e} (Đạt chuẩn < 1e-6)")
```

---

## 5. Chiến lược tự học & Hướng dẫn làm Bài tập / Labs

- **Không bao giờ bỏ qua 3 bộ bài tập (Assignments) cốt lõi:**
  - *Assignment 1:* Tự viết `k-NN`, SVM tuyến tính, Softmax và mạng nơ-ron 2 lớp hoàn toàn bằng NumPy — rèn kỹ năng vector hóa không dùng vòng lặp `for`.
  - *Assignment 2:* Tự cài đặt lan truyền ngược cho BatchNorm, LayerNorm, Dropout và tầng Conv2D bằng NumPy, sau đó luyện huấn luyện mạng trên CIFAR-10 bằng PyTorch.
  - *Assignment 3:* Tự cài đặt chú thích ảnh dùng Transformer/ViT, học tự giám sát (SimCLR) và mô hình khuếch tán (Diffusion) cơ bản trên Colab GPU miễn phí.
- **Mẹo gỡ lỗi kinh điển từ giáo trình CS231n:** Trước khi huấn luyện trên toàn bộ dữ liệu, luôn chạy 3 bước kiểm tra: (1) xác nhận hàm mất mát khởi đầu ở bước 0 gần bằng $\ln(C)$ với $C$ lớp phân loại; (2) tắt điều chuẩn và thử **quá khớp có chủ đích (overfit)** trên đúng 20 ảnh mẫu cho đến khi mất mát về sát `0`; (3) kiểm tra tỷ lệ cập nhật trọng số $\|\Delta W\| / \|W\| \approx 10^{-3}$.
- **Bẫy thường gặp cần tránh:** Dùng `float32` khi kiểm tra đạo hàm số (dễ sai số làm tròn — luôn đổi sang `float64`), hoặc nhầm lẫn chế độ `train()` và `eval()` của BatchNorm và Dropout khi đánh giá mô hình. Sau khi vững CS231n, bạn có thể tiến tới [CS224n](./cs224n-nlp-deep-learning.md) hoặc đào sâu mô hình tạo sinh ở [Giai đoạn 4](../../roadmap/04-llms-genai-and-agents.md).

---

## 6. Danh sách tự kiểm tra năng lực

- [ ] Tự vẽ đồ thị tính toán và đạo hàm ngược bằng tay cho các cổng tính toán phức hợp (Sigmoid, Softmax Cross-Entropy, phép nhân ma trận).
- [ ] Giải thích chính xác sự khác biệt giữa BatchNorm, LayerNorm và GroupNorm ở cả hai pha huấn luyện (`train`) và suy luận (`eval`).
- [ ] Tính nhẩm được kích thước bản đồ đặc trưng, số tham số và kích thước trường tiếp nhận (Receptive Field) của một mạng CNN nhiều tầng.
- [ ] Cài đặt được mô-đun Lan truyền ngược cho tầng tuyến tính/tích chập và xác minh độ đúng bằng kiểm tra đạo hàm số (sai số tương đối $< 10^{-6}$).
- [ ] So sánh được thiên kiến quy nạp (tính bất biến dịch chuyển, cục bộ hóa) của CNN với cơ chế chú ý toàn cục của Vision Transformer (ViT).
- [ ] Phân biệt được cơ chế hoạt động của các họ bài toán thị giác: Phân loại ảnh, Phát hiện vật thể (Faster R-CNN / DETR) và Phân đoạn thực thể (Mask R-CNN / SAM).
- [ ] Trình bày được nguyên lý cốt lõi của ít nhất một phương pháp học tự giám sát thị giác (SimCLR, MAE hoặc DINO) và một mô hình tạo sinh ảnh (Diffusion Models).

---

## Nguồn bản gốc

- **Tài liệu gốc:** [CS231n: Deep Learning for Computer Vision](https://cs231n.stanford.edu/) — *Đại học Stanford (Fei-Fei Li, Justin Johnson, Serena Yeung, Ehsan Adeli)*
- **Video bài giảng chính thức:** [Stanford Online YouTube Channel](https://www.youtube.com/@StanfordOnline) — *Stanford Online*
- **Loại nguồn:** Khóa học đại học chính thức & Bộ ghi chú Course Notes công khai
- **Giấy phép & Bản quyền:** Bản quyền slide, ghi chú bài giảng và bài tập thuộc về Đại học Stanford và nhóm giảng viên CS231n. Trang học liệu này được biên soạn mới và Việt hóa có trích dẫn nguồn, không sao chép trái phép tài liệu có bản quyền.
- **Lưu ý chuyển ngữ:** Nội dung được biên soạn phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; người học vui lòng truy cập trang chủ chính thức của CS231n để lấy đề bài, notebook cập nhật và video mới nhất.
