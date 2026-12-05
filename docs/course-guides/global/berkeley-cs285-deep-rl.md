---
title: "UC Berkeley CS285: Học tăng cường Sâu (Deep Reinforcement Learning)"
shortTitle: "Berkeley CS285: Học tăng cường sâu"
description: "Hướng dẫn tự học khóa Học tăng cường Sâu số 1 thế giới của GS. Sergey Levine tại UC Berkeley: từ Học bắt chước, Policy Gradient, Actor-Critic, PPO, SAC, Offline RL đến RL cho Mô hình Ngôn ngữ Lớn."
category: "course-guide"
institution: "UC Berkeley"
courseCode: "CS285"
level: "advanced"
estimatedHours: 80
order: 2
tags: ["Deep RL", "Policy Gradient", "PPO", "SAC", "Offline RL", "Model-Based RL", "RLHF"]
prerequisites:
  - "Nắm vững Giải tích nhiều biến, Xác suất thống kê và PyTorch (hoàn thành Giai đoạn 1–3)"
  - "Hiểu nền tảng MDP, Phương trình Bellman và Q-Learning từ CS188 hoặc Sutton & Barto"
lastVerified: "2026-12-05"
sources:
  - title: "CS285: Deep Reinforcement Learning"
    organization: "UC Berkeley EECS / RAIL Lab (Sergey Levine)"
    url: "http://rail.eecs.berkeley.edu/deeprlcourse/"
    type: "official-course"
    license: "Tài liệu khóa học công khai của UC Berkeley RAIL Lab (biên soạn & Việt hóa có trích dẫn nguồn)"
  - title: "CS285 Deep RL Homework Repositories"
    organization: "UC Berkeley Deep RL Course"
    url: "https://github.com/berkeleydeeprlcourse"
    type: "official-course"
    license: "Mã nguồn bài tập thực hành PyTorch công khai của khóa CS285"
  - title: "Reinforcement Learning: An Introduction (2nd Edition)"
    organization: "Richard S. Sutton & Andrew G. Barto"
    url: "http://incompleteideas.net/book/the-book-2nd.html"
    type: "open-textbook"
    license: "Giáo trình mở miễn phí trực tuyến từ tác giả"
---

# UC Berkeley CS285: Học tăng cường Sâu (Deep Reinforcement Learning)

## 1. Tổng quan & Giá trị cốt lõi của khóa học

**CS285: Học tăng cường Sâu (Deep Reinforcement Learning)** do GS. **Sergey Levine** (phòng thí nghiệm RAIL, UC Berkeley) giảng dạy được giới nghiên cứu và kỹ sư AI toàn cầu công nhận là **giáo trình Học tăng cường Sâu toàn diện, hiện đại và sâu sắc nhất thế giới**. Không dừng ở các thuật toán bảng cổ điển, CS285 đi thẳng vào cốt lõi cách kết hợp mạng nơ-ron sâu với bài toán điều khiển tối ưu trong không gian trạng thái – hành động liên tục và đa chiều.

Lý do khóa học này có giá trị đặc biệt cao trong giai đoạn hiện nay:
- **Xương sống của Hậu huấn luyện LLM (LLM Post-Training & Reasoning):** Mọi thuật toán tạo nên bước nhảy vọt về căn chỉnh và suy luận của LLM hiện đại — từ **RLHF với PPO**, **DPO** cho tới **GRPO/RLVR** — đều bắt nguồn trực tiếp từ nền tảng Policy Gradient, Actor-Critic, KL-regularized RL và Offline RL mà CS285 giảng dạy cực kỳ bài bản.
- **Tư duy thống nhất về điều khiển xác suất:** Sergey Levine nối kết mượt mà giữa Học bắt chước (*Imitation Learning*), tối ưu chính sách, suy diễn biến phân (*Control as Inference*) và học mô hình thế giới (*Model-Based RL*).
- **Bộ bài tập PyTorch đẳng cấp nghiên cứu:** Năm bài tập lớn yêu cầu tự cài đặt từ đầu DAgger, Policy Gradient + GAE, DQN, SAC, Model-Based RL và Offline RL (CQL/IQL) trên môi trường `Gymnasium`/`MuJoCo`.

