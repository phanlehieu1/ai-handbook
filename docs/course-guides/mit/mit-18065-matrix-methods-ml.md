---
title: "MIT 18.065: Phương pháp Ma trận trong Phân tích Dữ liệu và Học máy"
shortTitle: "MIT 18.065: Ma trận trong ML"
description: "Cầu nối toán học kinh điển của GS. Gilbert Strang từ Đại số tuyến tính sang Khoa học dữ liệu, Xử lý tín hiệu và Học sâu: SVD, Định lý Eckart–Young, Toán tử Laplace đồ thị, Tối ưu hóa và cấu trúc ma trận trong Mạng nơ-ron."
category: "course-guide"
institution: "MIT"
courseCode: "18.065"
level: "intermediate"
estimatedHours: 65
order: 2
tags: ["Toán Ma trận", "SVD", "Tối ưu hóa", "Deep Learning Math", "MIT OCW"]
prerequisites:
  - "Hoàn thành MIT 18.06 hoặc nắm chắc Đại số tuyến tính (bốn không gian con, trị riêng, trực giao)"
  - "Giải tích nhiều biến (Gradient, quy tắc dây chuyền) và Xác suất – Thống kê cơ bản"
  - "Thành thạo Python/NumPy để tái hiện thuật toán ma trận từ mã Julia gốc"
lastVerified: "2026-12-05"
sources:
  - title: "MIT 18.065: Matrix Methods in Data Analysis, Signal Processing, and Machine Learning (Spring 2018)"
    organization: "Massachusetts Institute of Technology — Prof. Gilbert Strang"
    url: "https://ocw.mit.edu/courses/18-065-matrix-methods-in-data-analysis-signal-processing-and-machine-learning-spring-2018/"
    type: "official-course"
    license: "MIT OpenCourseWare — CC BY-NC-SA 4.0"
  - title: "Kho mã nguồn & Tài liệu bổ trợ MIT 18.065 (GitHub)"
    organization: "MIT Mathematics (mitmath)"
    url: "https://github.com/mitmath/18065"
    type: "documentation"
    license: "MIT OpenCourseWare — CC BY-NC-SA 4.0"
---

# MIT 18.065: Phương pháp Ma trận trong Phân tích Dữ liệu và Học máy

## 1. Tổng quan & Giá trị cốt lõi của khóa học

Nếu [MIT 18.06](./mit-1806-linear-algebra.md) là nền móng đại số tuyến tính cổ điển, thì **MIT 18.065: Phương pháp Ma trận trong Phân tích Dữ liệu, Xử lý Tín hiệu và Học máy (Matrix Methods in Data Analysis, Signal Processing, and Machine Learning)** chính là **nhịp cầu học thuật sắc bén nhất** đưa đại số tuyến tính thẳng vào trung tâm của AI hiện đại. Vẫn do Giáo sư **Gilbert Strang** biên soạn (kèm giáo trình *Linear Algebra and Learning from Data*), khóa học đặt lại mọi khái niệm ma trận theo lăng kính xử lý dữ liệu lớn và huấn luyện mạng sâu.

* **Đối tượng phù hợp:** Người học đã vững Đại số tuyến tính cơ bản muốn hiểu bản chất toán học đằng sau PCA, Hệ gợi ý, Học máy trên đồ thị, Nén ma trận (LoRA), Tối ưu hóa SGD và Mạng nơ-ron sâu.
* **Thời lượng ước tính:** ~65 giờ (36 bài giảng video trên MIT OCW kết hợp thực hành mã nguồn).
* **Vị trí trong lộ trình học:** Kết nối trực tiếp giữa [Giai đoạn 1: Nền tảng Toán học & Lập trình](../../roadmap/01-foundations-math-and-programming.md) và [Giai đoạn 2: Học máy Cốt lõi](../../roadmap/02-machine-learning-core.md), đồng thời là học phần trọng điểm trong [Danh mục Khóa học AI của MIT](../../courses/mit-ai-courses.md).
* **Điểm sáng khác biệt:** GS. Strang trình bày năm phép phân rã ma trận cốt lõi dưới dạng tổng các ma trận hạng một (Rank-One Matrices), giải thích vì sao SVD ngẫu nhiên (Randomized SVD) chạy được trên bảng dữ liệu hàng triệu chiều và vì sao mạng ReLU thực chất chia không gian thành các mảnh tuyến tính lồi.

