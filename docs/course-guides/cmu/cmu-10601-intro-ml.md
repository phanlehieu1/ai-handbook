---
title: "CMU 10-301 / 10-601: Nhập môn Học máy (Introduction to Machine Learning)"
shortTitle: "CMU 10-601: Nhập môn Học máy"
description: "Hướng dẫn tự học chuyên sâu khóa 10-301 / 10-601 của Khoa Học máy CMU: cân bằng chuẩn mực giữa toán lý thuyết học máy, tự cài đặt thuật toán từ đầu bằng NumPy và chẩn đoán mô hình khoa học."
category: "course-guide"
institution: "CMU"
courseCode: "10-601"
level: "intermediate"
estimatedHours: 75
order: 1
tags: ["Machine Learning", "CMU", "NumPy", "PAC Learning", "Decision Trees", "MLE/MAP"]
prerequisites:
  - "Hoàn thành Giai đoạn 1: Đại số tuyến tính, Giải tích đa biến và Xác suất – Thống kê cơ bản"
  - "Lập trình Python thành thạo và làm quen với thao tác mảng vectơ hóa trong NumPy"
lastVerified: "2026-12-05"
sources:
  - title: "CMU 10-301 / 10-601: Introduction to Machine Learning"
    organization: "Machine Learning Department, Carnegie Mellon University"
    url: "https://www.mlcourse.org/"
    type: "official-course"
    license: "Tài liệu khóa học đại học công khai (biên soạn & Việt hóa có trích dẫn nguồn chính thức)"
  - title: "CMU 10-301 / 10-601 Course Syllabus & Lecture Notes (Matt Gormley)"
    organization: "Carnegie Mellon University"
    url: "https://www.cs.cmu.edu/~mgormley/courses/10601-s26/"
    type: "official-course"
    license: "Tài liệu giảng dạy công khai thuộc CMU Machine Learning Department"
---

# CMU 10-301 / 10-601: Nhập môn Học máy (Introduction to Machine Learning)

> **Đơn vị giảng dạy:** Khoa Học máy (Machine Learning Department — MLD), Đại học Carnegie Mellon  
> **Giảng viên tiêu biểu:** Matt Gormley, Pat Virtue, Henry Chai  
> **Vị trí trong lộ trình:** Trụ cột trung tâm của [Giai đoạn 2: Machine Learning Cốt lõi](../../roadmap/02-machine-learning-core.md) và cửa ngõ của [hệ thống khóa học AI CMU](../../courses/cmu-ai-courses.md)

---

## 1. Tổng quan & Giá trị cốt lõi của khóa học

**10-301** (hệ Đại học) và **10-601** (hệ Cao học) là cặp học phần nền tảng dùng chung nội dung tại Khoa Học máy đầu tiên trên thế giới (CMU MLD). Khác với các khóa học thiên về gọi hàm thư viện `scikit-learn` hay các khóa thuần chứng minh định lý trừu tượng, `10-301 / 10-601` thiết lập sự cân bằng hiếm có giữa **nền tảng toán học chặt chẽ**, **trực giác hình học – xác suất** và **kỷ luật tự cài đặt thuật toán từ con số 0 bằng NumPy thuần**.

* **Đối tượng phù hợp:** Sinh viên Khoa học Máy tính, kỹ sư phần mềm muốn chuyển sang AI/ML một cách bài bản, hoặc người đã quen dùng thư viện ML nhưng muốn hiểu thấu đáo toán học đằng sau từng thuật toán.
* **Kiến thức tiền đề:** Vững nền tảng [Toán & Lập trình AI](../../roadmap/01-foundations-math-and-programming.md) gồm đạo hàm riêng, tích vô hướng – ma trận, xác suất có điều kiện (định lý Bayes) và lập trình Python/NumPy.
* **Thời lượng tự học ước tính:** Khoảng **75 giờ** (tương đương 10–12 tuần, mỗi tuần 6–8 giờ gồm xem slide/bài giảng, giải bài tập viết tay và lập trình NumPy).
* **Lý do khóa học nổi tiếng:** Hệ thống slide trực quan hàng đầu thế giới của Matt Gormley kết hợp bộ bài tập chuẩn mực buộc học viên tự viết *Cây quyết định (Decision Trees)*, *Hồi quy Logistic (Logistic Regression)*, *Mạng nơ-ron (Neural Networks)* và *Q-Learning* mà không dùng các thư viện học máy cấp cao.

---

## 2. Đề cương chi tiết đã Việt hóa

