---
title: "CMU 11-777: Học máy Đa phương thức (Multimodal Machine Learning)"
shortTitle: "CMU 11-777: Học máy đa phương thức"
description: "Hướng dẫn tự học khóa chuẩn vàng thế giới 11-777 của GS. Louis-Philippe Morency (CMU MultiComp Lab): nắm vững khung phân loại 6 thách thức cốt lõi của AI đa phương thức, CLIP, Cross-Modal Attention và VLM."
category: "course-guide"
institution: "CMU"
courseCode: "11-777"
level: "advanced"
estimatedHours: 65
order: 5
tags: ["Multimodal AI", "VLM", "CLIP", "Cross-Modal Attention", "InfoNCE", "CMU"]
prerequisites:
  - "Nắm vững Học sâu (CNN, RNN, Transformer) và thành thạo lập trình PyTorch"
  - "Có nền tảng về ít nhất một phương thức chính: Xử lý Ngôn ngữ Tự nhiên hoặc Thị giác Máy tính"
lastVerified: "2026-12-05"
sources:
  - title: "CMU 11-777: Multimodal Machine Learning"
    organization: "Louis-Philippe Morency & MultiComp Lab, Carnegie Mellon University"
    url: "https://cmu-multicomp-lab.github.io/mmml-course/"
    type: "official-course"
    license: "Tài liệu khóa học đại học công khai (biên soạn & Việt hóa có trích dẫn nguồn chính thức)"
  - title: "Foundations & Trends in Multimodal Machine Learning: Principles, Challenges, and Open Questions"
    organization: "Paul Pu Liang, Amir Zadeh & Louis-Philippe Morency (CMU MultiComp Lab)"
    url: "https://arxiv.org/abs/2209.03430"
    type: "paper"
    license: "Bài báo tổng quan học thuật công khai trên arXiv / ACM Computing Surveys"
---

# CMU 11-777: Học máy Đa phương thức (Multimodal Machine Learning)

> **Đơn vị giảng dạy:** Viện Công nghệ Ngôn ngữ (LTI), Đại học Carnegie Mellon (MultiComp Lab)  
> **Giảng viên tiêu biểu:** GS. Louis-Philippe Morency (cùng cộng sự Paul Pu Liang)  
> **Vị trí trong lộ trình:** Chuyên sâu tiên phong nối tiếp [Giai đoạn 3: Deep Learning](../../roadmap/03-deep-learning-and-specializations.md) và [Giai đoạn 4: LLMs & GenAI](../../roadmap/04-llms-genai-and-agents.md) trong [hệ thống khóa học AI CMU](../../courses/cmu-ai-courses.md)

---

## 1. Tổng quan & Giá trị cốt lõi của khóa học

**CMU 11-777** là giáo trình định hình toàn bộ lĩnh vực **Trí tuệ Nhân tạo Đa phương thức (*Multimodal AI*)** trên phạm vi toàn cầu. Thế giới thực không tồn tại dưới dạng văn bản thuần túy mà là sự hòa quyện của ngôn ngữ, hình ảnh, video, âm thanh, cử chỉ và tín hiệu cảm biến. Thay vì liệt kê rời rạc từng kiến trúc *Vision-Language Model (VLM)* mới ra mắt, GS. Louis-Philippe Morency xây dựng một **hệ thống phân loại khoa học (*Taxonomy*) gồm 3 nguyên lý nền tảng và 6 thách thức cốt lõi**, giúp người học nhìn xuyên suốt bản chất của mọi mô hình từ *CLIP*, *Flamingo*, *LLaVA* cho tới *Multimodal Agents* thế hệ mới.

