---
title: "Từ điển thuật ngữ Trí tuệ Nhân tạo Anh–Việt"
shortTitle: "Từ điển thuật ngữ AI"
description: "Hệ thống 135 thuật ngữ cốt lõi về Toán AI, Học máy, Học sâu, LLM, Tác tử AI và Hệ thống GPU kèm bản dịch tiếng Việt chuẩn và giải thích dễ hiểu."
category: "resources"
level: "all"
estimatedHours: 6
order: 2
tags:
  - "Từ điển AI"
  - "Thuật ngữ Anh-Việt"
  - "Toán AI"
  - "Machine Learning"
  - "Deep Learning"
  - "LLM"
  - "RAG"
  - "AI Agents"
  - "ML Systems"
prerequisites:
  - "Không yêu cầu kiến thức tiên quyết — phù hợp tra cứu song song ở mọi giai đoạn tự học AI"
lastVerified: "2026-12-05"
sources:
  - title: "Machine Learning Glossary"
    organization: "Google for Developers"
    url: "https://developers.google.com/machine-learning/glossary"
    type: "documentation"
    license: "Tài liệu tham khảo mở CC BY 4.0 (biên soạn & Việt hóa có trích dẫn nguồn)"
  - title: "CS229: Machine Learning — Ghi chú bài giảng & Thuật ngữ nền tảng"
    organization: "Stanford University"
    url: "http://cs229.stanford.edu/"
    type: "official-course"
    license: "Tài liệu khóa học công khai của Stanford University (biên soạn & Việt hóa có trích dẫn nguồn)"
  - title: "CS224n: Natural Language Processing with Deep Learning"
    organization: "Stanford University"
    url: "https://web.stanford.edu/class/cs224n/"
    type: "official-course"
    license: "Tài liệu khóa học công khai của Stanford University (biên soạn & Việt hóa có trích dẫn nguồn)"
  - title: "Hugging Face LLM Course"
    organization: "Hugging Face"
    url: "https://huggingface.co/learn/llm-course/chapter0/1"
    type: "open-course"
    license: "Apache 2.0 / Khóa học nguồn mở công khai (biên soạn & Việt hóa có trích dẫn nguồn)"
  - title: "PyTorch Documentation & Glossary"
    organization: "PyTorch Foundation"
    url: "https://pytorch.org/docs/stable/index.html"
    type: "documentation"
    license: "BSD-3-Clause / Tài liệu kỹ thuật nguồn mở (biên soạn & Việt hóa có trích dẫn nguồn)"
---

# Từ điển thuật ngữ Trí tuệ Nhân tạo Anh–Việt

Từ điển này tổng hợp **135 thuật ngữ cốt lõi** xuyên suốt 6 trụ cột của ngành Trí tuệ Nhân tạo hiện đại: từ Toán nền tảng, Học máy cổ điển, Học sâu, Mô hình Ngôn ngữ Lớn (LLM) cho tới RAG, Tác tử AI và Hệ thống GPU sản xuất. Mỗi mục đều đi kèm bản dịch tiếng Việt chuẩn học thuật, giải thích bản chất ngắn gọn và ngữ cảnh ứng dụng thực tế giúp bạn đọc hiểu tài liệu tiếng Việt đồng thời tra cứu trơn tru giáo trình, bài báo khoa học và mã nguồn quốc tế.

> **Mẹo tra cứu:** Khi học theo lộ trình `studyAIPlatform`, hãy ghi nhớ song song cặp **Thuật ngữ tiếng Việt (English Term)** để vừa nắm chắc trực giác khái niệm, vừa không bỡ ngỡ khi đọc tài liệu của Stanford, MIT, CMU, PyTorch hay Hugging Face.

---

## 1. Toán học, Xác suất và Tối ưu hóa

| Thuật ngữ tiếng Anh | Bản dịch tiếng Việt chuẩn | Giải thích ngắn gọn | Ngữ cảnh ứng dụng |
| :--- | :--- | :--- | :--- |
| **Eigenvalue & Eigenvector** | Giá trị riêng & Vector riêng | Cặp số vô hướng và vector khác không mà khi nhân với một ma trận vuông chỉ bị co giãn phương chứ không đổi hướng. | Phân tích thành phần chính (PCA), phân tích phổ đồ thị và ổn định động lực học mạng nơ-ron. |
| **Singular Value Decomposition (SVD)** | Phân rã giá trị kỳ dị | Phương pháp phân tách bất kỳ ma trận chữ nhật nào thành tích ba ma trận gồm hai ma trận trực giao và một ma trận đường chéo không âm. | Giảm chiều dữ liệu, hệ thống gợi ý, nén trọng số mô hình và xấp xỉ hạng thấp kiểu LoRA. |
| **Dot Product & Cosine Similarity** | Tích vô hướng & Độ tương đồng Cosin | Tích vô hướng đo mức độ cùng chiều và độ lớn giữa hai vector; độ tương đồng Cosin chuẩn hóa theo độ dài để chỉ đo góc giữa chúng. | Tính điểm chú ý trong Transformer và tìm kiếm ngữ nghĩa trong cơ sở dữ liệu vector. |
| **Matrix Rank & Low-Rank Approximation** | Hạng ma trận & Xấp xỉ hạng thấp | Số hàng hoặc cột độc lập tuyến tính tối đa của ma trận; xấp xỉ hạng thấp thay thế ma trận lớn bằng tích các ma trận nhỏ hơn để tiết kiệm bộ nhớ. | Hiểu bậc tự do của biểu diễn dữ liệu, tinh chỉnh tham số hiệu quả (LoRA) và nén ma trận. |
| **Gradient** | Véc-tơ độ dốc (Gradient) | Vector chứa toàn bộ đạo hàm riêng bậc nhất của hàm nhiều biến, chỉ ra hướng làm hàm tăng nhanh nhất tại một điểm. | Thuật toán hạ gradient để cập nhật trọng số theo chiều ngược lại nhằm giảm hàm mất mát. |
| **Jacobian Matrix** | Ma trận Jacobian | Ma trận chứa tất cả đạo hàm riêng bậc nhất của một hàm vector theo các biến đầu vào, biểu diễn phép xấp xỉ tuyến tính cục bộ. | Áp dụng quy tắc dây chuyền nhiều biến trong lan truyền ngược và mô hình luồng chuẩn hóa. |
| **Hessian Matrix** | Ma trận Hessian | Ma trận vuông chứa các đạo hàm riêng bậc hai của hàm vô hướng, mô tả độ cong cục bộ của mặt hàm mất mát. | Phân biệt cực tiểu, cực đại, điểm yên ngựa và thiết kế phương pháp tối ưu bậc hai (Newton, L-BFGS). |
| **Convexity** | Tính lồi | Tính chất của hàm số hoặc tập hợp mà mọi đoạn thẳng nối hai điểm đều nằm phía trên đồ thị, đảm bảo mọi cực tiểu cục bộ cũng là cực tiểu toàn cục. | Đảm bảo hội tụ toàn cục cho Hồi quy tuyến tính, Hồi quy Logistic, SVM và lý thuyết tối ưu (Stanford EE364A). |
| **Probability Distribution** | Phân phối xác suất | Quy luật gán xác suất cho mọi giá trị có thể của biến ngẫu nhiên rời rạc (PMF) hoặc liên tục (PDF), như phân phối Chuẩn hay Bernoulli. | Mô hình hóa nhiễu dữ liệu, khởi tạo trọng số mạng nơ-ron và sinh văn bản/ảnh từ phân phối học được. |
| **Expectation (Expected Value)** | Kỳ vọng toán học | Giá trị trung bình theo trọng số xác suất của một biến ngẫu nhiên trên toàn bộ không gian mẫu. | Định nghĩa hàm rủi ro kỳ vọng trong học thống kê và tổng phần thưởng kỳ vọng trong Học tăng cường. |
| **Variance & Covariance** | Phương sai & Hiệp phương sai | Phương sai đo độ phân tán quanh trung bình của một biến; hiệp phương sai đo mức độ hai biến cùng biến thiên theo nhau. | Xây dựng ma trận hiệp phương sai trong PCA, phân tích đánh đổi Độ chệch – Phương sai và chuẩn hóa dữ liệu. |
| **Bayes' Theorem** | Định lý Bayes | Quy tắc cập nhật xác suất hậu nghiệm của giả thuyết khi quan sát thêm dữ liệu mới dựa trên xác suất tiên nghiệm và hàm hợp lý. | Phân loại Naive Bayes, suy diễn Bayes, ước lượng MAP và đánh giá độ bất định của mô hình. |
| **Maximum Likelihood Estimation (MLE)** | Ước lượng hợp lý cực đại | Phương pháp tìm tham số mô hình sao cho xác suất sinh ra tập dữ liệu quan sát được đạt giá trị lớn nhất. | Nền tảng toán học của hồi quy bình phương tối thiểu, hồi quy logistic và huấn luyện mô hình ngôn ngữ. |
| **Maximum A Posteriori (MAP)** | Ước lượng hậu nghiệm cực đại | Mở rộng của MLE có bổ sung phân phối tiên nghiệm lên tham số, giúp tích hợp tri thức trước và tránh quá khớp khi ít dữ liệu. | Cơ sở xác suất trực tiếp giải thích cho điều chuẩn L2 (tiên nghiệm Gauss) và L1 (tiên nghiệm Laplace). |
| **Cross-Entropy** | Entropy chéo | Thước đo mức độ sai lệch giữa phân phối xác suất dự đoán của mô hình so với phân phối nhãn thực tế. | Hàm mất mát tiêu chuẩn cho bài toán phân loại đa lớp và dự đoán token kế tiếp trong LLM. |
| **KL Divergence (Kullback–Leibler Divergence)** | Độ phân kỳ KL | Thước đo bất đối xứng biểu thị lượng thông tin mất đi khi dùng một phân phối xấp xỉ để mô tả phân phối gốc. | Ràng buộc không gian ẩn trong VAE, chưng cất tri thức và giữ chính sách RLHF không lệch xa mô hình gốc. |
| **Loss Function (Objective Function)** | Hàm mất mát (Hàm mục tiêu) | Hàm toán học định lượng sai số giữa dự đoán của mô hình và giá trị mục tiêu để quá trình tối ưu cực tiểu hóa. | MSE cho hồi quy, Cross-Entropy cho phân loại và InfoNCE cho học tương phản. |
| **Backpropagation** | Lan truyền ngược | Thuật toán áp dụng quy tắc dây chuyền từ lớp đầu ra ngược về đầu vào để tính chính xác gradient theo mọi trọng số với chi phí tối ưu. | Trụ cột huấn luyện mọi mạng nơ-ron sâu trong PyTorch, JAX và khóa học CS231n, Micrograd. |
| **Stochastic Gradient Descent (SGD)** | Hạ gradient ngẫu nhiên | Phương pháp cập nhật trọng số dựa trên gradient ước lượng từ một mẫu hoặc một lô nhỏ (mini-batch) thay vì toàn bộ tập dữ liệu. | Huấn luyện mô hình quy mô lớn vượt giới hạn RAM, thường kết hợp động lượng (Momentum) trong thị giác máy tính. |
| **Regularization (L1 / L2)** | Điều chuẩn (Chính quy hóa L1 / L2) | Kỹ thuật cộng thêm thành phần phạt độ lớn trọng số vào hàm mất mát nhằm giảm độ phức tạp mô hình và hạn chế quá khớp. | L1 (Lasso) tạo trọng số thưa chọn lọc đặc trưng; L2 (Ridge / Weight Decay) giữ trọng số nhỏ và mượt. |
| **Learning Rate Schedule** | Lịch trình tốc độ học | Chiến lược thay đổi độ lớn bước cập nhật trọng số theo tiến trình huấn luyện, phổ biến nhất là Warmup kết hợp Cosine Decay. | Giúp mô hình hội tụ ổn định ở giai đoạn đầu và tinh chỉnh chính xác quanh đáy hàm mất mát ở giai đoạn cuối. |
| **AdamW** | Thuật toán tối ưu AdamW | Biến thể của bộ tối ưu Adam tách rời hoàn toàn bước suy giảm trọng số (Decoupled Weight Decay) khỏi ước lượng gradient thích ứng. | Bộ tối ưu mặc định để tiền huấn luyện và tinh chỉnh hầu hết kiến trúc Transformer và LLM hiện đại. |

