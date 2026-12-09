# Checklist trước khi lên production

**Đây là file duy nhất cần mở khi đổi domain / số điện thoại.**  
Tìm trong project (Ctrl+Shift+F) theo các giá trị bên dưới.

## Giá trị đang dùng

| Mục | Giá trị hiện tại | Ghi chú |
|-----|------------------|---------|
| **SITE_URL (FAKE)** | `https://hps666.vn` | Domain giả — **đổi thành domain thật** trước go-live |
| **SĐT / Hotline / Zalo** | `0332553991` | Đang dùng chung 1 số `03` cho gọi + Zalo |
| **tel:** | `+84332553991` | Cùng SĐT |
| **Zalo** | `https://zalo.me/0332553991` | Có thể đổi link Zalo OA sau |

## File cần sửa khi đổi

1. [`index.html`](../index.html) — `canonical`, `og:*`, `twitter:*`, JSON-LD, link `tel:`, Zalo, footer, FAQ, meta description  
2. [`js/site.js`](../js/site.js) — `ZALO_CHAT_URL`  
3. [`robots.txt`](../robots.txt) — dòng `Sitemap:`  
4. [`sitemap.xml`](../sitemap.xml) — thẻ `<loc>`  

## Cách đổi nhanh

1. **Domain:** Find `https://hps666.vn` → thay bằng domain production (không quên `https://`).  
2. **Số điện thoại:** Find `0332553991`, `84332553991`, `0332 553 991` → thay nếu đổi số.  
3. Mở Search Console, gửi lại `sitemap.xml` sau khi domain đúng.

## Giờ làm việc (đã xác nhận)

- Thứ 2 – Thứ 6: 8:00 – 17:30  
- Thứ 7: 8:00 – 12:00  

(Nằm trong footer + JSON-LD `openingHoursSpecification` trong `index.html`.)

## SEO khác (khi có thêm kênh)

- **`sameAs` trong JSON-LD** (`index.html`): hiện có Zalo + Google Maps. Khi có **Facebook / YouTube / Zalo OA**, thêm URL vào mảng `sameAs` của `Organization`.
- **`geo` trong LocalBusiness**: tọa độ gần Vinhomes Ocean Park Gia Lâm — nếu địa chỉ văn phòng đổi, cập nhật `latitude` / `longitude` và link Maps.
- **`sitemap.xml`**: cập nhật `<lastmod>` khi chỉnh nội dung đáng kể trên trang chủ.