---

## 2. Đề cương chi tiết đã Việt hóa

Nội dung MIT 18.065 được tổ chức thành **7 phần học thuật lớn** bao phủ từ Đại số tuyến tính tính toán đến Học sâu:

| Học phần | Chủ đề chính | Trọng tâm toán học & Ứng dụng trực tiếp vào AI |
| :--- | :--- | :--- |
| **Phần I (Bài 1–7)** | Góc nhìn Cột–Hàng & 5 Phép phân rã Ma trận | Nhân ma trận dạng tổng hạng một $AB = \sum a_k b_k^T$, phân rã $CR$, $LU$, $QR$, $S\Lambda S^{-1}$, $U\Sigma V^T$, Định lý **Eckart–Young** và chuẩn ma trận (Norms). |
| **Phần II (Bài 8–12)** | Tính toán Ma trận lớn & Ma trận Đồ thị | Thuật toán **Randomized SVD**, không gian Krylov, ma trận liên thuộc đồ thị và **Toán tử Laplace đồ thị (Graph Laplacian)** cho phân cụm phổ (Spectral Clustering). |
| **Phần III (Bài 13–17)** | Xấp xỉ Hạng thấp & Nén cảm biến | Hoàn thiện ma trận (Matrix Completion — bài toán hệ gợi ý), hồi quy điều chuẩn Ridge ($L_2$) so với LASSO ($L_1$) và khôi phục tín hiệu thưa (Compressed Sensing). |
| **Phần IV (Bài 18–21)** | Phép biến đổi Fourier & Tích chập | Ma trận tuần hoàn (Circulant Matrices), định lý tích chập (Convolution Theorem), Biến đổi Fourier nhanh (**FFT**) và liên hệ với tầng tích chập trong CNN. |
| **Phần V (Bài 22–26)** | Xác suất, Thống kê & Ma trận Hiệp phương sai | Phân phối chuẩn nhiều biến, **Phân tích Thành phần Chính (PCA)**, ước lượng bình phương tối thiểu có trọng số và **Bộ lọc Kalman (Kalman Filter)**. |
| **Phần VI (Bài 27–31)** | Tối ưu hóa cho Học máy | Hàm lồi, nhân tử Lagrange, **Gradient Descent**, **Stochastic Gradient Descent (SGD)**, gia tốc Nesterov/Momentum, ADMM và Quy hoạch tuyến tính. |
| **Phần VII (Bài 32–36)** | Cấu trúc Toán học của Học sâu | Hàm học xấp xỉ tuyến tính từng khúc của **ReLU**, giải tích ma trận cho **Lan truyền ngược (Backpropagation)**, kiến trúc CNN và bí ẩn khả năng tổng quát hóa. |

---

## 3. Bản đồ kiến thức & Công thức toán học trọng tâm

Sơ đồ dưới đây minh họa cách năm phép phân rã ma trận của GS. Strang lan tỏa thành ba nhánh ứng dụng cốt lõi trong AI và Khoa học Dữ liệu:

```mermaid
flowchart LR
    M["5 Phép phân rã Ma trận - CR, LU, QR, Eigen, SVD"] --> D["Phân tích Dữ liệu - Eckart-Young, PCA, LoRA"]
    M --> G["Đồ thị & Tín hiệu - Graph Laplacian, FFT, Tích chập"]
    M --> O["Tối ưu hóa & Học sâu - Số điều kiện, SGD, Lan truyền ngược"]
    D --> ML["Hệ gợi ý, Nén mô hình & Giảm chiều"]
    G --> ML2["Phân cụm Phổ, GNN & Thị giác Máy tính"]
    O --> DL["Huấn luyện Mạng nơ-ron sâu ổn định"]
```