---

## 2. Học máy Cổ điển (Classical Machine Learning)

| Thuật ngữ tiếng Anh | Bản dịch tiếng Việt chuẩn | Giải thích ngắn gọn | Ngữ cảnh ứng dụng |
| :--- | :--- | :--- | :--- |
| **Supervised Learning** | Học có giám sát | Paradigm học máy huấn luyện mô hình từ các cặp dữ liệu đầu vào và nhãn đầu ra đúng để dự đoán cho dữ liệu mới. | Bài toán phân loại email rác, chẩn đoán y khoa, dự báo doanh thu và tinh chỉnh SFT. |
| **Unsupervised Learning** | Học không giám sát | Paradigm học máy khai phá cấu trúc ẩn, cụm hoặc biểu diễn nén trực tiếp từ dữ liệu thô không có nhãn gán trước. | Phân khúc khách hàng, phát hiện bất thường và giảm chiều dữ liệu trước khi trực quan hóa. |
| **Overfitting** | Quá khớp | Hiện tượng mô hình học thuộc cả nhiễu ngẫu nhiên trên tập huấn luyện, dẫn đến sai số huấn luyện rất thấp nhưng khái quát hóa kém trên dữ liệu mới. | Chẩn đoán khi độ chính xác tập huấn luyện cao vượt trội nhưng lỗi trên tập kiểm định tăng cao. |
| **Underfitting** | Dưới khớp (Chưa khớp) | Hiện tượng mô hình quá đơn giản hoặc chưa huấn luyện đủ nên không nắm bắt được quy luật cốt lõi ngay cả trên tập huấn luyện. | Khắc phục bằng cách tăng độ phức tạp mô hình, bổ sung đặc trưng giàu thông tin hoặc giảm mức điều chuẩn. |
| **Bias–Variance Tradeoff** | Đánh đổi Độ chệch – Phương sai | Mối quan hệ đánh đổi giữa sai số do giả định mô hình quá đơn giản (độ chệch cao) và sai số do quá nhạy với biến động tập mẫu (phương sai cao). | Nguyên lý trung tâm khi chọn độ phức tạp mô hình và chẩn đoán lỗi trong Stanford CS229. |
| **Cross-Validation** | Kiểm định chéo | Kỹ thuật chia dữ liệu thành nhiều phần (k-fold), luân phiên lấy từng phần làm tập đánh giá để ước lượng hiệu năng mô hình khách quan hơn. | Chọn siêu tham số và so sánh các mô hình khi kích thước tập dữ liệu có hạn (Scikit-Learn). |
| **Data Leakage** | Rò rỉ dữ liệu | Lỗi nghiêm trọng khi thông tin từ tập kiểm thử hoặc tương lai vô tình lọt vào quá trình tiền xử lý hay huấn luyện, tạo kết quả ảo quá lạc quan. | Xảy ra khi chuẩn hóa toàn bộ tập trước khi tách train/test hoặc dùng biến chỉ có sau khi sự kiện xảy ra. |
| **Feature Engineering** | Kỹ thuật đặc trưng | Quá trình chuyển hóa dữ liệu thô thành các biến đầu vào giàu tín hiệu dự báo bằng tri thức miền, biến đổi toán học và mã hóa phân loại. | Yếu tố quyết định hiệu năng trên dữ liệu dạng bảng trong thực tế doanh nghiệp và cuộc thi Kaggle. |
| **Logistic Regression** | Hồi quy Logistic | Mô hình tuyến tính dùng hàm Sigmoid để ánh xạ tổ hợp đặc trưng sang xác suất thuộc lớp mục tiêu cho bài toán phân loại. | Mô hình nền tảng (baseline) nhanh, dễ diễn giải cho phân loại nhị phân, chấm điểm tín dụng và dự đoán CTR. |
| **Decision Tree** | Cây quyết định | Mô hình phi tuyến phân tách không gian dữ liệu theo chuỗi câu hỏi rẽ nhánh dựa trên các chỉ số thuần nhất như Gini hay Information Gain. | Dễ trực quan hóa luật quyết định và là khối xây dựng nền tảng cho Random Forest và GBDT. |
| **Random Forest** | Rừng ngẫu nhiên | Kỹ thuật kết hợp (Bagging) nhiều cây quyết định độc lập huấn luyện trên các tập mẫu lấy lại và tập con đặc trưng ngẫu nhiên nhằm giảm phương sai. | Mô hình mạnh, ít nhạy cảm với nhiễu và gần như dùng được ngay cho dữ liệu bảng phân loại hoặc hồi quy. |
| **Gradient Boosting (GBDT)** | Tăng cường độ dốc trên cây quyết định | Phương pháp kết hợp tuần tự nhiều cây quyết định nông, mỗi cây mới học dự đoán phần sai số còn lại của chuỗi cây trước đó. | Tiêu chuẩn vàng (XGBoost, LightGBM, CatBoost) cho hầu hết bài toán dữ liệu dạng bảng có cấu trúc. |
| **Support Vector Machine (SVM)** | Máy vector hỗ trợ | Mô hình tìm siêu phẳng phân tách các lớp sao cho lề khoảng cách đến các điểm dữ liệu gần nhất (vector hỗ trợ) đạt cực đại. | Hiệu quả trên bài toán biên phân tách rõ, không gian nhiều chiều và tập dữ liệu cỡ vừa. |
| **Kernel Trick** | Thủ thuật hạt nhân | Kỹ thuật tính tích vô hướng trong không gian đặc trưng rất nhiều chiều thông qua hàm hạt nhân mà không cần biến đổi tường minh tọa độ dữ liệu. | Cho phép SVM và Kernel PCA học biên phân tách phi tuyến phức tạp với chi phí tính toán hợp lý. |
| **Principal Component Analysis (PCA)** | Phân tích thành phần chính | Thuật toán giảm chiều tuyến tính chiếu dữ liệu lên các trục trực giao giữ lại lượng phương sai lớn nhất. | Nén đặc trưng, khử tương quan đa cộng tuyến, giảm nhiễu và trực quan hóa dữ liệu nhiều chiều. |
| **k-Means Clustering** | Phân cụm k-Means | Thuật toán phân vùng dữ liệu thành k cụm bằng cách lặp lại hai bước gán điểm vào tâm gần nhất và cập nhật lại tọa độ tâm cụm. | Phân nhóm hành vi khách hàng, lượng tử hóa vector (VQ) và nén chỉ mục tìm kiếm gần đúng. |
| **Gaussian Mixture Model (GMM)** | Mô hình hỗn hợp chuẩn Gauss | Mô hình xác suất giả định dữ liệu sinh ra từ tổ hợp nhiều phân phối chuẩn Gauss, cho phép phân cụm mềm theo xác suất thành viên. | Mô hình hóa dữ liệu có cụm hình elip chồng lấn, ước lượng mật độ và xử lý tín hiệu âm thanh. |
| **Expectation-Maximization (EM) Algorithm** | Thuật toán Kỳ vọng – Cực đại hóa | Thuật toán tối ưu lặp gồm bước E (ước lượng biến ẩn) và bước M (cực đại hóa tham số) cho các mô hình xác suất có biến ẩn không quan sát được. | Huấn luyện mô hình GMM, mô hình Markov ẩn (HMM) và xử lý dữ liệu khuyết thiếu. |
| **Precision & Recall** | Độ chính xác dương tính & Độ nhạy (Độ phủ) | Precision là tỷ lệ dự đoán dương thực sự đúng; Recall là tỷ lệ mẫu dương thật sự mà mô hình phát hiện được, thường cân bằng bằng điểm F1. | Đánh giá mô hình phát hiện gian lận, chẩn đoán bệnh và truy xuất tài liệu khi dữ liệu mất cân bằng lớp. |
| **ROC-AUC** | Diện tích dưới đường cong ROC | Thước đo tổng hợp chất lượng xếp hạng của bộ phân loại nhị phân trên mọi ngưỡng quyết định, độc lập với một ngưỡng cắt cố định. | So sánh khả năng phân tách lớp tổng quát giữa nhiều mô hình chấm điểm rủi ro và khuyến nghị. |
| **Hyperparameter Tuning** | Tinh chỉnh siêu tham số | Quá trình tìm bộ cấu hình bên ngoài trọng số (như tốc độ học, độ sâu cây, hệ số phạt) tối ưu hóa hiệu năng trên tập kiểm định. | Dùng Grid Search, Random Search hoặc tối ưu hóa Bayes (Optuna) trong quy trình huấn luyện ML. |
| **SHAP (SHapley Additive exPlanations)** | Giải thích mô hình bằng giá trị Shapley | Khung giải thích dựa trên lý thuyết trò chơi phân bổ công bằng mức đóng góp của từng đặc trưng vào kết quả dự đoán của mô hình hộp đen. | Giải thích quyết định tín dụng, y tế, gỡ lỗi mô hình GBDT và đảm bảo tuân thủ AI có trách nhiệm. |

