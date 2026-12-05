---
title: "CMU 11-785: Nhập môn Học sâu (Introduction to Deep Learning — MyTorch)"
shortTitle: "CMU 11-785: Nhập môn Học sâu"
description: "Hướng dẫn tự học khóa 11-785 trứ danh của GS. Bhiksha Raj (CMU LTI): kết hợp nền tảng toán mạng nơ-ron, tự xây dựng thư viện MyTorch bằng NumPy và thực chiến Kaggle về CNN, RNN/CTC và Attention."
category: "course-guide"
institution: "CMU"
courseCode: "11-785"
level: "intermediate"
estimatedHours: 85
order: 3
tags: ["Deep Learning", "MyTorch", "BatchNorm", "CTC Loss", "Speech Recognition", "CMU"]
prerequisites:
  - "Nắm vững kiến thức Học máy cơ bản (tương đương CMU 10-601), Đại số tuyến tính và Giải tích đa biến"
  - "Thành thạo Python, NumPy và biết sử dụng PyTorch cơ bản để huấn luyện trên GPU"
lastVerified: "2026-12-05"
sources:
  - title: "CMU 11-785 / 11-485 / 11-685: Introduction to Deep Learning"
    organization: "Bhiksha Raj, Language Technologies Institute, Carnegie Mellon University"
    url: "https://deeplearning.cs.cmu.edu/"
    type: "official-course"
    license: "Tài liệu khóa học đại học công khai (biên soạn & Việt hóa có trích dẫn nguồn chính thức)"
  - title: "Language Technologies Institute (LTI) Graduate Course Catalog"
    organization: "Carnegie Mellon University"
    url: "https://lti.cs.cmu.edu/"
    type: "official-course"
    license: "Thông tin học phần chính thức thuộc CMU School of Computer Science"
---

# CMU 11-785: Nhập môn Học sâu (Introduction to Deep Learning — MyTorch)

> **Đơn vị giảng dạy:** Viện Công nghệ Ngôn ngữ (Language Technologies Institute — LTI), Đại học Carnegie Mellon  
> **Giảng viên:** GS. Bhiksha Raj  
> **Vị trí trong lộ trình:** Trụ cột thực chiến của [Giai đoạn 3: Deep Learning & Chuyên ngành](../../roadmap/03-deep-learning-and-specializations.md), nối tiếp [CMU 10-601](./cmu-10601-intro-ml.md) trong [hệ thống khóa học AI CMU](../../courses/cmu-ai-courses.md)

---

## 1. Tổng quan & Giá trị cốt lõi của khóa học

**CMU 11-785** là một trong những khóa *Nhập môn Học sâu* có cường độ thực hành cao và toàn diện nhất thế giới. Dưới sự dẫn dắt của GS. Bhiksha Raj, khóa học không dừng ở cái nhìn bề mặt về các kiến trúc mạng nơ-ron mà kết hợp song hành hai đường ray huấn luyện khắt khe: **Part 1 (tự lập trình thư viện `MyTorch` bằng NumPy thuần)** để làm chủ hoàn toàn cơ chế toán học bên trong từng tầng mạng, và **Part 2 (các cuộc thi Kaggle quy mô lớn bằng PyTorch)** trên dữ liệu âm thanh, thị giác và ngôn ngữ thật.

* **Đối tượng phù hợp:** Người học đã nắm Học máy cốt lõi và muốn đạt trình độ kỹ sư Học sâu vững vàng cả về suy dẫn đạo hàm lẫn kỹ nghệ huấn luyện thực chiến (*Training Engineering*).
* **Kiến thức tiền đề:** Thành thạo giải tích ma trận, xác suất, Python/NumPy và hoàn thành nền tảng [Học máy Cốt lõi](../../roadmap/02-machine-learning-core.md).
* **Thời lượng tự học ước tính:** Khoảng **85 giờ** (10–14 tuần, đặc biệt cần thời gian cho chuỗi bài tập `MyTorch` và thiết kế thử nghiệm mô hình).
* **Điểm đặc sắc hiếm có:** Rất ít khóa học đại học giảng sâu đồng thời về **Nhận dạng tiếng nói tự động (ASR)**, hàm mất mát **CTC (*Connectionist Temporal Classification*)**, *Beam Search* trên chuỗi âm vị và kỹ thuật giải mã chuỗi – chuỗi (*Listen-Attend-Spell / Transformer*) như `11-785`.