| Học phần | Tuần | Chủ đề trọng tâm (Song ngữ) | Kiến thức & Kỹ năng cốt lõi |
| :--- | :---: | :--- | :--- |
| **Phần 1** | 1–2 | Cây quyết định (*Decision Trees*) & Học quy nạp | Entropy, Độ lợi thông tin (*Information Gain*), tiêu chí dừng, chống quá khớp (*Overfitting*) và *Inductive Bias*. |
| **Phần 2** | 3–4 | $k$-Láng giềng gần nhất (*$k$-NN*) & *Perceptron* | Biên quyết định hình học, khoảng cách $L_p$, định lý hội tụ *Perceptron* và không gian tách biệt tuyến tính. |
| **Phần 3** | 5–6 | Hồi quy Tuyến tính (*Linear*), *Logistic* & Điều chuẩn | Hàm mất mát MSE/Cross-Entropy, *SGD*, điều chuẩn $L_1$/$L_2$ (*Regularization*) và thiết kế đặc trưng (*Feature Engineering*). |
| **Phần 4** | 7–8 | Mạng nơ-ron (*Neural Networks*) & Lan truyền ngược | Đồ thị tính toán, *Backpropagation* bằng quy tắc dây chuyền, hàm kích hoạt phi tuyến và khởi tạo trọng số. |
| **Phần 5** | 9–10 | Lý thuyết Học máy (*Learning Theory*) | Học xấp xỉ có xác suất cao (*PAC Learning*), *VC Dimension*, đánh đổi Độ chệch – Phương sai (*Bias–Variance Tradeoff*). |
| **Phần 6** | 11 | Học Xác suất (*MLE / MAP*) & *Naive Bayes* | Ước lượng Hợp lý cực đại (*MLE*), Hậu nghiệm cực đại (*MAP*), mô hình Sinh (*Generative*) vs. Phân biệt (*Discriminative*). |
| **Phần 7** | 12–13 | *SVM*, Học tổ hợp & Học không giám sát | Lề cực đại (*Maximum Margin*), *Kernel Trick*, *AdaBoost*, phân cụm *$k$-Means* và giảm chiều *PCA*. |
| **Phần 8** | 14 | Học tăng cường (*RL*) & Nhập môn *LLMs* | Quá trình quyết định Markov (*MDP*), *Value Iteration*, *Q-Learning* và cầu nối tới *Transformers* hiện đại. |

---

## 3. Bản đồ kiến thức & Công thức toán học trọng tâm

Điểm xuất sắc của `10-601` là kết nối mọi thuật toán tưởng chừng rời rạc dưới một khung thống nhất gồm 4 trụ cột: **Dữ liệu**, **Không gian giả thuyết**, **Hàm mục tiêu & Tối ưu hóa**, và **Bảo chứng tổng quát hóa**.

```mermaid
flowchart TD
    D["Dữ liệu huấn luyện - Cặp đầu vào và nhãn (x, y)"] --> H["Lựa chọn Không gian giả thuyết H - Cây, Tuyến tính, Mạng nơ-ron"]
    H --> O["Hàm mục tiêu và Điều chuẩn - Entropy, Cross-Entropy, MLE/MAP"]
    O --> T["Thuật toán tối ưu hóa - Tham lam, SGD, Quy hoạch động"]
    T --> G["Đánh giá Tổng quát hóa - Cận PAC, Độ chệch - Phương sai, Kiểm định"]
    G -->|"Chẩn đoán Độ chệch cao / Phương sai cao"| H
```

### Ba công thức nền tảng cần nắm chắc

1. **Entropy & Độ lợi thông tin (*Information Gain*) trong Cây quyết định:** Đo lường mức giảm độ bất định của nhãn $Y$ khi tách dữ liệu theo thuộc tính $X_j$:
$$H(Y) = -\sum_{y} P(Y = y)\log_2 P(Y = y), \qquad \text{IG}(Y; X_j) = H(Y) - \sum_{v} P(X_j = v) H(Y \mid X_j = v)$$

2. **Hồi quy Logistic điều chuẩn $L_2$ (góc nhìn *MAP* với tiên nghiệm Gaussian):** Khi giả định trọng số tuân theo phân phối chuẩn $\mathbf{w} \sim \mathcal{N}(\mathbf{0}, \sigma^2 \mathbf{I})$, tối đa hóa hậu nghiệm tương đương tối thiểu hóa:
$$\mathcal{L}(\mathbf{w}) = -\frac{1}{N}\sum_{i=1}^{N}\Big[y^{(i)}\log \sigma(\mathbf{w}^\top \mathbf{x}^{(i)}) + (1 - y^{(i)})\log\big(1 - \sigma(\mathbf{w}^\top \mathbf{x}^{(i)})\big)\Big] + \frac{\lambda}{2}\|\mathbf{w}\|_2^2$$
với $\sigma(z) = (1 + e^{-z})^{-1}$ và hệ số điều chuẩn $\lambda = \frac{1}{N\sigma^2}$ giúp kiểm soát độ phức tạp mô hình.