> **Vị trí trong lộ trình:** Phù hợp sau khi đã nắm [Giai đoạn 3: Học sâu](../../roadmap/03-deep-learning-and-specializations.md) và nền tảng MDP từ [UC Berkeley CS188](./berkeley-cs188-intro-ai.md); kết nối trực tiếp tới phần căn chỉnh và suy luận của [Giai đoạn 4: LLM & AI Agents](../../roadmap/04-llms-genai-and-agents.md). Xem thêm tổng quan tại [Danh mục Khóa học Đại học Khác & Nguồn mở](../../courses/other-top-universities-and-moocs.md).

---

## 2. Đề cương chi tiết đã Việt hóa

| Học phần & Tuần | Chủ đề cốt lõi đã Việt hóa | Nội dung toán học & Thuật toán chính | Bài tập CS285 |
| :--- | :--- | :--- | :--- |
| **1. Học có giám sát cho Điều khiển** (Bài 1–3) | Học bắt chước (*Imitation Learning*) & lỗi dịch chuyển phân phối | Nhân bản hành vi (*Behavior Cloning*), tích lũy sai số $O(\epsilon T^2)$, thuật toán **DAgger** | **HW1:** BC & DAgger |
| **2. Policy Gradients** (Bài 4–5) | Tối ưu hóa chính sách trực tiếp bằng ước lượng gradient quỹ đạo | Định lý Policy Gradient (**REINFORCE**), giảm phương sai với *Reward-to-Go* và *Baselines* | **HW2:** Vanilla PG & GAE |
| **3. Actor-Critic & Lợi thế** (Bài 6) | Kết hợp đánh giá hàm giá trị (*Critic*) với cập nhật chính sách (*Actor*) | Kiến trúc Actor-Critic, đánh đổi Độ chệch – Phương sai (*Bias–Variance*), **GAE** | **HW2:** Actor-Critic |
| **4. Phương pháp dựa trên Giá trị** (Bài 7–8) | Học hàm $Q$ không cần chính sách rõ ràng (*Value-Based Methods*) | **DQN**, Bộ đệm phát lại (*Replay Buffer*), Mạng mục tiêu (*Target Network*), **Double DQN**, điều khiển liên tục | **HW3:** DQN & Double DQN |
| **5. Tối ưu chính sách nâng cao** (Bài 9–10) | Bảo đảm bước cập nhật chính sách ổn định và tối đa hóa khám phá | **TRPO** (ràng buộc KL), **PPO** (cắt ngưỡng tỷ số), **SAC (Soft Actor-Critic)** & *Maximum Entropy RL* | **HW3:** SAC trên MuJoCo |
| **6. RL dựa trên Mô hình** (Bài 11–12) | Học mô hình động lực học môi trường và lập kế hoạch quỹ đạo | **Model-Based RL**, lập kế hoạch MPC (Random Shooting, CEM), kết hợp mô hình với chính sách (**MBPO**) | **HW4:** MBRL & MPC |
| **7. Khám phá & Offline RL** (Bài 13–16) | Giải quyết phần thưởng thưa và học hoàn toàn từ tập dữ liệu tĩnh | Khám phá tò mò (*RND/Pseudo-counts*), sai số ngoại suy ngoài phân phối (OOD), **CQL** & **IQL** | **HW5:** Exploration & Offline RL |
| **8. Chuyên đề Tiên phong & LLM** (Bài 17–23) | Mở rộng Deep RL sang đa nhiệm, robot và Mô hình Ngôn ngữ Lớn | Suy diễn như điều khiển (*Control as Inference*), Meta-RL, Học tăng cường ngược (IRL), **RLHF & RL cho LLMs** | Dự án cuối khóa / Đọc bài báo |

---

## 3. Bản đồ kiến thức & Công thức toán học trọng tâm

### 3.1. Định lý Policy Gradient (REINFORCE với hàm Lợi thế)