### 3.1. Phân rã SVD & Định lý Eckart–Young–Mirsky

Với mọi ma trận $A = U \Sigma V^T \in \mathbb{R}^{m \times n}$ có hạng $r$, xấp xỉ hạng $k$ ($k < r$) tốt nhất theo cả chuẩn phổ (Spectral Norm) và chuẩn Frobenius đạt được bằng cách giữ lại đúng $k$ thành phần kỳ dị lớn nhất:

$$A_k = \arg\min_{\operatorname{rank}(B) \le k} \|A - B\|_F = \sum_{i=1}^{k} \sigma_i u_i v_i^T, \qquad \|A - A_k\|_F = \sqrt{\sum_{i=k+1}^{r} \sigma_i^2}$$

*Liên hệ AI hiện đại:* Đây là cơ sở lý thuyết trực tiếp của **PCA**, nén ảnh/ma trận trọng số và kỹ thuật tinh chỉnh hạng thấp **LoRA** ($\Delta W = B A$ với $r \ll d$) trên các Mô hình Ngôn ngữ Lớn.

### 3.2. Phân tích Thành phần Chính (PCA) & Hiệp phương sai

Cho ma trận dữ liệu đã căn giữa theo từng đặc trưng $X_c \in \mathbb{R}^{n \times d}$ (mỗi cột có trung bình bằng $0$). Khi phân rã $X_c = U \Sigma V^T$, ma trận hiệp phương sai mẫu $S$ được chéo hóa tức thì mà không cần tính trực tiếp tích $X_c^T X_c$:

$$S = \frac{1}{n - 1} X_c^T X_c = \frac{1}{n - 1} V \Sigma^2 V^T$$

Các cột đầu tiên của $V$ là những trục phương sai cực đại (Principal Components), cho phép chiếu dữ liệu nhiều chiều xuống không gian ít chiều với tổn thất thông tin nhỏ nhất.

### 3.3. Toán tử Laplace Đồ thị (Graph Laplacian)

Với một đồ thị vô hướng có ma trận trọng số kề $W$ và ma trận bậc đường chéo $D$ ($D_{ii} = \sum_j w_{ij}$), ma trận **Graph Laplacian** $L = D - W$ luôn đối xứng và nửa xác định dương:

$$L = D - W = A_{\text{inc}}^T W_e A_{\text{inc}}, \qquad x^T L x = \sum_{(i, j) \in E} w_{ij} (x_i - x_j)^2 \ge 0$$

Vector riêng ứng với trị riêng nhỏ thứ hai (Fiedler Vector) cung cấp nghiệm liên tục tối ưu cho bài toán cắt đồ thị (Graph Cut), là trái tim của Phân cụm phổ và Mạng nơ-ron đồ thị (GCN).

### 3.4. Hội tụ của Hạ gradient & Số điều kiện

Khi cực tiểu hóa hàm bậc hai lồi $f(x) = \frac{1}{2} x^T H x - c^T x$ với ma trận Hessian xác định dương $H$, bước lặp **Hạ gradient (Gradient Descent)** hội tụ khi và chỉ khi tốc độ học $\eta$ thỏa mãn:

$$x_{k+1} = x_k - \eta \nabla f(x_k), \qquad 0 < \eta < \frac{2}{\lambda_{\max}(H)}$$

Tốc độ hội tụ phụ thuộc mạnh vào **số điều kiện (Condition Number)** $\kappa(H) = \lambda_{\max}(H) / \lambda_{\min}(H)$: khi $\kappa$ quá lớn, quỹ đạo tối ưu bị dao động hình răng cưa — giải thích vì sao ta cần chuẩn hóa đặc trưng, **Momentum** hoặc **AdamW**.

---

