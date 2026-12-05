---
title: "MIT 18.06: Đại số Tuyến tính (Linear Algebra)"
shortTitle: "MIT 18.06: Đại số tuyến tính"
description: "Hướng dẫn tự học chuyên sâu khóa học Đại số Tuyến tính kinh điển của GS. Gilbert Strang — xây dựng trực giác hình học về bốn không gian con, phép chiếu trực giao, trị riêng và phân rã SVD cho Trí tuệ nhân tạo."
category: "course-guide"
institution: "MIT"
courseCode: "18.06"
level: "beginner"
estimatedHours: 60
order: 1
tags: ["Đại số Tuyến tính", "Toán AI", "SVD", "MIT OCW", "Gilbert Strang"]
prerequisites:
  - "Toán phổ thông cơ bản (hệ phương trình tuyến tính, vector trong không gian 2D/3D)"
  - "Python và NumPy cơ bản để thực nghiệm phép toán ma trận"
lastVerified: "2026-12-05"
sources:
  - title: "MIT 18.06: Linear Algebra (Spring 2010)"
    organization: "Massachusetts Institute of Technology — Prof. Gilbert Strang"
    url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/"
    type: "official-course"
    license: "MIT OpenCourseWare — CC BY-NC-SA 4.0"
  - title: "MIT 18.06SC: Linear Algebra (Phiên bản tự học Scholar)"
    organization: "MIT Open Learning Library / MIT OpenCourseWare"
    url: "https://openlearninglibrary.mit.edu/courses/course-v1:OCW+18.06SC+2T2019/about"
    type: "open-course"
    license: "MIT OpenCourseWare — CC BY-NC-SA 4.0"
  - title: "Introduction to Linear Algebra — Trang tài nguyên đồng hành chính thức"
    organization: "Gilbert Strang — MIT Department of Mathematics"
    url: "https://math.mit.edu/~gs/linearalgebra/"
    type: "documentation"
    license: "Tài liệu giáo trình công khai của tác giả (trích dẫn nguồn chính thức)"
---

# MIT 18.06: Đại số Tuyến tính (Linear Algebra)

## 1. Tổng quan & Giá trị cốt lõi của khóa học

**MIT 18.06: Đại số Tuyến tính (Linear Algebra)** do cố Giáo sư **Gilbert Strang** giảng dạy là chuỗi bài giảng toán học đại học được xem nhiều nhất và có sức ảnh hưởng sâu rộng nhất trong lịch sử giáo dục mở. Khác với lối tiếp cận nặng về chứng minh trừu tượng thuần túy, GS. Strang đặt **bức tranh cột (Column Picture)** và **bốn không gian con cơ bản (Four Fundamental Subspaces)** làm trung tâm, giúp người học "nhìn thấy" nhân ma trận $Ax$ như tổ hợp tuyến tính của các cột thay vì những phép tính rời rạc.

* **Đối tượng phù hợp:** Người mới bắt đầu hành trình AI/ML, sinh viên kỹ thuật muốn củng cố trực giác ma trận và kỹ sư phần mềm cần hiểu sâu nền tảng toán bên dưới mạng nơ-ron.
* **Thời lượng ước tính:** ~60 giờ (34 bài giảng video kết hợp bài tập tự luyện và thực hành NumPy).
* **Vị trí trong lộ trình học:** Thuộc trụ cột Toán học tại [Giai đoạn 1: Nền tảng Toán học & Lập trình](../../roadmap/01-foundations-math-and-programming.md), nằm trong [Danh mục Khóa học AI của MIT](../../courses/mit-ai-courses.md) và là tiền đề trực tiếp để tiến lên [MIT 18.065: Phương pháp Ma trận cho Học máy](./mit-18065-matrix-methods-ml.md).
* **Lý do bắt buộc cho kỹ sư AI:** Mọi tầng tuyến tính trong mạng sâu, biểu diễn nhúng từ (Word Embedding), cơ chế chú ý (Attention), hồi quy bình phương tối thiểu, giảm chiều PCA hay tinh chỉnh tham số hiệu quả LoRA đều là ứng dụng trực tiếp của cấu trúc không gian cột, phép chiếu trực giao và phân rã giá trị kỳ dị (SVD) từ 18.06.

---

## 2. Đề cương chi tiết đã Việt hóa

Chương trình gốc của MIT 18.06 gồm **34 bài giảng** chia thành 3 học phần lớn tương ứng với 3 kỳ kiểm tra học thuật:

