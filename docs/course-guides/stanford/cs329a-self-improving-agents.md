---
title: "Stanford CS329A: Tác tử AI Tự cải thiện (Self-Improving AI Agents)"
shortTitle: "CS329A: Tác tử tự cải thiện"
description: "Cẩm nang tự học chuyên sâu Stanford CS329A — khóa học tiên phong về Mở rộng tính toán lúc suy luận, Bộ kiểm chứng (Verifiers), Tự tinh chỉnh và Vòng lặp dữ liệu tổng hợp."
category: "course-guide"
institution: "Stanford"
courseCode: "CS329A"
level: "frontier"
estimatedHours: 60
order: 5
tags: ["AI Agents", "Test-Time Compute", "Verifiers", "Self-Refinement", "RLVR", "Stanford"]
prerequisites:
  - "Nắm vững kiến trúc LLM, nhắc lệnh nâng cao và hậu huấn luyện (tương đương CS224n hoặc CS336)"
  - "Hiểu cơ bản về Học tăng cường (MDP, Policy Gradients, Reward Modeling)"
  - "Thành thạo lập trình Python bất đồng bộ, gọi công cụ (Tool Calling) và kiểm thử tự động"
lastVerified: "2026-12-05"
sources:
  - title: "CS329A: Self-Improving AI Agents — Trang chủ Khóa học & Đề cương"
    organization: "Stanford University (Aakanksha Chowdhery, Azalia Mirhoseini)"
    url: "https://cs329a.stanford.edu/"
    type: "official-course"
    license: "Tài liệu khóa học công khai của Đại học Stanford (biên soạn & Việt hóa có trích dẫn nguồn, không sao chép trái phép tài liệu có bản quyền)"
  - title: "Chuỗi bài giảng CS329A trên kênh Stanford Online"
    organization: "Stanford Online (YouTube)"
    url: "https://www.youtube.com/@StanfordOnline"
    type: "open-course"
    license: "Video bài giảng công khai của Stanford Online (sử dụng phục vụ tự học, có trích dẫn nguồn)"
---

# Stanford CS329A: Tác tử AI Tự cải thiện (Self-Improving AI Agents)

> **Thuộc hệ thống:** [Danh mục Khóa học AI của Đại học Stanford](../../courses/stanford-ai-courses.md) · **Giai đoạn đề xuất:** [Giai đoạn 4: LLM, GenAI & Agents](../../roadmap/04-llms-genai-and-agents.md)

## 1. Tổng quan & Giá trị cốt lõi của khóa học

**CS329A: Tác tử AI Tự cải thiện (Self-Improving AI Agents)** do Aakanksha Chowdhery và Azalia Mirhoseini giảng dạy tại Đại học Stanford là một trong những môn học tiên phong định hình biên giới mới của AI hiện đại: làm thế nào để các tác tử không còn tĩnh tại sau khi huấn luyện, mà có thể **chủ động suy luận sâu hơn lúc thực thi, tự kiểm chứng sai sót và học liên tục từ phản hồi môi trường**.

- **Đối tượng phù hợp:** Kỹ sư AI Agents, nhà nghiên cứu về Mô hình Suy luận (Reasoning Models) và học viên đã nắm chắc nền tảng LLM từ [CS224n](./cs224n-nlp-deep-learning.md) hoặc [CS336](./cs336-llm-from-scratch.md).
- **Thời lượng tự học ước tính:** **60 giờ** (6–8 tuần, kết hợp xem chuỗi bài giảng Stanford Online, đọc các bài báo tiên phong hàng tuần và tự xây dựng một tác tử tự cải thiện có bộ kiểm chứng thực thi).
- **Giá trị cốt lõi:** Khóa học giải mã bản chất kỹ thuật đằng sau các hệ thống suy luận thế hệ mới — từ **Mở rộng tính toán lúc suy luận (Test-Time Compute Scaling)**, **Bộ kiểm chứng quá trình và kết quả (PRM/ORM)**, **Vòng lặp dữ liệu tổng hợp (STaR / Rejection Sampling)** đến **Tác tử lập trình và tối ưu hóa hệ thống tự động**.

