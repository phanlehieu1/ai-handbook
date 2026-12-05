---
title: "UC Berkeley CS188: Nhập môn Trí tuệ Nhân tạo (Dự án Pac-Man)"
shortTitle: "Berkeley CS188: Nhập môn AI"
description: "Hướng dẫn tự học chuyên sâu khóa UC Berkeley CS188 về tìm kiếm đồ thị, bài toán thỏa mãn ràng buộc, quy hoạch MDP, học tăng cường nền tảng và suy luận xác suất qua chuỗi dự án Pac-Man kinh điển."
category: "course-guide"
institution: "UC Berkeley"
courseCode: "CS188"
level: "beginner"
estimatedHours: 60
order: 1
tags: ["AI Cổ điển", "Tìm kiếm A*", "CSP", "MDP", "Học tăng cường", "Mạng Bayes", "Pac-Man"]
prerequisites:
  - "Lập trình Python cơ bản và cấu trúc dữ liệu (ngăn xếp, hàng đợi ưu tiên, đồ thị)"
  - "Xác suất cơ bản (xác suất có điều kiện, định lý Bayes) theo Giai đoạn 1"
lastVerified: "2026-12-05"
sources:
  - title: "CS188: Introduction to Artificial Intelligence"
    organization: "UC Berkeley EECS (Dan Klein, Pieter Abbeel)"
    url: "https://inst.eecs.berkeley.edu/~cs188/"
    type: "official-course"
    license: "Tài liệu khóa học công khai của UC Berkeley (biên soạn & Việt hóa có trích dẫn nguồn)"
  - title: "Artificial Intelligence: A Modern Approach (AIMA)"
    organization: "Stuart Russell & Peter Norvig (UC Berkeley)"
    url: "https://aima.cs.berkeley.edu/"
    type: "open-textbook"
    license: "Trang giáo trình đồng hành chính thức & mã nguồn tham khảo mở (MIT License)"
---

# UC Berkeley CS188: Nhập môn Trí tuệ Nhân tạo (Dự án Pac-Man)

## 1. Tổng quan & Giá trị cốt lõi của khóa học

**CS188: Nhập môn Trí tuệ Nhân tạo (Introduction to Artificial Intelligence)** của Đại học UC Berkeley — do hai giáo sư Dan Klein và Pieter Abbeel xây dựng — là giáo trình nhập môn AI có sức ảnh hưởng lớn nhất thế giới, được hàng trăm trường đại học sử dụng lại làm khung đào tạo. Điểm đặc sắc nhất của khóa học là toàn bộ lý thuyết toán học đều được trực quan hóa và kiểm nghiệm trực tiếp thông qua **chuỗi dự án lập trình trò chơi Pac-Man** kèm bộ chấm điểm tự động (`autograder.py`) chạy ngay trên máy cá nhân.

Trong kỷ nguyên Mô hình Ngôn ngữ Lớn (LLM), giá trị của CS188 không hề cũ đi mà càng trở nên thiết yếu:
- **Tìm kiếm và lập kế hoạch (Search & Planning):** Tư duy $A^*$, cắt tỉa Alpha-Beta và Expectimax là nền móng trực tiếp của các kỹ thuật tìm kiếm lúc suy luận (*Test-Time Search*, MCTS) cho mô hình suy luận và Tác tử AI hiện đại.
- **Ra quyết định tuần tự dưới bất định (MDP & RL):** Phương trình Bellman và Q-Learning là bước đệm bắt buộc trước khi tiến vào [UC Berkeley CS285: Học tăng cường Sâu](./berkeley-cs285-deep-rl.md) và hậu huấn luyện LLM (RLHF/GRPO).
- **Suy luận xác suất (Probabilistic Reasoning):** Mạng Bayes, Mô hình Markov ẩn (HMM) và Lọc hạt (Particle Filtering) rèn luyện tư duy cập nhật niềm tin (*belief state*) khi môi trường chỉ quan sát được một phần.

