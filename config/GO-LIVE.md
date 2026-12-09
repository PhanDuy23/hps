# Checklist trước khi lên production

**Đây là file duy nhất cần mở khi đổi domain / số điện thoại.**  
Tìm trong project (Ctrl+Shift+F) theo các giá trị bên dưới.

## Giá trị đang dùng (dev / placeholder)

| Mục | Giá trị hiện tại | Ghi chú |
|-----|------------------|---------|
| **SITE_URL (FAKE)** | `https://hps666.vn` | Domain giả — **đổi thành domain thật** trước go-live |
| **SĐT hiển thị (DEV)** | `0975758540` | Số dev — **đổi về SĐT công ty** (README: `0397544991`) |
| **tel:** | `+84975758540` | Cùng SĐT dev |
| **Zalo** | `https://zalo.me/0332553991` | SĐT Zalo riêng; có thể đổi link Zalo OA sau |

## File cần sửa khi đổi

1. [`index.html`](../index.html) — `canonical`, `og:*`, `twitter:*`, JSON-LD, link `tel:`, Zalo, footer, FAQ, meta description  
2. [`robots.txt`](../robots.txt) — dòng `Sitemap:`  
3. [`sitemap.xml`](../sitemap.xml) — thẻ `<loc>`  

## Cách đổi nhanh

1. **Domain:** Find `https://hps666.vn` → thay bằng domain production (không quên `https://`, không slash thừa nếu bạn thống nhất một kiểu).  
2. **Số điện thoại:** Find `0975758540` và `84975758540` và `0975 758 540` → thay bằng SĐT production.  
3. Mở Search Console, gửi lại `sitemap.xml` sau khi domain đúng.

## Giờ làm việc (đã xác nhận)

- Thứ 2 – Thứ 6: 8:00 – 17:30  
- Thứ 7: 8:00 – 12:00  

(Nằm trong footer + JSON-LD `openingHoursSpecification` trong `index.html`.)