Mục tiêu của Học tăng cường là cực đại hóa tổng phần thưởng kỳ vọng $J(\theta) = \mathbb{E}_{\tau \sim \pi_\theta}[R(\tau)]$. Nhờ thủ thuật đạo hàm logarit (*log-derivative trick*), gradient không cần đạo hàm qua động lực học môi trường:

$$\nabla_\theta J(\theta) = \mathbb{E}_{\tau \sim \pi_\theta} \left[ \sum_{t=0}^{T-1} \nabla_\theta \log \pi_\theta(a_t \mid s_t) \, \hat{A}_t \right]$$

Trong đó $\hat{A}_t$ là ước lượng **hàm lợi thế (Advantage)** đo mức độ hành động $a_t$ tốt hơn mức trung bình $V(s_t)$, thường tính bằng **GAE (Generalized Advantage Estimation)** để cân bằng Độ chệch – Phương sai qua tham số $\lambda \in [0, 1]$:

$$\hat{A}_t^{\text{GAE}(\gamma, \lambda)} = \sum_{l=0}^{\infty} (\gamma \lambda)^l \delta_{t+l}, \qquad \delta_t = r_t + \gamma V(s_{t+1}) - V(s_t)$$

### 3.2. Hàm mục tiêu cắt ngưỡng của PPO

Để tránh bước cập nhật chính sách quá lớn làm sụp đổ hiệu năng (vốn rất nguy hiểm trong Deep RL và RLHF), **PPO** giới hạn tỷ số xác suất $r_t(\theta) = \frac{\pi_\theta(a_t \mid s_t)}{\pi_{\theta_{\text{old}}}(a_t \mid s_t)}$ trong khoảng $[1-\epsilon, 1+\epsilon]$:

$$L^{\text{CLIP}}(\theta) = \hat{\mathbb{E}}_t \left[ \min\!\left( r_t(\theta)\hat{A}_t,\; \text{clip}\!\left(r_t(\theta), 1 - \epsilon, 1 + \epsilon\right)\hat{A}_t \right) \right]$$

### 3.3. Tối ưu hóa Entropy cực đại trong SAC (Soft Actor-Critic)

Trong điều khiển liên tục cần hiệu suất mẫu cao (*off-policy*), **SAC** bổ sung hạng tử entropy $\mathcal{H}(\pi(\cdot \mid s_t))$ vào mục tiêu nhằm khuyến khích tác tử khám phá đa dạng và vững trước nhiễu:

$$J(\pi) = \sum_{t=0}^{T} \mathbb{E}_{(s_t, a_t) \sim \rho_\pi} \left[ r(s_t, a_t) + \alpha \mathcal{H}\!\left(\pi(\cdot \mid s_t)\right) \right]$$

### 3.4. Bản đồ các họ thuật toán Deep RL

```mermaid
flowchart TD
    RL["Học tăng cường Sâu - CS285"] --> Online["Học trực tuyến - Tương tác môi trường"]
    RL --> Offline["Học ngoại tuyến - Dữ liệu tĩnh"]
    Online --> MF["Không mô hình (Model-Free)"]
    Online --> MB["Có mô hình (Model-Based)"]
    MF --> OnP["Cùng chính sách: PG, GAE, TRPO, PPO"]
    MF --> OffP["Khác chính sách: DQN, Double DQN, SAC"]
    MB --> Plan["Học động lực học và Lập kế hoạch MPC, MBPO"]
    Offline --> Cons["Chống ngoại suy OOD: CQL, IQL và Học bắt chước"]
    OnP --> App1["Ứng dụng: Hậu huấn luyện LLM - RLHF và GRPO"]
    OffP --> App2["Ứng dụng: Điều khiển Robot liên tục hiệu suất mẫu cao"]
```

---

## 4. Đoạn mã minh họa thực hành (PyTorch)

