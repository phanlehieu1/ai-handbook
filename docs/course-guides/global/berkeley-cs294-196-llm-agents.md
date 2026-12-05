---
title: "UC Berkeley CS294-196: Tác tử Mô hình Ngôn ngữ Lớn (LLM Agents MOOC)"
shortTitle: "Berkeley CS294-196: Tác tử LLM"
description: "Hướng dẫn tự học khóa MOOC toàn diện hàng đầu của UC Berkeley RDI (GS. Dawn Song) về kiến trúc Tác tử AI: suy luận, lập kế hoạch, gọi công cụ, tác tử lập trình/web, hệ thống đa tác tử, đánh giá và bảo mật."
category: "course-guide"
institution: "UC Berkeley"
courseCode: "CS294-196"
level: "advanced"
estimatedHours: 50
order: 3
tags: ["AI Agents", "LLM", "ReAct", "Planning", "Multi-Agent", "SWE Agents", "An toàn AI"]
prerequisites:
  - "Nắm vững kiến trúc Transformer, Prompt Engineering và RAG theo Giai đoạn 4"
  - "Thành thạo lập trình Python, làm việc với API LLM (Structured Outputs / Tool Calling)"
lastVerified: "2026-12-05"
sources:
  - title: "Agentic AI MOOC (CS294/194-196 — Fall 2025)"
    organization: "UC Berkeley RDI (Dawn Song & Guest Lecturers)"
    url: "https://agenticai-learning.org/f25"
    type: "official-course"
    license: "Khóa học MOOC mở miễn phí của UC Berkeley RDI (biên soạn & Việt hóa có trích dẫn nguồn)"
  - title: "Large Language Model Agents MOOC Hub"
    organization: "Berkeley Center for Responsible, Decentralized Intelligence (RDI)"
    url: "https://rdi.berkeley.edu/llm-agents"
    type: "official-course"
    license: "Kho bài giảng và tài nguyên công khai của UC Berkeley RDI"
---

# UC Berkeley CS294-196: Tác tử Mô hình Ngôn ngữ Lớn (LLM Agents MOOC)

## 1. Tổng quan & Giá trị cốt lõi của khóa học

**CS294-196 (cùng phiên bản MOOC toàn cầu Agentic AI)** do GS. **Dawn Song** và Trung tâm Nghiên cứu Trí tuệ Trách nhiệm & Phi tập trung (**Berkeley RDI**, UC Berkeley) khởi xướng là khóa học học thuật – thực chiến toàn diện bậc nhất thế giới về **Tác tử AI (AI Agents)**. Khóa học quy tụ trực tiếp các giáo sư và nhà nghiên cứu tiên phong đứng sau ReAct, Tree-of-Thoughts, SWE-agent, Voyager, AutoGen, LangGraph và các nhóm nghiên cứu cốt lõi từ OpenAI, Anthropic, Google DeepMind, Stanford và CMU.

Giá trị khác biệt khiến CS294-196 vượt xa các hướng dẫn gọi API thông thường:
- **Từ Chatbot tĩnh đến Tác tử tự chủ có lập kế hoạch:** Hệ thống hóa bài bản cách biến LLM thành hệ thống biết phân rã mục tiêu, suy luận đa bước, gọi công cụ, quản lý bộ nhớ dài hạn và tự sửa lỗi dựa trên phản hồi môi trường.
- **Tác tử chuyên miền cấp độ nghiên cứu & sản phẩm:** Đi sâu vào **Tác tử lập trình (SWE / Coding Agents)**, **Tác tử duyệt Web & Hệ điều hành (Web/GUI/OS Agents)** và **Hệ thống đa tác tử (Multi-Agent Systems)**.
- **Trọng tâm Đánh giá và An toàn bảo mật (Evals & Agent Safety):** Thừa hưởng thế mạnh bảo mật hàng đầu của nhóm Dawn Song, khóa học trang bị tư duy phòng chống *Prompt Injection gián tiếp*, cô lập môi trường thực thi (*Sandboxing*) và đánh giá định lượng quỹ đạo tác tử (*Trajectory Evaluation*).

