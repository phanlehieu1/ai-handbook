---
title: "Hugging Face Learn: Lộ trình Thực chiến LLM, AI Agents & MCP"
shortTitle: "HF Learn: LLM, Tác tử & MCP"
description: "Hướng dẫn tự học bộ ba khóa học mở miễn phí có chứng chỉ của Hugging Face Learn: làm chủ hệ sinh thái Transformers/PEFT/TRL, xây dựng Tác tử AI thực chiến (smolagents/LangGraph) và chuẩn kết nối Model Context Protocol (MCP)."
category: "course-guide"
institution: "Global"
courseCode: "HF Learn"
level: "beginner"
estimatedHours: 45
order: 5
tags: ["Hugging Face", "Transformers", "LoRA", "Fine-tuning", "AI Agents", "MCP", "TRL"]
prerequisites:
  - "Lập trình Python cơ bản và biết sử dụng Google Colab / Jupyter Notebook"
  - "Khuyến nghị đã đọc tổng quan Giai đoạn 3 và Giai đoạn 4 để nắm khái niệm Transformer và API LLM"
lastVerified: "2026-12-05"
sources:
  - title: "Hugging Face Learn — Open Courses Hub"
    organization: "Hugging Face"
    url: "https://huggingface.co/learn"
    type: "open-course"
    license: "Hugging Face Open Courses — Apache 2.0"
  - title: "Hugging Face LLM Course"
    organization: "Hugging Face"
    url: "https://huggingface.co/learn/llm-course/chapter0/1"
    type: "open-course"
    license: "Hugging Face Open Courses — Apache 2.0"
  - title: "Hugging Face AI Agents Course"
    organization: "Hugging Face"
    url: "https://huggingface.co/learn/agents-course/unit0/welcome"
    type: "open-course"
    license: "Hugging Face Open Courses — Apache 2.0"
  - title: "Hugging Face MCP Course (Model Context Protocol)"
    organization: "Hugging Face"
    url: "https://huggingface.co/learn/mcp-course/unit0/introduction"
    type: "open-course"
    license: "Hugging Face Open Courses — Apache 2.0"
---

# Hugging Face Learn: Lộ trình Thực chiến LLM, AI Agents & MCP

## 1. Tổng quan & Giá trị cốt lõi của khóa học

**Hugging Face Learn** là hệ sinh thái khóa học mở miễn phí có chứng chỉ chất lượng hàng đầu dành cho kỹ sư AI thực chiến, được đội ngũ **Hugging Face** phát hành dưới giấy phép mở **Apache 2.0**. Ba khóa học trụ cột trong lộ trình này — **LLM Course**, **AI Agents Course** và **MCP Course (Model Context Protocol)** — tạo thành một dây chuyền liền mạch từ việc làm chủ mô hình mở đến triển khai tác tử thông minh kết nối công cụ bên ngoài trong sản phẩm thực tế.

Lý do bộ ba khóa học này đặc biệt phù hợp với người tự học từ trình độ nhập môn đến ứng dụng chuyên sâu:
- **Làm chủ bộ công cụ tiêu chuẩn công nghiệp nguồn mở:** Học trực tiếp `transformers`, `datasets`, `tokenizers`, `accelerate`, `peft` (LoRA/QLoRA) và `trl` (SFT, DPO, GRPO) — bộ thư viện đang vận hành phần lớn hệ sinh thái AI mở toàn cầu.
- **Thực hành xây dựng Tác tử AI đa khung làm việc:** So sánh và thực hành trực tiếp trên `smolagents` (Code Agents), LlamaIndex và LangGraph, kèm bài kiểm định thực tế trên tập chuẩn **GAIA Benchmark**.
- **Đón đầu chuẩn kết nối công cụ hiện đại (MCP):** Nắm vững kiến trúc **Client–Host–Server** của **Giao thức Ngữ cảnh Mô hình (MCP — Model Context Protocol)** để viết máy chủ công cụ dùng chung cho Claude, Cursor, IDE và ứng dụng AI tự xây dựng.

