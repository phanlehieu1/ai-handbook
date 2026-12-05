---
title: "Stanford CS229: Học máy (Machine Learning)"
shortTitle: "CS229: Học máy"
description: "Cẩm nang tự học chi tiết khóa Stanford CS229 — giáo trình học máy nặng toán kinh điển về Mô hình Tuyến tính Tổng quát, SVM, Lý thuyết học thống kê, EM và PCA."
category: "course-guide"
institution: "Stanford"
courseCode: "CS229"
level: "advanced"
estimatedHours: 80
order: 1
tags: ["Machine Learning", "Toán học AI", "GLM", "SVM", "EM Algorithm", "Stanford"]
prerequisites:
  - "Đại số tuyến tính (phép nhân ma trận, trị riêng, đạo hàm ma trận)"
  - "Giải tích nhiều biến (gradient, ma trận Hessian, tối ưu hóa lồi cơ bản)"
  - "Xác suất & Thống kê (phân phối chuẩn, định lý Bayes, ước lượng hợp lý cực đại)"
  - "Lập trình Python và thao tác vector hóa với NumPy"
lastVerified: "2026-12-05"
sources:
  - title: "CS229: Machine Learning — Trang chủ Khóa học & Bộ Ghi chú Bài giảng"
    organization: "Stanford University (Andrew Ng, Tengyu Ma, Moses Charikar)"
    url: "http://cs229.stanford.edu/"
    type: "official-course"
    license: "Tài liệu khóa học công khai của Đại học Stanford (biên soạn & Việt hóa có trích dẫn nguồn, không sao chép trái phép tài liệu có bản quyền)"
  - title: "Chuỗi bài giảng CS229 trên kênh Stanford Online"
    organization: "Stanford Online (YouTube)"
    url: "https://www.youtube.com/@StanfordOnline"
    type: "open-course"
    license: "Video bài giảng công khai của Stanford Online (sử dụng phục vụ tự học, có trích dẫn nguồn)"
---

# Stanford CS229: Học máy (Machine Learning)

> **Thuộc hệ thống:** [Danh mục Khóa học AI của Đại học Stanford](../../courses/stanford-ai-courses.md) · **Giai đoạn đề xuất:** [Giai đoạn 2: Học máy Cốt lõi](../../roadmap/02-machine-learning-core.md)

## 1. Tổng quan & Giá trị cốt lõi của khóa học

**CS229: Học máy (Machine Learning)** là môn học nền tảng huyền thoại của Đại học Stanford, do Giáo sư Andrew Ng sáng lập và tiếp nối giảng dạy bởi các nhà nghiên cứu đầu ngành như Tengyu Ma, Moses Charikar và Christopher Ré. Khác với các khóa học nhập môn trực tuyến chủ yếu hướng dẫn dùng thư viện, CS229 là phiên bản đại học và sau đại học đi thẳng vào **bản chất toán học, chứng minh hội tụ và cơ sở thống kê** đứng sau mọi thuật toán học máy kinh điển.

- **Đối tượng phù hợp:** Sinh viên ngành Khoa học Máy tính/Toán ứng dụng, kỹ sư AI/ML muốn lấp đầy khoảng trống lý thuyết, và ứng viên hướng tới vị trí Kỹ sư Học máy (MLE) hoặc Nhà nghiên cứu AI (Research Scientist).
- **Thời lượng tự học ước tính:** **80 giờ** (tương đương 8–10 tuần, mỗi tuần 8–10 giờ gồm xem bài giảng, đọc bộ *CS229 Lecture Notes* và giải 4 bộ bài tập Problem Sets).
- **Giá trị cốt lõi:** Sau CS229, bạn sẽ hiểu *vì sao* hàm mất mát entropy chéo xuất hiện tự nhiên từ họ phân phối mũ, *vì sao* thuật toán Kỳ vọng – Cực đại hóa (EM) luôn đơn điệu tăng hàm hợp lý, và cách chẩn đoán độ chệch – phương sai một cách khoa học trước khi bước sang [CS231n](./cs231n-computer-vision.md) hay [CS224n](./cs224n-nlp-deep-learning.md).

