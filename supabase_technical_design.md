# KIẾN TRÚC KỸ THUẬT HỆ THỐNG SUPABASE — CRM POLARIS EYEWEAR
## SUPABASE BACKEND TECHNICAL ARCHITECTURE & DESIGN DOCUMENT
**Phiên bản (Version):** 1.0 (Final)  
**Ngày phê duyệt (Date):** 18/05/2026  
**Trạng thái (Status):** Đã hoàn thành & Sẵn sàng triển khai (Completed & Production-Ready)  

---

## 1. DANH SÁCH CÁC BẢNG TRONG HỆ THỐNG (TABLE LIST & ROLES)

Hệ thống được thiết kế bao gồm **12 bảng** độc lập và liên kết với nhau chặt chẽ, tối ưu hóa cho tốc độ tìm kiếm và sự tin cậy cao của dữ liệu xa xỉ:

| STT | Tên bảng (Table Name) | Ý nghĩa nghiệp vụ (Business Role) |
|---|---|---|
| 1 | `public.profiles` | Hồ sơ chi tiết của nhân viên, lưu vai trò (`role`) và trạng thái kích hoạt (`status`). Nhất quán 1:1 với `auth.users`. |
| 2 | `public.teams` | Định nghĩa nhóm bán hàng (ví dụ: Nhóm Hà Nội, Nhóm Sài Gòn) và chỉ định Trưởng nhóm. |
| 3 | `public.team_members` | Bảng liên kết nhiều-nhiều (`many-to-many`) kết nối nhân viên (`profiles`) vào nhóm (`teams`). |
| 4 | `public.pipeline_stages` | Các giai đoạn phễu bán hàng phục vụ giao diện Kanban (Mới, Đang tư vấn, Báo giá, Sắp chốt, Thành công, Mất). |
| 5 | `public.leads` | Quản lý khách hàng tiềm năng, phân khúc (VIP/Đại lý/Khách lẻ) và các cơ hội bán hàng. |
| 6 | `public.lead_tags` | Các nhãn gắn kèm khách hàng phục vụ tìm kiếm nhanh (ví dụ: 'Vàng đúc 18k', 'Cartier', 'Matsuda'). |
| 7 | `public.lead_lists` | Quản lý nhóm khách hàng phục vụ chiến dịch (ví dụ: Danh sách 24 khách VIP, Danh sách đại lý sỉ). |
| 8 | `public.lead_list_members` | Bảng liên kết khách hàng (`leads`) vào các nhóm danh sách (`lead_lists`). |
| 9 | `public.tasks` | Quản lý công việc cần làm, lịch hẹn, nhắc hẹn và mức độ ưu tiên (Cao/Trung bình/Thấp) của nhân viên. |
| 10 | `public.subscriptions` | Quản lý dịch vụ bảo hành trọn đời, thẻ VIP Club của phân khúc khách hàng cao cấp. |
| 11 | `public.payments` | Ghi nhận doanh thu, số tiền, ngày giao dịch và hình thức thanh toán (Tiền mặt / Chuyển khoản / Kết hợp). |
| 12 | `public.activity_logs` | Nhật ký Audit Trail hệ thống tự động ghi lại lịch sử thao tác CRUD để đối soát và bảo mật. |

---

## 2. QUAN HỆ GIỮA CÁC BẢNG (ENTITY RELATIONSHIP DIAGRAM & SCHEMAS)

Sự tương tác giữa các bảng được biểu diễn qua mô hình quan hệ dưới đây:

```mermaid
erDiagram
    auth_users ||--|| profiles : "Sync 1:1 via Trigger"
    profiles ||--o| teams : "Leads a team (1:0..1)"
    teams ||--o{ team_members : "Has members (1:N)"
    profiles ||--o{ team_members : "Belongs to teams (1:N)"
    pipeline_stages ||--o{ leads : "Stage in Kanban (1:N)"
    profiles ||--o{ leads : "Assigned to sales (1:N)"
    leads ||--o{ lead_tags : "Tagged with (1:N)"
    lead_lists ||--o{ lead_list_members : "Grouping (1:N)"
    leads ||--o{ lead_list_members : "Member of list (1:N)"
    leads ||--o{ tasks : "Task associated with (1:N)"
    profiles ||--o{ tasks : "Assigned task (1:N)"
    leads ||--o{ subscriptions : "Warranty/Club Membership (1:N)"
    leads ||--o{ payments : "Financial Transaction (1:N)"
    profiles ||--o{ activity_logs : "User action author (1:N)"
```