> **Vị trí trong lộ trình:** Là trụ cột lý thuyết – kiến trúc của [Giai đoạn 4: LLMs, Reasoning & AI Agents](../../roadmap/04-llms-genai-and-agents.md), rất nên học kết hợp với phần thực hành công cụ mở tại [Hugging Face Learn: LLM, AI Agents & MCP](./huggingface-llm-agents-mcp.md). Xem thêm tại [Danh mục Khóa học Đại học Khác & Nguồn mở](../../courses/other-top-universities-and-moocs.md).

---

## 2. Đề cương chi tiết đã Việt hóa

| Học phần & Tuần | Chủ đề cốt lõi đã Việt hóa | Trọng tâm kiến trúc & Nghiên cứu tiêu biểu | Thực hành / Kiểm chứng |
| :--- | :--- | :--- | :--- |
| **1. Nền tảng Tác tử LLM** (Tuần 1–2) | Kiến trúc lõi của Tác tử tự chủ & giao thoa suy luận – hành động | Vòng lặp **ReAct** (*Reasoning + Acting*), thiết kế luồng Agentic (*Routing, Orchestrator–Workers*), quản lý ngữ cảnh (*Context Engineering*) | Tự xây vòng lặp ReAct không cần framework |
| **2. Lập luận & Lập kế hoạch** (Tuần 3–4) | Mở rộng tính toán lúc suy luận (*Test-Time Compute*) và tìm kiếm | Chuỗi tư duy (**CoT**), Cây tư duy (**ToT**), Tìm kiếm cây Monte Carlo (**MCTS**), Tự phản tỉnh (*Reflexion*), Bộ kiểm chứng (*Verifiers / PRM*) | So sánh CoT với Best-of-N / Tree Search |
| **3. Bộ nhớ & Sử dụng Công cụ** (Tuần 5–6) | Kết nối tri thức ngoài, công cụ và giao thức chuẩn hóa | *Function Calling*, **Agentic RAG**, Bộ nhớ ngắn hạn – dài hạn (*Episodic/Semantic/Procedural*), Giao thức **MCP**, thực thi mã trong Sandbox | Xây tác tử kết hợp truy xuất & thực thi Python |
| **4. Tác tử Lập trình (SWE Agents)** (Tuần 7–8) | Tự động hiểu kho mã nguồn, sửa lỗi và chạy kiểm thử | Kiến trúc **SWE-agent** / Giao diện ACI (*Agent-Computer Interface*), tìm kiếm mã nguồn, chỉnh sửa tệp an toàn, chuẩn đánh giá **SWE-bench** | Giải bài toán sửa lỗi tự động trên repo nhỏ |
| **5. Tác tử Web, GUI & OS** (Tuần 8–9) | Điều khiển trình duyệt và giao diện đồ họa bằng mô hình đa phương thức | Phân tích cây DOM / *Accessibility Tree*, tác tử thị giác – ngôn ngữ (VLM GUI Agents), chuẩn **WebArena** & **OSWorld** | Xây tác tử tự động hóa quy trình web |
| **6. Hệ thống Đa tác tử & Tự học** (Tuần 10) | Cộng tác nhiều vai trò và vòng lặp tự cải thiện bằng RL | Phân rã vai trò, bàn giao ngữ cảnh (*Handoff*), tranh biện đa tác tử, học tăng cường cho quỹ đạo tác tử (**Agentic RL**) | Thiết kế quy trình Planner – Coder – Reviewer |
| **7. Đánh giá, An toàn & Phòng vệ** (Tuần 11–12) | Kiểm thử độ tin cậy, bảo mật và triển khai thực tế | Đánh giá quỹ đạo (*Trajectory Evals*), ngân sách chi phí/độ trễ, tấn công **Indirect Prompt Injection**, nguyên tắc đặc quyền tối thiểu & *Red-Teaming* | Kiểm thử an toàn & bộ Evals định lượng |

---

## 3. Bản đồ kiến thức & Công thức toán học trọng tâm

### 3.1. Vòng lặp ReAct & Chính sách theo lịch sử

Một Tác tử LLM hoạt động trong môi trường quan sát một phần có thể được hình thức hóa như một chính sách phụ thuộc lịch sử (*History-Dependent Policy*). Tại bước $t$, tác tử dựa trên lịch sử tương tác $h_t$ để đồng thời sinh chuỗi suy luận nội tại $r_t$ (*Thought*) và hành động/lời gọi công cụ $a_t$ (*Action*), sau đó nhận phản hồi $o_t$ (*Observation*) từ môi trường $\mathcal{T}$:

$$h_t = (x,\; r_1, a_1, o_1,\; \dots,\; r_{t-1}, a_{t-1}, o_{t-1})$$

$$(r_t, a_t) \sim \pi_\theta(\cdot \mid h_t), \qquad o_t \sim \mathcal{T}(\cdot \mid s_t, a_t)$$

Tư duy cốt lõi của **Kỹ nghệ Ngữ cảnh (Context Engineering)** là nén, lọc hoặc cấu trúc lại $h_t$ sao cho tín hiệu ra quyết định giàu thông tin nhất nhưng không vượt quá ngân sách cửa sổ ngữ cảnh.

### 3.2. Tìm kiếm lúc suy luận (MCTS / UCB1)

Khi bài toán đòi hỏi lập kế hoạch đa bước khó (ví dụ điều hướng web phức tạp hoặc tìm bản vá phần mềm), tác tử kết hợp LLM với tìm kiếm cây theo chỉ số **UCB1** để cân bằng giữa khai thác nhánh có điểm kiểm chứng cao $Q(s, a)$ và khám phá nhánh ít được thử:

$$a^* = \arg\max_{a \in \mathcal{A}(s)} \left[ Q(s, a) + c \sqrt{\frac{\ln N(s)}{N(s, a) + 1}} \right]$$

Trong đó $N(s)$ là số lần thăm nút trạng thái $s$, $N(s, a)$ là số lần chọn hành động $a$, và $c > 0$ kiểm soát cường độ khám phá.

### 3.3. Thước đo độ tin cậy quỹ đạo Pass@k

Khác với phân lớp truyền thống, tác tử mang tính ngẫu nhiên khi sinh quỹ đạo; độ tin cậy trên tập bài toán $\mathcal{D}$ được đánh giá khách quan bằng ước lượng không chệch **$\text{pass}@k$** (xác suất có ít nhất 1 quỹ đạo vượt qua bộ kiểm thử thực tế trong $k$ lần lấy mẫu, ước lượng từ $n \ge k$ lần chạy với $c$ lần thành công):

$$\text{pass}@k = \mathbb{E}_{x \sim \mathcal{D}} \left[ 1 - \frac{\binom{n - c}{k}}{\binom{n}{k}} \right]$$

### 3.4. Sơ đồ vòng lặp Tác tử & Phòng vệ An toàn

```mermaid
flowchart LR
    Task["Yêu cầu Người dùng"] --> Plan["Bộ lập kế hoạch và Ngữ cảnh"]
    Mem["Bộ nhớ Ngắn hạn và Dài hạn"] <--> Plan
    Plan --> Think["Suy luận ReAct - Suy nghĩ & Hành động"]
    Think --> Guard["Kiểm tra Quyền hạn và Hàng rào an toàn"]
    Guard --> Tools["Thực thi Công cụ trong Hộp cát (Sandbox)"]
    Tools --> Obs["Quan sát Kết quả và Lỗi"]
    Obs --> Verify["Bộ kiểm chứng (Verifier)"]
    Verify -->|"Chưa đạt - Tự sửa"| Plan
    Verify -->|"Đạt tiêu chí"| Final["Phản hồi Cuối cùng và Nhật ký Quỹ đạo"]
```

---

## 4. Đoạn mã minh họa thực hành (Python)

Đoạn mã sau cài đặt khung **vòng lặp ReAct kết hợp Lập kế hoạch & Hàng rào An toàn (Guardrail + Giới hạn bước)** bằng Python thuần. Bạn có thể thay hàm `policy_fn` bằng bất kỳ API LLM nào hỗ trợ đầu ra JSON có cấu trúc.

