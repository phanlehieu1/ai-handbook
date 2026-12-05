---
title: "Giai đoạn 1: Nền tảng Toán học, Lập trình & Khoa học Dữ liệu"
shortTitle: "GĐ 1: Toán & Lập trình"
description: "Xây dựng nền móng vững chắc về lập trình Python hiện đại, kỹ nghệ phần mềm cho AI và 4 trụ cột toán học cốt lõi: Đại số tuyến tính, Giải tích nhiều biến, Xác suất – Thống kê và Tối ưu hóa."
category: "roadmap"
level: "beginner"
estimatedHours: 180
order: 1
tags: ["Python", "Đại số tuyến tính", "Giải tích", "Xác suất thống kê", "Tối ưu hóa", "NumPy"]
prerequisites:
  - "Kỹ năng sử dụng máy tính cơ bản và kiến thức toán trung học phổ thông"
  - "Đã đọc Tổng quan lộ trình AI để định vị mục tiêu học tập"
lastVerified: "2026-12-05"
sources:
  - title: "MIT 18.06: Đại số tuyến tính (Linear Algebra)"
    organization: "Viện Công nghệ Massachusetts (MIT) — GS. Gilbert Strang"
    url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/"
    type: "official-course"
    license: "MIT OCW (CC BY-NC-SA 4.0)"
  - title: "MIT 6.0001: Nhập môn Khoa học Máy tính & Lập trình Python (Introduction to CS and Programming in Python)"
    organization: "Viện Công nghệ Massachusetts (MIT)"
    url: "https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/"
    type: "official-course"
    license: "MIT OCW (CC BY-NC-SA 4.0)"
  - title: "Harvard Stat 110: Xác suất (Probability)"
    organization: "Đại học Harvard — GS. Joe Blitzstein"
    url: "https://stat110.hsites.harvard.edu/"
    type: "official-course"
    license: "Tài liệu khóa học công khai (biên soạn & Việt hóa có trích dẫn nguồn)"
  - title: "Toán học cho Học máy (Mathematics for Machine Learning)"
    organization: "Marc Peter Deisenroth, A. Aldo Faisal & Cheng Soon Ong"
    url: "https://mml-book.com"
    type: "open-textbook"
    license: "Sách giáo khoa PDF miễn phí cho mục đích tự học (biên soạn & Việt hóa có trích dẫn nguồn)"
---

# Giai đoạn 1: Nền tảng Toán học, Lập trình & Khoa học Dữ liệu

> **Thời lượng ước tính:** 8–12 tuần (15–20 giờ/tuần, tương đương ~180 giờ tự học)  
> **Cấp độ:** Người mới bắt đầu (Beginner)  
> **Mục tiêu:** Xây dựng nền móng vững chắc về lập trình Python hiện đại, công cụ kỹ nghệ phần mềm và 4 trụ cột toán học cốt lõi của AI (Đại số tuyến tính, Giải tích nhiều biến, Xác suất – Thống kê, Tối ưu hóa).

---

## 1. Lập trình Python & Kỹ nghệ phần mềm cho AI

Trí tuệ nhân tạo hiện đại trước hết là **kỹ nghệ phần mềm (Software Engineering)**. Mã nguồn sạch sẽ, có khả năng tái lập kết quả (reproducible) và dễ gỡ lỗi giúp tiết kiệm hàng trăm giờ thử nghiệm mô hình.