> **Vị trí trong lộ trình:** Phù hợp ngay sau [Giai đoạn 1: Nền tảng Toán học & Lập trình](../../roadmap/01-foundations-math-and-programming.md) và song hành cùng [Giai đoạn 2: Học máy Cốt lõi](../../roadmap/02-machine-learning-core.md). Xem thêm bảng tổng hợp tại [Danh mục Khóa học Đại học Khác & Nguồn mở](../../courses/other-top-universities-and-moocs.md).

---

## 2. Đề cương chi tiết đã Việt hóa

| Học phần & Tuần | Chủ đề cốt lõi đã Việt hóa | Khái niệm & Thuật toán trọng tâm | Dự án Pac-Man tương ứng |
| :--- | :--- | :--- | :--- |
| **1. Tìm kiếm không & có thông tin** (Tuần 1–2) | Mô hình hóa không gian trạng thái (State Space) và tìm đường tối ưu | DFS, BFS, Tìm kiếm chi phí đồng nhất (UCS), Tìm kiếm $A^*$, hàm Heuristic chấp nhận được & nhất quán | **P1: Search** (Dẫn đường ăn hết hạt thức ăn) |
| **2. Bài toán thỏa mãn ràng buộc** (Tuần 3–4) | Giải quyết ràng buộc tổ hợp bằng suy luận & lan truyền miền giá trị | Bài toán thỏa mãn ràng buộc (CSP), Quay lui (Backtracking), Kiểm tra trước (Forward Checking), AC-3, MRV/LCV | Bài tập lý thuyết & mô phỏng Sudoku/Bản đồ |
| **3. Tìm kiếm đối kháng & Trò chơi** (Tuần 4–5) | Tác tử hành động trong môi trường có đối thủ hoặc yếu tố ngẫu nhiên | Cây trò chơi Minimax, Cắt tỉa Alpha-Beta (Alpha-Beta Pruning), Expectimax, Hàm lượng giá trạng thái | **P2: Multi-Agent** (Pac-Man đối đầu nhiều bóng ma) |
| **4. Quy trình quyết định Markov** (Tuần 6–7) | Ra quyết định tuần tự khi hành động có kết quả bất định nhưng biết luật môi trường | Quy trình quyết định Markov (MDP), Hệ số chiết khấu $\gamma$, Phương trình Bellman, Lặp giá trị (Value Iteration), Lặp chính sách (Policy Iteration) | **P3: MDP & RL** (Phần Gridworld & Value Iteration) |
| **5. Học tăng cường cơ bản** (Tuần 8–9) | Tác tử tự học chính sách tối ưu qua tương tác thử–sai không cần biết mô hình | Học sai phân thời gian (TD Learning), Q-Learning, Khám phá $\epsilon$-greedy, Q-Learning xấp xỉ theo đặc trưng (Approximate Q-Learning) | **P3: MDP & RL** (Huấn luyện Pac-Man & Crawler) |
| **6. Suy luận xác suất & Mạng Bayes** (Tuần 10–11) | Biểu diễn phụ thuộc xác suất và suy luận trên đồ thị có hướng | Mạng Bayes (Bayesian Networks), Độc lập có điều kiện (d-separation), Khử biến (Variable Elimination), Lấy mẫu ưu tiên & Gibbs | **P4: Ghostbusters** (Phần suy diễn tĩnh) |
| **7. Mô hình thời gian & Học máy** (Tuần 12–14) | Theo dõi trạng thái ẩn theo thời gian và giới thiệu phân lớp | Mô hình Markov ẩn (HMM), Thuật toán Forward, Lọc hạt (Particle Filtering), Perceptron, Naive Bayes & Mạng nơ-ron cơ bản | **P4: Ghostbusters** & **P5: Machine Learning** |

---

## 3. Bản đồ kiến thức & Công thức toán học trọng tâm

### 3.1. Tìm kiếm A* và tính tối ưu của hàm Heuristic