3. **Chặn phức tạp mẫu *PAC Learning* (trường hợp hữu hạn, khả thi):** Với không gian giả thuyết hữu hạn $|\mathcal{H}|$, để đảm bảo với xác suất ít nhất $1 - \delta$ rằng sai số tổng quát hóa $R_{\text{true}}(\hat{h}) \le \varepsilon$ khi sai số huấn luyện bằng $0$, số mẫu huấn luyện $N$ cần thỏa:
$$N \ge \frac{1}{\varepsilon}\left(\ln |\mathcal{H}| + \ln \frac{1}{\delta}\right)$$
Công thức này giải thích trực tiếp tại sao không gian giả thuyết càng lớn ($|\mathcal{H}|$ càng cao) thì mô hình càng cần nhiều dữ liệu hơn để tránh quá khớp.

---

## 4. Đoạn mã minh họa thực hành (Python / NumPy)

Đoạn mã dưới đây mô phỏng hai bài tập lõi nổi tiếng của `10-601`: tính **Độ lợi thông tin (HW1)** cho Cây quyết định và huấn luyện **Hồi quy Logistic điều chuẩn $L_2$ bằng SGD (HW4)** hoàn toàn bằng NumPy thuần.

```python
import numpy as np


def entropy(y: np.ndarray) -> float:
    """Tính Entropy Shannon (cơ số 2) cho mảng nhãn rời rạc."""
    if len(y) == 0:
        return 0.0
    _, counts = np.unique(y, return_counts=True)
    probs = counts / len(y)
    return float(-np.sum(probs * np.log2(probs + 1e-12)))


def information_gain(x_col: np.ndarray, y: np.ndarray) -> float:
    """Tính Độ lợi thông tin IG(Y; X_j) khi tách theo thuộc tính rời rạc x_col."""
    base_entropy = entropy(y)
    values, counts = np.unique(x_col, return_counts=True)
    cond_entropy = sum(
        (c / len(y)) * entropy(y[x_col == v]) for v, c in zip(values, counts)
    )
    return base_entropy - cond_entropy


def train_logistic_sgd(
    X: np.ndarray, y: np.ndarray, lr: float = 0.1, l2: float = 1e-2, epochs: int = 200
) -> np.ndarray:
    """Huấn luyện Hồi quy Logistic có điều chuẩn L2 bằng SGD (chuẩn HW4 10-601)."""
    # Gắn cột hằng số 1 vào đầu ma trận đặc trưng để gộp hệ số chặn (bias) vào vectơ w
    X_aug = np.hstack([np.ones((X.shape[0], 1)), X])
    w = np.zeros(X_aug.shape[1])

    for _ in range(epochs):
        for xi, yi in zip(X_aug, y):
            pred = 1.0 / (1.0 + np.exp(-np.clip(xi @ w, -30.0, 30.0)))
            grad = (pred - yi) * xi
            grad[1:] += l2 * w[1:]  # Không điều chuẩn hệ số chặn w[0]
            w -= lr * grad
    return w


if __name__ == "__main__":
    # 1. Kiểm thử Information Gain
    X_cat = np.array([0, 0, 1, 1, 1, 0])
    y_cat = np.array([0, 0, 1, 1, 0, 0])
    print(f"Độ lợi thông tin IG(Y; X) = {information_gain(X_cat, y_cat):.4f} bits")

    # 2. Kiểm thử Hồi quy Logistic SGD trên dữ liệu tổng hợp
    rng = np.random.default_rng(42)
    X_syn = rng.normal(size=(100, 2))
    y_syn = (X_syn[:, 0] * 1.5 - X_syn[:, 1] > 0).astype(float)
    weights = train_logistic_sgd(X_syn, y_syn, lr=0.05, l2=0.01, epochs=100)
    preds = (1.0 / (1.0 + np.exp(-(np.hstack([np.ones((100, 1)), X_syn]) @ weights))) >= 0.5)
    print(f"Độ chính xác huấn luyện Logistic SGD: {(preds == y_syn).mean() * 100:.1f}%")
```

---

## 5. Chiến lược tự học & Hướng dẫn làm Bài tập / Labs