---

## 2. Đề cương chi tiết đã Việt hóa

| Học phần | Tuần | Chủ đề trọng tâm (Song ngữ) | Bài tập song hành (`MyTorch` & Thực chiến) |
| :--- | :---: | :--- | :--- |
| **Phần 1** | 1–2 | Mạng nơ-ron đa tầng (*MLP*) & Định lý Xấp xỉ Phổ quát | **HW0:** Ôn tập NumPy & thiết lập môi trường GPU. |
| **Phần 2** | 3–4 | Lan truyền ngược, Tối ưu hóa (*SGD/Adam*) & *BatchNorm* | **HW1P1:** Tự viết `Linear`, kích hoạt, `BatchNorm1d`, `CrossEntropy` trong `MyTorch`. **HW1P2:** Phân loại âm vị (*Frame-level Phoneme Classification*). |
| **Phần 3** | 5–6 | Mạng Tích chập (*CNN*): *Conv1D/2D*, *ResNet*, *ConvNeXt* | **HW2P1:** Tự cài đặt `Conv1d`, `Conv2d`, `MaxPool/AvgPool`, `Upsample` bằng NumPy. **HW2P2:** Xác minh khuôn mặt (*Face Verification*) với *ArcFace / Center Loss*. |
| **Phần 4** | 7–8 | Mạng Hồi quy (*RNN*, *LSTM*, *GRU*) & *BPTT* | Cài đặt `RNNCell`, `GRUCell` và phân tích tiêu biến / bùng nổ gradient (*Vanishing/Exploding Gradients*). |
| **Phần 5** | 9–10 | Bài toán chuỗi không căn chỉnh & Hàm mất mát *CTC* | **HW3P1:** Tự viết thuật toán *CTC Forward–Backward* và *Beam Search Decoding*. **HW3P2:** Nhận dạng tiếng nói (*Utterance-to-Phoneme*) bằng *CNN + BiLSTM + CTC*. |
| **Phần 6** | 11–12 | Cơ chế Chú ý (*Attention*), *LAS* & *Transformer* | **HW4P1:** Tự viết *Scaled Dot-Product / Multi-Head Attention*. **HW4P2:** Hệ thống *End-to-End ASR* hoặc Mô hình Ngôn ngữ. |
| **Phần 7** | 13–14 | Mô hình Tạo sinh (*VAE*, *GAN*, *Diffusion*) & *Deep RL* | Khung xác suất *ELBO*, huấn luyện đối kháng và tổng kết dự án chuyên đề cuối kỳ. |

---

## 3. Bản đồ kiến thức & Công thức toán học trọng tâm

Cấu trúc đào tạo kép của `11-785` rèn luyện năng lực chuyển hóa mượt mà giữa **đạo hàm ma trận chính xác từng chữ số thập phân** (`MyTorch`) và **thử nghiệm khoa học có kiểm soát** (*Ablation Study* trên Kaggle).

```mermaid
flowchart LR
    T["Lý thuyết Bài giảng - Toán Mạng nơ-ron và Xử lý Chuỗi"] --> P1["Nhánh 1: MyTorch từ đầu - Lan truyền tiến và ngược bằng NumPy"]
    T --> P2["Nhánh 2: Thực chiến PyTorch - Dữ liệu Âm thanh và Ảnh lớn"]
    P1 --> C1["MLP và BatchNorm1d -> Conv1D/2D -> GRU và CTC -> Cơ chế chú ý"]
    P2 --> C2["Thử nghiệm đối chứng - SpecAugment, Lịch Cosine LR, Tìm kiếm chùm"]
    C1 --> M["Kỹ sư Học sâu Toàn diện - Vững Toán và Mạnh Thực chiến"]
    C2 --> M
```