* **Đối tượng phù hợp:** Kỹ sư AI, nhà nghiên cứu thị giác – ngôn ngữ – âm thanh muốn thiết kế, huấn luyện và chẩn đoán các hệ thống đa phương thức một cách bài bản.
* **Kiến thức tiền đề:** Đã hoàn thành nền tảng Học sâu và Transformer (tương đương [CMU 11-785](./cmu-11785-intro-deep-learning.md) hoặc [CMU 11-711](./cmu-11711-advanced-nlp.md)), thành thạo PyTorch.
* **Thời lượng tự học ước tính:** Khoảng **65 giờ** (8–10 tuần, bao gồm chuỗi bài giảng YouTube đầy đủ của MultiComp Lab, đọc bài báo tổng quan nền tảng và thực hiện một dự án đa phương thức trên *MultiBench*).
* **Lý do khóa học nổi tiếng:** Đây là khóa học hiếm hoi đặt trọng tâm ngang bằng giữa **kỹ thuật hợp nhất kiến trúc (*Fusion & Alignment*)** và **định lượng tương tác thông tin (*Quantification — Redundancy, Uniqueness, Synergy*)** nhằm giải thích *vì sao* nhiều mô hình đa phương thức thực tế lại kém hơn mô hình đơn phương thức.

---

## 2. Đề cương chi tiết đã Việt hóa

| Học phần | Tuần | Chủ đề trọng tâm (Song ngữ) | Kiến thức & Kỹ thuật cốt lõi |
| :--- | :---: | :--- | :--- |
| **Phần 1** | 1–2 | Nhập môn & 3 Nguyên lý Đa phương thức | Tính dị biệt (*Heterogeneity*), Kết nối (*Connections*) và Tương tác (*Interactions* — Cộng tính vs. Phi tuyến). |
| **Phần 2** | 3–4 | Thách thức 1: Biểu diễn (*Representation*) | Hợp nhất sớm/muộn (*Early/Late Fusion*), Biểu diễn phối hợp (*Coordinated* — *CLIP / InfoNCE*) và Biểu diễn phân tách. |
| **Phần 3** | 5–6 | Thách thức 2: Căn chỉnh (*Alignment*) | Căn chỉnh cục bộ/toàn cục, *Cross-Modal Attention*, *Dynamic Time Warping*, *Optimal Transport* và đồ thị ngữ cảnh. |
| **Phần 4** | 7–8 | Thách thức 3: Suy luận (*Reasoning*) | Hỏi đáp thị giác (*VQA*), mạng mô-đun thần kinh, suy luận đa bước trên đồ thị và chuỗi tư duy đa phương thức. |
| **Phần 5** | 9–10 | Thách thức 4: Tạo sinh (*Generation*) | Sinh chú thích ảnh (*Captioning*), dịch xuyên phương thức, *Latent Diffusion* văn bản – ảnh và tổng hợp âm thanh – hình ảnh. |
| **Phần 6** | 11 | Thách thức 5: Chuyển giao (*Transference / Co-learning*) | Chuyển tri thức từ phương thức giàu dữ liệu sang phương thức ít dữ liệu; kiến trúc *VLM* (*LLaVA*, *Q-Former*, *Flamingo*). |
| **Phần 7** | 12–13 | Thách thức 6: Định lượng (*Quantification*) | Phân rã thông tin bộ phận (*PID*: *Redundancy*, *Uniqueness*, *Synergy*), độ vững chắc khi khuyết phương thức (*Missing Modalities*). |
| **Phần 8** | 14 | Tác tử Đa phương thức (*Multimodal Agents*) & Ứng dụng | AI thực thể hóa (*Embodied AI*), y tế đa phương thức, tương tác người – máy và báo cáo dự án nghiên cứu. |

---

## 3. Bản đồ kiến thức & Công thức toán học trọng tâm

Khung tư duy của `11-777` liên kết chặt chẽ từ bản chất dữ liệu đầu vào (**3 Nguyên lý**) đến bài toán kỹ thuật (**6 Thách thức**) và các hệ thống ứng dụng đầu cuối:

```mermaid
flowchart TD
    P["3 Nguyên lý Nền tảng - Dị biệt, Kết nối và Tương tác"] --> R1["1. Biểu diễn - Hợp nhất và Phối hợp CLIP"]
    P --> R2["2. Căn chỉnh - Chú ý xuyên phương thức và Đồng bộ"]
    P --> R3["3. Suy luận - Kết hợp đa bước và VQA"]
    P --> R4["4. Tạo sinh - Văn bản sang Ảnh, Video và Âm thanh"]
    P --> R5["5. Chuyển giao - Đồng học và Kiến trúc VLM"]
    P --> R6["6. Định lượng - Phân rã Thông tin PID và Thiên kiến"]
    R1 --> APP["Hệ thống VLM Hiện đại và Tác tử Đa phương thức"]
    R2 --> APP
    R3 --> APP
    R4 --> APP
    R5 --> APP
    R6 --> APP
```