| Học phần & Bài giảng | Chủ đề cốt lõi | Kiến thức trọng tâm & Liên hệ trực tiếp tới AI |
| :--- | :--- | :--- |
| **Học phần I (Bài 1–5)** | Hệ phương trình $Ax = b$ & Phân rã $LU$ | Hình học phương trình tuyến tính (góc nhìn hàng và cột), khử Gauss, ma trận hoán vị và phân rã $PA = LU$ cho giải hệ nhanh. |
| **Học phần I (Bài 6–10)** | Không gian vector & Bốn không gian con | Không gian cột $C(A)$, không gian hạt nhân $N(A)$, không gian hàng $C(A^T)$, không gian hạt nhân trái $N(A^T)$, hạng (Rank), cơ sở và số chiều. |
| **Học phần I (Bài 11–13)** | Không gian ma trận, Đồ thị & Ôn tập I | Ma trận liên thuộc đồ thị (Incidence Matrix), định luật Kirchhoff — bước đệm cho Học máy trên Đồ thị (Graph ML). |
| **Học phần II (Bài 14–17)** | Tính trực giao, Phép chiếu & Gram–Schmidt | Vector trực giao, phép chiếu lên không gian con, **Bình phương tối thiểu (Least Squares)** cho Hồi quy tuyến tính, ma trận trực giao $Q$ và phân rã $A = QR$. |
| **Học phần II (Bài 18–20)** | Định thức (Determinants) & Quy tắc Cramer | Tính chất hình học của định thức (thể tích khối hộp), công thức khai triển theo phần bù đại số, liên hệ với biến đổi mật độ trong Normalizing Flows. |
| **Học phần II (Bài 21–26)** | Trị riêng, Vector riêng & Hệ động lực | Chéo hóa $A = S\Lambda S^{-1}$, phương trình vi phân $du/dt = Au$, **Ma trận Markov** (trạng thái dừng), ma trận đối xứng và ma trận phức (FFT). |
| **Học phần III (Bài 27–29)** | Ma trận Xác định dương & Phân rã SVD | Kiểm định tính xác định dương (Positive Definite) cho độ cong Hessian trong tối ưu lồi, và **Phân rã giá trị kỳ dị (SVD)** — đỉnh cao của khóa học. |
| **Học phần III (Bài 30–34)** | Biến đổi tuyến tính, Đổi cơ sở & Giả nghịch đảo | Biểu diễn toán tử tuyến tính bằng ma trận, giả nghịch đảo Moore–Penrose $A^+$, ma trận tương tự và tổng kết toàn khóa. |

---

## 3. Bản đồ kiến thức & Công thức toán học trọng tâm

Sơ đồ dưới đây hệ thống hóa cách **Bốn không gian con cơ bản** làm trục xương sống kết nối mọi phân rã ma trận quan trọng nhất của MIT 18.06:

```mermaid
flowchart TD
    A["Ma trận dữ liệu A kích thước m x n - Hạng r"] --> B["Không gian miền xác định R^n"]
    A --> C["Không gian miền giá trị R^m"]
    B --> B1["Không gian hàng C(A^T) - Chiều r"]
    B --> B2["Không gian hạt nhân N(A) - Chiều n - r"]
    C --> C1["Không gian cột C(A) - Chiều r"]
    C --> C2["Không gian hạt nhân trái N(A^T) - Chiều m - r"]
    B1 -->|"Ánh xạ song ánh qua A"| C1
    C1 --> D["Phép chiếu trực giao P & Bình phương tối thiểu"]
    A --> E["Chéo hóa ma trận đối xứng A = Q Lambda Q^T"]
    B1 --> F["Phân rã giá trị kỳ dị SVD: A = U Sigma V^T"]
    C1 --> F
```

### 3.1. Định lý Cơ bản về Bốn Không gian con

Với mọi ma trận thực $A \in \mathbb{R}^{m \times n}$ có hạng (Rank) bằng $r$, không gian đầu vào $\mathbb{R}^n$ và không gian đầu ra $\mathbb{R}^m$ đều được phân tách thành các cặp phần bù trực giao (Orthogonal Complements):

$$\dim C(A) = \dim C(A^T) = r, \qquad \dim N(A) = n - r, \qquad \dim N(A^T) = m - r$$

$$C(A^T) \perp N(A) \text{ trong } \mathbb{R}^n, \qquad C(A) \perp N(A^T) \text{ trong } \mathbb{R}^m$$

*Ý nghĩa AI:* Khi một tầng tuyến tính ánh xạ vector đặc trưng $x \in \mathbb{R}^n$ sang $y = Ax$, thành phần của $x$ nằm trong $N(A)$ bị triệt tiêu hoàn toàn thành $0$, trong khi mọi đầu ra có thể tạo ra đều bị ràng buộc bên trong không gian cột $C(A)$.

### 3.2. Phép chiếu Trực giao & Bình phương Tối thiểu