### Ba công thức trọng tâm xuyên suốt `MyTorch`

1. **Lan truyền ngược qua tầng Tuyến tính (*Linear Layer*):** Với lô đầu vào $\mathbf{A} \in \mathbb{R}^{N \times C_{\text{in}}}$, trọng số $\mathbf{W} \in \mathbb{R}^{C_{\text{out}} \times C_{\text{in}}}$, độ lệch $\mathbf{b} \in \mathbb{R}^{C_{\text{out}}}$ và đầu ra $\mathbf{Z} = \mathbf{A}\mathbf{W}^\top + \mathbf{1}_N \mathbf{b}^\top$:
$$\frac{\partial \mathcal{L}}{\partial \mathbf{W}} = \left(\frac{\partial \mathcal{L}}{\partial \mathbf{Z}}\right)^\top \mathbf{A}, \qquad \frac{\partial \mathcal{L}}{\partial \mathbf{b}} = \left(\frac{\partial \mathcal{L}}{\partial \mathbf{Z}}\right)^\top \mathbf{1}_N, \qquad \frac{\partial \mathcal{L}}{\partial \mathbf{A}} = \frac{\partial \mathcal{L}}{\partial \mathbf{Z}} \mathbf{W}$$

2. **Chuẩn hóa theo Lô (*Batch Normalization 1D*):** Chuẩn hóa theo từng chiều đặc trưng trên lô kích thước $N$ nhằm ổn định phân phối kích hoạt nội bộ và tăng tốc hội tụ:
$$\mu_B = \frac{1}{N}\sum_{i=1}^{N} z_i, \qquad \sigma_B^2 = \frac{1}{N}\sum_{i=1}^{N} (z_i - \mu_B)^2, \qquad \hat{z}_i = \frac{z_i - \mu_B}{\sqrt{\sigma_B^2 + \epsilon}}, \qquad y_i = \gamma \hat{z}_i + \beta$$

3. **Hàm mất mát *CTC (Connectionist Temporal Classification)*:** Cho chuỗi đặc trưng âm thanh dài $T$ và chuỗi nhãn mục tiêu $\mathbf{y}$ (độ dài $L \le T$) không có nhãn căn chỉnh từng khung hình, CTC cộng xác suất mọi đường đi $\pi$ độ dài $T$ (gồm ký tự rỗng $\varnothing$ — *blank*) rút gọn về $\mathbf{y}$ qua ánh xạ gộp $\mathcal{B}$:
$$\mathcal{L}_{\text{CTC}}(\mathbf{x}, \mathbf{y}) = -\log \sum_{\pi \in \mathcal{B}^{-1}(\mathbf{y})} \prod_{t=1}^{T} p(\pi_t \mid \mathbf{x})$$
Tổng theo số mũ đường đi này được tính hiệu quả trong độ phức tạp $\mathcal{O}(T \cdot L)$ bằng thuật toán Quy hoạch động Tiến – Lùi (*Forward–Backward Algorithm*).

---

## 4. Đoạn mã minh họa thực hành (Python / NumPy)

Đoạn mã dưới đây cài đặt trực tiếp hai tầng cốt lõi của **HW1P1 (`MyTorch`)** gồm `Linear` và `BatchNorm1d` đầy đủ `forward` và `backward` bằng NumPy thuần.

