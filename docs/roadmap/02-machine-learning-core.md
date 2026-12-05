---
title: "Giai đoạn 2: Học máy cốt lõi (Classical Machine Learning)"
shortTitle: "GĐ 2: Học máy cốt lõi"
description: "Nắm vững tư duy mô hình hóa thống kê, các thuật toán Học máy kinh điển (Hồi quy, Phân loại, SVM, Cây quyết định, GBDT), kỹ thuật tạo đặc trưng, chống quá khớp và đánh giá mô hình khoa học."
category: "roadmap"
level: "intermediate"
estimatedHours: 180
order: 2
tags: ["Học máy", "Học có giám sát", "Học không giám sát", "GBDT", "Scikit-learn", "Đánh giá mô hình"]
prerequisites:
  - "Hoàn thành Giai đoạn 1: Nền tảng Toán học, Lập trình & Khoa học Dữ liệu"
  - "Thành thạo Python, NumPy, Pandas, Đại số tuyến tính và Xác suất – Thống kê cơ bản"
lastVerified: "2026-12-05"
sources:
  - title: "CS229: Học máy (Machine Learning)"
    organization: "Đại học Stanford (Stanford University)"
    url: "http://cs229.stanford.edu/"
    type: "official-course"
    license: "Tài liệu khóa học công khai (biên soạn & Việt hóa có trích dẫn nguồn)"
  - title: "10-301 / 10-601: Nhập môn Học máy (Introduction to Machine Learning)"
    organization: "Đại học Carnegie Mellon (CMU)"
    url: "https://www.mlcourse.org/"
    type: "official-course"
    license: "Tài liệu khóa học công khai (biên soạn & Việt hóa có trích dẫn nguồn)"
  - title: "6.390 (6.036): Nhập môn Học máy (Introduction to Machine Learning)"
    organization: "Viện Công nghệ Massachusetts (MIT)"
    url: "https://introml.mit.edu/"
    type: "official-course"
    license: "Tài liệu khóa học công khai (biên soạn & Việt hóa có trích dẫn nguồn)"
  - title: "CS188: Nhập môn Trí tuệ Nhân tạo (Introduction to Artificial Intelligence)"
    organization: "Đại học California, Berkeley (UC Berkeley)"
    url: "https://inst.eecs.berkeley.edu/~cs188/"
    type: "official-course"
    license: "Tài liệu khóa học công khai (biên soạn & Việt hóa có trích dẫn nguồn)"
---

# Giai đoạn 2: Học máy cốt lõi (Classical Machine Learning)

> **Thời lượng ước tính:** 8–12 tuần (15–20 giờ/tuần, tương đương ~180 giờ tự học)  
> **Cấp độ:** Người mới bắt đầu → Trung cấp (Beginner → Intermediate)  
> **Tiền đề:** Hoàn thành [Giai đoạn 1: Nền tảng Toán học, Lập trình & Khoa học Dữ liệu](./01-foundations-math-and-programming.md)  
> **Mục tiêu:** Nắm vững tư duy mô hình hóa thống kê, các thuật toán Học máy kinh điển, quy trình kỹ thuật tạo đặc trưng (Feature Engineering), chống quá khớp (Overfitting) và phương pháp đánh giá mô hình khoa học.

---

## 1. Tại sao vẫn phải học Học máy cổ điển trong kỷ nguyên LLM?

* **Thống trị trên dữ liệu dạng bảng (Tabular Data):** Trong tài chính, thương mại điện tử, logistics, dự báo nhu cầu hay phát hiện gian lận, các mô hình **Cây quyết định tăng cường độ dốc (GBDT — Gradient Boosted Decision Trees)** như `XGBoost`, `LightGBM`, `CatBoost` vẫn thường đạt độ chính xác vượt trội và tối ưu chi phí vận hành hơn Học sâu/LLM gấp hàng chục lần.
* **Tư duy nền tảng bất biến:** Đánh đổi Độ chệch – Phương sai (Bias–Variance Tradeoff), Điều chuẩn (Regularization), Kiểm định chéo (Cross-Validation), Rò rỉ dữ liệu (Data Leakage), Thước đo đánh giá (Evaluation Metrics) và Phân tích lỗi (Error Analysis) là những nguyên lý cốt lõi áp dụng nguyên vẹn cho cả Học sâu và LLM.

---