---

## 3. Học sâu và Kiến trúc Mạng Nơ-ron (Deep Learning)

| Thuật ngữ tiếng Anh | Bản dịch tiếng Việt chuẩn | Giải thích ngắn gọn | Ngữ cảnh ứng dụng |
| :--- | :--- | :--- | :--- |
| **Tensor** | Ten-xơ (Mảng đa chiều) | Cấu trúc dữ liệu mảng số tổng quát từ vô hướng, vector, ma trận tới mảng nhiều chiều hỗ trợ tính toán song song trên GPU/TPU. | Đơn vị dữ liệu nền tảng biểu diễn lô ảnh, chuỗi token và trọng số trong PyTorch, JAX, TensorFlow. |
| **Autograd (Automatic Differentiation)** | Vi phân tự động | Cơ chế tự động xây dựng đồ thị tính toán và áp dụng quy tắc dây chuyền để tính đạo hàm chính xác đến độ chính xác máy cho mã chương trình. | Động cơ lõi của PyTorch (`torch.autograd`) giúp kỹ sư định nghĩa mạng tùy ý mà không phải viết đạo hàm tay. |
| **Activation Function** | Hàm kích hoạt | Hàm phi tuyến áp dụng lên đầu ra từng nơ-ron (như ReLU, GELU, SiLU/SwiGLU) giúp mạng nhiều lớp biểu diễn được ánh xạ phức tạp. | Không có hàm kích hoạt phi tuyến, mạng sâu nhiều lớp sẽ suy biến thành một phép biến đổi tuyến tính đơn thuần. |
| **Vanishing & Exploding Gradients** | Tiêu biến & Bùng nổ độ dốc | Hiện tượng gradient thu nhỏ dần về 0 hoặc tăng vọt đến vô cực khi nhân liên tiếp qua nhiều lớp sâu, khiến mạng ngừng học hoặc phân kỳ. | Khắc phục bằng kết nối phần dư, khởi tạo trọng số chuẩn (He/Xavier), chuẩn hóa lớp và cắt gradient. |
| **Residual Connection (Skip Connection)** | Kết nối phần dư (Kết nối tắt) | Đường truyền cộng trực tiếp đầu vào với đầu ra của một khối biến đổi, tạo lối đi ngắn cho tín hiệu và gradient truyền thẳng qua hàng trăm lớp. | Xương sống của kiến trúc ResNet và mọi khối Transformer giúp huấn luyện mạng siêu sâu ổn định. |
| **Batch Normalization (BatchNorm)** | Chuẩn hóa theo lô | Kỹ thuật chuẩn hóa giá trị kích hoạt theo trung bình và phương sai tính trên toàn lô huấn luyện rồi học thêm tham số co giãn và dịch chuyển. | Tăng tốc hội tụ và ổn định huấn luyện cho mạng tích chập (CNN) trong thị giác máy tính. |
| **Layer Normalization (LayerNorm)** | Chuẩn hóa theo lớp | Kỹ thuật chuẩn hóa toàn bộ đặc trưng của từng mẫu độc lập thay vì phụ thuộc kích thước lô, giữ hành vi nhất quán khi huấn luyện và suy luận. | Chuẩn mực ổn định hóa trong kiến trúc Transformer cho ngôn ngữ và dữ liệu chuỗi có độ dài biến thiên. |
| **RMSNorm (Root Mean Square Normalization)** | Chuẩn hóa căn bậc hai trung bình bình phương | Phiên bản tối giản của LayerNorm bỏ bước trừ giá trị trung bình, chỉ chia cho căn trung bình bình phương để giảm chi phí tính toán mà giữ hiệu năng. | Được sử dụng rộng rãi trong các LLM hiện đại như LLaMA, Gemma, Qwen và DeepSeek. |
| **Dropout** | Loại bỏ ngẫu nhiên nơ-ron (Dropout) | Kỹ thuật điều chuẩn tắt ngẫu nhiên một tỷ lệ nơ-ron trong mỗi bước huấn luyện nhằm tránh hiện tượng đồng thích ứng quá mức giữa các đặc trưng. | Giảm quá khớp trong mạng MLP, CNN và một số cấu phần của mạng Transformer trên tập dữ liệu nhỏ. |
| **Convolutional Neural Network (CNN)** | Mạng nơ-ron tích chập | Kiến trúc dùng các bộ lọc trượt chia sẻ trọng số để trích xuất đặc trưng không gian cục bộ có tính bất biến tịnh tiến từ lưới điểm ảnh. | Phân loại ảnh, phát hiện vật thể, phân đoạn ảnh y tế và các tầng trích xuất đặc trưng thị giác (CS231n). |
| **Vision Transformer (ViT)** | Kiến trúc Transformer cho thị giác | Kiến trúc chia ảnh thành chuỗi các mảnh nhỏ (patches), chiếu thành vector nhúng và xử lý trực tiếp bằng bộ mã hóa Transformer chuẩn. | Thống nhất kiến trúc giữa Thị giác và Ngôn ngữ, làm bộ mã hóa hình ảnh trong CLIP và mô hình đa phương thức. |
| **RNN & LSTM** | Mạng nơ-ron hồi quy & Bộ nhớ ngắn–dài hạn | Mạng xử lý dữ liệu tuần tự bằng trạng thái ẩn cập nhật qua từng bước thời gian; LSTM bổ sung các cổng kiểm soát để giảm mất trí nhớ dài hạn. | Nền tảng lịch sử của xử lý chuỗi thời gian, tín hiệu âm thanh và tiền đề dẫn đến cơ chế Attention. |
| **Transfer Learning** | Học chuyển giao | Chiến lược tái sử dụng trọng số mô hình đã tiền huấn luyện trên kho dữ liệu khổng lồ rồi tinh chỉnh nhanh cho bài toán đích có ít nhãn. | Rút ngắn mạnh thời gian huấn luyện và nâng cao độ chính xác cho thị giác máy tính lẫn xử lý ngôn ngữ. |
| **Self-Supervised Learning (SSL)** | Học tự giám sát | Phương pháp tự tạo tín hiệu giám sát ngay từ cấu trúc dữ liệu thô chưa gán nhãn (như che mảnh ảnh hoặc dự đoán từ tiếp theo). | Động lực chính giúp huấn luyện các mô hình nền tảng quy mô hàng tỷ tham số như DINOv2, MAE và GPT. |
| **Contrastive Learning** | Học tương phản | Kỹ thuật học biểu diễn kéo các cặp mẫu tương đồng (cặp dương) lại gần nhau và đẩy các cặp khác biệt (cặp âm) ra xa nhau trong không gian vector. | Cốt lõi của SimCLR, CLIP (căn chỉnh ảnh–văn bản) và huấn luyện mô hình Embedding cho tìm kiếm ngữ nghĩa. |
| **Variational Autoencoder (VAE)** | Bộ tự mã hóa biến phân | Mô hình tạo sinh mã hóa dữ liệu vào phân phối xác suất trong không gian ẩn liên tục rồi giải mã tái tạo, tối ưu hóa cận dưới biến phân (ELBO). | Nén ảnh vào không gian ẩn gọn nhẹ làm tiền đề cho Latent Diffusion (Stable Diffusion) và sinh dữ liệu cấu trúc. |
| **Generative Adversarial Network (GAN)** | Mạng đối nghịch tạo sinh | Khung huấn luyện gồm hai mạng thi đấu với nhau: mạng Tạo sinh cố tạo mẫu giống thật và mạng Phân biệt cố nhận diện mẫu thật với mẫu giả. | Phục hồi ảnh siêu phân giải, chuyển đổi phong cách ảnh và tổng hợp dữ liệu thời gian thực độ trễ thấp. |
| **Diffusion Model** | Mô hình khuếch tán | Mô hình tạo sinh học quy trình khử nhiễu lặp đi lặp lại để biến nhiễu Gauss thuần túy thành hình ảnh, âm thanh hoặc video sắc nét. | Công nghệ lõi đứng sau Stable Diffusion, Imagen, Sora và các mô hình sinh cấu trúc protein (AlphaFold 3). |
| **Flow Matching** | Khớp dòng chảy | Phương pháp huấn luyện mô hình tạo sinh liên tục bằng cách học trực tiếp trường vector vận tốc vận chuyển phân phối nhiễu sang phân phối dữ liệu theo quỹ đạo thẳng. | Cải thiện tốc độ sinh mẫu và độ ổn định huấn luyện trong thế hệ mô hình tạo ảnh/video mới như Flux và SD3. |
| **Graph Neural Network (GNN)** | Mạng nơ-ron đồ thị | Kiến trúc tổng quát hóa học sâu cho dữ liệu phi cấu trúc dạng đồ thị thông qua cơ chế truyền và tổng hợp thông điệp giữa các nút lân cận. | Khám phá thuốc và phân tử hóa học, phát hiện gian lận mạng lưới, hệ thống gợi ý và dự báo giao thông (CS224W). |
| **Multimodal Model** | Mô hình đa phương thức | Mô hình có khả năng tiếp nhận, căn chỉnh và sinh đồng thời nhiều dạng dữ liệu như văn bản, hình ảnh, âm thanh và video trong cùng không gian biểu diễn. | Trợ lý AI hiểu ảnh chụp màn hình, đọc biểu đồ tài liệu, đàm thoại giọng nói trực tiếp và điều khiển robot. |
| **Knowledge Distillation** | Chưng cất tri thức | Kỹ thuật nén mô hình bằng cách huấn luyện một mô hình Học trò gọn nhẹ bắt chước phân phối xác suất đầu ra hoặc biểu diễn trung gian của mô hình Thầy lớn. | Tạo các mô hình LLM nhỏ, nhanh, rẻ triển khai trên thiết bị biên hoặc phục vụ quy mô lớn mà vẫn giữ năng lực cao. |