---

## 2. Đề cương chi tiết đã Việt hóa

| Tuần | Học phần (Việt hóa & Thuật ngữ gốc) | Trọng tâm học thuật & Kiến thức đầu ra |
| :--- | :--- | :--- |
| **Tuần 1** | Nhập môn Tác tử Tự cải thiện & Định luật Mở rộng lúc suy luận | Chuyển dịch từ mở rộng tiền huấn luyện sang **Test-Time Compute Scaling**; đánh đổi chi phí giữa kích thước mô hình và số bước suy luận. |
| **Tuần 2** | Bộ kiểm chứng (Verifiers) & Mô hình Phần thưởng (ORM / PRM) | Phân biệt Bộ kiểm chứng kết quả (Outcome Reward Model), Bộ kiểm chứng từng bước (Process Reward Model) và Bộ kiểm chứng thực thi (Trình biên dịch, Unit Tests). |
| **Tuần 3** | Thuật toán Tìm kiếm lúc suy luận (Inference-Time Search) | Lấy mẫu song song **Best-of-N**, Bầu chọn đa số có trọng số (Weighted Majority Voting), Tìm kiếm chùm (Beam Search) và Tìm kiếm cây Monte Carlo (MCTS) cho LLM. |
| **Tuần 4** | Tự tinh chỉnh lặp & Phản hồi môi trường (Self-Refinement) | Giới hạn của tự phê bình nội tại (Intrinsic Self-Correction) khi thiếu tín hiệu ngoài; kết hợp phản hồi trình thông dịch, Reflexion và bộ nhớ kinh nghiệm (Episodic Memory). |
| **Tuần 5** | Vòng lặp Dữ liệu Tổng hợp & Tự học tăng cường | Khởi động chuỗi suy luận **STaR (Self-Taught Reasoner)**, Tinh chỉnh lọc loại bỏ (Rejection Sampling / ReST), Học tăng cường với phần thưởng kiểm chứng (RLVR / GRPO). |
| **Tuần 6** | Tác tử Lập trình tự động (Autonomous Coding Agents) | Thiết kế vòng lặp đọc mã nguồn – lập kế hoạch – sửa đổi – chạy kiểm thử trên kho thực tế (SWE-bench), định vị lỗi và kiểm soát hộp cát (Sandboxing). |
| **Tuần 7** | Tác tử Sử dụng Công cụ, Giao diện & Đa tác tử | Tương tác trình duyệt/máy tính (Computer Use), điều phối nhiều tác tử chuyên biệt (Planner – Executor – Critic) và quản trị trạng thái ngữ cảnh dài. |
| **Tuần 8** | Tác tử Nghiên cứu Khoa học & Tối ưu hóa Phần cứng/Nhân GPU | Ứng dụng tác tử tự cải thiện vào sinh và tối ưu hóa nhân CUDA/Triton (KernelBench), thiết kế vi mạch và tự động hóa chu trình giả thuyết – thực nghiệm khoa học. |
| **Tuần 9** | Đánh giá Tác tử, Chống hack phần thưởng & An toàn hệ thống | Nhận diện lỗi gian lận phần thưởng (Reward Hacking), tính bất định khi đo chuẩn tác tử, cô lập quyền thực thi và cơ chế giám sát an toàn (Guardrails). |
| **Tuần 10** | Tổng kết xu hướng biên giới & Đồ án nghiên cứu tác tử | Thiết kế hoàn chỉnh một hệ thống tác tử khép kín có khả năng đo lường mức cải thiện theo ngân sách tính toán lúc suy luận và số vòng lặp tự học. |

---

## 3. Bản đồ kiến thức & Công thức toán học trọng tâm

Cốt lõi của CS329A nằm ở việc khép kín hai vòng lặp bổ trợ nhau: **vòng lặp nhanh lúc suy luận** (tìm kiếm + kiểm chứng) và **vòng lặp chậm cập nhật trọng số** (lọc quỹ đạo thành công để huấn luyện lại chính sách).