```python
import numpy as np


class Linear:
    """Tầng tuyến tính kiểu MyTorch (CMU 11-785 HW1P1) bằng NumPy thuần."""

    def __init__(self, in_features: int, out_features: int):
        scale = np.sqrt(2.0 / in_features)  # Khởi tạo Kaiming He cho ReLU
        self.W = np.random.randn(out_features, in_features) * scale
        self.b = np.zeros((out_features, 1))
        self.dLdW = np.zeros_like(self.W)
        self.dLdb = np.zeros_like(self.b)
        self.A = None

    def forward(self, A: np.ndarray) -> np.ndarray:
        # A có kích thước (N, C_in); trả về Z kích thước (N, C_out)
        self.A = A
        return A @ self.W.T + self.b.T

    def backward(self, dLdZ: np.ndarray) -> np.ndarray:
        # Tính gradient theo tham số W, b và truyền gradient ngược về đầu vào A
        self.dLdW = dLdZ.T @ self.A
        self.dLdb = np.sum(dLdZ, axis=0, keepdims=True).T
        return dLdZ @ self.W


class BatchNorm1d:
    """Tầng BatchNorm1d kiểu MyTorch hỗ trợ đầy đủ chế độ train và eval."""

    def __init__(self, num_features: int, alpha: float = 0.9, eps: float = 1e-8):
        self.alpha = alpha
        self.eps = eps
        self.BW = np.ones((1, num_features))   # Tham số co giãn gamma
        self.Bb = np.zeros((1, num_features))  # Tham số dịch chuyển beta
        self.running_M = np.zeros((1, num_features))
        self.running_V = np.ones((1, num_features))

    def forward(self, Z: np.ndarray, eval_mode: bool = False) -> np.ndarray:
        self.Z = Z
        self.N = Z.shape[0]
        if eval_mode:
            NZ = (Z - self.running_M) / np.sqrt(self.running_V + self.eps)
            return self.BW * NZ + self.Bb

        self.M = np.mean(Z, axis=0, keepdims=True)
        self.V = np.var(Z, axis=0, keepdims=True)
        self.NZ = (Z - self.M) / np.sqrt(self.V + self.eps)
        # Cập nhật trung bình trượt cho pha suy luận (inference)
        self.running_M = self.alpha * self.running_M + (1.0 - self.alpha) * self.M
        self.running_V = self.alpha * self.running_V + (1.0 - self.alpha) * self.V
        return self.BW * self.NZ + self.Bb

    def backward(self, dLdBZ: np.ndarray) -> np.ndarray:
        # Đạo hàm theo gamma (BW) và beta (Bb)
        self.dLdBW = np.sum(dLdBZ * self.NZ, axis=0, keepdims=True)
        self.dLdBb = np.sum(dLdBZ, axis=0, keepdims=True)

        # Áp dụng quy tắc dây chuyền qua phép chuẩn hóa (M và V đều phụ thuộc Z)
        inv_std = 1.0 / np.sqrt(self.V + self.eps)
        dLdNZ = dLdBZ * self.BW
        dLdV = -0.5 * np.sum(dLdNZ * (self.Z - self.M) * (inv_std**3), axis=0, keepdims=True)
        dLdM = -np.sum(dLdNZ * inv_std, axis=0, keepdims=True) - (2.0 / self.N) * dLdV * np.sum(
            self.Z - self.M, axis=0, keepdims=True
        )
        return dLdNZ * inv_std + (2.0 / self.N) * dLdV * (self.Z - self.M) + dLdM / self.N


if __name__ == "__main__":
    np.random.seed(7)
    x = np.random.randn(16, 8)
    fc = Linear(8, 4)
    bn = BatchNorm1d(4)
    out = bn.forward(fc.forward(x), eval_mode=False)
    grad_out = np.random.randn(*out.shape)  # Gradient giả lập từ tầng mất mát phía trên
    grad_x = fc.backward(bn.backward(grad_out))
    print("Kích thước đầu ra:", out.shape, "| Chuẩn gradient đầu vào:", round(float(np.linalg.norm(grad_x)), 4))
```

---

## 5. Chiến lược tự học & Hướng dẫn làm Bài tập / Labs

