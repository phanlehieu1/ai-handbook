---
title: "MIT 6.S184: Mô hình Khớp dòng chảy & Khuếch tán (Flow Matching & Diffusion)"
shortTitle: "MIT 6.S184: Khớp dòng chảy"
description: "Giáo trình tiên phong của MIT CSAIL xây dựng khung toán học thống nhất giữa Khớp dòng chảy (Flow Matching — ODE) và Mô hình khuếch tán (Diffusion — SDE) — từ đường dẫn xác suất, hàm điểm số, Classifier-Free Guidance đến tự cài đặt mô hình tạo sinh bằng PyTorch."
category: "course-guide"
institution: "MIT"
courseCode: "6.S184"
level: "frontier"
estimatedHours: 55
order: 5
tags: ["Flow Matching", "Diffusion Models", "SDE", "Generative AI", "PyTorch"]
prerequisites:
  - "Thành thạo Giải tích nhiều biến, Phương trình vi phân cơ bản và Xác suất liên tục (phân phối Gaussian đa biến)"
  - "Vững kiến trúc Học sâu hiện đại (U-Net, Transformer/DiT) và lập trình PyTorch"
  - "Hoàn thành Giai đoạn 3 (Học sâu) hoặc nắm chắc MIT 18.065 và MIT 6.S191"
lastVerified: "2026-12-05"
sources:
  - title: "MIT 6.S184: Generative AI with Stochastic Differential Equations (Flow Matching & Diffusion Models)"
    organization: "MIT CSAIL — Peter Holderrieth & Ezra Erives"
    url: "https://diffusion.csail.mit.edu/"
    type: "official-course"
    license: "Tài liệu khóa học công khai của MIT CSAIL 6.S184 (biên soạn & Việt hóa có trích dẫn nguồn)"
  - title: "An Introduction to Flow Matching and Diffusion Models (Official Lecture Notes — arXiv:2506.02070)"
    organization: "Peter Holderrieth & Ezra Erives — MIT CSAIL"
    url: "https://arxiv.org/abs/2506.02070"
    type: "open-textbook"
    license: "Tài liệu giáo trình học thuật công khai trên arXiv (trích dẫn nguồn chính thức)"
---

# MIT 6.S184: Mô hình Khớp dòng chảy & Khuếch tán (Flow Matching & Diffusion)

## 1. Tổng quan & Giá trị cốt lõi của khóa học

**MIT 6.S184: Trí tuệ Nhân tạo Tạo sinh với Phương trình Vi phân Ngẫu nhiên (Generative AI with Stochastic Differential Equations — Flow Matching & Diffusion Models)** do **Peter Holderrieth** và **Ezra Erives** biên soạn tại **MIT CSAIL** là tài liệu giảng dạy mạch lạc và hiện đại nhất hiện nay về nền tảng toán học đằng sau các hệ thống sinh ảnh, video và cấu trúc phân tử tiên tiến nhất (như Stable Diffusion 3, Flux, Movie Gen và thiết kế protein sinh học). Thay vì trình bày **Mô hình Khuếch tán (Diffusion Models)** qua hàng chục công thức biến phân rời rạc khó nhớ, khóa học thiết lập một **khung toán học liên tục thống nhất** giữa **Khớp dòng chảy (Flow Matching — ODE)** và **Khuếch tán dựa trên điểm số (Score-based Diffusion — SDE)**.

* **Đối tượng phù hợp:** Nhà nghiên cứu AI, kỹ sư Generative AI (Ảnh/Video/Âm thanh/Khoa học) và người học đã vững Học sâu muốn hiểu thấu đáo từng định lý toán học đằng sau việc biến nhiễu trắng thành dữ liệu phức tạp.
* **Thời lượng ước tính:** ~55 giờ (video bài giảng, giáo trình Lecture Notes ~70 trang cực kỳ chuẩn mực và 3 bài Lab PyTorch cài đặt từ đầu).
* **Vị trí trong lộ trình học:** Học phần mũi nhọn thuộc [Giai đoạn 4: LLMs, AI Tạo sinh & Tác tử](../../roadmap/04-llms-genai-and-agents.md) và [Giai đoạn 3: Học sâu & Các chuyên ngành](../../roadmap/03-deep-learning-and-specializations.md), nằm trong [Danh mục Khóa học AI của MIT](../../courses/mit-ai-courses.md).
* **Lợi thế vượt trội của giáo trình 6.S184:** Chứng minh trực tiếp vì sao cực tiểu hóa mất mát có điều kiện đơn giản ($\mathcal{L}_{\text{CFM}}$) lại cho **đúng cùng một gradient** với bài toán khớp trường vận tốc biên phức tạp — mở khóa trực giác sâu sắc cho mọi bài báo Diffusion/Flow hiện đại.