## 2. Bản đồ kiến thức cốt lõi

### A. Học có giám sát (Supervised Learning)
* **Hồi quy (Regression):**
  * Hồi quy tuyến tính (Linear Regression: Phương trình chuẩn — Normal Equation so với Hạ gradient), Hồi quy đa thức (Polynomial Regression).
  * Điều chuẩn (Regularization): **Hồi quy Ridge ($L_2$)**, **Hồi quy Lasso ($L_1$)**, ElasticNet và cách diễn giải theo xác suất Bayes (tiên nghiệm Gaussian ứng với $L_2$, tiên nghiệm Laplace ứng với $L_1$).

**Công thức cốt lõi — Điều chuẩn Ridge ($L_2$) và Lasso ($L_1$):** Nhằm hạn chế hiện tượng quá khớp khi trọng số $w$ trở nên quá lớn, ta bổ sung số hạng phạt có cường độ $\lambda \ge 0$ vào sai số bình phương trung bình:

$$
\mathcal{L}_{\text{Ridge}}(w) = \frac{1}{N} \sum_{i=1}^{N} \big(y_i - w^\top x_i\big)^2 + \lambda \|w\|_2^2
$$

$$
\mathcal{L}_{\text{Lasso}}(w) = \frac{1}{N} \sum_{i=1}^{N} \big(y_i - w^\top x_i\big)^2 + \lambda \|w\|_1
$$

Phạt $L_2$ (Ridge) co nhỏ đồng đều các trọng số giúp bài toán ổn định số học khi các đặc trưng đa cộng tuyến; trong khi phạt $L_1$ (Lasso) đẩy nhiều trọng số về đúng $0$, tạo nghiệm thưa và thực hiện chọn lọc đặc trưng tự động.

* **Phân loại (Classification):**
  * **Hồi quy Logistic (Logistic Regression)** cho bài toán nhị phân và **Hồi quy Softmax (Softmax Regression)** cho phân loại đa lớp.
  * Mô hình Tạo sinh so với Mô hình Phân biệt (Generative vs. Discriminative): **Naive Bayes**, Phân tích Phân biệt Gaussian (GDA/LDA/QDA).
  * **k-Láng giềng gần nhất (k-NN — k-Nearest Neighbors)** và bài toán tìm kiếm láng giềng gần đúng — nền tảng trực tiếp của **Tìm kiếm Vector (Vector Search / HNSW)** trong hệ thống RAG hiện đại.
  * **Máy vector hỗ trợ (SVM — Support Vector Machines):** Lề cực đại (Maximum Margin), Lề mềm (Soft Margin) và Thủ thuật hạt nhân (Kernel Trick: RBF, Đa thức).

**Công thức cốt lõi — Hồi quy Logistic & Entropy Chéo Nhị phân (Binary Cross-Entropy):** Mô hình ánh xạ tổ hợp tuyến tính $w^\top x_i + b$ sang xác suất $\hat{y}_i \in (0, 1)$ qua hàm Sigmoid $\sigma(\cdot)$ và cực tiểu hóa hàm mất mát Entropy chéo nhị phân:

$$
\hat{y}_i = \sigma(w^\top x_i + b) = \frac{1}{1 + e^{-(w^\top x_i + b)}}, \qquad \mathcal{L}_{\text{BCE}} = -\frac{1}{N}\sum_{i=1}^{N} \Big[ y_i \log \hat{y}_i + (1 - y_i)\log(1 - \hat{y}_i) \Big]
$$

* **Mô hình cây & Phương pháp tổ hợp (Tree-based & Ensemble Methods):**
  * Cây quyết định (Decision Trees: thuật toán CART, chỉ số bất thuần Gini, Độ lợi thông tin — Information Gain / Entropy).
  * Phương pháp đóng gói (Bagging) và **Rừng ngẫu nhiên (Random Forests)**.
  * Phương pháp tăng cường (Boosting): AdaBoost, **Tăng cường độ dốc (GBDT — Gradient Boosting)**, `XGBoost`, `LightGBM`, `CatBoost`.
  * Xếp chồng mô hình (Stacking) và Trộn dự đoán (Blending).