1. **Làm `MyTorch` trước khi mở PyTorch:** Khi tự học theo đề cương `11-785`, hãy dành 40% thời gian tự cài đặt `Linear`, `BatchNorm1d`, `Conv1d`, `GRUCell` và `CTC` bằng NumPy rồi đối chiếu sai số tuyệt đối (`np.allclose(..., atol=1e-6)`) với `torch.nn` tương ứng. Cách tự kiểm định này giúp thay thế hệ thống chấm điểm Autolab của CMU.
2. **Kỷ luật ghi nhật ký thực nghiệm (*Ablation Log*) cho Part 2:** Ở các bài toán tiếng nói và nhận diện khuôn mặt, không thay đổi đồng loạt 5 siêu tham số cùng lúc. Luôn bắt đầu bằng mô hình cơ sở (*Baseline*) gọn nhẹ để kiểm tra ống dữ liệu (*DataLoader*), sau đó mới bật lần lượt *SpecAugment*, *Mixed Precision (`torch.amp`)*, *Weight Decay*, *Cosine Annealing LR* và theo dõi bằng *Weights & Biases*.
3. **Bẫy thường gặp cần tránh:**
   * *Quên đạo hàm qua phương sai lô trong `BatchNorm1d`:* Rất nhiều người xem $\mu_B, \sigma_B^2$ như hằng số ở lượt ngược khiến gradient sai lệch hoàn toàn.
   * *Nhầm chỉ số ký tự rỗng (`blank=0`) trong CTC:* Sai lệch chỉ số giữa từ điển âm vị và bộ giải mã *Beam Search* dẫn đến tỷ lệ lỗi khoảng cách biên tập (*Levenshtein Distance*) tăng vọt dù loss giảm.
4. **Hướng phát triển tiếp theo:** Sau khi vững `11-785`, bạn có thể tiến thẳng lên nhánh hệ thống với [CMU 10-714: Deep Learning Systems](./cmu-10714-deep-learning-systems.md) hoặc nhánh ngôn ngữ – đa phương thức với [CMU 11-711: Advanced NLP](./cmu-11711-advanced-nlp.md) và [CMU 11-777: Multimodal ML](./cmu-11777-multimodal-ml.md).

---

## 6. Danh sách tự kiểm tra năng lực

- [ ] Tự cài đặt chính xác `forward` và `backward` của `Linear`, `ReLU/GELU`, `BatchNorm1d` và `CrossEntropyLoss` bằng NumPy khớp với `PyTorch` đến sai số $10^{-6}$.
- [ ] Cài đặt được tầng tích chập `Conv1d` / `Conv2d` kèm `stride`, `padding`, `dilation` và giải thích đúng vai trò của *Residual Connections*.
- [ ] Hiểu sâu và cài đặt được tế bào hồi quy `GRUCell` / `LSTMCell` cùng cơ chế cổng giúp giảm tiêu biến gradient theo thời gian.
- [ ] Giải thích và cài đặt thuật toán *CTC Forward–Backward* cùng *Greedy / Beam Search Decoding* cho bài toán nhận dạng tiếng nói.
- [ ] Thiết kế được quy trình huấn luyện PyTorch hoàn chỉnh: xử lý chuỗi độ dài biến thiên (`pack_padded_sequence`), *Mixed Precision*, *Gradient Clipping* và *Learning Rate Scheduler*.
- [ ] Biết xây dựng bảng *Ablation Study* khoa học để chẩn đoán vì sao một cải tiến kiến trúc giúp giảm lỗi kiểm định (*Validation Loss / Levenshtein Distance*).

---

## Nguồn bản gốc

- **Tài liệu gốc:** [CMU 11-785 / 11-485 / 11-685: Introduction to Deep Learning](https://deeplearning.cs.cmu.edu/) — *Bhiksha Raj, Language Technologies Institute, Carnegie Mellon University*
- **Thông tin học phần viện LTI:** [Language Technologies Institute (LTI) Graduate Course Catalog](https://lti.cs.cmu.edu/) — *Carnegie Mellon University*
- **Loại nguồn:** Khóa học đại học chính thức (*Official University Course*)
- **Giấy phép & Bản quyền:** Bài giảng video, slide, Bootcamp và tài liệu hướng dẫn được CMU LTI công bố công khai cho cộng đồng học thuật; tài liệu này được biên soạn và Việt hóa có trích dẫn nguồn gốc.
- **Lưu ý chuyển ngữ:** Trang học liệu này được biên soạn và Việt hóa phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; vui lòng truy cập đường dẫn gốc để theo dõi bài giảng, bài tập `MyTorch` và bản cập nhật mới nhất từ nhà trường.