> **Vị trí trong lộ trình:** Cực kỳ hiệu quả khi học song song với [Giai đoạn 4: LLMs, Reasoning & AI Agents](../../roadmap/04-llms-genai-and-agents.md) và bổ sung năng lực triển khai thực hành cho [UC Berkeley CS294-196: LLM Agents MOOC](./berkeley-cs294-196-llm-agents.md). Xem thêm tại [Danh mục Khóa học Đại học Khác & Nguồn mở](../../courses/other-top-universities-and-moocs.md).

---

## 2. Đề cương chi tiết đã Việt hóa

| Chặng học | Học phần / Chương | Nội dung cốt lõi đã Việt hóa | Thư viện & Kỹ năng đầu ra |
| :--- | :--- | :--- | :--- |
| **Chặng 1: LLM Course** | Chương 1–4 | Tổng quan Transformer (Encoder/Decoder), API `pipeline()`, quy trình Tokenizer – Model – Post-processing, tinh chỉnh bằng `Trainer` & chia sẻ lên Hub | `transformers`, `datasets`, `huggingface_hub` |
| **Chặng 1: LLM Course** | Chương 5–8 | Xử lý dữ liệu lớn bằng *streaming* (`datasets`), tự huấn luyện bộ tách từ BPE/WordPiece, giải quyết bài toán NLP cốt lõi & gỡ lỗi mô hình | `tokenizers`, `evaluate`, `accelerate` |
| **Chặng 1: LLM Course** | Chương 9–12 | Xây dựng demo tương tác, **Tinh chỉnh hiệu quả tham số (LoRA/QLoRA)**, Hậu huấn luyện căn chỉnh (**SFT, DPO, GRPO**) & xây dựng mô hình suy luận | `peft`, `bitsandbytes`, `trl`, `gradio` |
| **Chặng 2: AI Agents** | Học phần 0–1 | Khái niệm Tác tử AI, cấu trúc *Thought–Action–Observation*, định dạng *Chat Template*, lời gọi công cụ (*Tool Calling*) và tự viết vòng lặp Agent cơ bản | Python, Hub Inference API, System Prompt |
| **Chặng 2: AI Agents** | Học phần 2 | Thực hành chuyên sâu 3 khung phổ biến: **`smolagents`** (*CodeAgent* sinh mã Python), **LlamaIndex** (*Workflows & Agentic RAG*) và **LangGraph** (đồ thị trạng thái) | `smolagents`, `llama-index`, `langgraph` |
| **Chặng 2: AI Agents** | Học phần 3–4 | Ứng dụng Agentic RAG, theo dõi và đánh giá hiệu năng (*Observability & Evals*), hoàn thành bài thi dự án cuối khóa đạt ngưỡng điểm trên **GAIA Benchmark** | OpenTelemetry/Phoenix, GAIA Evaluation |
| **Chặng 3: MCP Course** | Học phần 0–1 | Bản chất **Model Context Protocol (MCP)**, kiến trúc **Client–Host–Server**, giao tiếp JSON-RPC 2.0, 3 nguyên thủy (**Tools, Resources, Prompts**) và vận chuyển `stdio`/HTTP | Đặc tả MCP, JSON-RPC 2.0, `mcp` SDK |
| **Chặng 3: MCP Course** | Học phần 2–3 | Xây dựng & kiểm thử MCP Server với **Gradio / FastMCP**, kết nối tới MCP Client (IDE, `smolagents`) và triển khai ứng dụng đầu cuối lên Hugging Face Spaces | `FastMCP`, Gradio MCP, HF Spaces |

---

## 3. Bản đồ kiến thức & Công thức toán học trọng tâm

### 3.1. Tinh chỉnh hiệu quả tham số LoRA (Low-Rank Adaptation)