---

## 2. Đề cương chi tiết đã Việt hóa

| Tuần | Học phần (Việt hóa & Thuật ngữ gốc) | Trọng tâm học thuật & Kiến thức đầu ra |
| :--- | :--- | :--- |
| **Tuần 1** | Hồi quy tuyến tính (Linear Regression) & Tối ưu hóa Gradient | Phương pháp bình phương cực tiểu (LMS), hạ gradient theo lô/ngẫu nhiên, Phương trình chuẩn (Normal Equations) và diễn giải xác suất theo MLE. |
| **Tuần 2** | Phân loại & Mô hình Tuyến tính Tổng quát (GLMs) | Hồi quy Logistic, tối ưu hóa bậc hai Newton-Raphson, Hồi quy Softmax, Họ phân phối mũ (Exponential Family) thống nhất nhiều mô hình tuyến tính. |
| **Tuần 3** | Thuật toán học tạo sinh (Generative Learning Algorithms) | Phân tích Biệt thức Gaussian (GDA), Mô hình Naive Bayes cho phân loại văn bản, làm mượt Laplace (Laplace Smoothing) và so sánh Tạo sinh vs. Phân biệt. |
| **Tuần 4** | Máy vector hỗ trợ (SVM) & Thủ thuật hạt nhân (Kernel Methods) | Lề hàm & lề hình học, Đối ngẫu Lagrange, điều kiện KKT, ma trận Gram nửa xác định dương (định lý Mercer) và bài toán biên mềm (Soft-Margin SVM). |
| **Tuần 5** | Cây quyết định, Tổng hợp (Ensemble) & Lý thuyết học thống kê | Cây phân loại/hồi quy, Bagging, Random Forest, Boosting; Đánh đổi Độ chệch – Phương sai (Bias–Variance), Điều chuẩn, Bất đẳng thức Hoeffding và Chiều VC. |
| **Tuần 6** | Mạng nơ-ron (Neural Networks) & Học sâu nền tảng | Mô hình Perceptron đa tầng (MLP), hàm kích hoạt phi tuyến, đạo hàm vector hóa cho Lan truyền ngược (Backpropagation) và khởi tạo trọng số. |
| **Tuần 7** | Chiến lược chẩn đoán & Tối ưu hệ thống Học máy | Đường cong học tập (Learning Curves), phân tích lỗi hệ thống (Error Analysis), chọn lọc đặc trưng (Feature Selection) và kiểm chứng chéo (Cross-Validation). |
| **Tuần 8** | Học không giám sát (Unsupervised Learning) & Thuật toán EM | Phân cụm $k$-Means, Mô hình Hỗn hợp Gaussian (GMM), Bất đẳng thức Jensen, chứng minh hội tụ thuật toán Kỳ vọng – Cực đại hóa (EM Algorithm). |
| **Tuần 9** | Giảm chiều dữ liệu & Biểu diễn ẩn (PCA, Factor Analysis, ICA) | Phân tích thành phần chính (PCA) qua trị riêng ma trận hiệp phương sai, Phân tích nhân tố và Phân tích thành phần độc lập (ICA) cho tách nguồn tín hiệu. |
| **Tuần 10** | Học tăng cường nền tảng (Reinforcement Learning) & Đồ án | Quá trình quyết định Markov (MDP), phương trình Bellman, Lặp giá trị (Value Iteration), Lặp chính sách (Policy Iteration) và bài toán điều khiển liên tục LQR. |

---

## 3. Bản đồ kiến thức & Công thức toán học trọng tâm

Điểm xuất sắc nhất của CS229 là khả năng nối kết các thuật toán tưởng chừng rời rạc vào chung một khung toán học xác suất và tối ưu hóa.