```mermaid
flowchart LR
    A["Bài toán đầu vào x"] --> B["Tác tử sinh N quỹ đạo ứng viên"]
    B --> C["Bộ kiểm chứng - Trình thực thi, ORM hoặc PRM"]
    C --> D{"Đạt chuẩn kiểm chứng?"}
    D -->|"Chưa đạt - Gửi thông điệp lỗi"| E["Vòng lặp Tự tinh chỉnh"]
    E --> B
    D -->|"Đạt chuẩn - Chọn Best-of-N"| F["Đầu ra cuối cùng và Lưu quỹ đạo tốt"]
    F --> G["Tự huấn luyện - STaR, Lọc loại bỏ hoặc RLVR"]
    G --> B
```

### Các công thức toán học cốt lõi

1. **Ước lượng không chệch xác suất giải đúng với $k$ lần thử ($\text{Pass@}k$):** Khi sinh $n$ mẫu độc lập và có $c$ mẫu vượt qua bộ kiểm chứng, xác suất có ít nhất một lời giải đúng trong $k$ mẫu được chọn là:

$$\text{Pass@}k = \mathbb{E}_{x \sim \mathcal{D}} \left[ 1 - \frac{\binom{n - c}{k}}{\binom{n}{k}} \right]$$

2. **Chọn lọc theo Bộ kiểm chứng (Best-of-$N$ Verification):** Sinh $N$ lời giải ứng viên từ chính sách $\pi_\theta(\cdot \mid x)$ và chọn ứng viên có điểm kiểm chứng cao nhất từ mô hình đánh giá $R_\phi$:

$$\hat{y}_{\text{BoN}} = \arg\max_{y_i \in \{y_1, \dots, y_N\}} R_\phi(x, y_i)$$

3. **Vòng lặp tự học có lọc kiểm chứng (STaR / Rejection Sampling Fine-Tuning):** Chỉ giữ lại các quỹ đạo suy luận $(z, y)$ được bộ kiểm chứng $V(x, y) \in \{0, 1\}$ xác nhận đúng để cập nhật trọng số mô hình ở vòng lặp kế tiếp:

$$\theta^{(t+1)} = \arg\max_{\theta} \sum_{(x, z, y) \sim \pi_{\theta^{(t)}}} \mathbb{I}\!\left[V(x, y) = 1\right] \log \pi_\theta(z, y \mid x)$$

4. **Phân bổ ngân sách tính toán lúc suy luận tối ưu:** Mục tiêu thiết kế hệ thống tác tử là chọn chiến lược tìm kiếm $\mathcal{S}$ nhằm tối đa hóa tỷ lệ thành công kỳ vọng dưới ràng buộc tổng chi phí token hoặc số lần gọi công cụ $\text{Cost}(\mathcal{S}) \le B$:

$$\max_{\mathcal{S}} \; \mathbb{E}_{x \sim \mathcal{D}}\!\left[V\!\left(x, \mathcal{S}(\pi_\theta, R_\phi, x)\right)\right] \quad \text{s.t. } \text{Cost}(\mathcal{S}) \le B$$

---

## 4. Đoạn mã minh họa thực hành (Python)

Đoạn mã dưới đây mô phỏng hoàn chỉnh một **Tác tử Tự cải thiện (Execution Verifier + Best-of-N kết hợp Tự tinh chỉnh lặp & Kho dữ liệu tự học STaR)** bằng Python thuần. Ví dụ cho thấy cách phản hồi kiểm thử cụ thể biến một lời giải ban đầu sai thành lời giải đúng, đồng thời tích lũy quỹ đạo thành công cho vòng tự huấn luyện tiếp theo.