Thay vì cập nhật toàn bộ ma trận trọng số khổng lồ $W \in \mathbb{R}^{d \times k}$ của mô hình gốc, **LoRA** đóng băng $W$ và chỉ huấn luyện cặp ma trận hạng thấp $B \in \mathbb{R}^{d \times r}, A \in \mathbb{R}^{r \times k}$ với $r \ll \min(d, k)$ (giảm >98% tham số cần tối ưu):

$$W' = W + \Delta W = W + \frac{\alpha}{r} B A$$

Trong đó $\alpha$ là hệ số tỉ lệ kiểm soát biên độ cập nhật; khi triển khai thực tế có thể gộp trực tiếp $\Delta W$ vào $W$ nên **không phát sinh thêm độ trễ suy luận**.

### 3.2. Tối ưu hóa Ưu tiên Trực tiếp (DPO)

Trong thư viện `trl` của Chặng 1, **DPO** căn chỉnh mô hình $\pi_\theta$ theo cặp câu trả lời ưu tiên $(y_w \succ y_l)$ so với mô hình tham chiếu $\pi_{\text{ref}}$ mà không cần huấn luyện mạng Phần thưởng (*Reward Model*) riêng:

$$\mathcal{L}_{\text{DPO}}(\pi_\theta; \pi_{\text{ref}}) = -\mathbb{E}_{(x, y_w, y_l)} \left[ \log \sigma\!\left( \beta \log \frac{\pi_\theta(y_w \mid x)}{\pi_{\text{ref}}(y_w \mid x)} - \beta \log \frac{\pi_\theta(y_l \mid x)}{\pi_{\text{ref}}(y_l \mid x)} \right) \right]$$

Hệ số $\beta > 0$ kiểm soát mức phạt độ lệch KL nhằm ngăn mô hình bị phá vỡ năng lực ngôn ngữ gốc.

### 3.3. Chuẩn hóa kết nối M × N → M + N với Giao thức MCP

Trước khi có MCP, việc kết nối $M$ ứng dụng AI (IDE, Chatbot, Agent) với $N$ nguồn dữ liệu/công cụ đòi hỏi viết và bảo trì $\mathcal{O}(M \times N)$ bộ tích hợp riêng biệt. Giao thức **MCP** đưa bài toán về chuẩn chung giữa *Client* và *Server*:

$$\mathcal{O}(M \times N) \;\longrightarrow\; \mathcal{O}(M + N)$$

### 3.4. Sơ đồ kiến trúc MCP kết hợp LLM & Tác tử

```mermaid
flowchart LR
    subgraph Host["Ứng dụng chủ: IDE, Giao diện hội thoại, smolagents"]
        LLM["Mô hình LLM - Tinh chỉnh LoRA và TRL"]
        Client["Máy khách MCP - Quản lý phiên JSON-RPC"]
        LLM <--> Client
    end

    Client <-->|"Giao thức MCP - stdio hoặc Streamable HTTP"| S1["Máy chủ MCP 1: Công cụ - Tính toán và API"]
    Client <-->|"Giao thức MCP - Khám phá năng lực động"| S2["Máy chủ MCP 2: Tài nguyên - Kho tài liệu và CSDL"]
    Client <-->|"Giao thức MCP - Mẫu ngữ cảnh chuẩn"| S3["Máy chủ MCP 3: Mẫu lệnh - Quy trình chuyên miền"]
```

---

## 4. Đoạn mã minh họa thực hành (Python / PyTorch)

Đoạn mã dưới đây minh họa hai kỹ năng cốt lõi xuyên suốt lộ trình Hugging Face Learn: **(A) Cấu hình bộ chuyển đổi LoRA với `peft`** để tinh chỉnh LLM tiết kiệm bộ nhớ GPU, và **(B) Tạo một MCP Server tối giản bằng `FastMCP`** cung cấp *Tool* và *Resource* cho mọi Tác tử tương thích MCP.

