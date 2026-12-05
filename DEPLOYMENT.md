# Hướng dẫn Chạy cục bộ & Triển khai (Deployment)

Dự án **Sổ Tay AI** sử dụng Next.js App Router ở chế độ xuất tĩnh hoàn toàn (`output: "export"` + `trailingSlash: true`). Sau khi build, toàn bộ ứng dụng nằm trong thư mục `out/` và không cần Node.js runtime khi phục vụ người dùng.

---

## 1. Chạy phát triển & kiểm tra cục bộ

Yêu cầu: **Node.js 20+** (khuyến nghị Node 24) và **pnpm**.

```bash
# Cài đặt thư viện
pnpm install

# Tạo chỉ mục tìm kiếm & từ điển, sau đó chạy dev server (http://localhost:3000)
pnpm dev

# Kiểm tra cấu trúc học liệu & TypeScript
pnpm validate:docs
pnpm typecheck

# Build bản tĩnh ra thư mục out/ và xem thử
pnpm build
pnpm preview
```

---

## 2. Triển khai bằng Docker trên VPS Oracle (Ubuntu / Debian)

### Bước 1: Cài Docker & Docker Compose (nếu chưa có)

```bash
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER
```

### Bước 2: Build và khởi chạy container

```bash
# Chạy ở cổng mặc định 8080
docker compose up -d --build

# Hoặc chọn cổng tùy ý qua biến PORT
PORT=8088 docker compose up -d --build

# Kiểm tra trạng thái & nhật ký
docker compose ps
docker compose logs -f web
```

### Bước 3: Mở tường lửa trên Oracle Cloud (VPS Oracle)

1. Trên **Oracle Cloud Console → VCN → Subnet → Security Lists**, thêm Ingress Rule mở cổng `80` và `443` (hoặc `8080` nếu truy cập trực tiếp).
2. Trên Ubuntu VPS Oracle (thường bật `iptables` mặc định):

```bash
sudo iptables -I INPUT 6 -m state --state NEW -p tcp --dport 80 -j ACCEPT
sudo iptables -I INPUT 6 -m state --state NEW -p tcp --dport 443 -j ACCEPT
sudo netfilter-persistent save
```

### Bước 4: Gắn tên miền & HTTPS tự động (Reverse Proxy)

**Cách A — Caddy (gọn nhẹ nhất, tự động cấp & gia hạn TLS):**

Cài Caddy và tạo `/etc/caddy/Caddyfile`:

```caddyfile
ai.tenmiencuaban.com {
    encode zstd gzip
    reverse_proxy 127.0.0.1:8080
}
```

Sau đó tải lại Caddy:

```bash
sudo systemctl reload caddy
```

**Cách B — Nginx + Certbot trên máy chủ host:**

```nginx
server {
    listen 80;
    server_name ai.tenmiencuaban.com;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Cấp chứng chỉ HTTPS miễn phí với Let's Encrypt:

```bash
sudo certbot --nginx -d ai.tenmiencuaban.com
```

### Cập nhật nội dung mới lên VPS

```bash
git pull
docker compose up -d --build
```

---

## 3. Triển khai trên Vercel

1. Kết nối kho Git vào Vercel.
2. Cấu hình dự án:
   - **Framework Preset:** Next.js
   - **Install Command:** `pnpm install`
   - **Build Command:** `pnpm build`
   - **Output Directory:** `out`
3. Nhấn **Deploy** — Vercel tự động chạy `prebuild` (`validate-docs` + `build-indexes`) và phát hành toàn bộ trang tĩnh trên CDN toàn cầu.

---

## 4. Triển khai trên GitHub Pages

Tạo tệp `.github/workflows/deploy-pages.yml`:

```yaml
name: Deploy Static Site to GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build-and-deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with:
          version: 10
      - uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: "pnpm"
      - run: pnpm install --frozen-lockfile || pnpm install
      - run: pnpm build
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./out
      - id: deployment
        uses: actions/deploy-pages@v4
```

> Lưu ý: Nếu xuất bản tại đường dẫn con dạng `https://<user>.github.io/<repo>/` thay vì tên miền riêng, hãy bổ sung `basePath: "/<repo>"` vào `next.config.ts`.