---

## 4. Mô hình Ngôn ngữ Lớn và Suy luận (LLMs & Reasoning)

| Thuật ngữ tiếng Anh | Bản dịch tiếng Việt chuẩn | Giải thích ngắn gọn | Ngữ cảnh ứng dụng |
| :--- | :--- | :--- | :--- |
| **Tokenization** | Tách mã (Phân đoạn token) | Quá trình chuyển đổi văn bản thô thành chuỗi các đơn vị rời rạc (từ, từ con hoặc ký tự) kèm chỉ số nguyên để mô hình ngôn ngữ xử lý. | Bước tiền xử lý bắt buộc ảnh hưởng trực tiếp tới chi phí API, độ dài ngữ cảnh và chất lượng xử lý tiếng Việt. |
| **Byte Pair Encoding (BPE)** | Mã hóa cặp byte | Thuật toán tách mã phổ biến học bộ từ vựng từ con bằng cách gộp dần các cặp ký tự hoặc byte xuất hiện thường xuyên nhất trong kho ngữ liệu. | Chuẩn tokenizer cho họ GPT, LLaMA và Qwen (được lập trình từ đầu trong Stanford CS336 và khóa minbpe). |
| **Embedding** | Vector nhúng | Biểu diễn số dày đặc nhiều chiều ánh xạ token, câu hoặc tài liệu rời rạc thành điểm trong không gian liên tục nơi các khái niệm gần nghĩa nằm gần nhau. | Tầng đầu vào của mọi LLM và nền tảng tính độ tương đồng trong hệ thống tìm kiếm ngữ nghĩa, RAG. |
| **Scaled Dot-Product Attention** | Cơ chế chú ý tích vô hướng có chuẩn hóa | Phép tính trọng số chú ý dựa trên tích vô hướng giữa truy vấn (Query) và khóa (Key), chia cho căn bậc hai chiều đặc trưng rồi chuẩn hóa Softmax để trộn giá trị (Value). | Trái tim toán học của bài báo "Attention Is All You Need" cho phép mô hình liên kết ngữ cảnh ở mọi khoảng cách. |
| **Multi-Head Attention (MHA)** | Cơ chế chú ý đa đầu | Cơ chế chạy song song nhiều đầu chú ý trên các không gian chiếu con khác nhau để mô hình cùng lúc nắm bắt cú pháp, ngữ nghĩa và quan hệ thực thể. | Thành phần kiến trúc cốt lõi của mọi khối giải mã và mã hóa trong mạng Transformer chuẩn. |
| **Grouped-Query Attention (GQA)** | Cơ chế chú ý truy vấn theo nhóm | Cải tiến từ MHA cho phép nhiều đầu truy vấn (Query) chia sẻ chung một đầu Khóa–Giá trị (Key–Value), giảm mạnh dung lượng bộ nhớ KV Cache. | Chuẩn kiến trúc của LLaMA 3, Mistral và Qwen giúp tăng tốc suy luận ngữ cảnh dài mà hầu như không giảm chất lượng. |
| **Rotary Position Embedding (RoPE)** | Nhúng vị trí xoay | Phương pháp mã hóa vị trí bằng cách xoay cặp tọa độ của vector Query và Key theo góc tỷ lệ với vị trí token, tự nhiên phản ánh khoảng cách tương đối. | Chuẩn mã hóa vị trí trong phần lớn LLM mã nguồn mở hiện đại và dễ mở rộng độ dài cửa sổ ngữ cảnh. |
| **Context Window** | Cửa sổ ngữ cảnh | Số lượng token tối đa (bao gồm cả đầu vào lẫn đầu ra) mà mô hình ngôn ngữ có thể nhìn thấy và chú ý đồng thời trong một lượt suy luận. | Quyết định khả năng đọc trọn bộ mã nguồn, tài liệu dài hay lịch sử hội thoại nhiều lượt mà không bị cắt xén. |
| **Pre-training** | Tiền huấn luyện | Giai đoạn huấn luyện quy mô lớn đầu tiên giúp mô hình học tri thức thế giới, ngôn ngữ và cấu trúc lập luận qua mục tiêu tự giám sát dự đoán token kế tiếp. | Tiêu tốn phần lớn ngân sách GPU (hàng nghìn tỷ token) để tạo ra mô hình nền tảng (Base Model). |
| **Mid-training** | Huấn luyện giai đoạn giữa | Giai đoạn tiếp nối tiền huấn luyện nhưng trước hậu huấn luyện, tập trung mở rộng cửa sổ ngữ cảnh và bơm tỷ trọng cao dữ liệu chất lượng về toán, mã nguồn, suy luận. | Kỹ thuật then chốt của các phòng lab hiện đại để nâng trần năng lực chuyên sâu của mô hình nền tảng. |
| **Scaling Laws** | Định luật mở rộng quy mô | Quy luật thực nghiệm mô tả mối quan hệ lũy thừa dự đoán được giữa mất mát mô hình với kích thước tham số, lượng dữ liệu huấn luyện và tổng năng lực tính toán. | Định hướng phân bổ ngân sách huấn luyện tối ưu (như quy tắc Chinchilla) trước khi chi hàng triệu USD chạy cụm GPU. |
| **In-Context Learning (ICL)** | Học trong ngữ cảnh | Năng lực nổi trội của LLM tự thích nghi với tác vụ mới chỉ bằng cách đọc hướng dẫn hoặc vài ví dụ minh họa (few-shot) trong câu lệnh mà không cập nhật trọng số. | Nền tảng của kỹ thuật viết câu lệnh nhắc (Prompt Engineering) và xây dựng nguyên mẫu ứng dụng AI nhanh. |
| **Mixture of Experts (MoE)** | Hỗn hợp chuyên gia | Kiến trúc thưa thay khối MLP dày đặc bằng nhiều mạng chuyên gia con cùng một bộ định tuyến chỉ kích hoạt một vài chuyên gia cho mỗi token. | Cho phép mở rộng tổng số tham số lên hàng trăm tỷ trong khi giữ chi phí suy luận tương đương mô hình nhỏ (Mixtral, DeepSeek). |
| **LoRA (Low-Rank Adaptation)** | Thích ứng hạng thấp | Kỹ thuật tinh chỉnh hiệu quả tham số (PEFT) đóng băng toàn bộ trọng số gốc và chỉ huấn luyện cặp ma trận hạng thấp bổ sung rất nhỏ. | Giảm mạnh bộ nhớ VRAM cần thiết khi tinh chỉnh LLM trên GPU cá nhân hoặc phục vụ nhiều bộ thích ứng cho nhiều khách hàng. |
| **QLoRA** | Thích ứng hạng thấp có lượng tử hóa | Kết hợp lượng tử hóa trọng số mô hình gốc xuống 4-bit (NF4) với các bộ thích ứng LoRA ở độ chính xác cao hơn để tinh chỉnh LLM lớn trên phần cứng hạn chế. | Cho phép tinh chỉnh mô hình 7B–70B ngay trên một hoặc vài GPU phổ thông mà vẫn duy trì chất lượng sát bản đầy đủ. |
| **Supervised Fine-Tuning (SFT)** | Tinh chỉnh có giám sát | Giai đoạn hậu huấn luyện đầu tiên dạy mô hình nền tảng biết tuân theo chỉ dẫn, đối thoại và định dạng câu trả lời dựa trên bộ cặp câu hỏi – lời giải chất lượng cao. | Biến mô hình dự đoán văn bản thô thành trợ lý hội thoại hữu ích làm bàn đạp trước giai đoạn học tăng cường. |
| **RLHF (Reinforcement Learning from Human Feedback)** | Học tăng cường từ phản hồi con người | Quy trình căn chỉnh hành vi mô hình dùng mô hình phần thưởng huấn luyện từ lựa chọn so sánh của con người để tối ưu chính sách sinh câu trả lời. | Giúp trợ lý LLM trở nên hữu ích, trung thực và an toàn theo chuẩn mực giao tiếp con người (InstructGPT, ChatGPT). |
| **PPO (Proximal Policy Optimization)** | Tối ưu hóa chính sách lân cận | Thuật toán học tăng cường ổn định giới hạn mức thay đổi chính sách trong mỗi bước cập nhật thông qua hàm mục tiêu cắt ngưỡng kết hợp ràng buộc KL. | Thuật toán cổ điển dùng trong cả Học tăng cường điều khiển robot lẫn bước tối ưu chính sách của RLHF. |
| **DPO (Direct Preference Optimization)** | Tối ưu hóa ưu tiên trực tiếp | Thuật toán căn chỉnh mô hình trực tiếp từ cặp dữ liệu câu trả lời được ưa thích và bị loại bỏ mà không cần huấn luyện riêng mô hình phần thưởng hay chạy vòng lặp RL phức tạp. | Giải pháp hậu huấn luyện gọn nhẹ, ổn định và dễ triển khai rộng rãi trong cộng đồng LLM nguồn mở. |
| **GRPO & RLVR** | Tối ưu hóa chính sách tương đối theo nhóm & Học tăng cường với phần thưởng kiểm chứng được | GRPO ước lượng lợi thế tương đối giữa nhóm lời giải sinh ra cùng lúc mà không cần mạng phê bình (Critic); RLVR chấm thưởng bằng bộ kiểm chứng đúng/sai khách quan. | Đột phá tạo ra các mô hình suy luận sâu tự phát sinh năng lực tự kiểm tra trong Toán học và Lập trình (DeepSeek-R1). |
| **Test-Time Compute** | Tính toán tại thời điểm suy luận | Mô thức mở rộng năng lực giải quyết bài toán khó bằng cách cấp thêm ngân sách tính toán lúc suy luận để mô hình suy nghĩ dài hơn, tìm kiếm và tự kiểm chứng. | Định hình thế hệ mô hình Reasoning (như dòng o-series, DeepSeek-R1) bên cạnh trục mở rộng quy mô huấn luyện truyền thống. |
| **Chain-of-Thought (CoT)** | Chuỗi tư duy | Kỹ thuật khuyến khích hoặc huấn luyện mô hình trình bày từng bước lập luận trung gian tường minh trước khi kết luận đáp án cuối cùng. | Cải thiện vượt bậc độ chính xác trên các bài toán suy luận nhiều bước, toán học, logic và lập kế hoạch. |
| **Sampling (Temperature, Top-p, Top-k)** | Lấy mẫu giải mã (Nhiệt độ, Top-p, Top-k) | Bộ tham số kiểm soát độ ngẫu nhiên khi chọn token tiếp theo từ phân phối xác suất: Temperature điều chỉnh độ sắc nhọn, Top-k và Top-p giới hạn nhóm ứng viên. | Đặt Temperature thấp cho viết mã và trích xuất dữ liệu chính xác; tăng nhẹ cho viết sáng tạo và sinh đa dạng phương án. |
| **Hallucination** | Ảo giác mô hình | Hiện tượng mô hình tạo ra thông tin sai sự thật, trích dẫn bịa đặt hoặc suy diễn không có căn cứ nhưng vẫn diễn đạt bằng văn phong rất tự tin. | Thách thức lớn nhất khi triển khai LLM thực tế, cần giảm thiểu bằng RAG, kiểm chứng nguồn và hệ thống AI Evals. |