Trong bài toán hồi quy tuyến tính có nhiều mẫu hơn số đặc trưng ($m > n$), hệ $Ax = b$ thường vô nghiệm vì $b \notin C(A)$. Ta tìm vector gần $b$ nhất nằm trong $C(A)$ là hình chiếu $p = A\hat{x} = Pb$ sao cho sai số $e = b - A\hat{x}$ vuông góc với mọi cột của $A$ ($A^T e = 0$):

$$A^T A \hat{x} = A^T b \;\Longrightarrow\; \hat{x} = (A^T A)^{-1} A^T b, \qquad P = A (A^T A)^{-1} A^T$$

Ma trận chiếu $P$ thỏa mãn hai tính chất đặc trưng $P^T = P$ (đối xứng) và $P^2 = P$ (lũy đẳng — chiếu hai lần vẫn giữ nguyên vị trí).

### 3.3. Định lý Phổ (Spectral Theorem) & Ma trận Xác định dương

Mọi ma trận thực đối xứng $A = A^T$ (như ma trận hiệp phương sai hay ma trận Hessian) đều có toàn bộ trị riêng thực và tồn tại cơ sở vector riêng trực chuẩn $Q$ ($Q^T Q = I$):

$$A = Q \Lambda Q^T = \sum_{i=1}^{n} \lambda_i q_i q_i^T$$

Ma trận đối xứng $A$ là **xác định dương (Positive Definite)** khi $x^T A x > 0$ với mọi $x \neq 0$ (tương đương mọi trị riêng $\lambda_i > 0$), đảm bảo bề mặt hàm mất mát dạng bậc hai lồi chặt và có cực tiểu toàn cục duy nhất.

### 3.4. Phân rã Giá trị Kỳ dị (SVD)

Tổng quát hóa định lý phổ cho mọi ma trận chữ nhật $A \in \mathbb{R}^{m \times n}$ bất kỳ:

$$A = U \Sigma V^T = \sum_{i=1}^{r} \sigma_i u_i v_i^T$$

Trong đó các cột trực chuẩn của $V$ tạo cơ sở cho $C(A^T)$ và $N(A)$, các cột trực chuẩn của $U$ tạo cơ sở cho $C(A)$ và $N(A^T)$, còn $\sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_r > 0$ đo độ khuếch đại năng lượng theo từng phương chính.

---

## 4. Đoạn mã minh họa thực hành (Python / NumPy)

Đoạn mã dưới đây kiểm chứng trực tiếp bằng `NumPy`: (1) Bốn không gian con và tính trực giao qua SVD, (2) Phép chiếu trực giao $P = A(A^T A)^{-1} A^T$ và nghiệm Bình phương tối thiểu so sánh với `np.linalg.lstsq`.

```python
import numpy as np

# 1. Khởi tạo bài toán Hồi quy Bình phương tối thiểu với hệ quá xác định (m=5, n=2)
t = np.array([0.0, 1.0, 2.0, 3.0, 4.0])
b = np.array([1.1, 2.9, 5.2, 6.8, 9.1])  # Dữ liệu nhiễu quanh đường thẳng y = 1 + 2t
A = np.column_stack([np.ones_like(t), t])  # Ma trận thiết kế A kích thước (5, 2)

# 2. Tính ma trận chiếu trực giao P = A (A^T A)^(-1) A^T và nghiệm tối ưu x_hat
AtA_inv = np.linalg.inv(A.T @ A)
P = A @ AtA_inv @ A.T
x_hat = AtA_inv @ A.T @ b
p = P @ b                  # Hình chiếu trực giao của b lên không gian cột C(A)
e = b - p                  # Vector phần dư thuộc không gian hạt nhân trái N(A^T)

# Kiểm chứng 3 tính chất lý thuyết của MIT 18.06
assert np.allclose(P, P.T), "Ma trận chiếu P phải đối xứng"
assert np.allclose(P @ P, P), "Ma trận chiếu P phải lũy đẳng (P^2 = P)"
assert np.allclose(A.T @ e, 0.0, atol=1e-10), "Sai số e phải vuông góc với C(A)"

# Đối chiếu với bộ giải chuẩn dựa trên SVD của NumPy (ổn định số hơn khi gần suy biến)
x_lstsq, _, rank_A, singular_values = np.linalg.lstsq(A, b, rcond=None)
print(f"Nghiệm giải tích x_hat = {x_hat.round(4)} | np.linalg.lstsq = {x_lstsq.round(4)}")
print(f"Hạng ma trận r = {rank_A} | Các giá trị kỳ dị = {singular_values.round(4)}")

# 3. Khai thác Bốn không gian con cơ bản bằng SVD đầy đủ: A = U @ Sigma @ V^T
U, s, Vt = np.linalg.svd(A, full_matrices=True)
col_space_basis = U[:, :rank_A]       # Cơ sở trực chuẩn của C(A)
left_null_basis = U[:, rank_A:]       # Cơ sở trực chuẩn của N(A^T)
print("Tích vô hướng giữa C(A) và N(A^T) (phải xấp xỉ 0):")
print(np.round(col_space_basis.T @ left_null_basis, 10))
```