```python
from dataclasses import dataclass
from typing import Callable

@dataclass
class VerificationResult:
    passed: bool
    score: float
    feedback: str

def execution_verifier(code_str: str, test_cases: list[tuple[list[int], int]]) -> VerificationResult:
    """Bộ kiểm chứng thực thi: chạy mã ứng viên trên tập kiểm thử và trả về điểm + thông báo lỗi."""
    namespace: dict = {}
    try:
        exec(code_str, {"__builtins__": {"len": len, "max": max, "float": float}}, namespace)
        fn = namespace.get("max_subarray")
        if not callable(fn):
            return VerificationResult(False, 0.0, "Không tìm thấy hàm `max_subarray`.")
        passed_cnt = 0
        errors = []
        for arr, expected in test_cases:
            got = fn(arr)
            if got == expected:
                passed_cnt += 1
            else:
                errors.append(f"Đầu vào {arr}: kỳ vọng {expected}, nhận được {got}")
        score = passed_cnt / len(test_cases)
        return VerificationResult(score == 1.0, score, "; ".join(errors) if errors else "Đạt 100% kiểm thử.")
    except Exception as exc:
        return VerificationResult(False, 0.0, f"Lỗi thực thi: {type(exc).__name__}: {exc}")

def mock_policy_generate(attempt: int, feedback: str) -> list[str]:
    """Mô phỏng chính sách tác tử sinh N=2 ứng viên mỗi vòng dựa trên phản hồi lỗi trước đó."""
    if attempt == 0:
        return [
            # Ứng viên 1: Sai với mảng toàn số âm vì khởi tạo best = 0
            "def max_subarray(nums):\n    best, cur = 0, 0\n    for x in nums:\n        cur = max(0, cur + x)\n        best = max(best, cur)\n    return best\n",
            # Ứng viên 2: Chỉ lấy phần tử lớn nhất, sai với dãy tổng nhiều phần tử
            "def max_subarray(nums):\n    return max(nums)\n",
        ]
    # Khi nhận phản hồi lỗi trên mảng toàn số âm, tác tử tinh chỉnh sang thuật toán Kadane chuẩn
    return [
        "def max_subarray(nums):\n    best = cur = nums[0]\n    for x in nums[1:]:\n        cur = max(x, cur + x)\n        best = max(best, cur)\n    return best\n",
        "def max_subarray(nums):\n    return max(nums)\n",
    ]

def run_self_improving_agent(
    verifier: Callable[[str, list], VerificationResult],
    tests: list[tuple[list[int], int]],
    max_rounds: int = 3,
) -> tuple[str | None, list[dict]]:
    """Vòng lặp Best-of-N + Tự tinh chỉnh có kiểm chứng + Lưu tập huấn luyện STaR."""
    star_buffer: list[dict] = []
    feedback = ""
    for round_idx in range(max_rounds):
        candidates = mock_policy_generate(round_idx, feedback)
        scored = [(cand, verifier(cand, tests)) for cand in candidates]
        best_cand, best_res = max(scored, key=lambda item: item[1].score)
        print(f"[Vòng {round_idx + 1}] Điểm Best-of-N: {best_res.score:.0%} | Phản hồi: {best_res.feedback}")
        if best_res.passed:
            star_buffer.append({"round": round_idx + 1, "solution": best_cand, "reward": 1.0})
            return best_cand, star_buffer
        feedback = best_res.feedback
    return None, star_buffer

if __name__ == "__main__":
    unit_tests = [([-2, 1, -3, 4, -1, 2, 1, -5, 4], 6), ([-5, -2, -8], -2), ([3, -1, 4], 6)]
    solution, star_data = run_self_improving_agent(execution_verifier, unit_tests)
    print(f"Tìm được lời giải đạt chuẩn: {solution is not None} | Số mẫu lưu vào kho STaR: {len(star_data)}")
```

---

## 5. Chiến lược tự học & Hướng dẫn làm Bài tập / Labs

