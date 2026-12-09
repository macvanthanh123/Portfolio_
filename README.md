# Portfolio — Mạc Văn Thanh

Portfolio cá nhân (React + Vite + Motion + Spline 3D).

## Chạy local

```sh
npm install
npm run dev
```

## Triển khai lên Vercel

Dự án đã cấu hình sẵn [vercel.json](./vercel.json) (`outputDirectory: "build"`, `framework: "vite"`, `base: "/"` trong [vite.config.ts](./vite.config.ts)).

### Cách 1: Tự động qua GitHub (khuyên dùng)
1. Truy cập https://vercel.com/new và đăng nhập bằng GitHub.
2. Chọn repository `macvanthanh123/Portfolio_`.
3. Vercel tự động nhận cấu hình từ `vercel.json` -> nhấn **Deploy**. Mỗi lần `git push` lên `main`, Vercel sẽ tự động build và cập nhật bản production.

### Cách 2: Qua Vercel CLI
```sh
npm i -g vercel
vercel login
vercel link
vercel --prod
```

## Test Gemini API key (Node.js 20.12+)

```sh
npm run test:gemini
```

Script đọc `API_GEMINI_KEY` (hoặc `GEMINI_API_KEY`) từ `.env` và gửi 1 request ngắn.