```python
# --- PHẦN A: Gắn bộ chuyển đổi LoRA cho mô hình Transformers (Chặng 1: LLM Course) ---
import torch
from transformers import AutoModelForCausalLM
from peft import LoraConfig, get_peft_model

def attach_lora_adapter(model_name: str = "Qwen/Qwen2.5-0.5B-Instruct"):
    """Tải mô hình ngôn ngữ mở và đóng băng trọng số gốc, chỉ huấn luyện ma trận LoRA."""
    base_model = AutoModelForCausalLM.from_pretrained(model_name, torch_dtype=torch.bfloat16)
    lora_cfg = LoraConfig(
        r=16,                       # Hạng thấp r trong W + (alpha/r) * B * A
        lora_alpha=32,              # Hệ số tỉ lệ alpha (thường chọn alpha = 2 * r)
        lora_dropout=0.05,
        target_modules=["q_proj", "k_proj", "v_proj", "o_proj"],
        task_type="CAUSAL_LM",
    )
    peft_model = get_peft_model(base_model, lora_cfg)
    peft_model.print_trainable_parameters()  # Thường chỉ ~0.5% - 1.5% tổng số tham số
    return peft_model


# --- PHẦN B: Khai báo MCP Server chuẩn với Tools và Resources (Chặng 3: MCP Course) ---
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("study-ai-helper")

@mcp.tool()
def estimate_lora_params(d_in: int, d_out: int, rank: int, num_layers: int = 1) -> dict:
    """Tính số tham số huấn luyện của LoRA (B*A) so với tầng tuyến tính đầy đủ."""
    full_params = d_in * d_out * num_layers
    lora_params = rank * (d_in + d_out) * num_layers
    return {
        "full_params": full_params,
        "lora_params": lora_params,
        "ratio_percent": round(100.0 * lora_params / full_params, 2),
    }

@mcp.resource("guide://hf-learn/roadmap")
def get_hf_roadmap() -> str:
    """Cung cấp tài nguyên văn bản chỉ đọc về lộ trình 3 chặng Hugging Face Learn."""
    return "Chặng 1: LLM Course (Transformers/PEFT/TRL) -> Chặng 2: AI Agents -> Chặng 3: MCP."

# Chạy máy chủ MCP qua giao thức stdio: if __name__ == "__main__": mcp.run()
```

---

## 5. Chiến lược tự học & Hướng dẫn làm Bài tập / Labs

1. **Lộ trình 5 tuần tối ưu để hoàn tất cả 3 chứng chỉ miễn phí (~9 giờ/tuần):**
   - **Tuần 1–2 (LLM Course):** Tập trung Chương 1–3 (nắm `Tokenizer`, `Dataset`, `Trainer`), đọc nhanh Chương 5–6 rồi dành thời gian thực hành sâu Chương 11–12 (**QLoRA + SFT/DPO/GRPO** bằng `trl`).
   - **Tuần 3–4 (AI Agents Course):** Hoàn thành Học phần 0–2, tự tay viết cùng một tác tử tra cứu bằng cả `smolagents` và `LangGraph` để cảm nhận khác biệt giữa *CodeAgent* và *JSON Tool-Calling Agent*; nộp dự án đánh giá trên GAIA ở Học phần 4.
   - **Tuần 5 (MCP Course):** Học trọn Học phần 0–3, tự xây một MCP Server hữu ích (ví dụ: tra cứu tài liệu dự án hoặc gọi API dữ liệu mở), kiểm thử bằng MCP Inspector và triển khai công khai lên **Hugging Face Spaces** với Gradio.
