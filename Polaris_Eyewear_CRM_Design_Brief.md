# DESIGN BRIEF — CRM POLARIS EYEWEAR
## Hệ thống Ngôn ngữ Thiết kế · Giai đoạn 1

---

**Phong cách:** Sang trọng · Kính mờ nhẹ · Font mỏng hiện đại · Nhiều khoảng trắng  
**Accent:** Một màu vàng trầm duy nhất  
**Cảm hứng:** Vàng 18k · Kính mắt vintage cao cấp · Tệp khách hàng tinh hoa  
**Phiên bản:** 1.0 — 2025  

---

## Mục lục

1. [Bảng màu (Color Palette)](#1-bảng-màu-color-palette)
2. [Hệ thống chữ (Typography)](#2-hệ-thống-chữ-typography)
3. [Cấu trúc Layout các trang](#3-cấu-trúc-layout-các-trang)
4. [Thư viện Component](#4-thư-viện-component)
5. [Dữ liệu mẫu Polaris Eyewear](#5-dữ-liệu-mẫu-polaris-eyewear)

---

## 1. Bảng màu (Color Palette)

### 1.1. Triết lý màu sắc

Toàn bộ giao diện CRM Polaris Eyewear xây dựng trên nguyên tắc **một màu accent duy nhất** — vàng trầm lấy cảm hứng từ vàng 18k — đặt trên nền kem thanh lịch và đen mực sâu. Không có màu sắc cạnh tranh. Không có gradient rực rỡ. Chỉ có sự tinh tế có chủ đích.

### 1.2. Bảng màu chính

| Tên màu | Mã HEX | Vai trò sử dụng |
|---|---|---|
| **Polaris Gold** | `#B8952A` | Accent duy nhất · CTA chính · Nhấn mạnh |
| **Gold Light** | `#D4AF5A` | Border hover · Glassmorphism · Highlight |
| **Gold Pale** | `#F5EDD6` | Badge VIP · Nền highlight nhẹ · Avatar VIP |
| **Gold Deep** | `#8A6E1A` | Text trên nền vàng · Giá trị tiền tệ |
| **Ink Deep** | `#1A1814` | Sidebar · Heading chính · Đen mực |
| **Ink 60%** | `rgba(26,24,20,0.6)` | Body text · Mô tả |
| **Ink 30%** | `rgba(26,24,20,0.3)` | Placeholder · Metadata nhỏ |
| **Ink 10%** | `rgba(26,24,20,0.08)` | Border mặc định · Divider nhẹ |
| **Cream** | `#FAF8F4` | Nền trang chính · Background |
| **White** | `#FFFFFF` | Card · Modal · Surface nổi |

### 1.3. Màu ngữ nghĩa (Semantic Colors)

Chỉ dùng cho trạng thái hệ thống — không dùng để trang trí. Tất cả ở cường độ nhẹ để không làm loãng vàng accent.

| Trạng thái | Nền | Chữ | Border | Dùng cho |
|---|---|---|---|---|
| Thành công | `#EDF5EE` | `#2E7D52` | `rgba(46,125,82,0.2)` | Deal chốt · Thanh toán đủ |
| Cảnh báo / Quá hạn | `#FDF0EE` | `#C0392B` | `rgba(192,57,43,0.2)` | Quá hạn · Ưu tiên cao |
| Thông tin / Khách lẻ | `#EEF2F8` | `#3A5A8A` | `rgba(58,90,138,0.15)` | Khách lẻ · Trạng thái trung tính |
| Đại lý | `#F0EEF8` | `#5A3A8A` | `rgba(90,58,138,0.15)` | Đại lý · Phân phối |
| Mất cơ hội | `#F5F0F0` | `#6A3A3A` | `rgba(106,58,58,0.15)` | Deal mất · Không tiếp tục |

### 1.4. Hiệu ứng Glassmorphism

Áp dụng nhẹ — chỉ trên modal, panel nổi, tooltip và card đặc biệt. Không lạm dụng toàn trang.

```css
/* Glass Card */
background: rgba(255, 255, 255, 0.55);
border: 1px solid rgba(184, 149, 42, 0.18);
backdrop-filter: blur(12px);
-webkit-backdrop-filter: blur(12px);
border-radius: 16px;

/* Glass Subtle (panel nhẹ hơn) */
background: rgba(245, 237, 214, 0.35);
border: 1px solid rgba(184, 149, 42, 0.12);
backdrop-filter: blur(8px);
border-radius: 12px;
```

### 1.5. CSS Variables hệ thống

```css
:root {
  --gold:          #B8952A;
  --gold-light:    #D4AF5A;
  --gold-pale:     #F5EDD6;
  --gold-deep:     #8A6E1A;
  --ink:           #1A1814;
  --ink-60:        rgba(26, 24, 20, 0.6);
  --ink-30:        rgba(26, 24, 20, 0.3);
  --ink-10:        rgba(26, 24, 20, 0.08);
  --cream:         #FAF8F4;
  --surface:       #FFFFFF;
  --glass:         rgba(255, 255, 255, 0.55);
  --glass-border:  rgba(184, 149, 42, 0.18);

  /* Ngữ nghĩa */
  --success-bg:    #EDF5EE;
  --success-text:  #2E7D52;
  --danger-bg:     #FDF0EE;
  --danger-text:   #C0392B;
  --info-bg:       #EEF2F8;
  --info-text:     #3A5A8A;
  --agency-bg:     #F0EEF8;
  --agency-text:   #5A3A8A;
}
```

---

## 2. Hệ thống chữ (Typography)

### 2.1. Triết lý Typography

Hai font — một cặp đôi có chủ đích. **Cormorant Garamond** mang lại chiều sâu văn hóa, cảm giác kế thừa và sang trọng của thương hiệu cao cấp. **DM Sans** đảm bảo sự rõ ràng và hiệu quả đọc trong giao diện thực tế hàng ngày.

> Tuyệt đối không dùng: Inter, Roboto, Arial, System-ui. Những font này tạo cảm giác generic và không phù hợp với định vị thương hiệu Polaris.

### 2.2. Font chữ

```
Display / Heading:  Cormorant Garamond (Google Fonts)
  Weights: 300 (Light), 400 (Regular), 400 Italic

Body / UI:          DM Sans (Google Fonts)
  Weights: 200 (ExtraLight), 300 (Light), 400 (Regular)

Import URL:
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=DM+Sans:wght@200;300;400&display=swap');
```

### 2.3. Thang kích cỡ chữ

| Cấp độ | Font | Weight | Size | Line-height | Tracking | Màu | Dùng cho |
|---|---|---|---|---|---|---|---|
| Display | Cormorant Garamond | 300 | 42px | 1.15 | -0.01em | `#1A1814` | Tiêu đề trang chính |
| H1 | Cormorant Garamond | 300 | 34px | 1.2 | -0.01em | `#1A1814` | Tiêu đề section |
| H2 | Cormorant Garamond | 400 | 28px | 1.3 | 0 | `#1A1814` | Tiêu đề phụ |
| H3 Italic | Cormorant Garamond | 400 Italic | 20px | 1.4 | 0 | `rgba(26,24,20,0.6)` | Sub-heading nhẹ |
| Giá tiền | Cormorant Garamond | 300 | 32px | 1.2 | 0 | `#8A6E1A` | Giá trị VND |
| Body | DM Sans | 300 | 14px | 1.75 | 0 | `rgba(26,24,20,0.6)` | Văn bản chính |
| UI Text | DM Sans | 400 | 13px | 1.6 | 0 | `#1A1814` | Dữ liệu bảng |
| Label | DM Sans | 400 | 10px | 1.4 | 0.2em | `#B8952A` | Eyebrow · Uppercase |
| Caption | DM Sans | 300 | 11px | 1.5 | 0.05em | `rgba(26,24,20,0.3)` | Metadata · Ghi chú nhỏ |

### 2.4. Quy tắc sử dụng

**Áp dụng:**
- Cormorant Garamond cho mọi tiêu đề, số liệu tổng quan và giá trị tiền tệ
- DM Sans 300 cho toàn bộ body text và nội dung giao diện
- Tracking rộng (0.12–0.2em) cho label dạng uppercase
- Màu vàng `#B8952A` chỉ dành cho eyebrow label và accent text
- Line-height 1.7–1.8 cho body để đảm bảo dễ đọc

**Không áp dụng:**
- Font-weight 600, 700 hay bold nặng — giao diện sẽ mất đi cảm giác thanh mảnh
- Màu đen thuần `#000000` — dùng `#1A1814` thay thế
- Uppercase cho heading chính — chỉ dùng cho label nhỏ
- Quá 3 kích cỡ font trên cùng một màn hình

### 2.5. Ví dụ mẫu chữ

```
Display — Cormorant Garamond 300, 42px:
"Khách hàng Tinh hoa"

H2 — Cormorant Garamond 400, 28px:
"Cơ hội Bán hàng Tháng 5"

H3 Italic — Cormorant Garamond 400 Italic, 20px:
"Kính vàng đúc Cartier vintage"

Giá tiền — Cormorant Garamond 300, 32px, màu Gold Deep:
"285.000.000 ₫"

Body — DM Sans 300, 14px:
"Khách hàng Nguyễn Thị Hoa đang quan tâm đến mẫu kính Cartier
C Décor vàng đúc 18k. Đã liên hệ lần đầu qua Zalo ngày 12/04."

Label Uppercase — DM Sans 400, 10px, tracking 0.2em, màu Gold:
"PHÂN KHÚC KHÁCH HÀNG"
```

---

## 3. Cấu trúc Layout các trang

### 3.1. Khung bố cục chung

```
┌─────────────────────────────────────────────────────────────┐
│  HEADER: Logo · Tên người dùng · Vai trò · Đăng xuất        │
├──────────────┬──────────────────────────────────────────────┤
│              │  PAGE TITLE                                  │
│   SIDEBAR    │  ─────────────────────────────────────────── │
│   220px      │                                              │
│   Fixed      │         CONTENT AREA                        │
│   Dark       │         Max-width: 1200px                   │
│              │         Padding: 2.5rem                      │
│   Nav items: │                                              │
│   · Tổng quan│                                              │
│   · Cơ hội   │                                              │
│   · Công việc│                                              │
│   · Khách    │                                              │
│   · Thanh    │                                              │
│     toán     │                                              │
│   · Cài đặt  │                                              │
└──────────────┴──────────────────────────────────────────────┘
```

**Quy tắc bố cục:**
- Sidebar: `220px` cố định, nền `#1A1814`, không co lại
- Content area: `max-width: 1200px`, padding `2.5rem`
- Spacing giữa các section: `3.5rem`
- Grid card tổng quan: `repeat(4, 1fr)` với gap `16px`
- Khoảng trắng: hào phóng, không nhét quá nhiều thứ vào một màn hình

### 3.2. Trang Tổng quan (Dashboard)

```
┌─────────────────────────────────────────────────────────┐
│  Chào buổi sáng, Minh Tuấn                  18/05/2025  │
│  ─────────────────────────────────────────────────────── │
│                                                          │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐   │
│  │  Khách   │ │ Lead mới │ │  Đang mở │ │  Doanh   │   │
│  │  hàng   │ │ tháng này│ │ (deals)  │ │  thu TT  │   │
│  │    95   │ │    12    │ │    28    │ │ 1.2 tỷ ₫ │   │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘   │
│                                                          │
│  ┌───────────────────────────────┐ ┌───────────────┐    │
│  │  Biểu đồ xu hướng 30 ngày   │ │ Pipeline      │    │
│  │  Lead mới vs. Đơn hàng       │ │ theo giai     │    │
│  │  (Line chart)                 │ │ đoạn (Donut) │    │
│  └───────────────────────────────┘ └───────────────┘    │
│                                                          │
│  ┌───────────────────────────────┐ ┌───────────────┐    │
│  │  Công việc hôm nay (5 items) │ │ Hiệu suất     │    │
│  │  · [!] Gửi video cho chị Hoa │ │ theo nhân     │    │
│  │  · [ ] Báo giá Hương Việt    │ │ viên (Bar)    │    │
│  │  · [ ] Gọi anh Lộc hẹn gặp  │ │               │    │
│  └───────────────────────────────┘ └───────────────┘    │
└─────────────────────────────────────────────────────────┘
```

**Đặc điểm thiết kế:**
- 4 thẻ số liệu hàng đầu: nền trắng, border trái màu vàng 2px, số lớn dạng Cormorant Garamond
- Biểu đồ: đường vàng nhạt trên nền trắng, không nhiều màu
- Danh sách việc hôm nay: compact, dot màu priority bên trái
- Admin và Trưởng nhóm thấy thêm biểu đồ hiệu suất nhân viên

### 3.3. Trang Cơ hội Bán hàng (Kanban)

```
┌─────────────────────────────────────────────────────────┐
│  Cơ hội Bán hàng          [Lọc ▼] [Nhân viên ▼] [+ Thêm]│
│  ─────────────────────────────────────────────────────── │
│                                                          │
│  MỚI (3)    TƯ VẤN (5)   BÁO GIÁ (4)  SẮP CHỐT (2)  DONE │
│  ──────────  ──────────   ──────────    ──────────     ──  │
│  ┌────────┐  ┌────────┐   ┌────────┐   ┌────────┐          │
│  │T.M.Khoa│  │N.T.Hoa │   │L.T.Hương│  │P.V.Lộc │          │
│  │VIP     │  │VIP     │   │Đại lý  │   │VIP     │          │
│  │Chanel  │  │Cartier │   │Matsuda │   │Dunhill │          │
│  │vintage │  │vàng đúc│   │Masunaga│   │18k     │          │
│  │145M ₫  │  │285M ₫  │   │320M ₫  │   │210M ₫  │          │
│  └────────┘  └────────┘   └────────┘   └────────┘          │
│  ┌────────┐  ┌────────┐                                    │
│  │H.T.Ngọc│  │V.Đ.Cường│                                   │
│  │Khách lẻ│  │Đại lý  │                                    │
│  │Gucci   │  │Bvlgari │                                    │
│  │42M ₫   │  │480M ₫  │                                    │
│  └────────┘  └────────┘                                    │
└─────────────────────────────────────────────────────────┘
```

**Đặc điểm thiết kế:**
- Cột Kanban: nền `#F8F7F4`, border `1px solid var(--ink-10)`, border-radius 12px
- Thẻ kéo thả: nền trắng, border trái 2px vàng cho khách VIP
- Drag ghost: opacity 0.6, shadow nhẹ
- Số lượng deal hiển thị trên tiêu đề cột
- Tổng giá trị mỗi cột hiển thị bằng Cormorant Garamond phía dưới tiêu đề

### 3.4. Trang Công việc

```
┌─────────────────────────────────────────────────────────┐
│  Công việc                              [+ Tạo công việc]│
│  ─────────────────────────────────────────────────────── │
│  [Hôm nay (3)] [Sắp tới] [Quá hạn (1)] [Hoàn thành]     │
│                                                          │
│  HÔM NAY                                                 │
│  ──────────────────────────────────────────────────────  │
│  ● Gửi video Cartier C Décor cho chị Nguyễn Thị Hoa      │
│    Zalo · VIP · Minh Tuấn · Hạn: 21/05 [Ưu tiên cao]    │
│                                                          │
│  ● Gọi điện hỏi thăm chị Hoàng Thị Ngọc — sau mua       │
│    Khách lẻ · Minh Tuấn · Hạn: Hôm nay [Trung bình]     │
│                                                          │
│  SẮP TỚI                                                 │
│  ──────────────────────────────────────────────────────  │
│  ○ Hẹn gặp anh Phạm Văn Lộc tại showroom                 │
│    VIP · Phương Linh · Hạn: 22/05 [Ưu tiên cao]         │
│                                                          │
│  ○ Gửi báo giá sỉ kính Nhật cho Hương Việt Jewelry       │
│    Đại lý · Hoàng Nam · Hạn: 23/05 [Trung bình]         │
└─────────────────────────────────────────────────────────┘
```

**Đặc điểm thiết kế:**
- Dot priority: đỏ `#C0392B` (cao), vàng `#B8952A` (trung bình), xanh `#2E7D52` (thấp)
- Tab lọc: kiểu pill, active dùng nền vàng nhạt
- Mỗi task row: khoảng cách thoáng, divider `1px` mờ
- Task quá hạn: text ngày đỏ, row có nền `#FDF0EE` nhẹ

### 3.5. Trang Danh sách Khách hàng

```
┌─────────────────────────────────────────────────────────┐
│  Khách hàng (95)     [Tìm kiếm...]  [Lọc ▼] [+ Thêm]   │
│                               [Nhập CSV] [Xuất CSV]      │
│  ─────────────────────────────────────────────────────── │
│  Họ tên          Công ty        Phân khúc  Sản phẩm  Giá │
│  ─────────────────────────────────────────────────────── │
│  ◎ Nguyễn Thị Hoa  Vingroup      [VIP]     Vàng đúc  285M│
│  ◎ Trần Minh Khoa  Sun Group     [VIP]     Hàng hiệu 145M│
│  ◎ Lê Thị Thu Hương Hương Việt  [Đại lý]  Kính Nhật 320M│
│  ◎ Phạm Văn Lộc   Masan Group   [VIP]     Vàng đúc  210M│
│  ◎ Hoàng Thị Ngọc Cá nhân       [Khách lẻ] Hàng hiệu 42M│
│  ◎ Vũ Đức Cường   Luxury Eyes   [Đại lý]  Mix       480M│
│                                                          │
│  Trang 1 / 8    [← Trước]  [Sau →]   Hiển thị 12 / trang│
└─────────────────────────────────────────────────────────┘
```

**Đặc điểm thiết kế:**
- Avatar tròn với chữ viết tắt, màu nền theo phân khúc
- Badge phân khúc: vàng nhạt (VIP), tím nhạt (Đại lý), xanh nhạt (Khách lẻ)
- Hover row: nền `#F5EDD6` nhẹ
- Giá trị tiền: Cormorant Garamond, màu Gold Deep
- Thanh công cụ: Tìm kiếm + Lọc bên trái, Nhập/Xuất CSV bên phải

### 3.6. Trang Thanh toán

```
┌─────────────────────────────────────────────────────────┐
│  Thanh toán                    [Tháng 5/2025 ▼] [+ Ghi] │
│  ─────────────────────────────────────────────────────── │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐     │
│  │  Tháng này   │ │  Đang chờ   │ │  Đã thu đủ  │     │
│  │  1.482M ₫   │ │   320M ₫    │ │  1.162M ₫   │     │
│  └──────────────┘ └──────────────┘ └──────────────┘     │
│                                                          │
│  Ngày        Khách hàng      Sản phẩm    Số tiền  Trạng  │
│  ─────────────────────────────────────────────────────── │
│  12/05  N.T.Hoa · Vingroup   Cartier đúc  285M  [Đủ ✓] │
│  15/05  T.M.Khoa · Sun Group  Chanel VTG  145M  [Đủ ✓] │
│  16/05  P.V.Lộc · Masan       Dunhill 18k  70M  [1 phần]│
│  18/05  V.Đ.Cường · Lux Eyes  Lô kính Nhật 320M [Chờ]  │
│                                                          │
│                                      [Xuất báo cáo CSV] │
└─────────────────────────────────────────────────────────┘
```

**Đặc điểm thiết kế:**
- 3 thẻ tổng hợp đầu trang: số liệu lớn, font Cormorant Garamond
- Trạng thái thanh toán dùng badge ngữ nghĩa: xanh (đủ), vàng (một phần), xám (chờ)
- Nút xuất CSV: ghost button, góc phải bảng

### 3.7. Trang Cài đặt

```
┌─────────────────────────────────────────────────────────┐
│  Cài đặt Hệ thống                                        │
│  ─────────────────────────────────────────────────────── │
│  ┌──────────────────┐ ┌─────────────────────────────┐   │
│  │  Menu cài đặt   │ │  Nội dung                   │   │
│  │  ─────────────  │ │                              │   │
│  │  ▶ Người dùng   │ │  Quản lý Người dùng (32)    │   │
│  │    Nhóm bán hàng│ │  ─────────────────────────  │   │
│  │    Danh mục SP  │ │  Tên · Vai trò · Nhóm · Trạng│   │
│  │    Pipeline     │ │  thái · Ngày tạo · Hành động │   │
│  │    Lịch sử HĐ   │ │                              │   │
│  │    Tài khoản    │ │  [+ Thêm người dùng]         │   │
│  └──────────────────┘ └─────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

**Đặc điểm thiết kế:**
- Sidebar phụ bên trái: 180px, nền `#FAFAF8`, item active nền vàng nhạt
- Nội dung: chiếm phần còn lại, có divider phân tách
- Chỉ Admin thấy toàn bộ menu; Trưởng nhóm thấy phần bị giới hạn

---

## 4. Thư viện Component

### 4.1. Button (Nút bấm)

```css
/* Primary Button — Hành động chính */
.btn-primary {
  background: #B8952A;
  color: #FBF6E9;
  border: none;
  padding: 10px 22px;
  border-radius: 8px;
  font-family: 'DM Sans', sans-serif;
  font-weight: 300;
  font-size: 13px;
  letter-spacing: 0.08em;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s;
}
.btn-primary:hover { background: #A07F20; }
.btn-primary:active { transform: scale(0.98); }

/* Ghost Button — Hành động thứ cấp */
.btn-ghost {
  background: transparent;
  color: #B8952A;
  border: 1px solid #D4AF5A;
  padding: 10px 22px;
  border-radius: 8px;
  font-family: 'DM Sans', sans-serif;
  font-weight: 300;
  font-size: 13px;
  letter-spacing: 0.08em;
  cursor: pointer;
  transition: background 0.2s;
}
.btn-ghost:hover { background: #F5EDD6; }

/* Subtle Button — Hủy bỏ / Trung tính */
.btn-subtle {
  background: rgba(26, 24, 20, 0.06);
  color: #1A1814;
  border: none;
  padding: 10px 22px;
  border-radius: 8px;
  font-family: 'DM Sans', sans-serif;
  font-weight: 300;
  font-size: 13px;
  cursor: pointer;
}
.btn-subtle:hover { background: rgba(26, 24, 20, 0.10); }

/* Danger Button — Xóa / Cảnh báo */
.btn-danger {
  background: transparent;
  color: #C0392B;
  border: 1px solid #C0392B;
  padding: 10px 22px;
  border-radius: 8px;
  font-size: 13px;
  cursor: pointer;
}
```

**Sizing:**

| Kích cỡ | Padding | Font-size | Dùng cho |
|---|---|---|---|
| Large | `12px 28px` | 14px | CTA chính trang |
| Medium (default) | `10px 22px` | 13px | Hành động thông thường |
| Small | `7px 14px` | 11px | Hành động trong bảng / card |

### 4.2. Input (Ô nhập liệu)

```css
/* Label */
.input-label {
  display: block;
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 11px;
  letter-spacing: 0.08em;
  color: rgba(26, 24, 20, 0.6);
  margin-bottom: 6px;
  text-transform: uppercase;
}

/* Input field */
.input-field {
  width: 100%;
  border: 1px solid rgba(26, 24, 20, 0.12);
  border-radius: 8px;
  padding: 10px 14px;
  font-family: 'DM Sans', sans-serif;
  font-weight: 300;
  font-size: 13px;
  color: #1A1814;
  background: #FFFFFF;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.input-field::placeholder { color: rgba(26, 24, 20, 0.3); }
.input-field:hover { border-color: rgba(26, 24, 20, 0.25); }
.input-field:focus {
  border-color: #D4AF5A;
  box-shadow: 0 0 0 3px rgba(184, 149, 42, 0.12);
}
.input-field.error { border-color: #C0392B; }
.input-field.error:focus { box-shadow: 0 0 0 3px rgba(192, 57, 43, 0.12); }

/* Thông báo lỗi */
.input-error-msg {
  font-size: 11px;
  color: #C0392B;
  margin-top: 4px;
}
```

### 4.3. Badge (Nhãn phân loại)

```css
/* Base badge */
.badge {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 20px;
  font-family: 'DM Sans', sans-serif;
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  line-height: 1.4;
}

/* Phân khúc khách hàng */
.badge-vip     { background: #F5EDD6; color: #8A6E1A; border: 1px solid rgba(184,149,42,0.25); }
.badge-retail  { background: #EEF2F8; color: #3A5A8A; border: 1px solid rgba(58,90,138,0.2); }
.badge-agency  { background: #F0EEF8; color: #5A3A8A; border: 1px solid rgba(90,58,138,0.2); }

/* Mức ưu tiên công việc */
.badge-high    { background: #FDF0EE; color: #8A3A2A; border: 1px solid rgba(192,57,43,0.2); }
.badge-medium  { background: #FDFAEE; color: #7A6A20; border: 1px solid rgba(184,149,42,0.25); }
.badge-low     { background: #EDF5EE; color: #2A6A3A; border: 1px solid rgba(46,106,58,0.2); }

/* Trạng thái deal */
.badge-success { background: #EDF5EE; color: #2A6A3A; border: 1px solid rgba(46,106,58,0.25); }
.badge-lost    { background: #F5F0F0; color: #6A3A3A; border: 1px solid rgba(106,58,58,0.2); }
.badge-active  { background: #EEF2F8; color: #3A5A8A; border: 1px solid rgba(58,90,138,0.2); }

/* Trạng thái thanh toán */
.badge-paid    { background: #EDF5EE; color: #2A6A3A; border: 1px solid rgba(46,106,58,0.25); }
.badge-partial { background: #F5EDD6; color: #8A6E1A; border: 1px solid rgba(184,149,42,0.25); }
.badge-pending { background: rgba(26,24,20,0.05); color: rgba(26,24,20,0.5); border: 1px solid rgba(26,24,20,0.1); }
```

### 4.4. Card (Thẻ khách hàng)

```css
/* CRM Customer Card */
.crm-card {
  background: #FFFFFF;
  border: 1px solid rgba(26, 24, 20, 0.08);
  border-radius: 12px;
  padding: 20px;
  transition: border-color 0.2s, transform 0.15s;
}
.crm-card:hover {
  border-color: rgba(184, 149, 42, 0.25);
  transform: translateY(-1px);
}

/* VIP card — gold left accent */
.crm-card-vip {
  border-left: 2px solid #B8952A;
}

/* Card avatar */
.crm-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #F5EDD6;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Cormorant Garamond', serif;
  font-size: 14px;
  color: #8A6E1A;
  border: 1px solid rgba(184, 149, 42, 0.2);
  flex-shrink: 0;
}

/* Card value (giá tiền) */
.crm-card-value {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300;
  font-size: 22px;
  color: #8A6E1A;
  margin-top: 8px;
}
```

### 4.5. Sidebar (Thanh điều hướng)

```css
.sidebar {
  width: 220px;
  min-height: 100vh;
  background: #1A1814;
  padding: 0;
  position: fixed;
  left: 0;
  top: 0;
  display: flex;
  flex-direction: column;
}

.sidebar-logo {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300;
  font-size: 18px;
  color: #D4AF5A;
  letter-spacing: 0.12em;
  padding: 28px 20px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  margin-bottom: 12px;
}

.sidebar-section-label {
  font-size: 9px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.2);
  padding: 16px 20px 6px;
}

.sidebar-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  margin: 1px 8px;
  border-radius: 8px;
  font-family: 'DM Sans', sans-serif;
  font-size: 13px;
  font-weight: 300;
  color: rgba(255, 255, 255, 0.45);
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
  letter-spacing: 0.02em;
}
.sidebar-item:hover {
  background: rgba(255, 255, 255, 0.05);
  color: rgba(255, 255, 255, 0.7);
}
.sidebar-item.active {
  background: rgba(184, 149, 42, 0.14);
  color: #D4AF5A;
}
.sidebar-item .icon { font-size: 16px; opacity: 0.8; }

.sidebar-footer {
  margin-top: auto;
  padding: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}
```

### 4.6. Kanban Card (Thẻ cơ hội)

```css
/* Kanban Column */
.kanban-col {
  background: #F8F7F4;
  border: 1px solid rgba(26, 24, 20, 0.08);
  border-radius: 12px;
  padding: 14px;
  min-width: 220px;
  max-width: 260px;
  flex-shrink: 0;
}
.kanban-col-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.kanban-col-title {
  font-size: 10px;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: rgba(26, 24, 20, 0.45);
  font-weight: 400;
}
.kanban-col-count {
  font-family: 'Cormorant Garamond', serif;
  font-size: 16px;
  color: #B8952A;
}

/* Kanban Card */
.kanban-card {
  background: #FFFFFF;
  border: 1px solid rgba(26, 24, 20, 0.08);
  border-radius: 10px;
  padding: 14px;
  margin-bottom: 8px;
  cursor: grab;
  transition: border-color 0.2s, box-shadow 0.15s, transform 0.15s;
}
.kanban-card:hover {
  border-color: rgba(184, 149, 42, 0.3);
  box-shadow: 0 2px 12px rgba(184, 149, 42, 0.08);
}
.kanban-card:active { cursor: grabbing; transform: rotate(1deg); }

/* VIP card — gold accent */
.kanban-card-vip {
  border-left: 2px solid #B8952A;
}

/* Dragging state */
.kanban-card.dragging {
  opacity: 0.55;
  transform: rotate(2deg) scale(1.02);
  box-shadow: 0 8px 24px rgba(26, 24, 20, 0.12);
}

/* Card content */
.kanban-card-name {
  font-size: 13px;
  font-weight: 400;
  color: #1A1814;
  margin-bottom: 2px;
}
.kanban-card-product {
  font-size: 11px;
  color: rgba(26, 24, 20, 0.5);
  font-style: italic;
  margin-bottom: 10px;
}
.kanban-card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.kanban-card-value {
  font-family: 'Cormorant Garamond', serif;
  font-size: 17px;
  color: #8A6E1A;
}
.kanban-card-meta {
  font-size: 10px;
  color: rgba(26, 24, 20, 0.28);
}
```

### 4.7. Border Radius System

| Token | Giá trị | Dùng cho |
|---|---|---|
| `--radius-xs` | `4px` | Tag · Pill text nhỏ |
| `--radius-sm` | `8px` | Button · Input · Badge |
| `--radius-md` | `12px` | Card thông thường · Kanban card |
| `--radius-lg` | `16px` | Glass panel · Modal |
| `--radius-xl` | `24px` | Floating panel lớn |
| `--radius-full` | `9999px` | Avatar tròn · Badge pill |

### 4.8. Spacing System

```
4px   — Khoảng cách icon với text
8px   — Khoảng cách nội tại nhỏ
12px  — Gap giữa items trong list
16px  — Padding card nhỏ · Gap grid
20px  — Padding card thông thường
24px  — Khoảng cách giữa sections nhỏ
32px  — Padding page content
48px  — Khoảng cách giữa sections lớn
56px  — Khoảng cách giữa block chính
```

### 4.9. Shadow System

Giao diện Polaris dùng shadow rất tiết kiệm — chỉ ở những nơi thực sự cần thiết về mặt phân cấp thị giác.

```css
/* Không có shadow — mặc định */
/* Shadow nhẹ — card hover */
box-shadow: 0 2px 12px rgba(184, 149, 42, 0.08);

/* Shadow vừa — dropdown / tooltip */
box-shadow: 0 4px 20px rgba(26, 24, 20, 0.10);

/* Shadow mạnh — modal / dialog */
box-shadow: 0 8px 40px rgba(26, 24, 20, 0.14);

/* Focus ring — input */
box-shadow: 0 0 0 3px rgba(184, 149, 42, 0.15);
```

---

## 5. Dữ liệu mẫu Polaris Eyewear

### 5.1. Sáu khách hàng tiềm năng

| STT | Họ tên | Công ty / Nghề nghiệp | Phân khúc | Sản phẩm quan tâm | Giá trị dự kiến |
|---|---|---|---|---|---|
| 1 | **Nguyễn Thị Hoa** · 0912 345 678 | Tập đoàn Vingroup · Phó Tổng Giám đốc | VIP | Kính vàng đúc Cartier C Décor 18k · Mắt oval vintage 1990s | **285.000.000 ₫** |
| 2 | **Trần Minh Khoa** · 0903 211 099 | Sun Group · Giám đốc Đầu tư | VIP | Chanel 5441 vintage · Mắt vuông gold-plated · Kính hàng hiệu | **145.000.000 ₫** |
| 3 | **Lê Thị Thu Hương** · 0979 887 442 | Hương Việt Jewelry · Chủ doanh nghiệp | Đại lý | Matsuda M3103 · Masunaga GMS-806 · Kính nội địa Nhật số lượng lớn | **320.000.000 ₫** |
| 4 | **Phạm Văn Lộc** · 0908 556 331 | Masan Group · Thành viên HĐQT | VIP | Dunhill Maverick vàng đúc 18k · Mắt tròn classic vintage | **210.000.000 ₫** |
| 5 | **Hoàng Thị Ngọc** · 0936 124 750 | Bác sĩ · Hà Nội · Khách cá nhân | Khách lẻ | Gucci GG0061S vintage · Dior So Real · Kính hàng hiệu nữ | **42.000.000 ₫** |
| 6 | **Vũ Đức Cường** · 0985 003 217 | Luxury Eyes HCM · Giám đốc cửa hàng | Đại lý | Bvlgari BV4025 · Cartier Rimless vàng đúc · Mix hàng hiệu & vàng đúc | **480.000.000 ₫** |

**Tổng giá trị pipeline 6 khách hàng: 1.482.000.000 ₫**

---

### 5.2. Năm công việc mẫu

| STT | Tiêu đề công việc | Loại | Khách hàng | Nhân viên | Ưu tiên | Hạn chót |
|---|---|---|---|---|---|---|
| 1 | Gửi video chi tiết gọng vàng đúc Cartier C Décor — chị Nguyễn Thị Hoa hỏi qua Zalo, cần ảnh macro 360 độ | Liên hệ / Gửi tài liệu | Nguyễn Thị Hoa · VIP | Minh Tuấn | **Cao** | Thứ Tư 21/05/2025 |
| 2 | Hẹn gặp trực tiếp tại showroom để anh Phạm Văn Lộc xem thực tế mẫu Dunhill vàng 18k và thử gọng | Hẹn gặp | Phạm Văn Lộc · VIP | Phương Linh | **Cao** | Thứ Năm 22/05/2025 |
| 3 | Gửi báo giá sỉ bộ 15 mẫu kính nội địa Nhật Bản (Matsuda M3103, Masunaga GMS-806) cho công ty Hương Việt Jewelry | Gửi báo giá | Lê Thị Thu Hương · Đại lý | Hoàng Nam | **Trung bình** | Thứ Sáu 23/05/2025 |
| 4 | Gọi điện hỏi thăm chị Hoàng Thị Ngọc — đã nhận kính Gucci vintage tuần trước, kiểm tra hài lòng và gợi ý bảo quản gọng | Kiểm tra sau mua | Hoàng Thị Ngọc · Khách lẻ | Minh Tuấn | **Trung bình** | Thứ Hai 19/05/2025 |
| 5 | Soạn catalogue điện tử cho lô kính vàng đúc vintage mới về — gửi toàn bộ danh sách 24 khách VIP qua Zalo | Chăm sóc nhóm VIP | Tất cả VIP · 24 khách | Trưởng nhóm Thanh Hà | **Thấp** | Thứ Sáu 30/05/2025 |

---

### 5.3. Ba danh sách khách hàng

#### Danh sách 1 — Khách hàng VIP (24 người)

**Mô tả:** Khách hàng đã mua kính vàng đúc hoặc kính hàng hiệu vintage trên 100 triệu đồng, hoặc có lịch sử mua nhiều lần. Được chăm sóc cá nhân hóa, nhận thông tin sản phẩm mới trước khi đăng công khai.

**Đặc điểm nhóm:**
- Giá trị đơn hàng trung bình: 180 triệu đồng
- Sản phẩm chủ yếu: kính vàng đúc Cartier, Dunhill, Chanel, Bvlgari; kính hàng hiệu Chanel, Gucci, Dior vintage
- Kênh liên hệ ưa thích: Zalo cá nhân của nhân viên phụ trách
- Tần suất liên hệ: ít nhất 1 lần/tháng dù chưa có deal mới
- Ưu tiên: nhận catalogue riêng, được mời xem hàng trước

**Ví dụ khách hàng trong nhóm:**
- Nguyễn Thị Hoa · Vingroup · Cartier vàng đúc
- Trần Minh Khoa · Sun Group · Chanel vintage
- Phạm Văn Lộc · Masan Group · Dunhill vàng đúc

---

#### Danh sách 2 — Đại lý và Phân phối (8 đơn vị)

**Mô tả:** Cửa hàng kính mắt, showroom và đại lý bán lẻ tại Hà Nội, TP.HCM và Đà Nẵng. Mua theo lô số lượng lớn, ưu đãi giá sỉ, nhận catalogue định kỳ hàng tháng.

**Đặc điểm nhóm:**
- Giá trị đơn hàng trung bình: 350 triệu đồng / lô
- Sản phẩm chủ yếu: kính nội địa Nhật Bản (Matsuda, Masunaga, Kaneko), kính hàng hiệu mix
- Tần suất mua: 1–2 lần / quý
- Kênh liên hệ: email + Zalo + gặp trực tiếp
- Ưu tiên: báo giá nhanh, hỗ trợ giấy tờ nhập hàng

**Ví dụ đại lý trong nhóm:**
- Hương Việt Jewelry · Hà Nội · Kính Nhật số lượng lớn
- Luxury Eyes HCM · TP.HCM · Mix kính vàng đúc & hàng hiệu
- Mắt Kính Đà Nẵng Premium · Đà Nẵng · Kính hàng hiệu vintage

---

#### Danh sách 3 — Khách lẻ Tiềm năng (63 người)

**Mô tả:** Khách mua lẻ đã từng mua 1–2 lần hoặc đang trong giai đoạn tư vấn. Tiềm năng nâng cấp lên VIP nếu được chăm sóc đúng cách và có đúng sản phẩm phù hợp.

**Đặc điểm nhóm:**
- Giá trị đơn hàng trung bình: 35–80 triệu đồng
- Sản phẩm chủ yếu: kính hàng hiệu vintage (Gucci, Dior, Burberrys), kính nội địa Nhật entry-level
- Nguồn tiếp cận: Facebook, Instagram, giới thiệu từ khách VIP
- Kênh liên hệ: Messenger, Zalo, Instagram DM
- Ưu tiên: tư vấn kỹ, gửi nhiều ảnh thực tế, giải thích về độ vintage và nguồn gốc

**Ví dụ khách hàng trong nhóm:**
- Hoàng Thị Ngọc · Bác sĩ · Hà Nội · Gucci vintage
- Đặng Quốc Hùng · Luật sư · TP.HCM · Kính Nhật Masunaga
- Phan Thị Mai Linh · Giáo viên đại học · Hà Nội · Dior So Real vintage

---

## Phụ lục: Checklist thiết kế

### Checklist trước khi bàn giao màn hình

**Màu sắc:**
- [ ] Chỉ dùng đúng các mã màu trong bảng màu đã định nghĩa
- [ ] Không có màu accent nào khác ngoài Polaris Gold `#B8952A`
- [ ] Text trên nền màu đảm bảo độ tương phản đủ tiêu chuẩn WCAG AA

**Typography:**
- [ ] Heading dùng Cormorant Garamond
- [ ] Body và UI text dùng DM Sans
- [ ] Không có font-weight nào vượt quá 400 trong body text
- [ ] Giá tiền luôn dùng Cormorant Garamond màu Gold Deep

**Khoảng trắng:**
- [ ] Card padding tối thiểu 20px
- [ ] Khoảng cách giữa sections tối thiểu 48px
- [ ] Không có màn hình nào bị nhồi nhét quá nhiều thông tin

**Component:**
- [ ] Badge phân khúc đúng màu (VIP vàng, Đại lý tím, Khách lẻ xanh)
- [ ] Sidebar dark theme đúng màu `#1A1814`
- [ ] Kanban card VIP có border trái vàng 2px
- [ ] Mọi giá trị tiền tệ dùng định dạng `XXX.000.000 ₫`

**Hiệu ứng:**
- [ ] Glassmorphism chỉ dùng ở modal và panel nổi, không toàn trang
- [ ] Hover state trên card: border vàng nhạt, không shadow đậm
- [ ] Focus state input: box-shadow vàng mờ 3px

---

*Tài liệu nội bộ — Không phân phối bên ngoài*  
*Polaris Eyewear CRM — Design Brief Giai đoạn 1 — Phiên bản 1.0 — 2025*