---

## 5. Ứng dụng AI, RAG và Tác tử (RAG & AI Agents)

| Thuật ngữ tiếng Anh | Bản dịch tiếng Việt chuẩn | Giải thích ngắn gọn | Ngữ cảnh ứng dụng |
| :--- | :--- | :--- | :--- |
| **RAG (Retrieval-Augmented Generation)** | Tạo sinh tăng cường truy xuất | Kiến trúc truy xuất các đoạn tài liệu liên quan từ kho tri thức bên ngoài rồi chèn vào ngữ cảnh để LLM trả lời chính xác, cập nhật và có dẫn nguồn. | Trợ lý hỏi đáp tài liệu nội bộ, tra cứu pháp lý, chăm sóc khách hàng doanh nghiệp mà không cần huấn luyện lại mô hình. |
| **Hybrid Search** | Tìm kiếm lai | Kỹ thuật kết hợp song song tìm kiếm từ khóa thưa (BM25) và tìm kiếm ngữ nghĩa dày đặc (Vector) rồi hợp nhất thứ hạng bằng các thuật toán như RRF. | Khắc phục điểm yếu tìm mã sản phẩm, tên riêng của tìm kiếm vector thuần túy và nâng cao độ phủ truy xuất trong RAG. |
| **Reranker** | Bộ tái xếp hạng | Mô hình Cross-Encoder chuyên dụng đọc đồng thời câu hỏi và từng tài liệu ứng viên để chấm điểm liên quan chính xác hơn rồi sắp xếp lại nhóm kết quả hàng đầu. | Bước tinh lọc sau truy xuất ban đầu giúp đưa đúng đoạn ngữ cảnh cốt lõi nhất vào cửa sổ ngữ cảnh của LLM. |
| **Semantic Chunking** | Phân đoạn ngữ nghĩa | Chiến lược cắt tài liệu dài thành các khối nhỏ dựa trên ranh giới thay đổi chủ đề và cấu trúc văn bản thay vì cắt cứng theo số ký tự cố định. | Bảo toàn trọn vẹn ngữ nghĩa của từng đoạn văn, giảm nhiễu và nâng cao độ chính xác truy xuất trong đường ống RAG. |
| **Vector Database** | Cơ sở dữ liệu vector | Hệ quản trị dữ liệu chuyên lưu trữ và lập chỉ mục hàng triệu vector nhúng bằng thuật toán tìm kiếm láng giềng gần đúng (HNSW, IVF) tốc độ mili-giây. | Hạ tầng lưu trữ tri thức cho hệ thống RAG, tìm kiếm đa phương thức và bộ nhớ dài hạn (Qdrant, pgvector, Milvus). |
| **GraphRAG** | RAG dựa trên đồ thị tri thức | Mở rộng của RAG xây dựng đồ thị thực thể – quan hệ và bản tóm tắt cộng đồng từ kho tài liệu để trả lời các câu hỏi tổng hợp nhiều bước liên kết. | Phân tích báo cáo tài chính chéo nhiều văn bản, điều tra mối liên hệ phức tạp mà tìm kiếm đoạn rời rạc bỏ sót. |
| **Context Engineering** | Kỹ thuật thiết kế ngữ cảnh | Kỷ luật kỹ thuật thiết kế, chọn lọc, nén và sắp xếp động toàn bộ thông tin đưa vào cửa sổ ngữ cảnh (chỉ dẫn, bộ nhớ, công cụ, tài liệu) ở mỗi bước chạy. | Yếu tố quyết định sự ổn định và chi phí của ứng dụng LLM và tác tử AI ở quy mô sản xuất thay vì chỉ chỉnh một câu prompt tĩnh. |
| **Structured Output** | Đầu ra có cấu trúc | Cơ chế ràng buộc LLM sinh kết quả tuân thủ nghiêm ngặt lược đồ định sẵn (như JSON Schema, Pydantic) thông qua giải mã có ràng buộc ngữ pháp. | Bóc tách hóa đơn, tích hợp LLM vào API phần mềm truyền thống và truyền tham số an toàn giữa các bước tự động hóa. |
| **Function Calling / Tool Use** | Gọi hàm / Sử dụng công cụ | Khả năng mô hình tự nhận diện thời điểm cần tương tác với thế giới ngoài và phát sinh yêu cầu gọi API, truy vấn cơ sở dữ liệu hoặc chạy mã kèm tham số hợp lệ. | Kết nối LLM với công cụ tính toán, tìm kiếm web, lịch biểu và hệ thống nghiệp vụ doanh nghiệp. |
| **AI Agent** | Tác tử AI | Hệ thống lấy mô hình nền tảng làm bộ não lập kế hoạch, chủ động sử dụng công cụ, duy trì bộ nhớ và tự lặp lại vòng quan sát – hành động để hoàn thành mục tiêu mở. | Tác tử lập trình sửa lỗi tự động, trợ lý nghiên cứu sâu và tự động hóa quy trình vận hành phức tạp. |
| **ReAct (Reasoning + Acting)** | Vòng lặp Suy luận kết hợp Hành động | Mẫu thiết kế tác tử xen kẽ tường minh giữa suy nghĩ lập luận, gọi công cụ hành động và đọc kết quả quan sát để điều chỉnh bước tiếp theo. | Kiến trúc nền tảng đơn giản và minh bạch nhất để xây dựng tác tử biết xử lý lỗi khi gọi công cụ. |
| **Multi-Agent System** | Hệ thống đa tác tử | Kiến trúc điều phối nhiều tác tử chuyên môn hóa (lập kế hoạch, nghiên cứu, viết mã, phản biện) cùng cộng tác, bàn giao nhiệm vụ hoặc kiểm tra chéo nhau. | Giải quyết bài toán dài nhiều công đoạn bằng cơ chế phân chia ngữ cảnh sạch và chuyên sâu theo từng vai trò. |
| **Agentic Memory (Short-Term & Long-Term)** | Bộ nhớ tác tử ngắn hạn & dài hạn | Bộ nhớ ngắn hạn lưu trạng thái phiên làm việc hiện tại; bộ nhớ dài hạn lưu trữ tri thức, sở thích người dùng và kinh nghiệm quá khứ xuyên suốt nhiều phiên. | Giúp tác tử AI cá nhân hóa trải nghiệm, không lặp lại sai lầm cũ và xử lý công việc kéo dài nhiều ngày. |
| **MCP (Model Context Protocol)** | Giao thức ngữ cảnh mô hình | Chuẩn giao thức mở giúp kết nối thống nhất giữa ứng dụng AI / tác tử với nguồn dữ liệu, công cụ và tài nguyên bên ngoài theo mô hình Client–Server. | Loại bỏ nhu cầu viết mã tích hợp riêng lẻ cho từng cặp mô hình – công cụ trong hệ sinh thái AI Engineer hiện đại. |
| **Guardrails** | Hàng rào an toàn (Bộ kiểm soát đầu vào–đầu ra) | Lớp kiểm tra tự động đặt trước và sau LLM để chặn nội dung độc hại, rò rỉ dữ liệu cá nhân (PII), sai định dạng hoặc phát ngôn vượt phạm vi cho phép. | Đảm bảo tuân thủ an toàn thông tin và giảm rủi ro vận hành khi mở ứng dụng AI ra người dùng thực. |
| **Prompt Injection** | Tấn công tiêm lệnh nhắc | Lỗ hổng bảo mật khi kẻ tấn công chèn chỉ dẫn giả mạo vào đầu vào người dùng hoặc tài liệu truy xuất nhằm chiếm quyền điều khiển hành vi của LLM. | Mối đe dọa hàng đầu đối với RAG và tác tử có quyền gọi công cụ, đòi hỏi phân tách quyền hạn và lớp lọc bảo mật. |
| **Human-in-the-Loop (HITL)** | Con người trong vòng lặp | Thiết kế hệ thống chèn điểm dừng phê duyệt hoặc phản hồi của con người trước các hành động có rủi ro cao hoặc độ tin cậy thấp. | Phê duyệt giao dịch tài chính, gửi email tự động, triển khai mã lên sản xuất và gắn nhãn cải tiến tập đánh giá. |
| **AI Evals** | Hệ thống đánh giá năng lực AI | Quy trình kiểm thử định lượng có hệ thống nhằm đo chất lượng, độ tin cậy, độ trễ và chi phí của ứng dụng AI sau mỗi lần đổi prompt, mô hình hay dữ liệu. | Thay thế cách kiểm tra cảm tính thủ công, đóng vai trò như bộ kiểm thử tự động (CI/CD) cho kỹ sư AI. |
| **LLM-as-a-Judge** | Dùng LLM làm giám khảo chấm điểm | Phương pháp sử dụng một mô hình ngôn ngữ mạnh kèm tiêu chí chấm điểm rõ ràng (rubric) để đánh giá tự động câu trả lời mở ở quy mô lớn. | Mở rộng quy mô đánh giá chất lượng ngôn ngữ tự nhiên nhanh và rẻ, nhưng luôn cần hiệu chuẩn đối chiếu với chuyên gia người thật. |
| **Golden Dataset** | Tập dữ liệu chuẩn vàng | Bộ mẫu kiểm thử chọn lọc, đại diện sát tình huống thực tế và biên lỗi khó, đi kèm đáp án tham chiếu hoặc tiêu chí chấm đã được chuyên gia xác minh. | Nền tảng cốt lõi giúp đo lường tiến bộ khách quan và phát hiện sớm hiện tượng thoái hóa chất lượng (regression). |
| **Groundedness / Faithfulness** | Độ bám sát nguồn (Tính trung thực với ngữ cảnh) | Chỉ số đo mức độ mọi khẳng định trong câu trả lời của mô hình đều có bằng chứng trực tiếp từ tài liệu đã truy xuất mà không tự suy diễn thêm. | Thước đo sống còn trong đánh giá hệ thống RAG cho lĩnh vực tài chính, pháp lý, y tế và tri thức nội bộ. |
| **Agent Trajectory & Tracing** | Quỹ đạo hành động & Truy vết tác tử | Bản ghi chi tiết toàn bộ chuỗi bước suy luận, lời gọi công cụ, ngữ cảnh nạp vào, độ trễ và chi phí của một phiên chạy tác tử từ đầu đến cuối. | Giúp kỹ sư tái hiện lỗi vòng lặp vô hạn, chẩn đoán điểm nghẽn chi phí và tối ưu hóa hệ thống đa tác tử (Langfuse, Phoenix). |

