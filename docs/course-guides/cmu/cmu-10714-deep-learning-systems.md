---
title: "CMU 10-714: Hệ thống Học sâu — Thuật toán và Cài đặt (Deep Learning Systems)"
shortTitle: "CMU 10-714: Hệ thống Học sâu"
description: "Hướng dẫn tự học khóa hệ thống tiên phong CMU 10-714 của Zico Kolter và Tianqi Chen: mở hộp đen PyTorch/JAX bằng cách tự xây dựng framework Needle từ Autograd đến backend C++ và CUDA GPU."
category: "course-guide"
institution: "CMU"
courseCode: "10-714"
level: "frontier"
estimatedHours: 90
order: 2
tags: ["ML Systems", "CUDA", "Autograd", "C++", "Needle", "CMU"]
prerequisites:
  - "Thành thạo Python, giải tích ma trận và kiến trúc mạng nơ-ron (CNN, RNN, Transformer)"
  - "Hiểu cơ bản về lập trình C/C++ (con trỏ, cấp phát bộ nhớ) và kiến trúc máy tính (CPU cache, luồng song song)"
lastVerified: "2026-12-05"
sources:
  - title: "CMU 10-414 / 10-714: Deep Learning Systems — Algorithms and Implementation"
    organization: "Zico Kolter & Tianqi Chen, Carnegie Mellon University"
    url: "https://dlsyscourse.org/"
    type: "official-course"
    license: "Tài liệu khóa học đại học công khai (biên soạn & Việt hóa có trích dẫn nguồn chính thức)"
  - title: "CMU 10-714 Deep Learning Systems Lectures & Syllabus"
    organization: "Carnegie Mellon University (DLSys)"
    url: "https://dlsyscourse.org/lectures/"
    type: "open-course"
    license: "Video bài giảng và slide công khai thuộc nhóm giảng viên DLSys CMU"
---

# CMU 10-714: Hệ thống Học sâu — Thuật toán và Cài đặt (Deep Learning Systems)

> **Đơn vị giảng dạy:** Khoa Học máy (MLD), Đại học Carnegie Mellon  
> **Giảng viên:** Zico Kolter & Tianqi Chen (tác giả *XGBoost*, *Apache TVM*, *MLC-LLM*)  
> **Vị trí trong lộ trình:** Môn học đỉnh cao cho nhánh [Giai đoạn 5: ML Systems & Hạ tầng GPU](../../roadmap/05-ml-systems-mlops-and-production.md) trong [hệ thống khóa học AI CMU](../../courses/cmu-ai-courses.md)

---

## 1. Tổng quan & Giá trị cốt lõi của khóa học

**CMU 10-714** (cùng phiên bản đại học `10-414`) được cộng đồng kỹ sư AI toàn cầu xem là **khóa học số 1 về tầng hệ thống học sâu (Deep Learning Systems)**. Thay vì chỉ sử dụng `PyTorch` hay `JAX` như một hộp đen, học viên sẽ tự tay thiết kế và lập trình toàn bộ ngăn xếp của một thư viện học sâu hoàn chỉnh mang tên **`Needle`** (*Necessary Elements of Deep Learning*) — đi từ giao diện Python, động cơ *Đạo hàm tự động (Automatic Differentiation)*, lớp trừu tượng mảng đa chiều (*NDArray*) cho tới các nhân tính toán hiệu năng cao viết bằng **C++** và **CUDA GPU**.