2. **Bẫy thường gặp và mẹo chạy thực hành trên phần cứng miễn phí:**
   - **Tràn bộ nhớ GPU (OOM) trên Google Colab T4 (16 GB VRAM):** Luôn bật lượng tử hóa 4-bit (`BitsAndBytesConfig` với `nf4`), kích hoạt `gradient_checkpointing=True`, chọn `per_device_train_batch_size=1` hoặc `2` kết hợp `gradient_accumulation_steps=8`, và bắt đầu thử nghiệm với mô hình cỡ `0.5B–3B` trước khi nâng lên `7B–8B`.
   - **Sai định dạng hội thoại (*Chat Template Mismatch*):** Khi fine-tune hoặc gọi Agent với mô hình nguồn mở, luôn dùng `tokenizer.apply_chat_template(...)` thay vì tự nối chuỗi prompt thủ công để tránh mất token dừng (`eos_token`) khiến mô hình sinh lặp vô tận.
   - **Nhầm lẫn vai trò giữa `Tools` và `Resources` trong MCP:** Dùng **Resources** cho dữ liệu chỉ đọc nạp vào ngữ cảnh (tệp, cấu hình, bản ghi CSDL), còn **Tools** dành cho hành động có tính toán hoặc tác dụng phụ mà mô hình chủ động quyết định gọi.

---

## 6. Danh sách tự kiểm tra năng lực

- [ ] Tự tải, xử lý tập dữ liệu bằng `datasets` (kể cả chế độ *streaming*) và hiểu rõ cấu trúc đầu ra `input_ids`, `attention_mask` của bộ `AutoTokenizer`.
- [ ] Tinh chỉnh thành công một mô hình ngôn ngữ mở cỡ nhỏ/trung bình bằng **LoRA / QLoRA (`peft` + `trl`)** và đẩy trọng số adapter lên **Hugging Face Hub**.
- [ ] Giải thích chính xác sự khác biệt về mục tiêu và dữ liệu giữa **SFT**, **DPO** và **GRPO** trong quy trình hậu huấn luyện LLM.
- [ ] Xây dựng được một Tác tử AI hoàn chỉnh bằng **`smolagents` (CodeAgent)** hoặc **LangGraph** tích hợp tìm kiếm web/RAG và theo dõi được nhật ký bước thực thi.
- [ ] Đạt yêu cầu bài kiểm tra và dự án đánh giá cuối khóa của **AI Agents Course** (tập chuẩn GAIA hoặc bộ ca thử tự xây dựng).
- [ ] Phân biệt rõ kiến trúc **Client–Host–Server** của **MCP** và ba thành phần nguyên thủy: *Tools*, *Resources*, *Prompts*.
- [ ] Tự viết, kiểm thử cục bộ và triển khai được một **MCP Server** (bằng `FastMCP` hoặc Gradio MCP) kết nối thành công vào ít nhất một MCP Client thực tế.

---

## Nguồn bản gốc

- **Cổng khóa học chính thức:** [Hugging Face Learn](https://huggingface.co/learn) — *Hugging Face*
- **Khóa học LLM chính thức:** [Hugging Face LLM Course](https://huggingface.co/learn/llm-course/chapter0/1) — *Hugging Face*
- **Khóa học AI Agents chính thức:** [Hugging Face AI Agents Course](https://huggingface.co/learn/agents-course/unit0/welcome) — *Hugging Face*
- **Khóa học MCP chính thức:** [Hugging Face MCP Course (Model Context Protocol)](https://huggingface.co/learn/mcp-course/unit0/introduction) — *Hugging Face*
- **Loại nguồn:** Hệ thống khóa học mở trực tuyến chính thức (có bài tập tương tác & chứng chỉ miễn phí)
- **Giấy phép & Bản quyền:** **Hugging Face Open Courses — Apache 2.0**.
- **Lưu ý chuyển ngữ:** Trang học liệu này được biên soạn và Việt hóa phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; vui lòng truy cập trực tiếp các đường dẫn gốc của Hugging Face Learn để làm bài quiz tương tác, chạy notebook mới nhất và nhận chứng chỉ chính thức.