### Kiến thức cần nắm vững
* **Python cốt lõi & hiện đại:** Cấu trúc dữ liệu (`list`, `dict`, `set`, `tuple`), biểu thức rút gọn (Comprehensions), bộ sinh và bộ lặp (Generators/Iterators), hàm trang trí (Decorators), trình quản lý ngữ cảnh (Context Managers), lập trình hướng đối tượng (`dataclass`, phương thức đặc biệt), chú thích kiểu dữ liệu (`typing`), quản lý môi trường (`uv`, `conda`/`venv`) và kiểm thử đơn vị (`pytest`).
* **Cấu trúc dữ liệu & Giải thuật cơ bản (DSA — Data Structures & Algorithms):** Độ phức tạp thời gian và bộ nhớ ($O(n)$, $O(n \log n)$), bảng băm (Hash maps), cây (Trees), đồ thị (Tìm kiếm theo chiều rộng BFS, chiều sâu DFS, Dijkstra — nền tảng trực tiếp của AI cổ điển và thuật toán tìm kiếm), quy hoạch động (Dynamic Programming — nền tảng của Học tăng cường và Tìm kiếm chùm Beam Search).
* **Môi trường phát triển chuẩn kỹ sư:** Dòng lệnh Linux/Bash (CLI), kết nối máy chủ GPU từ xa qua SSH, quy trình quản lý phiên bản Git & GitHub, đóng gói môi trường bằng Docker cơ bản, sử dụng thành thạo Jupyter Lab và VS Code.
* **Hệ sinh thái dữ liệu khoa học (Scientific Python):**
  * **NumPy:** Mảng nhiều chiều (`ndarray`/tensor), vector hóa phép toán (vectorization — tránh vòng lặp `for` chậm), cơ chế phát sóng kích thước (broadcasting), phép tính tổng Einstein (`einsum`) và thao tác theo trục (`axis`).
  * **Pandas / Polars:** Làm sạch dữ liệu, xử lý giá trị khuyết thiếu (missing values), gom nhóm (`groupby`), ghép bảng (`merge`/`join`) và chỉ mục chuỗi thời gian (time-series indexing).
  * **Matplotlib / Seaborn / Plotly:** Trực quan hóa phân phối dữ liệu, đường cong hàm mất mát/độ chính xác (loss/accuracy curves) và ma trận tương quan.