### Ba công thức trụ cột trong Học máy Đa phương thức

1. **Hàm mất mát Tương phản Đối xứng (*Symmetric InfoNCE / CLIP Loss*):** Cho lô $N$ cặp biểu diễn chuẩn hóa $L_2$ giữa ảnh $\mathbf{v}_i$ và văn bản $\mathbf{t}_i$ với nhiệt độ học được $\tau > 0$, hàm mục tiêu kéo các cặp khớp lại gần và đẩy $N-1$ cặp nhiễu ra xa theo cả hai chiều Ảnh $\to$ Văn bản và Văn bản $\to$ Ảnh:
$$\mathcal{L}_{\text{CLIP}} = -\frac{1}{2N}\sum_{i=1}^{N}\left[\log\frac{\exp(\mathbf{v}_i^\top \mathbf{t}_i / \tau)}{\sum_{j=1}^{N}\exp(\mathbf{v}_i^\top \mathbf{t}_j / \tau)} + \log\frac{\exp(\mathbf{t}_i^\top \mathbf{v}_i / \tau)}{\sum_{j=1}^{N}\exp(\mathbf{t}_i^\top \mathbf{v}_j / \tau)}\right]$$

2. **Cơ chế Chú ý Xuyên phương thức (*Cross-Modal Attention*):** Cho chuỗi đặc trưng phương thức đích $\mathbf{H}_A \in \mathbb{R}^{L_A \times d}$ truy vấn thông tin liên kết từ phương thức nguồn $\mathbf{H}_B \in \mathbb{R}^{L_B \times d}$ nhằm thực hiện căn chỉnh ngầm (*Implicit Alignment*) và hợp nhất thông tin:
$$\text{CrossAttn}(\mathbf{H}_A, \mathbf{H}_B) = \text{softmax}\!\left(\frac{(\mathbf{H}_A \mathbf{W}_Q)(\mathbf{H}_B \mathbf{W}_K)^\top}{\sqrt{d_k}}\right)(\mathbf{H}_B \mathbf{W}_V)$$

3. **Phân rã Thông tin Bộ phận (*Partial Information Decomposition — PID*):** Khung lý thuyết thông tin đặc trưng của CMU MultiComp Lab giúp định lượng chính xác thông tin tương hỗ mà hai phương thức $X_1, X_2$ đóng góp cho nhãn mục tiêu $Y$:
$$I(X_1, X_2; Y) = \underbrace{R(X_1, X_2; Y)}_{\text{Redundancy}} + \underbrace{U_1(X_1; Y) + U_2(X_2; Y)}_{\text{Uniqueness}} + \underbrace{S(X_1, X_2; Y)}_{\text{Synergy}}$$
trong đó $R$ là thông tin **Dư thừa (*Redundancy*)**, $U_1, U_2$ là thông tin **Độc nhất (*Uniqueness*)** của từng phương thức, và $S$ là thông tin **Cộng hưởng (*Synergy*)** chỉ xuất hiện khi kết hợp cả hai (chẳng hạn phát hiện mỉa mai khi lời nói tích cực nhưng nét mặt và ngữ điệu tiêu cực).

---

## 4. Đoạn mã minh họa thực hành (Python / PyTorch)

Đoạn mã PyTorch gọn nhẹ dưới đây cài đặt song song hai khối kiến trúc nền tảng nhất của `11-777`: **hàm mất mát tương phản CLIP (`InfoNCE`)** và **tầng hợp nhất `CrossModalAttention`**.