### B. Học không giám sát (Unsupervised Learning)
* **Phân cụm (Clustering):** k-Means (và khởi tạo k-Means++), Phân cụm phân cấp (Hierarchical Clustering), DBSCAN / HDBSCAN, **Mô hình Hỗn hợp Gaussian (GMM — Gaussian Mixture Models)** và thuật toán **Kỳ vọng – Cực đại hóa (EM — Expectation-Maximization)**.
* **Giảm chiều dữ liệu & Trực quan hóa:** **Phân tích Thành phần Chính (PCA — Principal Component Analysis)**, SVD, t-SNE và **UMAP** (công cụ cực kỳ hữu ích khi khảo sát không gian vector nhúng của LLM).
* **Phát hiện bất thường (Anomaly Detection):** Rừng cô lập (Isolation Forest), SVM một lớp (One-Class SVM) và phương pháp ước lượng mật độ xác suất.

### C. Quy trình kỹ nghệ Học máy ứng dụng (Applied ML Craft)
* **Chia tập dữ liệu chuẩn mực:** Chia tập Huấn luyện / Kiểm định / Kiểm thử (Train / Validation / Test), **Kiểm định chéo K-phần phân tầng (Stratified K-Fold)**, **Chia theo chuỗi thời gian (Time-Series Split)** nhằm ngăn chặn triệt để rò rỉ dữ liệu tương lai (Data Leakage).
* **Kỹ thuật tạo đặc trưng (Feature Engineering):** Xử lý dữ liệu khuyết thiếu, mã hóa biến phân loại (One-Hot, Target Encoding, Frequency Encoding), chuẩn hóa thang đo (`StandardScaler`, `RobustScaler`), biến đổi phi tuyến (`log`, Box-Cox), trích xuất đặc trưng thời gian và tương tác giữa các biến.
* **Thước đo đánh giá (Evaluation Metrics):**
  * Phân loại: Ma trận nhầm lẫn (Confusion Matrix), Độ chính xác dương (Precision), Độ nhạy (Recall), điểm $F_1$, **ROC-AUC**, **PR-AUC** (đặc biệt quan trọng với dữ liệu mất cân bằng — Imbalanced Data), Log-Loss và Hiệu chuẩn xác suất (Calibration / Brier Score).
  * Hồi quy: MAE, MSE, RMSE, MAPE, hệ số xác định $R^2$.
  * Xếp hạng & Tìm kiếm (Ranking/Search): MRR, MAP@K, **NDCG@K** (dùng rộng rãi để đánh giá bộ truy xuất — Retriever trong RAG).
* **Chẩn đoán & Tinh chỉnh mô hình:** Đường cong học tập (Learning Curves — chẩn đoán Độ chệch cao hay Phương sai cao), Tối ưu siêu tham số (Grid Search, Random Search, Tối ưu hóa Bayes với `Optuna`), Giải thích mô hình (`SHAP`, Tầm quan trọng đặc trưng — Feature Importance, Biểu đồ phụ thuộc riêng phần — PDP).

**Công thức cốt lõi — Phân rã Đánh đổi Độ chệch – Phương sai (Bias–Variance Tradeoff):** Với dữ liệu sinh theo $y = f(x) + \varepsilon$ (nhiễu $\varepsilon$ có trung bình $0$, phương sai $\sigma_\varepsilon^2$), sai số bình phương kỳ vọng của mô hình ước lượng $\hat{f}(x)$ tách thành ba thành phần độc lập:

$$
\mathbb{E}\!\left[\big(y - \hat{f}(x)\big)^2\right] = \underbrace{\big(\mathbb{E}[\hat{f}(x)] - f(x)\big)^2}_{\mathrm{Bias}^2} + \underbrace{\mathbb{E}\!\left[\big(\hat{f}(x) - \mathbb{E}[\hat{f}(x)]\big)^2\right]}_{\mathrm{Variance}} + \underbrace{\sigma_\varepsilon^2}_{\mathrm{Noise}}
$$

Trong đó $\mathrm{Bias}^2$ là **Độ chệch bình phương**, $\mathrm{Variance}$ là **Phương sai**, và $\sigma_\varepsilon^2$ là **Nhiễu bất khả kháng**. Mô hình quá đơn giản gây **Độ chệch cao (dưới khớp — Underfitting)**; mô hình quá phức tạp gây **Phương sai cao (quá khớp — Overfitting)**. Mọi kỹ thuật điều chuẩn, tăng dữ liệu hay tổ hợp mô hình đều nhằm tìm điểm cân bằng tối ưu giữa hai đại lượng này.