---

## 5. Chiến lược tự học & Hướng dẫn làm Bài tập / Labs

* **Lộ trình 6 tuần (~10 giờ/tuần):**
  * **Tuần 1–2 (Học phần I):** Xem Bài 1–13, tự tay viết phép khử Gauss, tìm dạng bậc thang rút gọn $R$ và cơ sở của cả 4 không gian con cho ít nhất 5 ma trận chữ nhật khác nhau.
  * **Tuần 3–4 (Học phần II):** Xem Bài 14–26, làm kỹ phần Phép chiếu, phân rã $QR$ (Gram–Schmidt), định thức và bài toán chéo hóa ma trận Markov.
  * **Tuần 5–6 (Học phần III & Ôn tập):** Tập trung tối đa vào Bài 27–31 (Ma trận Xác định dương, SVD và Giả nghịch đảo $A^+$), sau đó làm lại đề thi cuối kỳ mẫu trên MIT OCW.
* **Bẫy thường gặp cần tránh:**
  * *Chỉ xem video thụ động:* Bài giảng của GS. Strang nghe rất mượt nên dễ tạo "ảo giác đã hiểu". Hãy kết hợp video luyện bài (Recitation) trong bản **18.06SC** và tự giải ít nhất 40% bài tập Problem Sets trước khi xem đáp án.
  * *Tính nghịch đảo $(A^T A)^{-1}$ mù quáng trong code thực tế:* Khi các đặc trưng cộng tuyến (cột phụ thuộc tuyến tính), $A^T A$ suy biến hoặc có số điều kiện rất lớn; trong thực hành luôn dùng phân rã $QR$ hoặc SVD (`np.linalg.lstsq`).
* **Bài tập ưu tiên nhất cho người học AI:** Tập trung vào Problem Sets về **Bốn không gian con**, **Bình phương tối thiểu & $QR$**, **Trị riêng ma trận đối xứng / Markov** và **SVD**. Sau khi hoàn thành, chuyển tiếp ngay sang [MIT 18.065](./mit-18065-matrix-methods-ml.md) và đối chiếu tiến độ tại [Kế hoạch & Lịch học](../../study-plans/learning-tracks-and-schedule.md).

---

## 6. Danh sách tự kiểm tra năng lực

- [ ] Giải thích trực quan phép nhân $Ax$ theo cả góc nhìn hàng (tích vô hướng) và góc nhìn cột (tổ hợp tuyến tính).
- [ ] Xác định được cơ sở và số chiều của cả bốn không gian con $C(A)$, $N(A)$, $C(A^T)$, $N(A^T)$ cho một ma trận hạng $r$ bất kỳ.
- [ ] Chứng minh được phương trình chuẩn $A^T A \hat{x} = A^T b$ từ điều kiện trực giao và tính được ma trận chiếu $P$.
- [ ] Trình bày được quy trình trực chuẩn hóa Gram–Schmidt và phân rã $A = QR$.
- [ ] Phân biệt được điều kiện chéo hóa của ma trận tổng quát ($A = S\Lambda S^{-1}$) và ma trận đối xứng ($A = Q\Lambda Q^T$).
- [ ] Kiểm tra được tính xác định dương của một ma trận đối xứng theo cả trị riêng, chốt khử (pivots) và dạng toàn phương $x^T A x > 0$.
- [ ] Giải thích được ý nghĩa hình học của phân rã SVD $A = U\Sigma V^T$ và tự viết mã NumPy kiểm chứng các tính chất trực giao.

---

## Nguồn bản gốc

- **Tài liệu gốc:** [MIT 18.06: Linear Algebra (Spring 2010)](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/) — *Massachusetts Institute of Technology (Prof. Gilbert Strang)*
- **Phiên bản tự học bổ trợ:** [MIT 18.06SC: Linear Algebra](https://openlearninglibrary.mit.edu/courses/course-v1:OCW+18.06SC+2T2019/about) — *MIT Open Learning Library* | [Trang đồng hành giáo trình Gilbert Strang](https://math.mit.edu/~gs/linearalgebra/)
- **Loại nguồn:** Khóa học đại học chính thức công khai (MIT OpenCourseWare)
- **Giấy phép & Bản quyền:** MIT OpenCourseWare — CC BY-NC-SA 4.0
- **Lưu ý chuyển ngữ:** Trang học liệu này được biên soạn và Việt hóa phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; vui lòng truy cập đường dẫn gốc trên MIT OCW để xem trọn bộ 34 video bài giảng, bài tập Problem Sets và đề thi chính thức.