* **Đối tượng phù hợp:** Kỹ sư ML Systems, nhà nghiên cứu muốn tối ưu hóa huấn luyện/suy luận mô hình lớn, hoặc kỹ sư phần mềm muốn hiểu sâu mối liên kết giữa thuật toán AI và phần cứng hiện đại.
* **Kiến thức tiền đề:** Đã nắm kiến trúc học sâu cơ bản (tương đương [CMU 11-785](./cmu-11785-intro-deep-learning.md)), thành thạo Python/NumPy và có kiến thức C/C++ cơ bản.
* **Thời lượng tự học ước tính:** Khoảng **90 giờ** (12–14 tuần), trong đó hơn 65% thời lượng dành cho 5 bài tập xây dựng `Needle` (`HW0` → `HW4`) và tối ưu hiệu năng.
* **Giá trị khác biệt:** Sau khóa học, các khái niệm như *Vector-Jacobian Product (VJP)*, *Strides*, *Memory Coalescing*, *Shared Memory Tiling* hay *im2col* không còn là lý thuyết sách vở mà trở thành mã nguồn do chính bạn kiểm chứng trên GPU thật.

---

## 2. Đề cương chi tiết đã Việt hóa

| Học phần | Tuần | Chủ đề trọng tâm (Song ngữ) | Sản phẩm trong `Needle` |
| :--- | :---: | :--- | :--- |
| **Phần 1** | 1–2 | Ôn tập nền tảng & *Softmax Regression* đa tầng | **HW0:** Cài đặt *Softmax Regression* bằng NumPy và mở rộng hàm C++ qua `pybind11`. |
| **Phần 2** | 3–4 | Đạo hàm tự động (*Automatic Differentiation*) | **HW1:** Động cơ *Reverse-Mode AD*, sắp xếp tô-pô (*Topological Sort*) và toán tử ma trận. |
| **Phần 3** | 5–6 | Kiến trúc thư viện Mạng nơ-ron (*NN Library*) | **HW2:** `nn.Module`, khởi tạo Kaiming/Xavier, `LayerNorm`, `BatchNorm`, `Adam`, `DataLoader`. |
| **Phần 4** | 7–8 | Tăng tốc Phần cứng CPU/GPU & Phân cấp Bộ nhớ | Phân tích *Cache Locality*, *Vectorization (SIMD)*, kiến trúc luồng CUDA & *Shared Memory*. |
| **Phần 5** | 9–10 | Mảng đa chiều (*NDArray*) & Backend C++/CUDA | **HW3:** Tự viết `NDArray` dùng *Strides*, hàm `compact`, nhân ma trận chia khối (*Tiled MatMul*). |
| **Phần 6** | 11–12 | Tích chập (*CNN*) & Mạng Hồi quy (*RNN / LSTM*) | **HW4:** Biến đổi `im2col`, `Conv2D`, `RNNCell`, `LSTMCell` chạy trực tiếp trên backend CUDA tự viết. |
| **Phần 7** | 13 | Kiến trúc *Transformer* & Tối ưu suy luận | Tự cài đặt *Multi-Head Attention* trong `Needle`, *KV-Cache* và tính toán chính xác hỗn hợp (*Mixed Precision*). |
| **Phần 8** | 14 | Huấn luyện Phân tán & Trình biên dịch ML | *Data/Model Parallelism*, *All-Reduce*, tổng quan hợp nhất toán tử (*Operator Fusion*) & *TVM*. |

---

## 3. Bản đồ kiến thức & Công thức toán học trọng tâm

Kiến trúc phân tầng của `Needle` tách bạch hoàn toàn giữa **biểu diễn toán học (Frontend & Autograd)** và **thực thi phần cứng (NDArray Backend)** — chính là thiết kế lõi của PyTorch/ATen và JAX/XLA hiện đại.

```mermaid
flowchart LR
    M["Tầng Mô hình - nn.Module, Bộ tối ưu và Nạp dữ liệu"] --> AG["Động cơ Vi phân tự động - Đồ thị tính toán và VJP"]
    AG --> ND["Mảng đa chiều NDArray - Kích thước, Bước nhảy và Độ lệch"]
    ND --> CPU["Tầng thực thi CPU C++ - Nhân ma trận chia khối và SIMD"]
    ND --> GPU["Tầng thực thi CUDA GPU - Khối luồng và Bộ nhớ chia sẻ"]
```