### Khóa học khuyến nghị
* **MIT 6.0001: Nhập môn Khoa học Máy tính & Lập trình Python** (*Introduction to Computer Science and Programming in Python*) — [MIT OCW](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/)
* **MIT Missing Semester: Học kỳ còn thiếu của Khoa học Máy tính** — Dòng lệnh Shell, Git, Vim, Gỡ lỗi & Đo hiệu năng ([missing.csail.mit.edu](https://missing.csail.mit.edu/))

---

## 2. Bốn trụ cột Toán học cho AI

Bạn không cần học thuộc mọi định lý toán học thuần túy, nhưng bắt buộc phải **hiểu trực giác hình học** và **thành thạo phép biến đổi đại số cùng đạo hàm trên ma trận**.

### Trụ cột 1: Đại số tuyến tính (Linear Algebra)
* **Tại sao quan trọng:** Dữ liệu đầu vào, hình ảnh, vector nhúng từ (token embeddings), trọng số mạng nơ-ron và phép toán Chú ý (Attention) trong Transformer đều là vector, ma trận và tensor.
* **Chủ đề cốt lõi:**
  * Vector, không gian vector, tích vô hướng (dot product), chuẩn vector ($L_1$, $L_2$, độ tương đồng cosin — cosine similarity).
  * Phép nhân ma trận và ý nghĩa hình học (phép biến đổi tuyến tính, phép chiếu trực giao).
  * Hạng ma trận (rank), ma trận nghịch đảo, định thức, hệ phương trình tuyến tính.
  * Trị riêng và vector riêng (Eigenvalues & Eigenvectors).
  * Phân rã ma trận: **Phân rã Giá trị Kỳ dị (SVD — Singular Value Decomposition)** — trái tim toán học của giảm chiều PCA, hệ gợi ý và kỹ thuật tinh chỉnh hạng thấp **LoRA** trên LLM.

**Công thức cốt lõi — Phân rã Giá trị Kỳ dị (SVD):** Mọi ma trận thực $A \in \mathbb{R}^{m \times n}$ có hạng $r$ đều phân rã được thành tích của ba ma trận:

$$
A = U \Sigma V^\top = \sum_{i=1}^{r} \sigma_i u_i v_i^\top
$$

Trong đó $U \in \mathbb{R}^{m \times m}$ và $V \in \mathbb{R}^{n \times n}$ là các ma trận trực giao (chứa vector kỳ dị trái $u_i$ và phải $v_i$), còn $\Sigma \in \mathbb{R}^{m \times n}$ là ma trận đường chéo chứa các giá trị kỳ dị giảm dần $\sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_r > 0$. Chỉ cần giữ lại $k \ll r$ thành phần lớn nhất là ta thu được phép xấp xỉ hạng $k$ tối ưu nhất theo chuẩn Frobenius (định lý Eckart–Young).

* **Tài nguyên vàng:**
  * Trực giác hình học: **3Blue1Brown** — *Bản chất Đại số tuyến tính (Essence of Linear Algebra)* ([3blue1brown.com](https://www.3blue1brown.com/))
  * Bài giảng đại học: **MIT 18.06: Đại số tuyến tính** (GS. Gilbert Strang, [MIT OCW](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/) · [Hướng dẫn tự học](../course-guides/mit/mit-1806-linear-algebra.md))
  * Nâng cao sát Học máy: **MIT 18.065: Phương pháp Ma trận trong Học máy** ([MIT OCW](https://ocw.mit.edu/courses/18-065-matrix-methods-in-data-analysis-signal-processing-and-machine-learning-spring-2018/) · [Hướng dẫn tự học](../course-guides/mit/mit-18065-matrix-methods-ml.md))

### Trụ cột 2: Giải tích nhiều biến & Giải tích ma trận
* **Tại sao quan trọng (*Multivariable & Matrix Calculus*):** Toàn bộ quá trình huấn luyện mạng học sâu vận hành dựa trên thuật toán **Lan truyền ngược (Backpropagation)** và các phương pháp tối ưu dựa trên đạo hàm.
* **Chủ đề cốt lõi:**
  * Đạo hàm, quy tắc dây chuyền (**Chain Rule**), đạo hàm riêng (partial derivatives).
  * Vector gradient ($\nabla f$), ma trận **Jacobian**, ma trận **Hessian** (mô tả độ cong và điểm yên ngựa — saddle points).
  * Đạo hàm theo vector và ma trận (Matrix Calculus — đặc biệt thiết yếu để hiểu lan truyền ngược qua tầng Tuyến tính, Softmax và Chuẩn hóa tầng LayerNorm).
  * Khai triển Taylor bậc 1 và bậc 2.
* **Tài nguyên vàng:**
  * Trực giác hình học: **3Blue1Brown** — *Bản chất Giải tích (Essence of Calculus)*
  * Bài giảng đại học: **MIT 18.01SC: Giải tích một biến** ([MIT OCW](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/)) và **MIT 18.02: Giải tích nhiều biến** ([MIT OCW](https://ocw.mit.edu/courses/18-02-multivariable-calculus-fall-2007/))
  * Tài liệu tra cứu nhanh: *Giải tích Ma trận cần thiết cho Học sâu (The Matrix Calculus You Need For Deep Learning)* của Parr & Howard.

### Trụ cột 3: Xác suất, Thống kê & Lý thuyết Thông tin
* **Tại sao quan trọng (*Probability, Statistics & Information Theory*):** Mọi mô hình AI hiện đại — từ bộ phân loại cơ bản đến LLM sinh từng token tiếp theo hay Mô hình Khuếch tán — đều học cách mô hình hóa phân phối xác suất có điều kiện $P(y \mid x)$ hoặc phân phối dữ liệu $P(x)$.
* **Chủ đề cốt lõi:**
  * Xác suất có điều kiện, **Định lý Bayes**, biến ngẫu nhiên rời rạc và liên tục.
  * Các phân phối quan trọng: Bernoulli, Phân loại (Categorical), Chuẩn (Gaussian/Normal), Chuẩn đa biến (Multivariate Normal), Mũ (Exponential), Beta/Dirichlet.
  * Kỳ vọng, phương sai, ma trận hiệp phương sai (Covariance Matrix), Luật số lớn (LLN), Định lý giới hạn trung tâm (CLT).
  * Ước lượng tham số: **Ước lượng Hợp lý Cực đại (MLE — Maximum Likelihood Estimation)** và **Ước lượng Hậu nghiệm Cực đại (MAP — Maximum A Posteriori)**.
  * Kiểm định giả thuyết (thử nghiệm A/B, giá trị p-value, khoảng tin cậy — ứng dụng trực tiếp khi đánh giá mô hình và xây dựng bộ Evals).
  * **Lý thuyết thông tin:** Entropy, **Entropy chéo (Cross-Entropy)** — hàm mất mát cốt lõi của phân loại và LLM, **Phân kỳ KL (KL Divergence)** — nền tảng của VAE, RLHF, DPO, GRPO, và Thông tin tương hỗ (Mutual Information).

**Công thức cốt lõi — Ước lượng Hợp lý Cực đại (MLE) & Entropy Chéo (Cross-Entropy):** Tìm bộ tham số $\theta$ tối đa hóa xác suất sinh ra dữ liệu huấn luyện $\{(x_i, y_i)\}_{i=1}^{N}$ tương đương với việc cực tiểu hóa hàm mất mát logarit âm (Negative Log-Likelihood / Cross-Entropy):

$$
\hat{\theta}_{\text{MLE}} = \arg\max_{\theta} \sum_{i=1}^{N} \log P(y_i \mid x_i; \theta) \;\Longleftrightarrow\; \arg\min_{\theta} \left( -\frac{1}{N} \sum_{i=1}^{N} \log P(y_i \mid x_i; \theta) \right)
$$

Ở góc nhìn Lý thuyết Thông tin, giữa phân phối thật $p$ và phân phối mô hình dự đoán $q$, Entropy chéo liên hệ trực tiếp với Phân kỳ KL qua đẳng thức:

$$
H(p, q) = -\sum_{x} p(x) \log q(x) = H(p) + D_{\text{KL}}(p \parallel q)
$$

Vì $H(p)$ không phụ thuộc vào mô hình $q$, tối thiểu hóa Cross-Entropy chính là kéo phân phối dự đoán $q$ tiệm cận phân phối thật $p$ theo khoảng cách $D_{\text{KL}}$.

* **Tài nguyên vàng:**
  * **Harvard Stat 110: Xác suất** (GS. Joe Blitzstein, [stat110.hsites.harvard.edu](https://stat110.hsites.harvard.edu/))
  * **MIT 18.05: Nhập môn Xác suất & Thống kê** ([MIT OCW](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/))
  * **MIT 6.041SC: Phân tích Hệ thống Xác suất & Xác suất Ứng dụng** ([MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/))

### Trụ cột 4: Tối ưu hóa (Optimization)
* **Tại sao quan trọng:** Huấn luyện mô hình AI về bản chất là bài toán tìm bộ tham số $\theta$ làm cực tiểu hóa hàm mất mát $\mathcal{L}(\theta)$ trong không gian hàng triệu đến hàng trăm tỷ chiều.
* **Chủ đề cốt lõi:**
  * Tập lồi, hàm lồi (Convexity), phân biệt cực tiểu cục bộ và cực tiểu toàn cục.
  * **Hạ gradient (Gradient Descent)**, Hạ gradient ngẫu nhiên (SGD — Stochastic Gradient Descent), Động lượng (Momentum), RMSProp và **Adam / AdamW**.
  * Tối ưu hóa có ràng buộc và Nhân tử Lagrange (nền tảng của SVM và Điều chuẩn).
  * Điều lịch tốc độ học (Learning Rate Scheduling: Khởi động tăng dần — Warmup, Giảm theo cosin — Cosine Decay).

**Công thức cốt lõi — Quy tắc cập nhật Hạ gradient (Gradient Descent):** Tại mỗi bước lặp $t$, vector tham số $\theta_t$ được dịch chuyển ngược hướng vector gradient của hàm mất mát $\mathcal{L}$ với bước nhảy (tốc độ học) $\eta > 0$:

$$
\theta_{t+1} = \theta_t - \eta \nabla_{\theta} \mathcal{L}(\theta_t)
$$

Do $\nabla_{\theta} \mathcal{L}(\theta_t)$ chỉ hướng hàm mất mát tăng dốc nhất cục bộ, việc bước theo hướng $-\nabla_{\theta} \mathcal{L}(\theta_t)$ với $\eta$ chọn hợp lý sẽ giúp giảm dần sai số $\mathcal{L}(\theta)$ tiến về điểm cực tiểu.

* **Tài nguyên vàng:**
  * Nhập môn: Chương 7 sách *Toán học cho Học máy (Mathematics for Machine Learning)* ([mml-book.com](https://mml-book.com))
  * Chuyên sâu (học ở giai đoạn sau): **CMU 10-725: Tối ưu hóa Lồi (Convex Optimization)** ([stat.cmu.edu/~ryantibs/convexopt](https://www.stat.cmu.edu/~ryantibs/convexopt/))

---

## 3. Sách nền tảng khuyên dùng cho Giai đoạn 1

* **Toán học cho Học máy (*Mathematics for Machine Learning*)** — Deisenroth, Faisal, Ong: Sách giáo khoa miễn phí chính thức ([mml-book.com](https://mml-book.com)), cô đọng đúng phần toán thiết yếu nhất cho AI.
* **Nhập môn Xác suất (*Introduction to Probability*)** — Blitzstein & Hwang: Bản đọc trực tuyến miễn phí ([probabilitybook.net](http://probabilitybook.net/)), song hành tuyệt vời cùng khóa Harvard Stat 110.

---

## 4. Bài tập & Dự án cột mốc bắt buộc (Milestone Projects)

1. **Tự cài đặt Hồi quy Tuyến tính & Hồi quy Logistic từ đầu bằng NumPy (*Linear & Logistic Regression from Scratch*):** Viết hoàn chỉnh hai thuật toán chỉ sử dụng `numpy` (tự tính đạo hàm giải tích, cài đặt vòng lặp Hạ gradient và kiểm chứng độ chính xác của gradient bằng phương pháp sai phân hữu hạn — numerical gradient checking).
2. **Nén ảnh bằng Phân rã Giá trị Kỳ dị (SVD):** Tải một ảnh màu RGB bất kỳ, dùng `np.linalg.svd` để giữ lại $k$ giá trị kỳ dị lớn nhất ($k = 5, 20, 50, 100$), so sánh tỷ lệ nén dung lượng lưu trữ và sai số tái tạo theo chuẩn Frobenius.
3. **Phân tích Dữ liệu Khám phá (EDA — Exploratory Data Analysis) chuyên sâu:** Chọn một bộ dữ liệu thực tế (ví dụ: bất động sản, y tế hoặc giao dịch tài chính), tiến hành làm sạch, xử lý ngoại lai, kiểm định giả thuyết thống kê và lập báo cáo trực quan hóa hoàn chỉnh.

---

## 5. Danh sách tự kiểm tra năng lực Giai đoạn 1

- [ ] Viết mã Python sạch sẽ, sử dụng thành thạo vector hóa trong NumPy thay cho các vòng lặp lồng nhau kém hiệu quả.
- [ ] Hiểu rõ phép nhân ma trận, cơ chế broadcasting, phân rã SVD, đạo hàm riêng, Quy tắc dây chuyền và giải thích được vì sao Hạ gradient tiến về điểm cực tiểu.
- [ ] Giải thích mạch lạc mối liên hệ toán học giữa **Ước lượng Hợp lý Cực đại (MLE)**, **Hàm mất mát Entropy Chéo (Cross-Entropy Loss)** và **Phân kỳ KL (KL Divergence)**.
- [ ] Hoàn thành tối thiểu 2 dự án cột mốc ở Mục 4 và lưu trữ mã nguồn, tài liệu mô tả bài bản trên GitHub.

---

## Nguồn bản gốc

- **Tài liệu gốc 1:** [MIT 18.06: Đại số tuyến tính (Linear Algebra)](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/) — *Viện Công nghệ Massachusetts (MIT) — GS. Gilbert Strang*
  - **Loại nguồn:** Khóa học đại học chính thức (`official-course`)
  - **Giấy phép & Bản quyền:** MIT OCW (CC BY-NC-SA 4.0).
- **Tài liệu gốc 2:** [MIT 6.0001: Nhập môn Khoa học Máy tính & Lập trình Python (Introduction to CS and Programming in Python)](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/) — *Viện Công nghệ Massachusetts (MIT)*
  - **Loại nguồn:** Khóa học đại học chính thức (`official-course`)
  - **Giấy phép & Bản quyền:** MIT OCW (CC BY-NC-SA 4.0).
- **Tài liệu gốc 3:** [Harvard Stat 110: Xác suất (Probability)](https://stat110.hsites.harvard.edu/) — *Đại học Harvard — GS. Joe Blitzstein*
  - **Loại nguồn:** Khóa học đại học chính thức (`official-course`)
  - **Giấy phép & Bản quyền:** Tài liệu khóa học công khai (biên soạn & Việt hóa có trích dẫn nguồn).
- **Tài liệu gốc 4:** [Toán học cho Học máy (Mathematics for Machine Learning)](https://mml-book.com) — *Marc Peter Deisenroth, A. Aldo Faisal & Cheng Soon Ong*
  - **Loại nguồn:** Giáo trình mở (`open-textbook`)
  - **Giấy phép & Bản quyền:** Sách giáo khoa PDF miễn phí cho mục đích tự học (biên soạn & Việt hóa có trích dẫn nguồn).
- **Lưu ý chuyển ngữ:** Trang học liệu này được biên soạn và Việt hóa phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; vui lòng truy cập các đường dẫn gốc để theo dõi bài giảng, bài tập và bản cập nhật mới nhất từ nhà trường và tác giả.