```python
import ast
import operator as op

# Bảng toán tử an toàn thay thế hoàn toàn eval() để chống thực thi mã độc
SAFE_OPS = {ast.Add: op.add, ast.Sub: op.sub, ast.Mult: op.mul, ast.Div: op.truediv}

def safe_calc(expr: str) -> str:
    """Tính biểu thức số học đơn giản trong môi trường an toàn."""
    def _eval(node):
        if isinstance(node, ast.Constant) and isinstance(node.value, (int, float)):
            return node.value
        if isinstance(node, ast.BinOp) and type(node.op) in SAFE_OPS:
            return SAFE_OPS[type(node.op)](_eval(node.left), _eval(node.right))
        raise ValueError("Biểu thức không được phép thực thi.")
    return str(_eval(ast.parse(expr, mode="eval").body))


class GuardedReActAgent:
    """Khung Tác tử ReAct có danh sách công cụ cho phép, giới hạn bước và nhật ký quỹ đạo."""
    def __init__(self, tools: dict, allowed_tools: set, max_steps: int = 5):
        self.tools = tools
        self.allowed_tools = allowed_tools
        self.max_steps = max_steps

    def run(self, task: str, policy_fn):
        history = [{"role": "task", "content": task}]
        for step in range(1, self.max_steps + 1):
            decision = policy_fn(history)  # Mô hình trả về {"thought", "action", "input"}
            history.append({"step": step, "thought": decision["thought"], "action": decision["action"]})

            if decision["action"] == "FINISH":
                return decision["input"], history

            tool_name = decision["action"]
            # Lớp Guardrail: chặn mọi lời gọi công cụ nằm ngoài đặc quyền cho phép
            if tool_name not in self.allowed_tools or tool_name not in self.tools:
                observation = f"TỪ CHỐI: Công cụ '{tool_name}' không có trong danh sách được cấp phép."
            else:
                try:
                    observation = self.tools[tool_name](decision["input"])
                except Exception as exc:
                    observation = f"LỖI THỰC THI: {exc}"
            history.append({"step": step, "observation": observation})

        return "Dừng sớm do chạm giới hạn số bước tối đa (max_steps).", history


if __name__ == "__main__":
    kb = {"cs294": "Khóa LLM Agents MOOC của UC Berkeley RDI có 12 tuần học."}
    tools = {"calc": safe_calc, "lookup": lambda k: kb.get(k, "Không tìm thấy.")}
    agent = GuardedReActAgent(tools=tools, allowed_tools={"calc", "lookup"}, max_steps=4)

    # Chính sách giả lập 2 bước: tra cứu rồi tính tổng giờ học (12 tuần * 4 giờ)
    scripted = iter([
        {"thought": "Tra cứu số tuần của khóa học.", "action": "lookup", "input": "cs294"},
        {"thought": "Tính tổng thời lượng nếu học 4 giờ mỗi tuần.", "action": "calc", "input": "12 * 4"},
        {"thought": "Đã có đầy đủ dữ kiện để trả lời.", "action": "FINISH", "input": "Cần khoảng 48 giờ học."},
    ])
    answer, trace = agent.run("Ước tính thời lượng học CS294 nếu mỗi tuần học 4 giờ?", lambda _: next(scripted))
    print("Kết quả:", answer, "| Số bản ghi quỹ đạo:", len(trace))
```

---

## 5. Chiến lược tự học & Hướng dẫn làm Bài tập / Labs

1. **Cách theo học hiệu quả theo lộ trình 5 tuần (~10 giờ/tuần):**
   - **Chọn đúng bài giảng trọng tâm:** Vì CS294-196 có nhiều diễn giả khách mời, hãy xem kỹ theo nhóm chủ đề (ReAct/Planning → Tool Use/Memory → SWE & Web Agents → Evals & Safety) và ghi chép lại **kiến trúc giao diện công cụ (ACI)** mà mỗi nhóm nghiên cứu áp dụng.
   - **Xây dựng một dự án thực chiến xuyên suốt:** Thay vì xem thụ động, hãy chọn một bài toán thực tế (ví dụ: *Tác tử phân tích kho mã GitHub* hoặc *Tác tử tra cứu & tổng hợp báo cáo tài chính*), sau đó nâng cấp dần qua từng học phần: thêm vòng lặp ReAct → thêm bộ nhớ → thêm bộ kiểm thử tự động → thêm lớp phòng vệ.
   - **Đọc kèm các bài báo nền tảng:** Kết hợp đọc bài báo gốc ReAct, Reflexion, SWE-agent và báo cáo *Building Effective Agents* để so sánh góc nhìn học thuật với kỹ nghệ sản phẩm.