### Ba nguyên lý toán học và hệ thống cốt lõi

1. **Quy tắc Đạo hàm ngược (*Reverse-Mode AD* / Tích Vectơ–Jacobian — *VJP*):** Với mỗi nút $v_i$ trong đồ thị tính toán có hướng không chu trình (DAG) và hàm mất mát vô hướng $\ell$, đạo hàm phụ (*Adjoint*) $\bar{v}_i = \frac{\partial \ell}{\partial v_i}$ được tích lũy từ các nút con $j \in \text{out}(i)$ theo thứ tự tô-pô ngược:
$$\bar{v}_i = \sum_{j \in \text{out}(i)} \bar{v}_{i \to j} = \sum_{j \in \text{out}(i)} \bar{v}_j \frac{\partial v_j}{\partial v_i}$$
Ưu thế quyết định của chế độ ngược là chỉ cần **một lượt truyền ngược duy nhất** để tính gradient theo hàng tỷ tham số mô hình.

2. **Hàm *LogSumExp* ổn định số học (*Numerically Stable Softmax Loss*):** Tránh tràn số (`NaN` / `inf`) khi tính $\exp(z_k)$ với logit lớn bằng cách dịch chuyển theo giá trị cực đại $m = \max_k z_k$:
$$\text{LogSumExp}(\mathbf{z}) = m + \log \sum_{k=1}^{K} \exp(z_k - m), \qquad \mathcal{L}_{\text{CE}}(\mathbf{z}, y) = \text{LogSumExp}(\mathbf{z}) - z_y$$

3. **Nhân ma trận chia khối (*Tiled Matrix Multiplication*) & Cường độ số học (*Arithmetic Intensity*):** Khi nhân hai ma trận $A, B \in \mathbb{R}^{N \times N}$ bằng cách chia thành các khối con kích thước $b \times b$ nạp vào bộ nhớ nhanh (*L1 Cache* hoặc *CUDA Shared Memory*), tổng số phép đọc từ bộ nhớ chính (*DRAM/HBM*) giảm theo hệ số $b$:
$$\text{DRAM Traffic} = \mathcal{O}\!\left(\frac{N^3}{b}\right), \qquad \text{Arithmetic Intensity} \propto \frac{2N^3}{2N^3 / b} = b$$
Nhờ tăng $b$ tối đa trong giới hạn thanh ghi và bộ nhớ chia sẻ, lưu lượng đọc DRAM giảm mạnh, giúp nhân tính toán thoát khỏi nút thắt băng thông bộ nhớ (*Memory-Bound*) để đạt hiệu suất gần đỉnh tính toán của GPU (*Compute-Bound*).

---

## 4. Đoạn mã minh họa thực hành (Python / NumPy)

Đoạn mã sau cài đặt khung *Reverse-Mode Automatic Differentiation* đúng triết lý thiết kế `Op` / `Tensor` / `compute_gradient_of_variables` của `Needle` (HW1 CMU 10-714).