1. **Ưu tiên 4 bài lập trình cốt lõi khi tự học:** Nếu quỹ thời gian hạn chế, hãy tập trung hoàn thành bằng NumPy thuần 4 trụ cột: **(1) Decision Tree** (đệ quy, xử lý độ sâu tối đa `max_depth`), **(2) Logistic Regression + Feature Engineering** (xử lý văn bản Bag-of-Words/TF-IDF), **(3) Mạng nơ-ron 1 tầng ẩn + Lan truyền ngược** (kiểm tra đạo hàm bằng sai phân hữu hạn — *Finite Difference Check*), và **(4) Q-Learning** trên môi trường rời rạc.
2. **Đừng bỏ qua phần Bài tập Viết tay (Written Homework):** Điểm khác biệt giữa kỹ sư thực thụ và người chỉ gọi API nằm ở khả năng tự chứng minh mối liên hệ giữa *MLE* và *Cross-Entropy*, phân tích *Độ chệch – Phương sai (Bias–Variance)*, và vẽ biên quyết định của *SVM* hay *Perceptron*.
3. **Bẫy thường gặp cần tránh:**
   * *Rò rỉ dữ liệu (Data Leakage):* Tuyệt đối chỉ tính giá trị trung bình, độ lệch chuẩn hoặc từ điển đặc trưng trên tập huấn luyện (*Train*), sau đó mới áp dụng lên tập kiểm định (*Validation/Test*).
   * *Điều chuẩn nhầm hệ số chặn (Bias term):* Khi áp dụng $L_2$, không phạt $w_0$ để mô hình không bị kéo dịch về gốc tọa độ một cách giả tạo.
4. **Bước tiếp nối lý tưởng:** Sau khi hoàn thành `10-601`, bạn đã sẵn sàng chuyển sang [CMU 11-785: Nhập môn Học sâu (MyTorch)](./cmu-11785-intro-deep-learning.md) hoặc đối chiếu toàn bộ [Danh mục khóa học AI CMU](../../courses/cmu-ai-courses.md) và [Kế hoạch học tập theo lộ trình](../../study-plans/learning-tracks-and-schedule.md).

---

## 6. Danh sách tự kiểm tra năng lực

- [ ] Tự cài đặt được Cây quyết định (*Decision Tree*) bằng NumPy sử dụng tiêu chí Entropy / Information Gain và cắt tỉa theo độ sâu.
- [ ] Giải thích chính xác mối tương đương toán học giữa *MLE* với hàm mất mát *Cross-Entropy / MSE* và giữa *MAP* (tiên nghiệm Gaussian/Laplace) với điều chuẩn $L_2 / L_1$.
- [ ] Tự dẫn xuất công thức Lan truyền ngược (*Backpropagation*) cho mạng nơ-ron 2 tầng bằng ma trận và kiểm chứng thành công với sai phân hữu hạn.
- [ ] Phân biệt rạch ròi mô hình Sinh (*Generative* — Naive Bayes) và Phân biệt (*Discriminative* — Logistic Regression) cùng ưu nhược điểm khi dữ liệu ít hay nhiều.
- [ ] Sử dụng đường cong học tập (*Learning Curves*) để chẩn đoán chính xác trạng thái *Độ chệch cao (High Bias — dưới khớp)* hay *Phương sai cao (High Variance — quá khớp)*.
- [ ] Vận dụng chặn phức tạp mẫu *PAC Learning* và *VC Dimension* để lập luận về quan hệ giữa độ phức tạp mô hình và kích thước tập dữ liệu.
- [ ] Cài đặt được thuật toán *PCA* bằng phân rã giá trị suy biến (*SVD*) và cập nhật bảng giá trị $Q(s, a)$ trong *Q-Learning*.

---

## Nguồn bản gốc

- **Tài liệu gốc:** [CMU 10-301 / 10-601: Introduction to Machine Learning](https://www.mlcourse.org/) — *Machine Learning Department, Carnegie Mellon University*
- **Tài liệu bổ trợ chính thức:** [CMU 10-301 / 10-601 Course Syllabus & Lecture Notes (Matt Gormley)](https://www.cs.cmu.edu/~mgormley/courses/10601-s26/) — *Carnegie Mellon University*
- **Loại nguồn:** Khóa học đại học chính thức (*Official University Course*)
- **Giấy phép & Bản quyền:** Tài liệu khóa học đại học công khai thuộc Khoa Học máy (MLD), Đại học Carnegie Mellon; biên soạn và Việt hóa có trích dẫn nguồn chính thức.
- **Lưu ý chuyển ngữ:** Trang học liệu này được biên soạn và Việt hóa phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; vui lòng truy cập đường dẫn gốc để theo dõi bài giảng, bài tập và bản cập nhật mới nhất từ nhà trường.