---

## 2. Đề cương chi tiết đã Việt hóa

Nội dung khóa học và bộ giáo trình Lecture Notes chính thức của MIT 6.S184 được cấu trúc chặt chẽ thành **5 học phần cốt lõi**:

| Học phần | Chủ đề chính | Kiến thức toán học & Kỹ nghệ trọng tâm |
| :--- | :--- | :--- |
| **Học phần 1** | Mô hình Tạo sinh, Dòng chảy (Flows) & SDE | Sinh mẫu dưới dạng biến đổi phân phối $p_{\text{init}} \to p_{\text{data}}$; Phương trình vi phân thường (**ODE**), trường vector $u_t(x)$, Chuyển động Brown $W_t$ và Phương trình vi phân ngẫu nhiên (**SDE**). |
| **Học phần 2** | Đường dẫn Xác suất (Probability Paths) | Xây dựng đường dẫn xác suất điều kiện $p_t(x \mid z)$ và biên $p_t(x)$; đường dẫn **Gaussian** (gồm lịch nhiễu CondOT và VP-SDE); Phương trình liên tục (Continuity Equation) & Phương trình Fokker–Planck. |
| **Học phần 3** | Huấn luyện Khớp dòng chảy & Khớp điểm số | **Thủ thuật biên hóa (Marginalization Trick)**, hàm mất mát **Khớp dòng chảy có điều kiện (CFM)**, **Khớp điểm số khử nhiễu (DSM)** và đẳng thức chuyển đổi trực tiếp giữa trường vận tốc $u_t$ và hàm điểm số $\nabla_x \log p_t(x)$. |
| **Học phần 4** | Sinh mẫu có Điều kiện & Bộ giải Số | Định lý Bayes cho trường điểm số có điều kiện, **Hướng dẫn không dùng bộ phân loại (Classifier-Free Guidance — CFG)**, phương pháp tích phân số Euler, Heun và Euler–Maruyama. |
| **Học phần 5** | Kiến trúc Tạo sinh Quy mô lớn & Ứng dụng | Xây dựng mạng dự đoán vận tốc bằng **U-Net** và **Diffusion Transformer (DiT)**, huấn luyện trong Không gian tiềm ẩn (Latent Diffusion với VAE), sinh ảnh/video (SD3, Movie Gen) và mô hình khoa học. |

---

## 3. Bản đồ kiến thức & Công thức toán học trọng tâm

Sơ đồ dưới đây minh họa cách khung lý thuyết của MIT 6.S184 hợp nhất hai nhánh Khớp dòng chảy (Flow Matching — ODE) và Khuếch tán (Diffusion — SDE) trong cùng một quy trình huấn luyện và suy luận:

```mermaid
flowchart LR
    N["Nhiễu nguồn X_0 ~ N(0, I)"] --> P["Đường dẫn Xác suất Điều kiện p_t(x | z)"]
    D["Mẫu dữ liệu thực z ~ p_data"] --> P
    P --> T1["Huấn luyện Khớp dòng chảy - Học trường vận tốc u_t(x)"]
    P --> T2["Huấn luyện Khớp điểm số - Học hàm điểm số grad log p_t(x)"]
    T1 --> S["Áp dụng CFG & Tích phân số - ODE Euler / Heun hoặc SDE Euler-Maruyama"]
    T2 --> S
    S --> O["Mẫu dữ liệu mới sinh X_1 ~ p_data"]
```

### 3.1. Động lực học Flow (ODE) và Diffusion (SDE)

Một **Mô hình Dòng chảy (Flow Model)** dịch chuyển mẫu nhiễu $X_0 \sim p_{\text{init}}$ thành mẫu dữ liệu $X_1 \sim p_{\text{data}}$ theo phương trình vi phân thường (ODE), còn **Mô hình Khuếch tán (Diffusion Model)** bổ sung nhiễu chuyển động Brown $dW_t$:

$$\frac{d}{dt} X_t = u_t(X_t), \qquad dX_t = u_t(X_t)\,dt + \sigma_t\,dW_t, \qquad t \in [0, 1]$$

Quá trình tiến hóa mật độ xác suất $p_t(x)$ dọc theo ODE được chi phối bởi **Phương trình Liên tục (Continuity Equation)**: $\partial_t p_t(x) + \nabla \cdot \left(p_t(x) u_t(x)\right) = 0$.

### 3.2. Đường dẫn Xác suất Gaussian & CondOT

Đường dẫn điều kiện tổng quát nội suy giữa nhiễu Gaussian $\epsilon \sim \mathcal{N}(0, I)$ và điểm dữ liệu thực $z \sim p_{\text{data}}$ theo hai lịch trình trơn $\alpha_t, \beta_t$ (với $\alpha_0 = 0, \alpha_1 = 1, \beta_0 = 1, \beta_1 = 0$):

$$p_t(x \mid z) = \mathcal{N}\!\left(x;\; \alpha_t z,\; \beta_t^2 I\right), \qquad X_t = \alpha_t z + \beta_t \epsilon$$

Trong trường hợp nội suy tuyến tính **CondOT** ($\alpha_t = t$, $\beta_t = 1 - t$ — chuẩn mực của Rectified Flow / SD3), trường vận tốc mục tiêu có dạng cực kỳ gọn đẹp với quỹ đạo thẳng:

$$X_t = t z + (1 - t)\epsilon \;\Longrightarrow\; u_t^{\text{target}}(X_t \mid z) = \frac{d X_t}{dt} = z - \epsilon$$

### 3.3. Hàm mất mát Khớp dòng chảy có điều kiện (CFM) & Cầu nối Score

Vì trường vận tốc biên $u_t(x)$ không thể tính đóng trực tiếp, định lý trung tâm của MIT 6.S184 chứng minh gradient của **hàm mất mát Khớp dòng chảy có điều kiện ($\mathcal{L}_{\text{CFM}}$)** trùng khít với gradient của Khớp dòng chảy biên ($\nabla_\theta \mathcal{L}_{\text{CFM}}(\theta) = \nabla_\theta \mathcal{L}_{\text{FM}}(\theta)$):

$$\mathcal{L}_{\text{CFM}}(\theta) = \mathbb{E}_{t \sim \mathcal{U}[0,1],\, z \sim p_{\text{data}},\, x \sim p_t(\cdot \mid z)}\!\left[\left\| u_t^\theta(x) - u_t^{\text{target}}(x \mid z) \right\|^2\right]$$

Đồng thời, với mọi đường dẫn Gaussian, trường vận tốc ODE và **Hàm điểm số (Score Function)** $\nabla_x \log p_t(x)$ chuyển đổi tuyến tính cho nhau, cho phép chuyển ODE thành SDE sinh mẫu có cùng mật độ biên $p_t$:

$$u_t^{\text{SDE}}(x) = u_t(x) + \frac{\sigma_t^2}{2}\nabla_x \log p_t(x)$$

### 3.4. Hướng dẫn không dùng Bộ phân loại (CFG)

Khi huấn luyện mô hình có điều kiện theo nhãn hoặc mô tả văn bản $y$ (ngẫu nhiên ẩn $y \leftarrow \varnothing$ khoảng 10–15% số bước), quá trình lấy mẫu khuếch đại độ bám sát điều kiện bằng tổ hợp tuyến tính với trọng số hướng dẫn $w > 1$:

$$\tilde{u}_t^\theta(x \mid y) = (1 - w)\,u_t^\theta(x \mid \varnothing) + w\,u_t^\theta(x \mid y)$$

---

## 4. Đoạn mã minh họa thực hành (Python / PyTorch)

Đoạn mã PyTorch tự chạy dưới đây cài đặt trọn vẹn thuật toán **Khớp dòng chảy có điều kiện (Conditional Flow Matching — CondOT)** của MIT 6.S184: huấn luyện mạng trường vận tốc $u_\theta(x_t, t)$ trên phân phối 2D hai cụm và lấy mẫu ngược từ nhiễu chuẩn bằng bộ giải **Euler ODE**.