```python
import torch
import torch.nn as nn
import torch.nn.functional as F


class SymmetricCLIPLoss(nn.Module):
    """Hàm mất mát tương phản đối xứng InfoNCE (CLIP) với tham số nhiệt độ học được."""

    def __init__(self, init_temperature: float = 0.07):
        super().__init__()
        # Tham số hóa log(1/tau) để đảm bảo tỷ lệ logit luôn dương và ổn định số học
        self.logit_scale = nn.Parameter(torch.tensor(1.0 / init_temperature).log())

    def forward(self, image_embeds: torch.Tensor, text_embeds: torch.Tensor) -> torch.Tensor:
        # 1. Chuẩn hóa L2 về mặt cầu đơn vị để tích vô hướng trở thành độ tương đồng cosine
        v = F.normalize(image_embeds, dim=-1)
        t = F.normalize(text_embeds, dim=-1)

        # 2. Giới hạn thang tỷ lệ theo đúng kỹ thuật ổn định của CLIP gốc (exp <= 100)
        scale = self.logit_scale.exp().clamp(max=100.0)
        logits_v2t = scale * (v @ t.T)  # Kích thước (B, B)
        logits_t2v = logits_v2t.T

        # 3. Nhãn đúng nằm trên đường chéo chính [0, 1, ..., B-1]
        targets = torch.arange(v.size(0), device=v.device)
        loss_v = F.cross_entropy(logits_v2t, targets)
        loss_t = F.cross_entropy(logits_t2v, targets)
        return 0.5 * (loss_v + loss_t)


class CrossModalAttentionBlock(nn.Module):
    """Tầng Cross-Modal Attention giúp phương thức A (ví dụ Văn bản) chú ý vào phương thức B (Ảnh)."""

    def __init__(self, dim: int, num_heads: int = 4):
        super().__init__()
        self.norm_a = nn.LayerNorm(dim)
        self.norm_b = nn.LayerNorm(dim)
        self.attn = nn.MultiheadAttention(embed_dim=dim, num_heads=num_heads, batch_first=True)
        self.ffn = nn.Sequential(nn.LayerNorm(dim), nn.Linear(dim, dim * 2), nn.GELU(), nn.Linear(dim * 2, dim))

    def forward(self, feat_a: torch.Tensor, feat_b: torch.Tensor) -> torch.Tensor:
        # Query lấy từ phương thức đích A; Key và Value lấy từ phương thức nguồn B
        q = self.norm_a(feat_a)
        kv = self.norm_b(feat_b)
        attended, _ = self.attn(query=q, key=kv, value=kv, need_weights=False)
        h = feat_a + attended  # Kết nối tắt (Residual connection)
        return h + self.ffn(h)


if __name__ == "__main__":
    torch.manual_seed(0)
    # 1. Kiểm thử hàm mất mát CLIP trên batch 8 cặp ảnh - văn bản
    clip_loss = SymmetricCLIPLoss()
    img_vec = torch.randn(8, 256, requires_grad=True)
    txt_vec = torch.randn(8, 256, requires_grad=True)
    loss = clip_loss(img_vec, txt_vec)
    loss.backward()
    print(f"Giá trị hàm mất mát CLIP (InfoNCE): {loss.item():.4f}")

    # 2. Kiểm thử Cross-Modal Attention: 12 token văn bản chú ý vào 16 mảnh ảnh (visual patches)
    fusion = CrossModalAttentionBlock(dim=256, num_heads=4)
    text_tokens = torch.randn(2, 12, 256)
    visual_patches = torch.randn(2, 16, 256)
    fused_text = fusion(text_tokens, visual_patches)
    print("Kích thước biểu diễn sau hợp nhất xuyên phương thức:", tuple(fused_text.shape))
```

---

## 5. Chiến lược tự học & Hướng dẫn làm Bài tập / Labs

1. **Đọc song hành bài giảng và bài báo tổng quan chuẩn mực:** Hãy học từng tuần theo danh sách phát công khai của `11-777` kết hợp đọc đúng chương tương ứng trong bài báo *Foundations & Trends in Multimodal Machine Learning* (`arXiv:2209.03430`). Mỗi chương cung cấp bản đồ chi tiết các phương pháp từ cổ điển đến *Foundation Models*.
2. **Thiết kế một đồ án tự học chuẩn CMU trên bộ dữ liệu đa phương thức:** Chọn một bài toán nhỏ từ bộ chuẩn *MultiBench* (ví dụ phân tích cảm xúc đa phương thức *CMU-MOSEI* gồm văn bản + âm thanh + hình ảnh, hoặc *VQA* ảnh + câu hỏi) và thử nghiệm lần lượt 3 mô hình: **Đơn phương thức (*Unimodal*)** → **Hợp nhất muộn (*Late Fusion*)** → **Cross-Modal Attention / CLIP + LoRA**.
3. **Bẫy thường gặp cần tránh:**
   * *Bỏ qua đối chứng đơn phương thức (*Unimodal Baselines*):* Sai lầm kinh điển nhất trong AI đa phương thức là báo cáo độ chính xác của mô hình hợp nhất mà không đo xem mô hình chỉ dùng văn bản hay chỉ dùng ảnh đạt bao nhiêu — rất nhiều mô hình hợp nhất thực ra bị *lấn át phương thức (Modality Dominance)* và quá khớp nhanh hơn đơn phương thức.
   * *Không kiểm thử khuyết dữ liệu (*Missing Modality*):* Trong triển khai thực tế, cảm biến hoặc micro có thể mất tín hiệu; hãy tập huấn luyện với kỹ thuật *Modality Dropout* và kiểm định độ suy giảm khi ẩn hoàn toàn một phương thức.