### Chi tiết các mối quan hệ khoá ngoại (Foreign Key Constraints):
- `profiles.id` liên kết `ON DELETE CASCADE` tới `auth.users(id)` nhằm đảm bảo khi tài khoản gốc bị xóa, hồ sơ đi kèm sẽ tự động dọn dẹp sạch sẽ.
- `team_members` và `lead_list_members` là các bảng liên kết cầu (junction tables) sử dụng `ON DELETE CASCADE` ở cả hai nhánh để tự động xóa liên kết khi nhóm hoặc khách hàng bị xóa.
- `leads.stage_id` sử dụng `ON DELETE RESTRICT` để ngăn cản việc vô tình xóa một giai đoạn phễu Kanban khi đang có khách hàng thuộc giai đoạn đó.

---

## 3. THIẾT KẾ CƠ CHẾ XÁC THỰC (AUTHENTICATION FLOWS)

Hệ thống tích hợp đồng thời hai cơ chế xác thực mạnh mẽ nhất hiện nay trên Supabase: **Email/Password truyền thống** và **Google OAuth (Single Sign-On)**.

```
                  ┌───────────────────────────────────────────────┐
                  │          Đăng ký / Đăng nhập mới              │
                  │      (Email+Mật khẩu / Google OAuth)          │
                  └──────────────────────┬────────────────────────┘
                                         │
                                         ▼
                        ┌─────────────────────────────────┐
                        │    Tự động kích hoạt Trigger:   │
                        │    public.handle_new_user()     │
                        └────────────────┬────────────────┘
                                         │
                                         ▼
                      ┌─────────────────────────────────────┐
                      │    Tạo profile công khai (public)   │
                      │    - Mặc định: status = 'pending'   │
                      │    - Mặc định: role = 'sales'       │
                      └──────────────────┬──────────────────┘
                                         │
                                         ├────────────────────────┐
                                         │ (Tài khoản ĐẦU TIÊN)   │ (Tài khoản thứ 2 trở đi)
                                         ▼                        ▼
                            ┌────────────────────────┐  ┌───────────────────────┐
                            │   Trở thành ADMIN &    │  │ Giữ nguyên 'pending'  │
                            │   kích hoạt ACTIVE     │  │ Chờ Admin phê duyệt   │
                            └────────────────────────┘  └───────────────────────┘
```

### 3.1. Flow 1: Đăng ký & Đăng nhập bằng Email + Mật khẩu
1. **Đăng ký (Sign Up):** Nhân viên nhập email công ty và mật khẩu trên giao diện.
2. **Kích hoạt tài khoản ẩn:** Supabase tạo một bản ghi trong bảng `auth.users` dưới trạng thái chưa xác minh email.
3. **Trigger tự động:** Trigger `on_auth_user_created` kích hoạt hàm `public.handle_new_user()`, tự động thêm một hàng tương ứng vào `public.profiles` với `role = 'sales'` và `status = 'pending'`.
4. **Xác nhận Email (Email Verification):** Một email chứa liên kết xác thực được gửi đến hòm thư nhân viên. Khi nhấp vào liên kết, email được đánh dấu là `confirmed` trong Supabase Auth.
5. **Phê duyệt thủ công (Manual Activation):** Nhân viên vẫn **chưa thể truy cập** dữ liệu bán hàng vì RLS policy kiểm tra `status = 'active'`. Quản trị viên (Admin) xem xét danh sách trong mục Cài đặt và cập nhật `status = 'active'`. Lúc này, nhân viên mới chính thức đăng nhập và làm việc được.

### 3.2. Flow 2: Đăng nhập bằng Google OAuth (Một cú nhấp)
1. **Đăng nhập (Sign In):** Nhân viên nhấp chọn "Đăng nhập bằng Google". Giao diện chuyển hướng đến cổng xác thực của Google.
2. **Xác thực thành công:** Google trả lại mã thông báo kèm thông tin người dùng (Email đã được Google xác thực sẵn, họ tên, ảnh đại diện).
3. **Tạo tài khoản tự động:** Supabase Auth kiểm tra và chèn tài khoản vào `auth.users`. Hàm `public.handle_new_user()` tự động chạy: giải nén `raw_user_meta_data` của Google để điền `full_name` và `avatar_url` sang bảng `public.profiles`, thiết lập `role = 'sales'` và `status = 'pending'`.
4. **Kích hoạt:** Admin thực hiện phê duyệt tài khoản để cấp quyền truy cập.