```mermaid
flowchart LR
    A["Dữ liệu huấn luyện (X, y)"] --> B["Học có giám sát"]
    A --> C["Học không giám sát"]
    B --> B1["Mô hình phân biệt - GLM, SVM, MLP"]
    B --> B2["Mô hình tạo sinh - GDA, Naive Bayes"]
    C --> C1["Biến ẩn - k-Means, GMM và EM"]
    C --> C2["Giảm chiều - PCA và ICA"]
    B1 --> D["Lý thuyết tổng quát hóa - Độ chệch - Phương sai và Chiều VC"]
    B2 --> D
    C1 --> E["Biểu diễn đặc trưng và Nền tảng Học sâu"]
    C2 --> E
```

### Các công thức toán học cốt lõi

1. **Nghiệm đóng của Hồi quy tuyến tính (Normal Equations):** Bằng cách lấy đạo hàm ma trận của hàm mất mát $J(\theta) = \frac{1}{2}\|X\theta - y\|_2^2$ theo $\theta$ và cho bằng $0$:

$$\theta^* = (X^\top X)^{-1} X^\top y$$

2. **Họ phân phối mũ (Exponential Family) cho Mô hình Tuyến tính Tổng quát (GLM):** Mọi bài toán từ hồi quy Gaussian, phân loại nhị phân Bernoulli (Logistic) đến đa lớp Categorical (Softmax) đều quy về dạng chuẩn với tham số tự nhiên $\eta = \theta^\top x$:

$$p(y; \eta) = b(y)\exp\!\left(\eta^\top T(y) - a(\eta)\right)$$

3. **Bài toán tối ưu đối ngẫu của SVM với Hàm hạt nhân (Kernel Trick):** Cho phép tìm siêu phẳng cực đại lề trong không gian đặc trưng chiều rất cao (thậm chí vô hạn với hạt nhân RBF) chỉ qua tích vô hướng $K(x^{(i)}, x^{(j)}) = \langle \phi(x^{(i)}), \phi(x^{(j)}) \rangle$ (với ràng buộc $0 \le \alpha_i \le C$ và $\sum_{i=1}^{n} \alpha_i y^{(i)} = 0$):

$$\max_{\alpha} \sum_{i=1}^{n} \alpha_i - \frac{1}{2} \sum_{i=1}^{n}\sum_{j=1}^{n} y^{(i)} y^{(j)} \alpha_i \alpha_j K(x^{(i)}, x^{(j)})$$

4. **Cận dưới chứng cứ (ELBO) trong thuật toán Kỳ vọng – Cực đại hóa (EM):** Áp dụng Bất đẳng thức Jensen cho hàm lõm $\log$ giúp tối đa hóa hợp lý biên $\ell(\theta)$ khi tồn tại biến ẩn $z^{(i)}$:

$$\ell(\theta) = \sum_{i=1}^{n} \log \sum_{z^{(i)}} p(x^{(i)}, z^{(i)}; \theta) \ge \sum_{i=1}^{n} \sum_{z^{(i)}} Q_i(z^{(i)}) \log \frac{p(x^{(i)}, z^{(i)}; \theta)}{Q_i(z^{(i)})}$$

---

## 4. Đoạn mã minh họa thực hành (Python / NumPy)

Đoạn mã dưới đây cài đặt trực tiếp từ con số 0 bằng `NumPy` hai thuật toán kinh điển nhất của Tuần 2–3 trong CS229: **Hồi quy Logistic tối ưu bằng phương pháp bậc hai Newton-Raphson** (mô hình phân biệt) và **Phân tích Biệt thức Gaussian — GDA** (mô hình tạo sinh), đồng thời so sánh kết quả trên cùng tập dữ liệu.