```python
import numpy as np


class Op:
    """Lớp cơ sở cho mọi toán tử khả vi trong đồ thị tính toán kiểu Needle."""
    def compute(self, *args: np.ndarray) -> np.ndarray:
        raise NotImplementedError
    def gradient(self, out_grad: "Tensor", node: "Tensor") -> tuple["Tensor", ...]:
        raise NotImplementedError


class Tensor:
    """Nút đồ thị tính toán lưu dữ liệu mảng và truy vết toán tử tạo ra nó."""
    def __init__(self, data, op: Op | None = None, inputs: list["Tensor"] | None = None):
        self.data = np.array(data, dtype=np.float32)
        self.op, self.inputs, self.grad = op, inputs or [], None

    @staticmethod
    def make_from_op(op: Op, inputs: list["Tensor"]) -> "Tensor":
        return Tensor(op.compute(*(t.data for t in inputs)), op=op, inputs=inputs)

    def __add__(self, other: "Tensor") -> "Tensor":
        return Tensor.make_from_op(EWiseAdd(), [self, other])

    def __matmul__(self, other: "Tensor") -> "Tensor":
        return Tensor.make_from_op(MatMul(), [self, other])

    def backward(self) -> None:
        compute_gradient_of_variables(self, Tensor(np.ones_like(self.data)))


class EWiseAdd(Op):
    def compute(self, a: np.ndarray, b: np.ndarray) -> np.ndarray: return a + b
    def gradient(self, out_grad: Tensor, node: Tensor) -> tuple[Tensor, Tensor]:
        return out_grad, out_grad


class MatMul(Op):
    def compute(self, a: np.ndarray, b: np.ndarray) -> np.ndarray: return a @ b
    def gradient(self, out_grad: Tensor, node: Tensor) -> tuple[Tensor, Tensor]:
        lhs, rhs = node.inputs
        # VJP của phép nhân ma trận Y = A @ B: dA = dY @ B^T, dB = A^T @ dY
        return Tensor(out_grad.data @ rhs.data.T), Tensor(lhs.data.T @ out_grad.data)


def find_topo_sort(node_list: list[Tensor]) -> list[Tensor]:
    """Duyệt DFS hậu tự để xây dựng thứ tự tô-pô cho đồ thị tính toán."""
    visited, topo_order = set(), []
    def dfs(node: Tensor) -> None:
        if id(node) in visited:
            return
        visited.add(id(node))
        for inp in node.inputs:
            dfs(inp)
        topo_order.append(node)
    for n in node_list:
        dfs(n)
    return topo_order


def compute_gradient_of_variables(output_tensor: Tensor, out_grad: Tensor) -> None:
    """Thuật toán Reverse-Mode AD tích lũy adjoint theo thứ tự tô-pô ngược."""
    node_to_grads: dict[int, list[Tensor]] = {id(output_tensor): [out_grad]}
    for node in reversed(find_topo_sort([output_tensor])):
        if id(node) not in node_to_grads:
            continue
        # Cộng dồn mọi nhánh gradient đổ về nút hiện tại
        total_grad = Tensor(sum(g.data for g in node_to_grads[id(node)]))
        node.grad = total_grad
        if node.op is None:
            continue
        for inp, inp_grad in zip(node.inputs, node.op.gradient(total_grad, node)):
            node_to_grads.setdefault(id(inp), []).append(inp_grad)


if __name__ == "__main__":
    X = Tensor([[1.0, 2.0], [3.0, 4.0]])
    W = Tensor([[0.5, -1.0], [2.0, 0.5]])
    B = Tensor([[0.1, 0.2], [0.1, 0.2]])
    Y = (X @ W) + B
    Y.backward()
    print("Đạo hàm dL/dW tính bởi động cơ Needle mini:\n", W.grad.data)
```

---

## 5. Chiến lược tự học & Hướng dẫn làm Bài tập / Labs

1. **Lộ trình chinh phục 5 bài tập `Needle`:**
   * **HW0 & HW1 (Tuần 1–4):** Tập trung thấu hiểu cách xây dựng đồ thị tính toán bằng *chính các toán tử Needle* trong `gradient()` để hỗ trợ đạo hàm bậc cao (*Higher-Order Derivatives*).
   * **HW2 (Tuần 5–7):** Kiểm thử chặt chẽ `LayerNorm`, `BatchNorm` (phân biệt `train()` và `eval()`), và `LogSumExp` với bài toán phân loại ảnh MNIST.
   * **HW3 (Tuần 8–11 — Cột mốc quan trọng nhất):** Đây là phần khó nhưng giá trị nhất toàn khóa. Hãy vẽ minh họa bằng giấy cách ánh xạ chỉ số phẳng sang tọa độ đa chiều qua `strides` và `offset`, sau đó tối ưu tuần tự từ *Naive MatMul* → *Register Tiling* → *Shared Memory Tiling* trên CUDA.
   * **HW4 (Tuần 12–14):** Tận dụng bộ kiểm thử tự động công khai của `dlsyscourse` để xác minh `Conv2D` (chuyển sang `MatMul` nhờ đệm `pad` và `as_strided`), `RNN/LSTM` và huấn luyện ResNet/Language Model thực tế.