### 3.3. Flow 3: Quên mật khẩu & Đặt lại mật khẩu (Password Reset)
1. **Yêu cầu (Request):** Người dùng nhấp "Quên mật khẩu" và nhập email. Hệ thống gọi API `supabase.auth.resetPasswordForEmail(email)`.
2. **Link bảo mật:** Một mã token dùng một lần kèm link chuyển hướng (`/reset-password`) được gửi đến email người dùng.
3. **Đặt lại mật khẩu:** Người dùng nhấp vào link, hệ thống thiết lập phiên làm việc tạm thời và hiển thị giao diện nhập mật khẩu mới. Gọi `supabase.auth.updateUser({ password: newPassword })` để cập nhật mật khẩu đã mã hóa trong bảng `auth.users`.

---

## 4. CƠ CHẾ LIÊN KẾT DANH TÍNH & CHỐNG TRÙNG HỒ SƠ (IDENTITY LINKING)

Một yêu cầu tối quan trọng của Polaris Eyewear là **không tạo trùng hồ sơ khách hàng/nhân viên** và **giữ nguyên phân quyền** cho dù một người dùng đăng nhập bằng nhiều phương thức khác nhau (Email/Password và Google OAuth).

### 4.1. Cách Supabase Auth xử lý Identity Linking (Mặc định cấu hình)
Supabase Auth tích hợp sẵn bảng liên kết danh tính là `auth.identities`. 
Khi một người dùng đăng ký hoặc đăng nhập:
1. **Ưu tiên liên kết tự động bằng Email:** Nếu tính năng "Link identities" được kích hoạt trên bảng điều khiển Supabase (mặc định cho các email đã xác minh), Supabase sẽ tự động hợp nhất các phương thức đăng nhập có cùng địa chỉ email về **duy nhất một `user_id`** trong bảng `auth.users`.
2. **Cấu trúc bảng `auth.identities`:**
   - Một dòng trong `auth.users` có thể liên kết với nhiều dòng trong `auth.identities` (Một dòng cho email/password, một dòng cho Google OAuth).
   - Cả hai phương thức đăng nhập đều trỏ chung về một `id` (UUID) duy nhất trong bảng `auth.users`.

### 4.2. Đề xuất kịch bản xử lý cụ thể cho hai trường hợp chéo:

#### Kịch bản A: Người dùng đã có tài khoản Email/Password, nay chọn đăng nhập bằng Google
- **Luồng xử lý:** Khi người dùng nhấp "Đăng nhập bằng Google", Google trả về email `nhanvien@polariceyewear.com` (Đã được Google đánh dấu là xác thực).
- **Phản ứng của Supabase:** Supabase Auth tìm kiếm trong hệ thống và thấy email này đã tồn tại ở tài khoản Email/Password trước đó. Hệ thống tự động liên kết danh tính Google này vào tài khoản hiện tại, tạo thêm 1 bản ghi trong bảng `auth.identities` trỏ về `user_id` hiện có.
- **Trạng thái dữ liệu:** 
  - Không có dòng mới nào được chèn vào `auth.users`.
  - Trigger `handle_new_user()` trên `ON INSERT` của `auth.users` **không bị kích hoạt lại**.
  - Bảng `public.profiles` hoàn toàn giữ nguyên hồ sơ cũ. Quyền hạn (`role`) và trạng thái (`status`) do Admin cấp trước đây vẫn giữ nguyên 100%. Nhân viên đăng nhập thành công và nhìn thấy toàn bộ khách hàng cũ của mình.

#### Kịch bản B: Người dùng đăng ký bằng Google trước, sau đó đăng ký bằng Email/Password
- **Luồng xử lý:** 
  - Khi người dùng đăng ký bằng Google lần đầu, hệ thống đã tạo bản ghi `auth.users` và profile tương ứng (Không có mật khẩu gốc trong DB).
  - Nếu sau đó, người dùng cố tình nhập Email và Mật khẩu ở màn hình Đăng ký (Sign Up): Supabase Auth sẽ trả về lỗi **"Email already in use"** (Email đã được sử dụng). Điều này ngăn chặn việc tạo tài khoản rác bị trùng.
