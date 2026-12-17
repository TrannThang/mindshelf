# MindShelf

Kho kiến thức cá nhân chạy hoàn toàn trên trình duyệt. MindShelf lưu script, ghi chú,
tìm kiếm, đánh dấu yêu thích, nhập bằng giọng nói, nghe script và kiểm tra chính tả
tiếng Việt cơ bản.

## Chạy local

Không cần server backend hoặc cài dependency.

- Cách nhanh: mở `index.html` trực tiếp bằng trình duyệt.
- Cách chuẩn: chạy local server:

```powershell
python -m http.server 8000
```

Sau đó mở `http://localhost:8000`.

## Dữ liệu

Dữ liệu được lưu trong `localStorage` của trình duyệt. Dùng nút **Sao lưu dữ liệu**
để tải file JSON và **Khôi phục dữ liệu** để nhập lại.

> Dữ liệu không tự đồng bộ giữa các máy hoặc trình duyệt.

## Deploy lên GitHub Pages

1. Tạo repository GitHub tên `mindshelf`.
2. Push nhánh `main` lên repository.
3. Trong GitHub: **Settings → Pages → Source → GitHub Actions**.
4. Workflow `.github/workflows/deploy.yml` sẽ tự deploy sau mỗi lần push lên `main`.

Sau khi deploy, trang sẽ có địa chỉ:

```text
https://<github-username>.github.io/mindshelf/
```

## Khi nào cần server/backend?

- Không cần server nếu chỉ lưu dữ liệu trong trình duyệt.
- Cần backend/database khi muốn đồng bộ dữ liệu giữa nhiều thiết bị, đăng nhập,
  chia sẻ kho kiến thức hoặc quản trị quyền truy cập.