2. **Bẫy thường gặp cần tránh:**
   * *Sai lệch kích thước khi Broadcast ngược:* Phép `BroadcastTo` ở lượt thuận tương ứng với phép `Summation` dọc theo các trục đã được mở rộng ở lượt ngược.
   * *Lỗi đồng bộ luồng CUDA:* Quên gọi `__syncthreads()` giữa pha nạp tile vào `__shared__` và pha tính toán sẽ gây lỗi dữ liệu ngẫu nhiên cực kỳ khó gỡ.
3. **Liên kết lộ trình:** Kết hợp cùng [Giai đoạn 5: ML Systems & Sản phẩm](../../roadmap/05-ml-systems-mlops-and-production.md) và [Danh mục khóa học CMU](../../courses/cmu-ai-courses.md) (đặc biệt khóa nối tiếp `11-868: LLM Systems`).

---

## 6. Danh sách tự kiểm tra năng lực

- [ ] Tự giải thích và cài đặt trọn vẹn thuật toán *Reverse-Mode Automatic Differentiation* dựa trên *Topological Sort* và *VJP*.
- [ ] Xử lý chính xác đạo hàm ngược của các toán tử định hình mảng (`reshape`, `transpose`, `broadcast_to`, `summation`) mà không làm hỏng đồ thị tính toán.
- [ ] Thiết kế được cấu trúc `NDArray` dùng `shape`, `strides`, `offset` hỗ trợ cắt lát (*slicing*) và chuyển vị với chi phí sao chép bộ nhớ $\mathcal{O}(1)$.
- [ ] Tự viết và đo kiểm tăng tốc (*benchmark*) nhân ma trận chia khối (*Tiled MatMul*) bằng C++ (SIMD/Register blocking) và CUDA (Shared Memory).
- [ ] Biểu diễn được phép tích chập `Conv2D` dưới dạng phép nhân ma trận thông qua biến đổi `im2col` / `as_strided` trên GPU.
- [ ] Huấn luyện hội tụ mô hình ResNet hoặc mô hình ngôn ngữ RNN/Transformer chạy hoàn toàn trên framework `Needle` do chính mình xây dựng.
- [ ] Phân tích được nút thắt *Memory-Bound* so với *Compute-Bound* của một tầng mạng nơ-ron bằng chỉ số cường độ số học (*Arithmetic Intensity*).

---

## Nguồn bản gốc

- **Tài liệu gốc:** [CMU 10-414 / 10-714: Deep Learning Systems — Algorithms and Implementation](https://dlsyscourse.org/) — *Zico Kolter & Tianqi Chen, Carnegie Mellon University*
- **Chuỗi bài giảng công khai:** [CMU 10-714 Deep Learning Systems Lectures & Syllabus](https://dlsyscourse.org/lectures/) — *Carnegie Mellon University (DLSys)*
- **Loại nguồn:** Khóa học đại học chính thức & Tài nguyên học thuật mở (*Official University Course / Open Course*)
- **Giấy phép & Bản quyền:** Slide, bài giảng video và tài liệu khóa học được nhóm giảng viên CMU công bố công khai cho mục đích học tập; trang này được biên soạn và Việt hóa có trích dẫn nguồn gốc.
- **Lưu ý chuyển ngữ:** Trang học liệu này được biên soạn và Việt hóa phục vụ mục đích tự học cho cộng đồng `studyAIPlatform`; vui lòng truy cập đường dẫn gốc để theo dõi bài giảng, bộ bài tập `Needle` và bản cập nhật mới nhất từ nhà trường.