---

## 6. Hệ thống ML, GPU và MLOps (ML Systems & Production)

| Thuật ngữ tiếng Anh | Bản dịch tiếng Việt chuẩn | Giải thích ngắn gọn | Ngữ cảnh ứng dụng |
| :--- | :--- | :--- | :--- |
| **CUDA** | Kiến trúc tính toán song song CUDA | Nền tảng phần mềm và mô hình lập trình song song của NVIDIA cho phép điều khiển hàng nghìn lõi xử lý trên GPU thực thi tác vụ đại số tuyến tính. | Tầng nền tảng phần cứng – phần mềm thúc đẩy gần như toàn bộ hệ sinh thái huấn luyện và suy luận Học sâu. |
| **Triton** | Ngôn ngữ viết nhân GPU Triton | Ngôn ngữ lập trình và trình biên dịch mã nguồn mở dựa trên Python cho phép viết nhân tính toán GPU (kernel) hiệu năng cao theo khối dữ liệu dễ hơn CUDA C++. | Dùng để xây dựng các nhân tối ưu tùy chỉnh như FlashAttention, chuẩn hóa hợp nhất và phép nhân ma trận lượng tử hóa. |
| **Tensor Core** | Lõi Tensor chuyên dụng | Đơn vị phần cứng chuyên biệt bên trong GPU hiện đại thực hiện phép nhân–cộng ma trận ở độ chính xác hỗn hợp (FP16, BF16, FP8) với thông lượng cực cao. | Khai thác tối đa khi thiết kế kích thước lô và chiều ma trận chia hết cho bội số phần cứng để đạt hiệu suất FLOPS đỉnh. |
| **HBM vs SRAM** | Bộ nhớ băng thông cao HBM so với bộ nhớ đệm trên chip SRAM | HBM là bộ nhớ chính dung lượng lớn (hàng chục GB) trên GPU nhưng chậm hơn nhiều so với SRAM siêu nhanh dung lượng nhỏ (vài chục MB) nằm ngay sát lõi tính toán. | Hiểu khoảng cách tốc độ giữa HBM và SRAM là chìa khóa viết nhân GPU tối ưu IO và giảm nút thắt bộ nhớ. |
| **Compute-bound vs Memory-bound** | Giới hạn tính toán so với giới hạn băng thông bộ nhớ | Compute-bound xảy ra khi GPU chạy hết công suất tính toán số học; Memory-bound xảy ra khi lõi tính toán phải chờ dữ liệu di chuyển từ HBM. | Pha xử lý đầu vào (Prefill) của LLM thường là Compute-bound, trong khi pha sinh từng token (Decode) thường là Memory-bound. |
| **Arithmetic Intensity** | Cường độ số học | Tỷ số giữa số phép tính dấu phẩy động thực hiện được trên mỗi byte dữ liệu phải đọc ghi qua bộ nhớ, dùng để định vị thuật toán trên mô hình Roofline. | Thước đo định lượng giúp kỹ sư hệ thống ML xác định cần tối ưu tính toán hay giảm lưu lượng đọc ghi bộ nhớ. |
| **Operator Fusion (Kernel Fusion)** | Hợp nhất toán tử (Hợp nhất nhân GPU) | Kỹ thuật gộp nhiều phép toán liên tiếp vào một nhân GPU duy nhất để giữ dữ liệu trung gian ngay trên SRAM thay vì ghi ra rồi đọc lại từ HBM. | Tối ưu tự động trong `torch.compile` và nền tảng thiết kế các lớp Attention, LayerNorm hiệu năng cao. |
| **FlashAttention** | Thuật toán chú ý tối ưu IO FlashAttention | Thuật toán tính chính xác cơ chế chú ý bằng kỹ thuật chia khối (tiling) và tính lại theo thời điểm ngay trên SRAM, tránh lưu ma trận chú ý bậc hai vào HBM. | Giảm độ phức tạp bộ nhớ xuống tuyến tính theo độ dài chuỗi và tăng tốc huấn luyện, suy luận Transformer nhiều lần. |
| **KV Cache** | Bộ nhớ đệm Khóa–Giá trị | Cơ chế lưu lại các vector Key và Value của những token đã xử lý trước đó trong bộ nhớ GPU để mỗi bước sinh token mới không phải tính lại từ đầu. | Giảm chi phí sinh tự hồi quy từ bậc hai xuống tuyến tính, nhưng trở thành yếu tố tiêu tốn VRAM lớn nhất khi phục vụ ngữ cảnh dài. |
| **PagedAttention** | Cơ chế chú ý phân trang | Thuật toán quản lý bộ nhớ KV Cache lấy cảm hứng từ bộ nhớ ảo hệ điều hành, chia bộ nhớ thành các trang không liên tục để triệt tiêu phân mảnh VRAM. | Đột phá lõi của máy chủ suy luận vLLM giúp tăng thông lượng phục vụ đồng thời nhiều người dùng lên nhiều lần. |
| **Continuous Batching** | Gom lô liên tục | Kỹ thuật lập lịch suy luận ở mức từng bước lặp token, cho phép chèn ngay yêu cầu mới vào lô ngay khi một yêu cầu cũ vừa kết thúc thay vì chờ cả lô xong. | Nâng cao tỷ lệ khai thác GPU và giảm mạnh thời gian chờ xếp hàng trong các máy chủ phục vụ LLM (vLLM, SGLang). |
| **Prefix Caching** | Lưu đệm tiền tố | Kỹ thuật lưu giữ và tái sử dụng phần KV Cache của đoạn đầu câu lệnh lặp lại (như chỉ dẫn hệ thống hoặc tài liệu chung) giữa nhiều yêu cầu khác nhau. | Cắt giảm đáng kể thời gian xử lý đầu vào (TTFT) và chi phí tính toán cho hệ thống tác tử, hội thoại nhiều lượt và RAG. |
| **Speculative Decoding** | Giải mã suy đoán | Kỹ thuật tăng tốc sinh văn bản không làm thay đổi phân phối đầu ra bằng cách dùng mô hình nhỏ nháp nhanh nhiều token rồi để mô hình lớn xác minh song song một lượt. | Giảm mạnh độ trễ sinh token trên các mô hình lớn trong pha giải mã bị giới hạn băng thông bộ nhớ. |
| **Quantization (INT8 / INT4 / FP8)** | Lượng tử hóa mô hình | Quá trình chuyển đổi trọng số và/hoặc giá trị kích hoạt từ số thực độ chính xác cao (FP16/BF16) xuống biểu diễn ít bit hơn để giảm VRAM và tăng tốc suy luận. | Triển khai LLM quy mô lớn trên ít GPU hơn hoặc chạy mô hình cục bộ qua các chuẩn AWQ, GPTQ, GGUF và FP8. |
| **Pruning** | Cắt tỉa tham số | Kỹ thuật loại bỏ các trọng số, kênh hoặc đầu chú ý ít đóng góp vào dự đoán nhằm giảm kích thước và khối lượng tính toán của mạng nơ-ron. | Nén mô hình cho thiết bị di động, phần cứng biên hoặc tối ưu chi phí triển khai mô hình thị giác và ngôn ngữ. |
| **DDP (Distributed Data Parallel)** | Song song hóa dữ liệu phân tán | Chiến lược huấn luyện phân tán sao chép toàn bộ mô hình lên từng GPU, mỗi GPU xử lý một lô dữ liệu riêng rồi đồng bộ gradient bằng phép All-Reduce. | Chuẩn mực đơn giản và hiệu quả nhất khi toàn bộ mô hình cùng trạng thái bộ tối ưu vẫn chứa vừa trong một GPU. |
| **FSDP & ZeRO** | Song song hóa phân mảnh toàn bộ tham số | Kỹ thuật chia nhỏ trọng số, gradient và trạng thái bộ tối ưu phân tán đều trên nhiều GPU, chỉ gom tạm từng lớp khi cần tính toán để phá vỡ giới hạn VRAM một GPU. | Huấn luyện mô hình hàng chục đến hàng trăm tỷ tham số với PyTorch FSDP hoặc Microsoft DeepSpeed ZeRO. |
| **Tensor Parallelism (TP)** | Song song hóa theo tensor | Kỹ thuật chẻ trực tiếp từng ma trận trọng số của một lớp mạng (như lớp chiếu Attention và MLP) sang nhiều GPU chạy song song trong cùng nút máy. | Bắt buộc khi một lớp mô hình quá lớn hoặc cần giảm tối đa độ trễ suy luận trên các GPU kết nối băng thông cao (NVLink). |
| **Pipeline Parallelism (PP)** | Song song hóa theo đường ống | Kỹ thuật phân bổ các nhóm tầng mạng liên tiếp lên những GPU khác nhau và chia lô thành nhiều vi lô (micro-batch) chạy nối tiếp để giảm thời gian nhàn rỗi. | Kết hợp cùng DP và TP tạo nên chiến lược huấn luyện song song 3 chiều (3D Parallelism) trên cụm hàng nghìn GPU. |
| **TTFT (Time to First Token)** | Thời gian sinh token đầu tiên | Độ trễ tính từ lúc hệ thống nhận yêu cầu của người dùng đến khi trả về token đầu tiên, chủ yếu phản ánh tốc độ xử lý pha Prefill và thời gian xếp hàng. | Chỉ số trải nghiệm cốt lõi cho giao diện chat tương tác thời gian thực và trợ lý giọng nói. |
| **ITL (Inter-Token Latency)** | Độ trễ giữa các token liên tiếp | Thời gian trung bình giữa hai token được sinh ra liên tiếp trong pha giải mã (tương ứng nghịch đảo của tốc độ token/giây trên mỗi người dùng). | Đảm bảo tốc độ hiển thị chữ mượt mà nhanh hơn tốc độ đọc tự nhiên của người dùng ở quy mô lưu lượng cao. |
| **Data Drift & Concept Drift** | Trôi dạt dữ liệu & Trôi dạt khái niệm | Data Drift là sự thay đổi phân phối đặc trưng đầu vào theo thời gian; Concept Drift là sự thay đổi mối quan hệ thực tế giữa đầu vào và nhãn mục tiêu. | Cảnh báo thời điểm cần thu thập dữ liệu mới và huấn luyện lại mô hình ML trong quy trình vận hành MLOps. |
| **Observability (ML / LLM)** | Khả năng quan sát hệ thống AI | Năng lực thu thập, trực quan hóa và cảnh báo liên tục các tín hiệu nhật ký, chỉ số độ trễ, chi phí token, truy vết và chất lượng đầu ra của hệ thống AI vận hành thực tế. | Phát hiện sớm sự cố suy giảm chất lượng, nghẽn GPU hoặc chi phí tăng đột biến khi vận hành sản phẩm AI 24/7. |