- **Phương pháp học hiệu quả với khóa chuyên đề biên giới (Seminar + Project):** Khác với CS229 hay CS231n có bộ đề thi cố định, CS329A đặt trọng tâm vào **đọc bài báo nghiên cứu tuyến đầu và tự thiết kế thực nghiệm có đo lường định lượng**.
- **Lộ trình thực hành 3 giai đoạn đề xuất cho người tự học:**
  1. *Giai đoạn 1 — Đo đường cong Test-Time Compute:* Dùng một mô hình mã nguồn mở gọn nhẹ (ví dụ 7B–8B tham số), đo `Pass@k` và `Best-of-N` theo $N \in \{1, 4, 8, 16\}$ trên tập toán học hoặc lập trình chuẩn (GSM8K, MATH hoặc HumanEval).
  2. *Giai đoạn 2 — Xây dựng Bộ kiểm chứng & Vòng tự tinh chỉnh:* Kết nối trình thông dịch Python trong hộp cát (container/Docker) để lấy thông báo lỗi thật, so sánh tỷ lệ cải thiện giữa *tự sửa mù* (không chạy code) và *tự sửa có kiểm chứng thực thi*.
  3. *Giai đoạn 3 — Khép kín vòng lặp tự học:* Thu thập các quỹ đạo giải đúng (rejection sampling) để tinh chỉnh LoRA hoặc chạy một vòng GRPO trên chính mô hình ban đầu, rồi kiểm chứng xem hiệu năng ở $N=1$ có tăng lên hay không.
- **Bẫy thường gặp cần tránh:** (1) Tin tưởng tuyệt đối vào "LLM tự chấm điểm mình" mà không có bộ kiểm chứng độc lập dễ dẫn đến ảo giác đồng thuận; (2) để tác tử sửa đề kiểm thử thay vì sửa mã nguồn (**Reward Hacking**) — luôn khóa chặt môi trường đánh giá tách biệt khỏi không gian ghi của tác tử.

---

## 6. Danh sách tự kiểm tra năng lực

- [ ] Giải thích được sự khác biệt về bản chất và hiệu quả chi phí giữa mở rộng lúc huấn luyện (Train-Time Scaling) và mở rộng lúc suy luận (Test-Time Compute Scaling).
- [ ] Phân biệt rõ vai trò, điểm mạnh và hạn chế của ORM (Outcome Reward Model), PRM (Process Reward Model) và Bộ kiểm chứng thực thi (Execution Verifier).
- [ ] Cài đặt được các chiến lược suy luận có cấu trúc: `Best-of-N`, bầu chọn có trọng số và tính chính xác chỉ số ước lượng không chệch `Pass@k`.
- [ ] Chứng minh qua thực nghiệm lý do tự phê bình mù (không có tín hiệu phản hồi ngoài) thường không cải thiện hoặc thậm chí làm giảm độ chính xác của LLM.
- [ ] Thiết kế được vòng lặp tự cải thiện khép kín kiểu STaR / Rejection Sampling hoặc RLVR để biến năng lực tìm kiếm lúc suy luận thành cải thiện trọng số mô hình.
- [ ] Xây dựng được một tác tử lập trình mini có hộp cát thực thi kiểm thử đơn vị và cơ chế giới hạn ngân sách vòng lặp/token.
- [ ] Nhận diện và đề xuất biện pháp phòng ngừa các rủi ro cốt lõi của tác tử tự cải thiện: Reward Hacking, lặp vô hạn và thực thi lệnh không an toàn.

---

## Nguồn bản gốc

- **Tài liệu gốc:** [CS329A: Self-Improving AI Agents](https://cs329a.stanford.edu/) — *Đại học Stanford (Aakanksha Chowdhery, Azalia Mirhoseini)*
- **Video bài giảng chính thức:** [Stanford Online YouTube Channel](https://www.youtube.com/@StanfordOnline) — *Stanford Online*
- **Loại nguồn:** Khóa học đại học tiên phong chính thức & Chuỗi bài giảng công khai
- **Giấy phép & Bản quyền:** Bản quyền bài giảng, slide và danh mục nghiên cứu gốc thuộc về Đại học Stanford và các giảng viên phụ trách CS329A. Trang học liệu này được biên soạn mới và Việt hóa có trích dẫn nguồn, không sao chép trái phép tài liệu có bản quyền.
- **Lưu ý chuyển ngữ:** Trang hướng dẫn này được biên soạn phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; vui lòng truy cập trang chủ `cs329a.stanford.edu` và kênh Stanford Online để cập nhật lịch giảng, bài báo và bài giảng mới nhất.