Đoạn mã PyTorch dưới đây cài đặt lõi tính **GAE (Generalized Advantage Estimation)** và **một bước cập nhật PPO-Clip** hoàn chỉnh (gồm mất mát Actor có cắt ngưỡng, mất mát Critic và khuyến khích Entropy) — cấu trúc dùng trực tiếp cho cả bài toán điều khiển lẫn hậu huấn luyện mô hình ngôn ngữ.

```python
import torch
import torch.nn.functional as F

def compute_gae(rewards, values, dones, next_value, gamma=0.99, lam=0.95):
    """Tính ước lượng lợi thế GAE và giá trị mục tiêu (returns) theo chiều ngược thời gian."""
    T = len(rewards)
    advantages = torch.zeros(T, dtype=torch.float32)
    last_gae = 0.0
    for t in reversed(range(T)):
        next_non_terminal = 1.0 - dones[t]
        next_v = next_value if t == T - 1 else values[t + 1]
        # Sai số TD: delta_t = r_t + gamma * V(s_{t+1}) - V(s_t)
        delta = rewards[t] + gamma * next_v * next_non_terminal - values[t]
        last_gae = delta + gamma * lam * next_non_terminal * last_gae
        advantages[t] = last_gae
    returns = advantages + values
    return advantages, returns


def ppo_update_step(actor_critic, optimizer, obs, actions, old_logprobs, returns, advantages, clip_eps=0.2):
    """Thực hiện một bước cập nhật PPO-Clip trên một mini-batch quỹ đạo."""
    # Chuẩn hóa lợi thế giúp giảm phương sai và ổn định tốc độ hội tụ
    adv_norm = (advantages - advantages.mean()) / (advantages.std() + 1e-8)

    dist, values = actor_critic(obs)               # Actor xuất phân phối, Critic xuất V(s)
    new_logprobs = dist.log_prob(actions)
    entropy = dist.entropy().mean()

    # Tỷ số xác suất r_t(theta) = pi_new / pi_old trong miền log để ổn định số học
    ratio = torch.exp(new_logprobs - old_logprobs)
    surr1 = ratio * adv_norm
    surr2 = torch.clamp(ratio, 1.0 - clip_eps, 1.0 + clip_eps) * adv_norm

    actor_loss = -torch.min(surr1, surr2).mean()   # Dấu trừ vì PyTorch tối thiểu hóa loss
    critic_loss = F.mse_loss(values.squeeze(-1), returns)
    total_loss = actor_loss + 0.5 * critic_loss - 0.01 * entropy

    optimizer.zero_grad()
    total_loss.backward()
    torch.nn.utils.clip_grad_norm_(actor_critic.parameters(), max_norm=0.5)
    optimizer.step()
    return {"actor_loss": actor_loss.item(), "critic_loss": critic_loss.item(), "entropy": entropy.item()}
```

---

## 5. Chiến lược tự học & Hướng dẫn làm Bài tập / Labs

1. **Phân bổ thời gian 8 tuần (~10 giờ/tuần):**
   - **Tuần 1–2:** Xem bài giảng 1–6, tự làm **HW1 (DAgger)** và **HW2 (Policy Gradients + GAE)**. Hãy so sánh đồ thị học có và không có chuẩn hóa *Advantage* để cảm nhận trực tiếp độ nhạy của Deep RL.
   - **Tuần 3–4:** Xem bài giảng 7–10, hoàn thành **HW3 (DQN & SAC)**. Nếu máy cá nhân không có GPU mạnh, dùng Google Colab miễn phí và chạy môi trường nhẹ trước (`CartPole-v1`, `LunarLander-v2`, `HalfCheetah-v4`).
   - **Tuần 5–6:** Xem bài giảng 11–16, chọn làm **HW4 (Model-Based RL)** hoặc **HW5 (Offline RL — CQL)** tùy định hướng robotics hay dữ liệu tĩnh.
   - **Tuần 7–8:** Xem nhóm bài giảng cuối về *Control as Inference* & *RL cho LLMs*, đồng thời đọc song song các tài liệu kinh điển tại [Kho Sách & Bài báo AI](../../resources/books-papers-and-tools.md).