Thuật toán **Tìm kiếm $A^*$ (A-Star Search)** kết hợp chi phí thực tế đã đi $g(n)$ từ trạng thái xuất phát tới nút $n$ và ước lượng chi phí còn lại $h(n)$ tới đích:

$$f(n) = g(n) + h(n)$$

- **Điều kiện chấp nhận được (Admissibility):** $0 \le h(n) \le h^*(n)$ với mọi trạng thái $n$ (không bao giờ ước lượng quá cao chi phí thực $h^*(n)$) — đảm bảo $A^*$ tối ưu trên **Tìm kiếm cây (Tree Search)**.
- **Điều kiện nhất quán (Consistency):** $h(n) \le c(n, a, n') + h(n')$ với mọi bước chuyển $(n, a, n')$ — đảm bảo $A^*$ tối ưu trên **Tìm kiếm đồ thị (Graph Search)** mà không cần mở rộng lại trạng thái đã đóng.

### 3.2. Phương trình tối ưu Bellman (MDP)

Trong **Quy trình quyết định Markov (MDP)** với hàm chuyển trạng thái $T(s, a, s') = P(s' \mid s, a)$, phần thưởng $R(s, a, s')$ và hệ số chiết khấu $\gamma \in [0, 1)$, giá trị tối ưu $V^*(s)$ thỏa mãn **Phương trình Bellman**:

$$V^*(s) = \max_{a \in \mathcal{A}} \sum_{s'} T(s, a, s') \left[ R(s, a, s') + \gamma V^*(s') \right]$$

Giá trị hành động tối ưu $Q^*(s, a)$ chính là tổng kỳ vọng bên trong dấu $\max$, và chính sách tối ưu được rút ra ngay lập tức bằng $\pi^*(s) = \arg\max_a Q^*(s, a)$.

### 3.3. Quy tắc cập nhật Q-Learning

Khi tác tử không biết trước $T$ và $R$, thuật toán **Q-Learning** cập nhật trực tiếp bảng giá trị $Q(s, a)$ từ từng mẫu trải nghiệm $(s, a, r, s')$ với tốc độ học $\alpha \in (0, 1]$:

$$Q(s, a) \leftarrow (1 - \alpha) Q(s, a) + \alpha \left[ r + \gamma \max_{a'} Q(s', a') \right]$$

### 3.4. Cập nhật niềm tin trong Mô hình Markov ẩn (HMM Forward)

Khi theo dõi mục tiêu di động bị che khuất (như các bóng ma vô hình trong *Ghostbusters*), phân phối niềm tin $B(X_t) = P(X_t \mid e_{1:t})$ được cập nhật đệ quy qua hai bước **Dự đoán thời gian (Time Elapse)** và **Cập nhật quan sát (Observation Update)**:

$$B'(X_{t+1}) \propto P(e_{t+1} \mid X_{t+1}) \sum_{x_t} P(X_{t+1} \mid x_t)\, B(x_t)$$

### 3.5. Sơ đồ chọn thuật toán trong CS188

```mermaid
flowchart TD
    Root["Đặc trưng Môi trường Bài toán AI"] --> Det["Xác định và Quan sát đầy đủ"]
    Root --> Adv["Có Đối thủ hoặc Nhiễu ngẫu nhiên"]
    Root --> Stoch["Bất định theo xác suất - Chuỗi quyết định"]
    Root --> Part["Quan sát một phần - Trạng thái ẩn"]

    Det --> AStar["Tìm kiếm Đồ thị: UCS, A* với Heuristic nhất quán"]
    Det --> CSP["Bài toán Ràng buộc: Quay lui (Backtracking) và AC-3"]
    Adv --> Game["Trò chơi Đối kháng: Minimax, Cắt tỉa Alpha-Beta, Expectimax"]
    Stoch --> Know["Biết mô hình T và R: MDP, Lặp giá trị và Lặp chính sách"]
    Stoch --> Unknow["Chưa biết mô hình: Học TD và Q-Learning"]
    Part --> Prob["Suy luận Xác suất: Mạng Bayes, HMM và Lọc hạt"]
```

---

## 4. Đoạn mã minh họa thực hành (Python)

Đoạn mã dưới đây cài đặt hai thuật toán xương sống của CS188 — **Tìm kiếm đồ thị $A^*$** với khoảng cách Manhattan và **Lặp giá trị (Value Iteration)** cho MDP — bằng Python thuần gọn nhẹ, chạy trực tiếp không cần cài thư viện ngoài.

```python
import heapq

def astar_grid(grid, start, goal):
    """Tìm đường ngắn nhất trên lưới bằng thuật toán A* (Graph Search)."""
    rows, cols = len(grid), len(grid[0])

    def heuristic(pos):
        # Khoảng cách Manhattan: chấp nhận được và nhất quán trên lưới 4 hướng
        return abs(pos[0] - goal[0]) + abs(pos[1] - goal[1])

    # Hàng đợi ưu tiên lưu bộ: (f_score, g_score, trạng_thái, đường_đi)
    frontier = [(heuristic(start), 0, start, [start])]
    closed = {}  # Lưu chi phí g nhỏ nhất đã mở rộng cho mỗi ô

    while frontier:
        f_cost, g_cost, state, path = heapq.heappop(frontier)
        if state == goal:
            return path, g_cost
        if state in closed and closed[state] <= g_cost:
            continue
        closed[state] = g_cost

        r, c = state
        for dr, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 0:
                new_g = g_cost + 1
                nxt = (nr, nc)
                if nxt not in closed or new_g < closed[nxt]:
                    heapq.heappush(frontier, (new_g + heuristic(nxt), new_g, nxt, path + [nxt]))
    return None, float("inf")


def value_iteration(states, actions, transition_fn, reward_fn, gamma=0.9, iters=100):
    """Lặp giá trị đồng bộ (Synchronous Value Iteration) theo phương trình Bellman."""
    V = {s: 0.0 for s in states}
    for _ in range(iters):
        new_V = {}
        for s in states:
            if not actions(s):  # Trạng thái kết thúc (Terminal state)
                new_V[s] = 0.0
                continue
            # Tính giá trị Q(s, a) cho từng hành động rồi lấy cực đại
            q_values = [
                sum(prob * (reward_fn(s, a, ns) + gamma * V[ns]) for ns, prob in transition_fn(s, a))
                for a in actions(s)
            ]
            new_V[s] = max(q_values)
        V = new_V  # Cập nhật đồng bộ V_{k+1} từ V_k (tránh ghi đè tại chỗ)
    return V


if __name__ == "__main__":
    maze = [[0, 0, 1, 0], [0, 0, 1, 0], [0, 0, 0, 0]]
    path, cost = astar_grid(maze, start=(0, 0), goal=(0, 3))
    print(f"Đường đi A* tối ưu (chi phí {cost}): {path}")
```

---

## 5. Chiến lược tự học & Hướng dẫn làm Bài tập / Labs

1. **Lộ trình 6 tuần khuyến nghị (~10 giờ/tuần):**
   - **Tuần 1–2:** Học phần Tìm kiếm & CSP, hoàn thành trọn vẹn dự án **P1 (Search)** đạt tối đa điểm từ `python autograder.py`.
   - **Tuần 3:** Học Tìm kiếm đối kháng, hoàn thành **P2 (Multi-Agent)** với Alpha-Beta Pruning và hàm lượng giá tùy chỉnh cho Pac-Man.
   - **Tuần 4:** Học MDP & Học tăng cường, hoàn thành **P3 (Reinforcement Learning)** — đây là dự án quan trọng nhất làm bàn đạp cho [UC Berkeley CS285](./berkeley-cs285-deep-rl.md).
   - **Tuần 5–6:** Học Mạng Bayes, HMM & Lọc hạt, hoàn thành **P4 (Ghostbusters)**; phần P5 (ML) có thể làm nhanh hoặc chuyển tiếp sang lộ trình PyTorch tại [Giai đoạn 3](../../roadmap/03-deep-learning-and-specializations.md).
2. **Bẫy thường gặp cần tránh khi làm bài tập Pac-Man:**
   - **Cập nhật sai trong Graph Search:** Kiểm tra trạng thái đích **khi lấy ra khỏi hàng đợi ưu tiên (`pop`)**, không kiểm tra sớm lúc đưa vào (`push`), nếu không UCS và $A^*$ sẽ mất tính tối ưu.
   - **Lệch chuẩn Alpha-Beta Pruning:** Đề bài CS188 quy định chặt không cắt tỉa trên điều kiện bằng (`v == alpha` hoặc `v == beta`), chỉ cắt khi dấu bất đẳng thức nghiêm ngặt (`v > beta` ở nút Max và `v < alpha` ở nút Min) để khớp số nút mở rộng của `autograder`.
   - **Ghi đè `V[s]` tại chỗ trong Value Iteration:** Phải dùng một bảng `new_V` riêng cho vòng lặp $k+1$ (batch/synchronous update) thay vì sửa trực tiếp `V` của vòng $k$.
   - **Bùng nổ không gian trạng thái trong Q-Learning:** Ở bản đồ Pac-Man lớn, Q-table dạng từ điển sẽ không hội tụ; phải chuyển sang **Approximate Q-Learning** dùng véc-tơ đặc trưng $Q(s, a) = \sum_i w_i f_i(s, a)$.

---

## 6. Danh sách tự kiểm tra năng lực

- [ ] Chứng minh được vì sao hàm Heuristic nhất quán (consistent) luôn kéo theo tính chấp nhận được (admissible) và đảm bảo tính tối ưu của Graph Search $A^*$.
- [ ] Cài đặt hoàn chỉnh bộ dự án **P1: Search** (DFS, BFS, UCS, $A^*$ và Corners/Food Heuristic) vượt qua 100% bài kiểm thử của `autograder.py`.
- [ ] Phân biệt rõ khi nào dùng Minimax/Alpha-Beta Pruning và khi nào bắt buộc phải dùng Expectimax khi đối thủ hành động ngẫu nhiên.
- [ ] Tự viết thuật toán Value Iteration, Policy Iteration và giải thích ảnh hưởng của hệ số chiết khấu $\gamma$ cùng phần thưởng sống (*living reward*) lên chính sách tối ưu.
- [ ] Cài đặt thành công Q-Learning và Approximate Q-Learning giúp tác tử Pac-Man tự học thắng trận trên bản đồ có bóng ma.
- [ ] Thực hiện được suy luận chính xác bằng khử biến (Variable Elimination) và kiểm tra độc lập có điều kiện (d-separation) trên Mạng Bayes.
- [ ] Giải thích và cài đặt được thuật toán lọc Forward (HMM) cùng Lọc hạt (Particle Filtering) trong bài toán theo dõi bóng ma vô hình (*Ghostbusters*).

---

## Nguồn bản gốc

- **Tài liệu gốc:** [CS188: Introduction to Artificial Intelligence](https://inst.eecs.berkeley.edu/~cs188/) — *UC Berkeley EECS (Dan Klein, Pieter Abbeel)*
- **Giáo trình tham khảo chính thức:** [Artificial Intelligence: A Modern Approach (AIMA)](https://aima.cs.berkeley.edu/) — *Stuart Russell & Peter Norvig*
- **Loại nguồn:** Khóa học đại học chính thức & Giáo trình đồng hành chuẩn mực
- **Giấy phép & Bản quyền:** Tài liệu bài giảng, ghi chú và chuỗi dự án Pac-Man được UC Berkeley công bố phục vụ giảng dạy và tự học công khai; trang này biên soạn và Việt hóa có trích dẫn nguồn gốc đầy đủ.
- **Lưu ý chuyển ngữ:** Trang học liệu này được biên soạn và Việt hóa phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; vui lòng truy cập đường dẫn gốc của UC Berkeley CS188 để tải bộ dự án Pac-Man, slide và đề thi mới nhất.