---

## Nguồn bản gốc

- **Tài liệu gốc 1:** [Machine Learning Glossary](https://developers.google.com/machine-learning/glossary) — *Google for Developers* (Tài liệu tham khảo mở, giấy phép CC BY 4.0)
- **Tài liệu gốc 2:** [CS229: Machine Learning](http://cs229.stanford.edu/) — *Stanford University* (Khóa học đại học chính thức, tài liệu công khai)
- **Tài liệu gốc 3:** [CS224n: Natural Language Processing with Deep Learning](https://web.stanford.edu/class/cs224n/) — *Stanford University* (Khóa học đại học chính thức, tài liệu công khai)
- **Tài liệu gốc 4:** [Hugging Face LLM Course](https://huggingface.co/learn/llm-course/chapter0/1) — *Hugging Face* (Khóa học nguồn mở công khai, giấy phép Apache 2.0)
- **Tài liệu gốc 5:** [PyTorch Documentation](https://pytorch.org/docs/stable/index.html) — *PyTorch Foundation* (Tài liệu kỹ thuật nguồn mở, giấy phép BSD-3-Clause)
- **Loại nguồn:** Bộ từ điển chuẩn quốc tế, giáo trình đại học chính thức và tài liệu kỹ thuật nguồn mở.
- **Giấy phép & Bản quyền:** Tổng hợp, chuẩn hóa thuật ngữ và Việt hóa có trích dẫn đầy đủ nguồn bản gốc phục vụ học tập cộng đồng theo các giấy phép mở tương ứng.
- **Lưu ý chuyển ngữ:** Trang học liệu này được biên soạn và Việt hóa phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; vui lòng truy cập các đường dẫn gốc để theo dõi cập nhật thuật ngữ, bài giảng và tài liệu kỹ thuật mới nhất từ các tổ chức phát hành.