```python
import torch
import torch.nn as nn


class VelocityMLP(nn.Module):
    """Mạng nơ-ron dự đoán trường vận tốc u_theta(x_t, t) cho Khớp dòng chảy."""

    def __init__(self, dim: int = 2, hidden: int = 128):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(dim + 1, hidden),
            nn.SiLU(),
            nn.Linear(hidden, hidden),
            nn.SiLU(),
            nn.Linear(hidden, dim),
        )

    def forward(self, x: torch.Tensor, t: torch.Tensor) -> torch.Tensor:
        return self.net(torch.cat([x, t], dim=-1))


def sample_target_data(batch_size: int) -> torch.Tensor:
    """Tạo phân phối mục tiêu 2D gồm hai cụm Gaussian tại (-2, 0) và (+2, 0)."""
    centers = torch.where(torch.rand(batch_size, 1) > 0.5, 2.0, -2.0)
    return torch.cat([centers, torch.zeros_like(centers)], dim=-1) + 0.25 * torch.randn(batch_size, 2)


def train_conditional_flow_matching(steps: int = 600, batch_size: int = 256) -> VelocityMLP:
    model = VelocityMLP(dim=2, hidden=128)
    optimizer = torch.optim.AdamW(model.parameters(), lr=3e-3)
    for step in range(1, steps + 1):
        z = sample_target_data(batch_size)               # Dữ liệu thực tại t = 1
        eps = torch.randn_like(z)                        # Nhiễu nguồn N(0, I) tại t = 0
        t = torch.rand(batch_size, 1)                    # Thời gian t ~ Uniform[0, 1]
        x_t = t * z + (1.0 - t) * eps                    # Đường dẫn CondOT tuyến tính
        u_target = z - eps                               # Trường vận tốc điều kiện mục tiêu

        loss = ((model(x_t, t) - u_target) ** 2).mean()  # Hàm mất mát Khớp dòng chảy có điều kiện (CFM)
        optimizer.zero_grad()
        loss.backward()
        optimizer.step()
        if step % 200 == 0:
            print(f"Bước {step:3d} | Mất mát CFM: {loss.item():.4f}")
    return model


@torch.no_grad()
def sample_euler_ode(model: VelocityMLP, n_samples: int = 512, n_steps: int = 50) -> torch.Tensor:
    """Tích phân ODE dX_t/dt = u_theta(X_t, t) từ t = 0 đến t = 1 bằng phương pháp Euler."""
    x = torch.randn(n_samples, 2)
    dt = 1.0 / n_steps
    for i in range(n_steps):
        t = torch.full((n_samples, 1), i * dt)
        x = x + dt * model(x, t)
    return x


if __name__ == "__main__":
    torch.manual_seed(7)
    velocity_net = train_conditional_flow_matching()
    generated = sample_euler_ode(velocity_net)
    left_mean = generated[generated[:, 0] < 0].mean(dim=0)
    right_mean = generated[generated[:, 0] >= 0].mean(dim=0)
    print(f"Tâm cụm trái sinh ra : {left_mean.tolist()} (kỳ vọng ~ [-2, 0])")
    print(f"Tâm cụm phải sinh ra : {right_mean.tolist()} (kỳ vọng ~ [+2, 0])")
```

---

## 5. Chiến lược tự học & Hướng dẫn làm Bài tập / Labs

* **Lộ trình 5 tuần (~11 giờ/tuần):**
  * **Tuần 1 (Học phần 1 + Lab 1):** Đọc Chương 1–2 của Lecture Notes (`arXiv:2506.02070`), tự cài đặt bộ mô phỏng ODE Euler và SDE Euler–Maruyama để trực quan hóa quỹ đạo hạt từ nhiễu sang phân phối đa đỉnh.
  * **Tuần 2–3 (Học phần 2–3 + Lab 2):** Học kỹ chứng minh **Định lý Biên hóa (Marginalization Trick)** và tự viết cả hai hàm mất mát CFM và Denoising Score Matching trên dữ liệu 2D để so sánh độ cong quỹ đạo giữa lịch nhiễu VP-SDE và CondOT.
  * **Tuần 4 (Học phần 4 + Lab 3):** Cài đặt U-Net nhận nhúng thời gian (Sinusoidal Time Embedding) cùng nhúng nhãn lớp, áp dụng **Classifier-Free Guidance (CFG)** để sinh ảnh chữ số MNIST có điều kiện.
  * **Tuần 5 (Học phần 5 & Mở rộng):** Đọc kỹ kiến trúc **Diffusion Transformer (DiT)**, Latent Diffusion và kết hợp kỹ thuật tăng tốc suy luận từ [MIT 6.5940: EfficientML](./mit-65940-efficient-ml.md).