2. **Bẫy thường gặp và kỷ luật gỡ lỗi trong Deep RL:**
   - **Lỗi kích thước tensor âm thầm (*broadcasting bug*):** Lỗi phổ biến nhất khiến thuật toán học hỏng hoàn toàn là cộng nhầm tensor `[B]` với `[B, 1]` tạo ra ma trận `[B, B]` ở phép tính sai số TD. Luôn chèn câu lệnh `assert` kiểm tra `shape` ở mọi phép trừ/nhân phần thưởng.
   - **Nhầm lẫn trạng thái kết thúc thật (`terminated`) và cắt ngắn hết giờ (`truncated`):** Khi tập chơi bị cắt do hết số bước tối đa (`truncated`), giá trị tương lai $V(s_{t+1})$ **không được nhân với 0** — nếu nhân 0 sẽ làm sai lệch hoàn toàn hàm giá trị $Q/V$.
   - **Đánh giá trên một hạt giống ngẫu nhiên duy nhất:** Luôn chạy tối thiểu 3 *random seeds*, theo dõi song song 4 chỉ số trên TensorBoard/W&B: *Episode Return*, *Critic Explained Variance*, *Policy Entropy* và *Approximate KL Divergence*.

---

## 6. Danh sách tự kiểm tra năng lực

- [ ] Giải thích được vì sao *Behavior Cloning* tích lũy sai số bậc hai $O(\epsilon T^2)$ và cơ chế thuật toán **DAgger** khắc phục dịch chuyển phân phối.
- [ ] Tự chứng minh được Định lý Policy Gradient và cài đặt đầy đủ các kỹ thuật giảm phương sai (*Reward-to-Go*, *Value Baseline*, **GAE**).
- [ ] Cài đặt thành công **DQN / Double DQN** và giải thích vai trò của *Replay Buffer* và *Target Network* trong việc triệt tiêu bất ổn định khi kết hợp bootstrapping với mạng sâu.
- [ ] Hiểu sâu và cài đặt được **PPO-Clip** cũng như **SAC**, phân biệt rạch ròi đánh đổi giữa hiệu suất mẫu (*sample efficiency*) và độ ổn định.
- [ ] Trình bày được vấn đề ngoại suy hành động ngoài phân phối (OOD) trong **Offline RL** và cơ chế phạt giá trị $Q$ bảo thủ của **CQL**.
- [ ] Kết nối được nền tảng Policy Gradient & ràng buộc KL của CS285 với các phương pháp hậu huấn luyện LLM hiện đại (**RLHF, DPO, GRPO**).
- [ ] Chẩn đoán được một vòng chạy Deep RL thất bại thông qua đồ thị Entropy, KL Divergence và Critic Loss thay vì tinh chỉnh siêu tham số mù quáng.

---

## Nguồn bản gốc

- **Tài liệu gốc:** [CS285: Deep Reinforcement Learning](http://rail.eecs.berkeley.edu/deeprlcourse/) — *UC Berkeley EECS / RAIL Lab (Sergey Levine)*
- **Kho bài tập chính thức:** [CS285 Deep RL Homework Repositories](https://github.com/berkeleydeeprlcourse) — *UC Berkeley*
- **Giáo trình nền tảng bổ trợ:** [Reinforcement Learning: An Introduction (2nd Edition)](http://incompleteideas.net/book/the-book-2nd.html) — *Richard S. Sutton & Andrew G. Barto*
- **Loại nguồn:** Khóa học đại học chính thức & Giáo trình mở
- **Giấy phép & Bản quyền:** Video bài giảng, slide và mã nguồn bài tập được UC Berkeley RAIL Lab chia sẻ công khai phục vụ học tập và nghiên cứu; trang này biên soạn và Việt hóa có trích dẫn nguồn đầy đủ.
- **Lưu ý chuyển ngữ:** Trang học liệu này được biên soạn và Việt hóa phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; vui lòng truy cập trang chủ chính thức của khóa CS285 để theo dõi danh sách bài giảng, bài báo cập nhật và kho bài tập mới nhất.
