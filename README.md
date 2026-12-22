# XMind Web — Ứng dụng Sơ đồ Tư duy

Ứng dụng tạo sơ đồ tư duy (Mind Map) giao diện tối giản (Minimal Dark) viết bằng HTML/CSS/JS thuần, không cần cài đặt hay build — mở trực tiếp trên trình duyệt hoặc VS Code Live Server là dùng ngay.

## Cách chạy
- **Cách 1 (Khuyên dùng — tự động đọc/lưu thư mục `maps/`):** Nhấp đúp file `start.bat` (hoặc chạy `node server.js` rồi mở `http://localhost:3456`). Mọi file `.md` bạn bỏ vào thư mục `maps/` sẽ tự động hiện trong mục **Sơ đồ của tôi** và lưu ngược trực tiếp ra file `.md` khi chỉnh sửa.
- **Cách 2 (VS Code Live Server):** Chuột phải vào `index.html` → **Open with Live Server**. Ứng dụng tự đọc danh sách từ `maps/index.json` hoặc bạn có thể bấm **Liên kết thư mục** trong mục *Sơ đồ của tôi* để đọc/ghi trực tiếp thư mục `maps/`.
- **Cách 3 (Mở nhanh):** Nhấp đúp `index.html` (lưu sơ đồ trên trình duyệt).

## Tính năng chính
- **Giao diện tối giản mặc định:** Nền đen (Dark) nền trơn, font **Roboto**, màu nhấn Cam (`#f97316`), thanh công cụ nổi gọn gàng, bảng Định dạng và Minimap ẩn mặc định để tối đa không gian vẽ sơ đồ.
- **Quản lý nhiều sơ đồ:** Tạo sơ đồ trống hoặc từ 4 mẫu có sẵn (*Ra mắt Sản phẩm, Ghi chú Học tập, SWOT, Brainstorm*), nhân bản, chuyển đổi nhanh và tự động lưu vào `localStorage`.
- **Chỉnh sửa & sắp xếp trực quan:** Nút `+` thêm nhanh trên nhánh đang chọn, menu chuột phải đầy đủ (bao gồm **Mở rộng / Thu gọn tất cả nhánh con**), kéo thả 3 vùng (trên / giữa / dưới), sao chép / cắt / dán / nhân bản cả nhánh con, Undo/Redo.
- **Công việc, Liên kết & Ghi chú:** Ô checklist (`☐`/`☑`) kèm tự động tính tiến độ nhánh con (`2/3`), gắn đường dẫn URL, ghi chú nhanh bằng popover.
- **Tìm kiếm & Điều hướng:** Tìm chủ đề/ghi chú (`Ctrl+F`) tự động mở nhánh đang thu gọn và căn giữa màn hình; Minimap kéo thả để di chuyển nhanh; hỗ trợ cuộn zoom và cảm ứng.
- **Tùy biến linh hoạt:** 3 bố cục (*Cân bằng, Logic phải, Tổ chức*), 4 giao diện (*Dark, Classic, Giấy ấm, Đại dương*), áp dụng khung cho từng ô hoặc toàn bộ sơ đồ, màu nền nhanh, bảng màu cầu vồng và khoảng cách bố cục.
- **Nhập / Xuất chất lượng cao:** Chuyển đổi Markdown 2 chiều (hỗ trợ `#`, `-`, `*`, Tab, checklist `[ ]`/`[x]`), xuất ảnh **PNG 3x HD** & **Vector SVG** chuẩn sát giao diện web, sao lưu/mở file **.json** và **.md**.

## Phím tắt hữu ích
- `Tab`: Thêm nhánh con (hoặc hoàn tất sửa & thêm nhánh con ngay)
- `Enter`: Thêm nhánh cùng cấp (`Shift+Enter` để xuống dòng khi đang sửa)
- `F2` / `Space` / Nhấp đúp: Sửa nội dung chủ đề
- `Alt + ↑ / ↓`: Đổi thứ tự nhánh lên / xuống
- `Ctrl + C / X / V / D`: Sao chép / Cắt / Dán / Nhân bản nhánh
- `Ctrl + F`: Tìm kiếm chủ đề
- `Ctrl + .`: Mở / đóng bảng Định dạng
- `Ctrl + Z / Y`: Hoàn tác / Làm lại
- `/`: Thu gọn / Mở rộng nhánh
- `Ctrl + 0`: Căn vừa màn hình
- `?`: Mở bảng phím tắt

## Cấu trúc thư mục
- `index.html` — Cấu trúc giao diện, thanh công cụ nổi, ngăn quản lý sơ đồ, bảng Định dạng, Minimap và các modal tùy chỉnh.
- `styles.css` — Hệ thống 4 Theme, Glassmorphism, micro-animation cho popup và toàn bộ component UI.
- `app.js` — Auto-layout engine, quản lý nhiều bản đồ, Undo/Redo, Drag & Drop 3 vùng, Tìm kiếm, Checklist, Markdown 2 chiều, xuất PNG 3x HD & SVG.