### D. Nhập môn Trí tuệ Nhân tạo cổ điển (Tùy chọn)
*Mảng kiến thức bổ trợ rất giá trị về Tìm kiếm, Lập luận xác suất và Lập kế hoạch:*
* Tìm kiếm không thông tin và có thông tin (BFS, DFS, UCS, thuật toán **A\***).
* Bài toán thỏa mãn ràng buộc (CSP — Constraint Satisfaction Problems), tìm kiếm đối kháng (Minimax, Cắt tỉa Alpha-Beta, **Tìm kiếm cây Monte Carlo — MCTS**, nền tảng của AlphaGo và kỹ thuật tìm kiếm suy luận trong LLM).
* Quy trình Quyết định Markov (MDP — Markov Decision Processes) và Mạng Bayes (Bayesian Networks).

---

## 3. Khóa học đại học & thực hành tốt nhất cho Giai đoạn 2

| Khóa học | Trường / Nguồn | Điểm nổi bật | Học liệu tiếng Việt | Đường dẫn gốc |
| :--- | :--- | :--- | :--- | :--- |
| **Chuyên ngành Học máy (Machine Learning Specialization)** | DeepLearning.AI (Andrew Ng) | Khởi đầu mượt mà, trực quan, dễ tiếp cận nhất cho người mới | — | [deeplearning.ai](https://www.deeplearning.ai/) |
| **CS229: Học máy (Machine Learning)** | Đại học Stanford | Giáo trình kinh điển số 1 về lý thuyết toán và suy diễn thống kê trong Học máy | [Hướng dẫn tự học](../course-guides/stanford/cs229-machine-learning.md) | [cs229.stanford.edu](http://cs229.stanford.edu/) |
| **10-301 / 10-601: Nhập môn Học máy (Intro to ML)** | Đại học Carnegie Mellon (CMU) | Cân bằng xuất sắc giữa toán học, bài tập lập trình từ đầu và ứng dụng thực tế | [Hướng dẫn tự học](../course-guides/cmu/cmu-10601-intro-ml.md) | [mlcourse.org](https://www.mlcourse.org/) |
| **6.390 (6.036): Nhập môn Học máy (Intro to ML)** | Viện Công nghệ Massachusetts (MIT) | Rèn tư duy thiết kế thuật toán và nền tảng học máy bài bản theo chuẩn MIT | — | [introml.mit.edu](https://introml.mit.edu/) |
| **CS4780: Học máy cho Hệ thống Thông minh** | Đại học Cornell (GS. Kilian Weinberger) | Bài giảng viết bảng cực kỳ lôi cuốn, truyền đạt trực giác toán học sắc bén | — | [cs.cornell.edu/courses/cs4780](https://www.cs.cornell.edu/courses/cs4780/) |
| **CS188: Nhập môn Trí tuệ Nhân tạo** / **CS221** | UC Berkeley / Stanford | Nền tảng AI cổ điển (Tìm kiếm, MDP, Suy diễn xác suất) kèm chuỗi dự án Pac-Man | [Hướng dẫn tự học](../course-guides/global/berkeley-cs188-intro-ai.md) | [inst.eecs.berkeley.edu/~cs188](https://inst.eecs.berkeley.edu/~cs188/) |

> Xem mô tả chi tiết giáo trình, giảng viên và tài liệu của từng môn trong [Danh mục Khóa học AI Tổng hợp](../courses/README.md).

---

## 4. Bộ công cụ thực hành tiêu chuẩn

* **Học máy cốt lõi (Core ML):** `scikit-learn` (nắm chắc `Pipeline`, `ColumnTransformer`, `GridSearchCV`).
* **Cây tăng cường độ dốc (Gradient Boosting):** `xgboost`, `lightgbm`, `catboost`.
* **Tinh chỉnh siêu tham số & Diễn giải mô hình:** `optuna`, `shap`.
* **Theo dõi thực nghiệm (Experiment Tracking):** `MLflow` hoặc `Weights & Biases (wandb)`.

---

## 5. Dự án cột mốc bắt buộc (Milestone Projects)

1. **Tự cài đặt bộ thuật toán Học máy cổ điển không dùng `scikit-learn`:** Tự lập trình `DecisionTree`, `RandomForest`, `k-Means` và `PCA` hoàn toàn bằng NumPy thuần, sau đó đối chiếu kết quả và tốc độ với bản chuẩn của `scikit-learn`.
2. **Dự án Học máy dữ liệu bảng đầu–cuối (*End-to-End Tabular ML*):** Giải quyết một bài toán thực tế (ví dụ: *Phát hiện gian lận thẻ tín dụng*, *Dự đoán khách hàng rời bỏ* hoặc *Dự báo nhu cầu* trên Kaggle). Quy trình bắt buộc gồm:
   * Mô hình cơ sở đơn giản (Baseline) → Tạo đặc trưng có kiểm chứng qua Kiểm định chéo → So sánh Logistic Regression / Random Forest / LightGBM / CatBoost → Tối ưu siêu tham số bằng Optuna → Giải thích dự đoán bằng SHAP → Phân tích sâu các mẫu dự đoán sai (Error Analysis).
3. **Hệ thống Gợi ý / Phân đoạn Khách hàng:** Kết hợp giảm chiều và phân cụm (`UMAP` + `HDBSCAN`/`GMM`) hoặc phân rã ma trận (`SVD`/`ALS`) kèm đánh giá chất lượng xếp hạng bằng `Recall@K` và `NDCG@K`.

---

## 6. Danh sách tự kiểm tra năng lực Giai đoạn 2

- [ ] Giải thích rõ sự khác biệt giữa **Độ chệch (Bias)** và **Phương sai (Variance)**, đồng thời biết chính xác cần áp dụng biện pháp nào khi mô hình bị dưới khớp (underfitting) hay quá khớp (overfitting).
- [ ] Nhận diện và ngăn chặn triệt để mọi dạng **Rò rỉ dữ liệu (Data Leakage)** — đặc biệt khi chuẩn hóa thang đo, điền giá trị khuyết thiếu hoặc xử lý dữ liệu chuỗi thời gian.
- [ ] Thành thạo đường ống `scikit-learn Pipeline`, các thư viện `LightGBM`/`XGBoost`, tối ưu với `Optuna` và giải thích mô hình bằng `SHAP`.
- [ ] Lựa chọn đúng thước đo đánh giá gắn với mục tiêu nghiệp vụ thực tế (ví dụ: không dùng Độ chính xác tổng — Accuracy cho tập dữ liệu mất cân bằng tỷ lệ 99:1).

---

## Nguồn bản gốc

- **Tài liệu gốc 1:** [CS229: Học máy (Machine Learning)](http://cs229.stanford.edu/) — *Đại học Stanford (Stanford University)*
  - **Loại nguồn:** Khóa học đại học chính thức (`official-course`)
  - **Giấy phép & Bản quyền:** Tài liệu khóa học công khai (biên soạn & Việt hóa có trích dẫn nguồn).
- **Tài liệu gốc 2:** [10-301 / 10-601: Nhập môn Học máy (Introduction to Machine Learning)](https://www.mlcourse.org/) — *Đại học Carnegie Mellon (CMU)*
  - **Loại nguồn:** Khóa học đại học chính thức (`official-course`)
  - **Giấy phép & Bản quyền:** Tài liệu khóa học công khai (biên soạn & Việt hóa có trích dẫn nguồn).
- **Tài liệu gốc 3:** [6.390 (6.036): Nhập môn Học máy (Introduction to Machine Learning)](https://introml.mit.edu/) — *Viện Công nghệ Massachusetts (MIT)*
  - **Loại nguồn:** Khóa học đại học chính thức (`official-course`)
  - **Giấy phép & Bản quyền:** Tài liệu khóa học công khai (biên soạn & Việt hóa có trích dẫn nguồn).
- **Tài liệu gốc 4:** [CS188: Nhập môn Trí tuệ Nhân tạo (Introduction to Artificial Intelligence)](https://inst.eecs.berkeley.edu/~cs188/) — *Đại học California, Berkeley (UC Berkeley)*
  - **Loại nguồn:** Khóa học đại học chính thức (`official-course`)
  - **Giấy phép & Bản quyền:** Tài liệu khóa học công khai (biên soạn & Việt hóa có trích dẫn nguồn).
- **Lưu ý chuyển ngữ:** Trang học liệu này được biên soạn và Việt hóa phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; vui lòng truy cập các đường dẫn gốc để theo dõi bài giảng, bài tập và bản cập nhật mới nhất từ nhà trường và tác giả.