- **Giải pháp xử lý tối ưu:** Giao diện ứng dụng phải hiển thị thông báo thân thiện: *"Email này đã được đăng ký bằng tài khoản Google. Vui lòng đăng nhập bằng Google hoặc sử dụng tính năng 'Quên mật khẩu' để tạo mật khẩu cho tài khoản này."*
- **Kích hoạt đăng nhập chéo:** Nếu người dùng thực hiện luồng "Quên mật khẩu", họ sẽ tạo được mật khẩu mới. Kể từ đó, họ có thể đăng nhập song song bằng cả 2 cách (Nhập email/pass hoặc nhấp chọn Google) mà vẫn trỏ về đúng 1 hồ sơ duy nhất!

---

## 5. PHÂN QUYỀN TRUY CẬP DỮ LIỆU ĐA CẤP (ROLE-BASED ACCESS CONTROL VIA RLS)

Cơ chế phân quyền của Polaris Eyewear hoạt động dựa trên nguyên tắc: **Dữ liệu thuộc về Công ty, Quyền hạn bám theo Hồ sơ duy nhất, không đổi cho dù đăng nhập bằng bất kỳ phương thức nào.**

### 5.1. Bảng ma trận quyền hạn (Permission Matrix)

| Chức năng / Bảng | Admin | Trưởng nhóm (Team Leader) | Nhân viên kinh doanh (Sales) | Pending / Inactive |
|---|---|---|---|---|
| **Profiles (Hồ sơ nhân sự)** | Xem toàn bộ / Sửa toàn bộ / Xóa | Xem toàn bộ nhân viên / Sửa tên, avatar cá nhân | Xem toàn bộ nhân viên / Sửa tên, avatar cá nhân | Xem hồ sơ của chính mình |
| **Teams (Nhóm bán hàng)** | Toàn quyền (CRUD) | Xem thông tin nhóm | Xem thông tin nhóm | Bị chặn hoàn toàn |
| **Pipeline Stages (Kanban)** | Toàn quyền (CRUD) | Chỉ xem | Chỉ xem | Bị chặn hoàn toàn |
| **Leads (Khách hàng & Cơ hội)** | Toàn quyền (CRUD) | Xem, Thêm, Sửa lead của mình & của thành viên trong nhóm | Xem, Thêm, Sửa lead do mình phụ trách/tạo ra | Bị chặn hoàn toàn |
| **Tasks (Công việc & Nhắc nhở)** | Toàn quyền (CRUD) | Toàn quyền với task của mình & của thành viên trong nhóm | Xem, Thêm, Sửa, Xóa task do mình phụ trách | Bị chặn hoàn toàn |
| **Payments (Thanh toán & Doanh thu)** | Toàn quyền (CRUD) | Xem, Thêm, Sửa giao dịch của nhóm | Xem, Thêm, Sửa giao dịch của khách mình phụ trách | Bị chặn hoàn toàn |
| **Subscriptions (Dịch vụ VIP)** | Toàn quyền (CRUD) | Xem, Thêm, Sửa gói VIP của nhóm | Xem, Thêm, Sửa gói VIP của khách mình phụ trách | Bị chặn hoàn toàn |
| **Activity Logs (Nhật ký thao tác)** | Chỉ xem (Audit trail) | Bị chặn hoàn toàn | Bị chặn hoàn toàn | Bị chặn hoàn toàn |

### 5.2. Giải pháp RLS Policy mẫu tối ưu hiệu suất (SQL RLS Policies)

Toàn bộ logic bảo mật RLS được triển khai sâu trong cơ sở dữ liệu Postgres. Dưới đây là các chính sách cốt lõi của bảng `leads` và bảng `profiles`:

#### Chính sách bảng `public.leads` (Tệp khách hàng):
```sql
-- 1. Quyền Xem (SELECT):
-- Admin thấy tất cả. Người hoạt động chỉ thấy khách được gán cho mình, hoặc do mình tạo, hoặc do thành viên nhóm mình tạo/gánh vác.
CREATE POLICY lead_select_policy ON public.leads FOR SELECT
  USING (
    is_admin(auth.uid()) OR (
      is_active(auth.uid()) AND (
        assigned_to = auth.uid() OR
        created_by = auth.uid() OR
        is_team_leader_for(auth.uid(), assigned_to) OR
        is_team_leader_for(auth.uid(), created_by)
      )
    )
  );

-- 2. Quyền Thêm mới (INSERT):
-- Chỉ người có trạng thái active mới được thêm khách hàng và chỉ được gán cho chính mình hoặc thành viên trong nhóm (nếu là leader).
CREATE POLICY lead_insert_policy ON public.leads FOR INSERT
  WITH CHECK (
    is_admin(auth.uid()) OR (
      is_active(auth.uid()) AND (
        assigned_to = auth.uid() OR
        is_team_leader_for(auth.uid(), assigned_to) OR
        assigned_to IS NULL
      )
    )
  );

-- 3. Quyền Cập nhật (UPDATE):
-- Chỉ sửa các khách hàng mình có quyền xem, và không được phép gán khách hàng ra ngoài nhóm của mình quản lý.
CREATE POLICY lead_update_policy ON public.leads FOR UPDATE
  USING (
    is_admin(auth.uid()) OR (
      is_active(auth.uid()) AND (
        assigned_to = auth.uid() OR
        created_by = auth.uid() OR
        is_team_leader_for(auth.uid(), assigned_to) OR
        is_team_leader_for(auth.uid(), created_by)
      )
    )
  )
  WITH CHECK (
    is_admin(auth.uid()) OR (
      is_active(auth.uid()) AND (
        assigned_to = auth.uid() OR
        is_team_leader_for(auth.uid(), assigned_to) OR
        assigned_to IS NULL
      )
    )
  );

-- 4. Quyền Xóa (DELETE):
-- Chỉ Admin tối cao mới có nút xóa khách hàng ra khỏi hệ thống để tránh nhân viên phá hoại dữ liệu trước khi nghỉ việc.
CREATE POLICY lead_delete_policy ON public.leads FOR DELETE
  USING (is_admin(auth.uid()));
```

---

## 6. KỊCH BẢN KHÓA TÀI KHOẢN VÀ BÀN GIAO DỮ LIỆU KHI NHÂN VIÊN NGHỈ VIỆC

Khi một nhân viên nghỉ việc hoặc chuyển công tác, yêu cầu sống còn là **dữ liệu khách hàng thuộc về công ty**, không được để mất lịch sử chăm sóc và có thể bàn giao ngay cho nhân viên mới.

### 6.1. Quy trình Khóa Tài khoản an toàn (Offboarding Flow):
1. **Khóa truy cập lập tức:** Admin đăng nhập vào mục Cài đặt hệ thống, tìm hồ sơ nhân viên và chuyển trạng thái từ `status = 'active'` sang `status = 'inactive'`.
2. **Cơ chế chặn ở mức DB:**
   - Ngay lập tức, mã thông báo truy cập JWT của nhân viên đó sẽ bị vô hiệu hóa đối với mọi truy vấn cơ sở dữ liệu vì mọi RLS policy đều gọi hàm `is_active(auth.uid())` kiểm tra bảng `profiles`.
   - Nhân viên đó không thể xem, sửa hoặc xóa bất kỳ thông tin nào nữa (Dù họ đang mở trình duyệt).
3. **Bảo toàn lịch sử hoạt động:**
   - Bản ghi của nhân viên trong `auth.users` và `public.profiles` **hoàn toàn được giữ lại**.
   - Mối quan hệ với các khách hàng (`assigned_to`) và các công việc cũ (`tasks.assigned_to`) không bị mất đi, giúp công ty nắm được toàn bộ lịch sử tư vấn trước đây của người nghỉ việc.

### 6.2. Quy trình Bàn giao Khách hàng (Lead Reassignment):
Để bàn giao toàn bộ khách hàng từ nhân viên cũ sang nhân viên mới nhận việc, Admin có hai cách xử lý cực kỳ đơn giản:

#### Cách 1: Bàn giao nhanh bằng SQL Script (Batch Reassignment)
Admin có thể chạy một câu lệnh SQL duy nhất trong Trình chỉnh sửa SQL của Supabase để chuyển toàn bộ khách hàng và công việc đang xử lý dở dang:
```sql
-- 1. Chuyển toàn bộ khách hàng phụ trách
UPDATE public.leads 
SET assigned_to = 'ID_NHAN_VIEN_MOI' 
WHERE assigned_to = 'ID_NHAN_VIEN_CU';

-- 2. Chuyển các công việc chưa hoàn thành
UPDATE public.tasks 
SET assigned_to = 'ID_NHAN_VIEN_MOI' 
WHERE assigned_to = 'ID_NHAN_VIEN_CU' AND status = 'pending';
```

#### Cách 2: Giao diện Quản lý của Admin
Tại mục quản lý thành viên hoặc khách hàng trên giao diện CRM, Admin chọn hàng loạt khách hàng đang thuộc quyền quản lý của nhân viên cũ và nhấp chọn "Giao việc cho nhân viên mới" (Reassign). Hệ thống gọi API cập nhật cột `assigned_to` của bảng `leads`. Doanh số và cơ hội bán hàng sẽ được chuyển sang Dashboard của nhân viên mới theo thời gian thực.

---

## 7. CẤU HÌNH INDEX TỐI ƯU HÓA TRUY VẤN (QUERY OPTIMIZATION)

Để đảm bảo hiệu suất truy vấn tức thì cho bảng Kanban và Dashboard doanh số, các chỉ mục (Indexes) được tạo có chủ đích trên các trường thường xuyên lọc và tham chiếu RLS:

1. **`idx_profiles_role_status` (`profiles(role, status)`):** Hỗ trợ tối đa hiệu suất cho các hàm kiểm tra bảo mật `is_admin`, `is_active` chạy hàng nghìn lần mỗi giây khi lọc dữ liệu.
2. **`idx_leads_assigned_to` (`leads(assigned_to)`):** Tăng tốc lọc khách hàng theo từng nhân viên và tối ưu hóa câu lệnh kiểm tra quyền RLS của Sales.
3. **`idx_team_members_member_id` (`team_members(member_id)`):** Giúp hàm kiểm tra quan hệ nhóm `is_team_leader_for` đạt tốc độ tìm kiếm $O(1)$ thay vì phải quét toàn bộ bảng (Table Scan).
4. **`idx_activity_logs_entity` (`activity_logs(entity_type, entity_id)`):** Giúp truy xuất lịch sử thay đổi của một khách hàng cụ thể trên giao diện chỉ mất vài mili-giây.

---

## English Summary of the Supabase Technical Architecture

### 1. Identity Merging & Account Duplication Prevention
- **Supabase native auth** is configured with automatic identity linking enabled via `auth.identities`.
- If a user signs up using Email/Password, then attempts to sign in via Google OAuth with the exact same email:
  - Supabase merges both login identities under the **same unique user ID** in `auth.users`.
  - The `public.profiles` row remains unchanged. Role and permission assignments remain 100% intact.
- If a user signs up via Google first and then tries to register a new account using Email/Password:
  - Supabase blocks the registration with an "Email already in use" error.
  - The UI prompts the user to log in via Google or perform a "Reset Password" to establish password credentials for their existing merged account.

### 2. Mandatory Approval State (Registration Bootstrapping)
- All newly created accounts start with `status = 'pending'` and `role = 'sales'`.
- Row Level Security (RLS) policies completely block users with `'pending'` or `'inactive'` statuses from accessing any business-related tables.
- **Bootstrapping Admin Logic:** A custom database trigger checks if `public.profiles` is empty. The very first user to register on the database is automatically granted the `'admin'` role and `'active'` status. This self-starts the CRM without requiring manual database overrides.

### 3. Bulletproof RLS Policy Helpers
- To prevent common Supabase infinite recursion errors, security definer helper functions (`is_admin()`, `is_active()`, `is_team_leader_for()`) are implemented in the `public` schema. 
- These functions run with `SECURITY DEFINER`, bypassing RLS checks to query `public.profiles` cleanly and performantly.

### 4. Employee Offboarding & History Retention
- Offboarding is accomplished by changing a user's status to `inactive` in `public.profiles`.
- Database-level RLS policies automatically terminate access immediately across all active JWT tokens.
- All historical interaction data, assigned leads, and task logs are fully preserved under the company's workspace for auditing. Reassignment is executed via a simple batch update on the `assigned_to` foreign keys.