* **Bẫy thường gặp cần tránh:**
  * *Nhầm quy ước chiều thời gian $t$:* Trong Khớp dòng chảy (Flow Matching) của MIT 6.S184, $t = 0$ là nhiễu và $t = 1$ là dữ liệu thực (tích phân thuận từ $0 \to 1$); ngược lại, nhiều bài báo DDPM cổ điển đặt $t = 0$ là dữ liệu và $t = T$ là nhiễu — luôn kiểm tra dấu của $dt$ trước khi gỡ lỗi.
  * *Đặt hệ số CFG $w$ quá lớn:* Tăng $w$ giúp mẫu sắc nét và bám sát câu lệnh hơn nhưng làm sụt giảm mạnh độ đa dạng và gây cháy bão hòa màu sắc ảnh sinh ra.
  * *Lấy mẫu với số bước quá ít bằng Euler bậc nhất:* Khi muốn giảm số bước xuống 10–20 bước, hãy chuyển sang bộ giải bậc hai (như **Heun / Midpoint**) hoặc huấn luyện chưng cất nhất quán (Consistency / Rectified Flow Reflow).

---

## 6. Danh sách tự kiểm tra năng lực

- [ ] Giải thích được sự khác biệt giữa mô hình hóa sinh mẫu bằng ODE xác định (Flow) và bằng SDE ngẫu nhiên (Diffusion).
- [ ] Chứng minh được tại sao cực tiểu hóa hàm mất mát Khớp dòng chảy có điều kiện ($\mathcal{L}_{\text{CFM}}$) hội tụ về đúng trường vận tốc biên $u_t(x)$.
- [ ] Viết được công thức đường dẫn xác suất điều kiện Gaussian $p_t(x \mid z)$ và rút ra được trường vận tốc mục tiêu $z - \epsilon$ cho trường hợp CondOT.
- [ ] Chuyển đổi được qua lại giữa dự đoán trường vận tốc $u_t(x)$, dự đoán nhiễu $\epsilon_\theta$ và dự đoán hàm điểm số $\nabla_x \log p_t(x)$.
- [ ] Cài đặt được trọn vẹn vòng huấn luyện Khớp dòng chảy (Flow Matching) và bộ giải tích phân ODE Euler/Heun bằng PyTorch.
- [ ] Áp dụng đúng cơ chế Classifier-Free Guidance (CFG) cả ở giai đoạn ẩn nhãn khi huấn luyện lẫn pha kết hợp vận tốc khi sinh mẫu.
- [ ] Phân tích được vai trò của VAE (Latent Space) và kiến trúc Diffusion Transformer (DiT) trong các mô hình tạo ảnh/video quy mô lớn hiện nay.

---

## Nguồn bản gốc

- **Tài liệu gốc:** [MIT 6.S184: Generative AI with Stochastic Differential Equations](https://diffusion.csail.mit.edu/) — *MIT CSAIL (Peter Holderrieth & Ezra Erives)*
- **Giáo trình bài giảng chính thức:** [An Introduction to Flow Matching and Diffusion Models (arXiv:2506.02070)](https://arxiv.org/abs/2506.02070) — *Peter Holderrieth & Ezra Erives, MIT CSAIL*
- **Loại nguồn:** Khóa học đại học chính thức công khai kèm giáo trình Lecture Notes PDF và bộ bài thực hành PyTorch
- **Giấy phép & Bản quyền:** Tài liệu khóa học và bài giảng học thuật công khai của MIT CSAIL 6.S184 (biên soạn & Việt hóa có trích dẫn nguồn chính thức).
- **Lưu ý chuyển ngữ:** Trang học liệu này được biên soạn và Việt hóa phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; vui lòng truy cập [diffusion.csail.mit.edu](https://diffusion.csail.mit.edu/) để tải giáo trình PDF gốc, theo dõi video bài giảng và bộ bài lab PyTorch cập nhật nhất.