## 4. Đoạn mã minh họa thực hành (Python / NumPy)

Đoạn mã dưới đây minh họa trực tiếp hai chủ điểm quan trọng nhất của MIT 18.065: (1) Xấp xỉ hạng thấp tối ưu theo Định lý Eckart–Young, và (2) Thuật toán **Randomized SVD** để phân rã nhanh ma trận lớn có cấu trúc hạng thấp.

```python
import numpy as np

rng = np.random.default_rng(42)

# Tạo ma trận dữ liệu lớn (400 x 300) có cấu trúc hạng thấp thực (k=5) cộng nhiễu Gaussian nhẹ
m, n, true_rank = 400, 300, 5
A_clean = rng.normal(size=(m, true_rank)) @ rng.normal(size=(true_rank, n))
A = A_clean + 0.05 * rng.normal(size=(m, n))

# 1. Xấp xỉ hạng k tối ưu bằng SVD đầy đủ (Định lý Eckart-Young)
U, s, Vt = np.linalg.svd(A, full_matrices=False)
k = 5
A_k = (U[:, :k] * s[:k]) @ Vt[:k, :]

frob_err_empirical = np.linalg.norm(A - A_k, ord="fro")
frob_err_theory = np.sqrt(np.sum(s[k:] ** 2))
energy_kept = np.sum(s[:k] ** 2) / np.sum(s ** 2)

print(f"Sai số Frobenius thực nghiệm : {frob_err_empirical:.6f}")
print(f"Sai số lý thuyết Eckart-Young: {frob_err_theory:.6f}")
print(f"Tỷ lệ năng lượng giữ lại (k={k}): {energy_kept * 100:.2f}%")

# 2. Thuật toán Randomized SVD (Phần II - MIT 18.065) giảm chi phí cho ma trận lớn
def randomized_svd(M: np.ndarray, rank: int, oversample: int = 10, n_iter: int = 2):
    # Bước A: Lấy mẫu ngẫu nhiên không gian cột bằng ma trận Gaussian Omega
    Omega = rng.normal(size=(M.shape[1], rank + oversample))
    Y = M @ Omega
    # Lặp lũy thừa (Power Iteration) giúp tách biệt rõ giá trị kỳ dị khỏi nhiễu
    for _ in range(n_iter):
        Y = M @ (M.T @ Y)
    Q, _ = np.linalg.qr(Y)               # Cơ sở trực chuẩn Q xấp xỉ C(M)
    # Bước B: Chiếu M xuống ma trận nhỏ B = Q^T M rồi chạy SVD trên B
    B = Q.T @ M
    Ub, sb, Vtb = np.linalg.svd(B, full_matrices=False)
    return Q @ Ub[:, :rank], sb[:rank], Vtb[:rank, :]

Ur, sr, Vtr = randomized_svd(A, rank=k)
A_rsvd = (Ur * sr) @ Vtr
print(f"Sai số Frobenius của Randomized SVD: {np.linalg.norm(A - A_rsvd, ord='fro'):.6f}")
print(f"5 giá trị kỳ dị đầu (Exact vs rSVD): {np.round(s[:k], 2)} vs {np.round(sr, 2)}")
```

---

## 5. Chiến lược tự học & Hướng dẫn làm Bài tập / Labs

* **Lộ trình 7 tuần (~9–10 giờ/tuần):**
  * **Tuần 1–2:** Học chắc Phần I & II (5 phép phân rã, Eckart–Young, Randomized SVD và Graph Laplacian).
  * **Tuần 3–4:** Học Phần III & V (Điều chuẩn $L_1/L_2$, Matrix Completion và PCA/Hiệp phương sai). Nếu mục tiêu thuần túy về AI/LLM, có thể học nhanh Phần IV (FFT) để nắm ý tưởng tích chập trong miền tần số.
  * **Tuần 5–7:** Dành nhiều thời gian nhất cho Phần VI & VII (Tối ưu hóa lồi/không lồi, SGD, Momentum, giải tích ma trận cho Lan truyền ngược và hình học mạng ReLU).