```python
import numpy as np

def sigmoid(z: np.ndarray) -> np.ndarray:
    """Hàm kích hoạt Sigmoid an toàn số học chống tràn mũ."""
    z_clip = np.clip(z, -30.0, 30.0)
    return 1.0 / (1.0 + np.exp(-z_clip))

def fit_logistic_newton(X: np.ndarray, y: np.ndarray, iters: int = 10, l2: float = 1e-4) -> np.ndarray:
    """Huấn luyện Hồi quy Logistic bằng Newton-Raphson với điều chuẩn L2."""
    n, d = X.shape
    theta = np.zeros(d)
    for _ in range(iters):
        p = sigmoid(X @ theta)
        # Gradient trung bình của hàm mất mát log-loss có điều chuẩn
        grad = (X.T @ (p - y)) / n + l2 * theta
        # Ma trận Hessian H = (1/n) * X^T diag(p(1-p)) X + l2 * I
        W = p * (1.0 - p)
        H = (X.T * W) @ X / n + l2 * np.eye(d)
        # Cập nhật bước Newton: theta <- theta - H^{-1} grad
        theta -= np.linalg.solve(H, grad)
    return theta

def fit_gda(X: np.ndarray, y: np.ndarray):
    """Ước lượng hợp lý cực đại (MLE) cho Phân tích Biệt thức Gaussian (GDA)."""
    phi = np.mean(y)
    mu0 = X[y == 0].mean(axis=0)
    mu1 = X[y == 1].mean(axis=0)
    # Ma trận hiệp phương sai dùng chung giữa hai lớp
    diff = np.where(y[:, None] == 1, X - mu1, X - mu0)
    sigma = (diff.T @ diff) / len(y)
    # Chuyển về dạng ranh giới tuyến tính tương đương: P(y=1|x) = sigmoid(w^T x + b)
    inv_sigma = np.linalg.inv(sigma)
    w = inv_sigma @ (mu1 - mu0)
    b = 0.5 * (mu0 @ inv_sigma @ mu0 - mu1 @ inv_sigma @ mu1) + np.log(phi / (1.0 - phi))
    return w, b

if __name__ == "__main__":
    rng = np.random.default_rng(42)
    cov = np.array([[1.2, 0.4], [0.4, 0.9]])
    X0 = rng.multivariate_normal([-1.5, -1.0], cov, size=250)
    X1 = rng.multivariate_normal([1.5, 1.2], cov, size=250)
    X = np.vstack([X0, X1])
    y = np.array([0] * 250 + [1] * 250, dtype=float)

    # Thêm cột hệ số chặn (bias) cho Hồi quy Logistic
    X_aug = np.hstack([np.ones((len(X), 1)), X])
    theta_lr = fit_logistic_newton(X_aug, y)
    acc_lr = np.mean((sigmoid(X_aug @ theta_lr) >= 0.5) == y)

    w_gda, b_gda = fit_gda(X, y)
    acc_gda = np.mean((sigmoid(X @ w_gda + b_gda) >= 0.5) == y)

    print(f"Logistic (Newton-Raphson) — Độ chính xác: {acc_lr:.2%}, theta={np.round(theta_lr, 3)}")
    print(f"GDA (Mô hình tạo sinh)    — Độ chính xác: {acc_gda:.2%}, w={np.round(w_gda, 3)}, b={b_gda:.3f}")
```

---

## 5. Chiến lược tự học & Hướng dẫn làm Bài tập / Labs

- **Khai thác trọn vẹn bộ *CS229 Lecture Notes*:** Hãy đọc ghi chú bài giảng song song với video trên Stanford Online. Ghi chú của CS229 được biên soạn súc tích như một giáo trình chuẩn, đặc biệt hai chương bổ trợ về *Đại số tuyến tính ôn tập* và *Xác suất ôn tập* ở ngay trang chủ khóa học.
- **Thứ tự ưu tiên 4 bộ Problem Sets:**
  1. *PS1 (Hồi quy, GLM, GDA, Poisson Regression):* Bắt buộc làm đủ cả phần chứng minh toán và lập trình NumPy — đây là phần định hình tư duy mô hình xác suất.
  2. *PS2 (SVM, Kernels, Lý thuyết học thống kê & Độ ổn định Logistic):* Rất quan trọng để hiểu khi nào thuật toán hội tụ hay phân kỳ (bài toán dữ liệu tách biệt tuyến tính).
  3. *PS3 (Mạng nơ-ron, K-means, GMM & EM bán giám sát):* Tập trung cao độ vào phần chứng minh bước E và bước M bằng Bất đẳng thức Jensen.
  4. *PS4 (PCA, ICA & Học tăng cường cơ bản):* Chọn bài tách âm thanh bằng ICA và bài toán điều khiển cân bằng con lắc ngược.