4. **Liên kết trong hệ thống:** Khóa học này kết hợp tự nhiên với [CMU 11-711: NLP Nâng cao](./cmu-11711-advanced-nlp.md) để xây dựng *Vision-Language Agents* hoàn chỉnh; xem thêm lộ trình tổng thể tại [Danh mục khóa học AI CMU](../../courses/cmu-ai-courses.md) và [Kế hoạch tự học](../../study-plans/learning-tracks-and-schedule.md).

---

## 6. Danh sách tự kiểm tra năng lực

- [ ] Trình bày rõ 3 nguyên lý (*Heterogeneity, Connections, Interactions*) và 6 thách thức cốt lõi trong khung phân loại của CMU `11-777`.
- [ ] Phân biệt chính xác *Biểu diễn hợp nhất (Joint/Fusion)* và *Biểu diễn phối hợp (Coordinated — như CLIP)* cùng bối cảnh nên chọn từng loại.
- [ ] Tự cài đặt hàm mất mát *Symmetric InfoNCE (CLIP)* có tham số nhiệt độ học được và giải thích ảnh hưởng của kích thước lô (*Batch Size*) tới chất lượng mẫu âm (*Negative Samples*).
- [ ] Tự cài đặt tầng *Cross-Modal Attention* bằng PyTorch để căn chỉnh đặc trưng giữa hai chuỗi có độ dài và tần số lấy mẫu khác nhau.
- [ ] Giải thích cơ chế nối ghép bộ mã hóa thị giác với LLM trong các kiến trúc *VLM* hiện đại (*Linear/MLP Projector* kiểu LLaVA, *Q-Former*, *Cross-Attention* kiểu Flamingo).
- [ ] Vận dụng khái niệm *Redundancy*, *Uniqueness* và *Synergy* (*PID*) để phân tích vì sao một bài toán cần (hoặc không cần) mô hình đa phương thức phức tạp.
- [ ] Thiết kế được bảng đối chứng chuẩn khoa học gồm *Unimodal Baselines*, *Fusion Ablations* và kiểm thử độ bền khi thiếu phương thức (*Missing Modality Stress Test*).

---

## Nguồn bản gốc

- **Tài liệu gốc:** [CMU 11-777: Multimodal Machine Learning](https://cmu-multicomp-lab.github.io/mmml-course/) — *Louis-Philippe Morency & MultiComp Lab, Carnegie Mellon University*
- **Bài báo nền tảng chính thức:** [Foundations & Trends in Multimodal Machine Learning: Principles, Challenges, and Open Questions](https://arxiv.org/abs/2209.03430) — *Paul Pu Liang, Amir Zadeh & Louis-Philippe Morency (CMU MultiComp Lab)*
- **Loại nguồn:** Khóa học đại học chính thức & Bài báo tổng quan học thuật (*Official University Course / Survey Paper*)
- **Giấy phép & Bản quyền:** Chuỗi bài giảng video, slide và hệ thống phân loại khoa học được nhóm MultiComp Lab (CMU LTI) công bố công khai; trang này được biên soạn và Việt hóa có trích dẫn nguồn gốc.
- **Lưu ý chuyển ngữ:** Trang học liệu này được biên soạn và Việt hóa phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; vui lòng truy cập đường dẫn gốc để theo dõi bài giảng, tài liệu đọc và bản cập nhật mới nhất từ nhà trường.
