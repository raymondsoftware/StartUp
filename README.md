# Mentrelis

Website giới thiệu nền tảng AI doanh nghiệp, phát triển bằng React, TypeScript, Vite và Tailwind CSS. Giao diện hỗ trợ máy tính và thiết bị di động.

## Chạy dự án

Khuyến nghị Node.js 22.22 trở lên.

```powershell
cd D:\NAM\MentrelisHomepage
npm install
npm run dev
```

Mở địa chỉ Local do Vite hiển thị, thường là http://127.0.0.1:5173.

| Lệnh | Chức năng |
| --- | --- |
| `npm run dev` | Chạy môi trường phát triển |
| `npm run build` | Kiểm tra TypeScript và tạo bản production trong `dist/` |
| `npm run preview` | Xem bản production |
| `npm run test:ui` | Kiểm tra giao diện bằng trình duyệt |

## Các trang

- `/`: trang chủ với canvas động, giới thiệu năng lực, quy trình, thống kê và biểu mẫu liên hệ.
- `/solutions`: các giải pháp AI Agents, Intelligent Document Processing và Workflow Automation.
- `/contact`: thông tin liên hệ, biểu mẫu và câu hỏi thường gặp.
- Các đường dẫn chưa được hỗ trợ hiển thị trang 404.

Header, menu di động, footer, logo, font và Cookie Consent được dùng xuyên suốt website. Trang `/about` hiện chưa được triển khai.

## Cấu trúc dự án

| Đường dẫn | Nội dung |
| --- | --- |
| `src/pages/` | Các trang React |
| `src/layouts/parts/` | Header và footer |
| `src/components/` | Các thành phần giao diện dùng chung (`ContactForm` dùng cho cả trang chủ và `/contact`) |
| `src/components/home/` | Thành phần riêng của trang chủ (canvas `HeroGraphic`) |
| `src/lib/site-meta.ts` | Tên site, title và description mặc định (giữ khớp với `index.html`) |
| `src/content/*.json` | Nội dung website |
| `src/styles/` | Màu sắc, font và kiểu hiển thị |
| `public/assets/` | Logo và font |
| `scripts/verify-ui.mjs` | Kiểm tra giao diện |
| `tsconfig.json` | Cấu hình TypeScript |
| `vite.config.ts` | Cấu hình Vite |

## Biểu mẫu liên hệ

API gửi liên hệ chưa được cấu hình mặc định. Khi chưa có API, biểu mẫu thông báo trạng thái này và giữ dữ liệu đã nhập.

Tạo `.env.local` và đặt địa chỉ endpoint:

```dotenv
VITE_CONTACT_ENDPOINT=https://api.example.com/contact
```

Khởi động lại Vite sau khi thay đổi biến môi trường. Endpoint nhận yêu cầu `POST` với `Content-Type: application/json`. Dữ liệu có cấu trúc:

```json
{
  "conversation": {
    "messages_attributes": [{ "body": "Nội dung liên hệ" }],
    "data": {
      "__gd_contact_form_title": "Mentrelis Inquiry",
      "Company": "Tên công ty"
    }
  },
  "user": {
    "email": "name@example.com",
    "name": "Họ tên"
  }
}
```

Biểu mẫu tại `/contact` có thêm thông tin lĩnh vực quan tâm khi được chọn. Backend cần trả `{ "success": true }` khi xử lý thành công hoặc `{ "success": false, "error": "Thông báo lỗi" }` khi thất bại. Nếu API khác origin, cần cấu hình CORS.

## Cookie Consent

Lựa chọn Accept hoặc Decline được lưu trong localStorage. Thành phần này không tải dịch vụ analytics hoặc tracking bên ngoài.

## Kiểm tra giao diện

```powershell
npm run test:ui
```

Kiểm tra bao gồm các route, điều hướng, menu di động, form, Cookie Consent, logo, font và lỗi trình duyệt. Script sử dụng Chrome/Edge đã cài; có thể đặt đường dẫn trình duyệt bằng biến môi trường `BROWSER_PATH`.

Ảnh chụp và kết quả kiểm tra được tạo trong `artifacts/`. Vite kiểm thử chạy tạm thời trên cổng 5175 và tự dừng khi hoàn tất.