- **Bẫy thường gặp cần tránh:** Nhiều người tự học bỏ qua bài tập viết tay (chứng minh ma trận Hessian nửa xác định dương, chứng minh hạt nhân hợp lệ) để nhảy thẳng sang viết code. Chính phần đạo hàm và chứng minh mới là yếu tố giúp bạn đọc hiểu các bài báo AI hiện đại. Nếu gặp vướng về giải tích ma trận, hãy ôn lại [Giai đoạn 1: Nền tảng Toán học & Lập trình](../../roadmap/01-foundations-math-and-programming.md).

---

## 6. Danh sách tự kiểm tra năng lực

- [ ] Tự chứng minh được Phương trình chuẩn (Normal Equations) bằng đạo hàm ma trận và giải thích mối liên hệ giữa sai số bình phương cực tiểu với phân phối chuẩn Gaussian.
- [ ] Xây dựng được hàm liên kết (canonical link) và quy tắc cập nhật gradient của Logistic/Softmax/Poisson Regression từ công thức Họ phân phối mũ (GLM).
- [ ] Phân biệt rõ giả định phân phối, độ hiệu quả mẫu (sample efficiency) và độ bền vững giữa Mô hình tạo sinh (GDA, Naive Bayes) với Mô hình phân biệt (Logistic Regression).
- [ ] Giải thích được ý nghĩa hình học của bài toán đối ngẫu SVM, vai trò của các vector hỗ trợ (support vectors) và điều kiện Mercer của hàm hạt nhân.
- [ ] Trình bày được mối quan hệ giữa Độ chệch (Bias), Phương sai (Variance), Điều chuẩn $L_1/L_2$ và chặn tổng quát hóa dùng Bất đẳng thức Hoeffding.
- [ ] Chứng minh được thuật toán EM (áp dụng cho GMM) luôn đảm bảo hàm log-likelihood không giảm sau mỗi vòng lặp thông qua Bất đẳng thức Jensen.
- [ ] Tự cài đặt bằng NumPy thuần ít nhất 3 thuật toán trong khóa (Newton-Raphson Logistic, GDA/Naive Bayes, GMM-EM hoặc PCA) mà không phụ thuộc `scikit-learn`.

---

## Nguồn bản gốc

- **Tài liệu gốc:** [CS229: Machine Learning](http://cs229.stanford.edu/) — *Đại học Stanford (Andrew Ng, Tengyu Ma, Moses Charikar, Christopher Ré)*
- **Video bài giảng chính thức:** [Stanford Online YouTube Channel](https://www.youtube.com/@StanfordOnline) — *Stanford Online*
- **Loại nguồn:** Khóa học đại học chính thức & Bộ ghi chú bài giảng công khai
- **Giấy phép & Bản quyền:** Bản quyền bài giảng, ghi chú và đề bài thuộc về Đại học Stanford và các giảng viên tác giả. Trang học liệu này được biên soạn mới và Việt hóa có trích dẫn nguồn rõ ràng, không sao chép trái phép tài liệu có bản quyền.
- **Lưu ý chuyển ngữ:** Nội dung được tổng hợp phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; người học vui lòng truy cập trực tiếp trang chủ CS229 và kênh Stanford Online để xem đề cương, bài tập và bản cập nhật mới nhất của nhà trường.