* **Tận dụng kho GitHub `mitmath/18065`:** Mã nguồn trên lớp sử dụng ngôn ngữ Julia rất gần với ký hiệu toán học; bài tập rèn luyện tuyệt vời nhất là tự dịch lại các đoạn mã Randomized SVD, phân cụm phổ và SGD từ Julia sang Python/NumPy hoặc PyTorch.
* **Bẫy thường gặp cần tránh:**
  * *Quên căn giữa dữ liệu trước khi chạy PCA bằng SVD:* Nếu không trừ trung bình từng cột, thành phần chính thứ nhất sẽ chỉ hướng về tâm dữ liệu thay vì phương biến thiên lớn nhất.
  * *Học lướt phần Tối ưu hóa vì nghĩ PyTorch đã làm sẵn `AdamW`:* Hiểu rõ số điều kiện $\kappa$ và lý thuyết bước học giúp bạn gỡ lỗi mất ổn định huấn luyện (gradient explosion, loss plateau) nhanh gấp nhiều lần.
* **Bước tiếp nối:** Sau 18.065, bạn đã đủ độ chín toán học để học song song [MIT 6.S191](./mit-6s191-intro-deep-learning.md), [Giai đoạn 2: Học máy Cốt lõi](../../roadmap/02-machine-learning-core.md) hoặc tiến thẳng tới mô hình tạo sinh toán học tại [MIT 6.S184](./mit-6s184-flow-matching-diffusion.md).

---

## 6. Danh sách tự kiểm tra năng lực

- [ ] Diễn giải được phép nhân ma trận $AB$ như tổng của các ma trận hạng một và vai trò của 5 phép phân rã cơ bản.
- [ ] Phát biểu và áp dụng được Định lý Eckart–Young–Mirsky để tính sai số xấp xỉ hạng thấp theo chuẩn Frobenius và chuẩn phổ.
- [ ] Tự cài đặt được thuật toán Randomized SVD bằng NumPy và giải thích vì sao vòng lặp lũy thừa (Power Iteration) giảm sai số khi dữ liệu có nhiễu.
- [ ] Xây dựng được ma trận Graph Laplacian $L = D - W$ và giải thích ý nghĩa dạng toàn phương $x^T L x$ trong phân cụm phổ.
- [ ] Liên hệ được trực tiếp giữa phân rã SVD của ma trận dữ liệu đã căn giữa với ma trận hiệp phương sai trong PCA.
- [ ] Giải thích được vai trò của số điều kiện $\kappa$ lên tốc độ hội tụ của Gradient Descent và lý do Momentum giúp tăng tốc.
- [ ] Mô tả được cách mạng nơ-ron dùng hàm kích hoạt ReLU phân hoạch không gian đầu vào thành các miền tuyến tính từng khúc.

---

## Nguồn bản gốc

- **Tài liệu gốc:** [MIT 18.065: Matrix Methods in Data Analysis, Signal Processing, and Machine Learning (Spring 2018)](https://ocw.mit.edu/courses/18-065-matrix-methods-in-data-analysis-signal-processing-and-machine-learning-spring-2018/) — *Massachusetts Institute of Technology (Prof. Gilbert Strang)*
- **Kho mã nguồn & Tài liệu bổ trợ:** [GitHub mitmath/18065](https://github.com/mitmath/18065) — *MIT Mathematics*
- **Loại nguồn:** Khóa học đại học chính thức công khai (MIT OpenCourseWare)
- **Giấy phép & Bản quyền:** MIT OpenCourseWare — CC BY-NC-SA 4.0
- **Lưu ý chuyển ngữ:** Trang học liệu này được biên soạn và Việt hóa phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; vui lòng truy cập đường dẫn gốc trên MIT OCW và GitHub chính thức để theo dõi trọn bộ 36 bài giảng, đề bài tập và mã nguồn cập nhật từ MIT.