2. **Bốn sai lầm phổ biến nhất khi thiết kế AI Agents:**
   - **Lạm dụng Multi-Agent quá sớm:** Bắt đầu bằng một quy trình đơn giản có kiểm soát (Workflow) hoặc một tác tử duy nhất với bộ công cụ thiết kế sắc gọn; chỉ tách thành nhiều tác tử khi ngữ cảnh thực sự xung đột vai trò.
   - **Bỏ qua hiện tượng thoái hóa ngữ cảnh (*Context Rot*):** Nhồi toàn bộ đầu ra thô dài hàng chục nghìn token của công cụ vào lịch sử khiến mô hình mất tập trung và tăng vọt chi phí. Cần tóm tắt hoặc cắt tỉa đầu ra công cụ trước khi nạp vào `history`.
   - **Thiếu đánh giá định lượng ở cấp độ quỹ đạo:** Không chỉ chấm câu trả lời cuối cùng — phải ghi log từng bước (*Trajectory Tracing*) để phân loại lỗi do *lập kế hoạch sai*, *chọn sai công cụ*, hay *dữ liệu trả về nhiễu*.
   - **Tin tưởng tuyệt đối dữ liệu ngoài đưa vào ngữ cảnh:** Trang web hoặc tài liệu bên ngoài có thể chứa lệnh ẩn (*Indirect Prompt Injection*) đánh lừa tác tử rò rỉ dữ liệu; luôn tách biệt dữ liệu không tin cậy và yêu cầu xác nhận con người (*Human-in-the-Loop*) trước hành động ghi/xóa.

---

## 6. Danh sách tự kiểm tra năng lực

- [ ] Phân biệt rõ khi nào nên dùng quy trình điều phối cố định (*Agentic Workflow*) và khi nào cần một Tác tử tự chủ (*Autonomous Agent*) với vòng lặp ReAct.
- [ ] Tự cài đặt được một vòng lặp ReAct hoàn chỉnh từ Python thuần có xử lý lỗi công cụ, giới hạn bước và lưu nhật ký quỹ đạo (*trajectory logging*).
- [ ] Giải thích được cơ chế mở rộng tính toán lúc suy luận (*Test-Time Compute*) qua Best-of-N, Tree-of-Thoughts, MCTS và vai trò của Bộ kiểm chứng (*Verifiers*).
- [ ] Thiết kế được giao diện công cụ rõ ràng (*Agent-Computer Interface*) giúp giảm lỗi gọi sai tham số và tránh làm tràn cửa sổ ngữ cảnh.
- [ ] Xây dựng được một tập kiểm thử định lượng gồm ít nhất 20 ca thử đại diện để đo `pass@1`, tỷ lệ gọi công cụ chuẩn xác và chi phí token trên mỗi nhiệm vụ.
- [ ] Phân tích và mô phỏng được kịch bản tấn công *Indirect Prompt Injection* trên tác tử đọc tài liệu/web, đồng thời cài đặt biện pháp phòng vệ bằng *Sandboxing* và *Least Privilege*.
- [ ] Biết cách kết hợp kiến thức kiến trúc của CS294-196 với tiêu chuẩn kết nối công cụ hiện đại trong [Khóa học MCP & Agents của Hugging Face](./huggingface-llm-agents-mcp.md).

---

## Nguồn bản gốc

- **Tài liệu gốc (Phiên bản MOOC mới nhất):** [Agentic AI MOOC — CS294/194-196 (Fall 2025)](https://agenticai-learning.org/f25) — *UC Berkeley RDI (Dawn Song & Diễn giả đầu ngành)*
- **Cổng khóa học LLM Agents chính thức:** [Large Language Model Agents MOOC](https://rdi.berkeley.edu/llm-agents) — *Berkeley Center for Responsible, Decentralized Intelligence (RDI)*
- **Loại nguồn:** Khóa học đại học & MOOC mở chính thức
- **Giấy phép & Bản quyền:** Khóa học MOOC mở miễn phí từ UC Berkeley RDI; bài giảng video, slide và danh sách bài báo được công bố công khai cho cộng đồng toàn cầu. Trang này biên soạn và Việt hóa có trích dẫn nguồn gốc đầy đủ.
- **Lưu ý chuyển ngữ:** Trang học liệu này được biên soạn và Việt hóa phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; vui lòng truy cập đường dẫn gốc của Berkeley RDI để theo dõi bài giảng mới nhất, bài tập lab và lịch hackathon.
