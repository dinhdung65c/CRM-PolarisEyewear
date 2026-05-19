-- =====================================================================
-- CRM POLARIS EYEWEAR - SUPABASE DATABASE SCHEMA (GIAI ĐOẠN 1)
-- Bản thiết kế cơ sở dữ liệu hoàn chỉnh, bảo mật đa cấp và liên kết danh tính
-- =====================================================================

-- Bật các extension cần thiết
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Dọn dẹp schema cũ nếu có (Chỉ dùng trong môi trường phát triển)
-- DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
-- DROP FUNCTION IF EXISTS public.handle_new_user CASCADE;

-- =====================================================================
-- 1. CÁC HÀM TRỢ GIÚP HỆ THỐNG (SYSTEM HELPERS)
-- =====================================================================

-- Hàm tự động cập nhật cột updated_at
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =====================================================================
-- 2. ĐỊNH NGHĨA CÁC BẢNG (TABLE DEFINITIONS)
-- =====================================================================

-- BẢNG 1: PROFILES (Hồ sơ người dùng bám theo Auth User ID duy nhất)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT NOT NULL DEFAULT 'sales' CONSTRAINT chk_profile_role CHECK (role IN ('admin', 'team_leader', 'sales')),
  status TEXT NOT NULL DEFAULT 'pending' CONSTRAINT chk_profile_status CHECK (status IN ('pending', 'active', 'inactive')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.profiles IS 'Hồ sơ người dùng đồng bộ từ auth.users. Quản lý vai trò và trạng thái kích hoạt tài khoản.';
COMMENT ON COLUMN public.profiles.role IS 'Phân quyền: admin (Toàn quyền), team_leader (Trưởng nhóm), sales (Nhân viên kinh doanh).';
COMMENT ON COLUMN public.profiles.status IS 'Trạng thái: pending (Chờ duyệt - Mặc định), active (Hoạt động), inactive (Bị khóa).';

-- BẢNG 2: TEAMS (Danh sách các nhóm bán hàng)
CREATE TABLE public.teams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL,
  description TEXT,
  leader_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.teams IS 'Các nhóm bán hàng của Polaris Eyewear.';
COMMENT ON COLUMN public.teams.leader_id IS 'Trưởng nhóm phụ trách, tham chiếu trực tiếp đến bảng profiles.';

-- BẢNG 3: TEAM_MEMBERS (Bảng trung gian định nghĩa thành viên nhóm)
CREATE TABLE public.team_members (
  team_id UUID REFERENCES public.teams(id) ON DELETE CASCADE,
  member_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (team_id, member_id)
);

COMMENT ON TABLE public.team_members IS 'Bảng liên kết quan hệ nhiều-nhiều giữa nhóm bán hàng và các nhân viên kinh doanh.';

-- BẢNG 4: PIPELINE_STAGES (Các giai đoạn trên bảng Kanban cơ hội bán hàng)
CREATE TABLE public.pipeline_stages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  position INT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.pipeline_stages IS 'Các bước trong phễu bán hàng (Kanban Pipeline). Có thể tùy chỉnh thứ tự hiển thị.';

-- BẢNG 5: LEADS (Khách hàng & Cơ hội bán hàng - Trọng tâm dữ liệu)
CREATE TABLE public.leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  phone TEXT,
  email TEXT,
  company TEXT,
  segment TEXT NOT NULL DEFAULT 'retail' CONSTRAINT chk_lead_segment CHECK (segment IN ('retail', 'agency', 'vip')),
  interested_products TEXT[] DEFAULT '{}',
  estimated_value NUMERIC(15, 2) DEFAULT 0.00 CONSTRAINT chk_estimated_value CHECK (estimated_value >= 0),
  stage_id UUID REFERENCES public.pipeline_stages(id) ON DELETE RESTRICT,
  assigned_to UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  notes TEXT,
  lost_reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.leads IS 'Thông tin chi tiết khách hàng và cơ hội bán hàng.';
COMMENT ON COLUMN public.leads.segment IS 'Phân khúc: retail (Khách lẻ), agency (Đại lý), vip (Khách VIP).';
COMMENT ON COLUMN public.leads.interested_products IS 'Mảng lưu các dòng sản phẩm khách hàng quan tâm (Kính hàng hiệu vintage hoặc kính vàng đúc).';

-- BẢNG 6: LEAD_TAGS (Các nhãn tùy chỉnh cho khách hàng)
CREATE TABLE public.lead_tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID REFERENCES public.leads(id) ON DELETE CASCADE NOT NULL,
  tag TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_lead_tag UNIQUE (lead_id, tag)
);

COMMENT ON TABLE public.lead_tags IS 'Nhãn đính kèm khách hàng hỗ trợ tìm kiếm và lọc nhanh.';

-- BẢNG 7: LEAD_LISTS (Các danh sách tĩnh/động phân loại khách hàng)
CREATE TABLE public.lead_lists (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.lead_lists IS 'Các nhóm danh sách khách hàng tĩnh (ví dụ: Danh sách 24 khách VIP, 8 đơn vị đại lý...).';

-- BẢNG 8: LEAD_LIST_MEMBERS (Chi tiết thành viên thuộc danh sách)
CREATE TABLE public.lead_list_members (
  list_id UUID REFERENCES public.lead_lists(id) ON DELETE CASCADE,
  lead_id UUID REFERENCES public.leads(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (list_id, lead_id)
);

-- BẢNG 9: TASKS (Danh sách công việc và nhắc nhở hàng ngày)
CREATE TABLE public.tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  type TEXT NOT NULL DEFAULT 'other',
  priority TEXT NOT NULL DEFAULT 'medium' CONSTRAINT chk_task_priority CHECK (priority IN ('low', 'medium', 'high')),
  status TEXT NOT NULL DEFAULT 'pending' CONSTRAINT chk_task_status CHECK (status IN ('pending', 'completed')),
  due_date TIMESTAMPTZ,
  lead_id UUID REFERENCES public.leads(id) ON DELETE CASCADE,
  assigned_to UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.tasks IS 'Các công việc cần làm, lịch hẹn chăm sóc khách hàng và hạn chót.';
COMMENT ON COLUMN public.tasks.type IS 'Phân loại công việc: Gọi điện, Gửi tài liệu, Hẹn gặp showroom, Gửi báo giá, Chăm sóc VIP...';

-- BẢNG 10: SUBSCRIPTIONS (Quản lý dịch vụ/bảo dưỡng/thành viên của khách hàng VIP)
CREATE TABLE public.subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID REFERENCES public.leads(id) ON DELETE CASCADE NOT NULL,
  plan_name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CONSTRAINT chk_subscription_status CHECK (status IN ('active', 'expired', 'canceled')),
  start_date DATE NOT NULL DEFAULT CURRENT_DATE,
  end_date DATE,
  price NUMERIC(15, 2) DEFAULT 0.00 CONSTRAINT chk_sub_price CHECK (price >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.subscriptions IS 'Các gói bảo hành trọn đời, thẻ câu lạc bộ VIP hoặc bảo dưỡng định kỳ.';

-- BẢNG 11: PAYMENTS (Ghi nhận thanh toán - Hiện thực hóa Section 2.6 PRD)
CREATE TABLE public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID REFERENCES public.leads(id) ON DELETE CASCADE NOT NULL,
  amount NUMERIC(15, 2) NOT NULL DEFAULT 0.00 CONSTRAINT chk_pay_amount CHECK (amount >= 0),
  payment_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  payment_method TEXT NOT NULL CONSTRAINT chk_payment_method CHECK (payment_method IN ('cash', 'bank_transfer', 'combination')),
  status TEXT NOT NULL DEFAULT 'pending' CONSTRAINT chk_payment_status CHECK (status IN ('pending', 'partial', 'paid', 'canceled')),
  notes TEXT,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.payments IS 'Lịch sử ghi nhận thanh toán của khách hàng.';
COMMENT ON COLUMN public.payments.payment_method IS 'Phương thức: cash (tiền mặt), bank_transfer (chuyển khoản), combination (kết hợp cả hai).';
COMMENT ON COLUMN public.payments.status IS 'Trạng thái: pending (Chờ thanh toán), partial (Thanh toán một phần), paid (Đã thu đủ), canceled (Đã hủy đơn).';

-- BẢNG 12: ACTIVITY_LOGS (Lịch sử hoạt động - Audit trail phục vụ giám sát)
CREATE TABLE public.activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id UUID NOT NULL,
  old_data JSONB,
  new_data JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.activity_logs IS 'Lịch sử ghi nhận toàn bộ hoạt động trong CRM để đối soát bảo mật khi cần.';

-- =====================================================================
-- 3. RÀNG BUỘC CẬP NHẬT THỜI GIAN (UPDATED_AT TRIGGERS)
-- =====================================================================

CREATE TRIGGER tr_update_profiles_timestamp BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER tr_update_teams_timestamp BEFORE UPDATE ON public.teams FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER tr_update_pipeline_stages_timestamp BEFORE UPDATE ON public.pipeline_stages FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER tr_update_leads_timestamp BEFORE UPDATE ON public.leads FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER tr_update_lead_lists_timestamp BEFORE UPDATE ON public.lead_lists FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER tr_update_tasks_timestamp BEFORE UPDATE ON public.tasks FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER tr_update_subscriptions_timestamp BEFORE UPDATE ON public.subscriptions FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER tr_update_payments_timestamp BEFORE UPDATE ON public.payments FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- =====================================================================
-- 4. HÀM KIỂM TRA PHÂN QUYỀN TRÁNH ĐỆ QUY (SECURITY DEFINER HELPERS)
-- =====================================================================
-- Các hàm này chạy dưới danh nghĩa SECURITY DEFINER để bỏ qua RLS khi truy cập profiles, 
-- giúp loại bỏ 100% lỗi Recursive Policy (Vòng lặp đệ quy) trong Postgres.

CREATE OR REPLACE FUNCTION public.get_user_role(user_uuid UUID)
RETURNS TEXT
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT role FROM public.profiles WHERE id = user_uuid;
$$;

CREATE OR REPLACE FUNCTION public.get_user_status(user_uuid UUID)
RETURNS TEXT
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT status FROM public.profiles WHERE id = user_uuid;
$$;

CREATE OR REPLACE FUNCTION public.is_admin(user_uuid UUID)
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT COALESCE((SELECT role = 'admin' FROM public.profiles WHERE id = user_uuid), FALSE);
$$;

CREATE OR REPLACE FUNCTION public.is_active(user_uuid UUID)
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT COALESCE((SELECT status = 'active' FROM public.profiles WHERE id = user_uuid), FALSE);
$$;

CREATE OR REPLACE FUNCTION public.is_team_leader_for(leader_uuid UUID, sales_uuid UUID)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
BEGIN
  -- Trả về true nếu leader_uuid là trưởng nhóm của một nhóm mà sales_uuid là thành viên
  RETURN EXISTS (
    SELECT 1 
    FROM public.teams t
    JOIN public.team_members tm ON t.id = tm.team_id
    WHERE t.leader_id = leader_uuid AND tm.member_id = sales_uuid
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.has_lead_access_by_id(user_uuid UUID, lead_uuid UUID)
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  -- Quyền Admin
  SELECT is_admin(user_uuid) OR (
    -- Quyền Active User (sales/leader)
    is_active(user_uuid) AND EXISTS (
      SELECT 1 FROM public.leads l
      WHERE l.id = lead_uuid AND (
        l.assigned_to = user_uuid OR
        l.created_by = user_uuid OR
        is_team_leader_for(user_uuid, l.assigned_to) OR
        is_team_leader_for(user_uuid, l.created_by)
      )
    )
  );
$$;

-- =====================================================================
-- 5. TRIGGER TỰ ĐỘNG TẠO PROFILE VỚI BOOTSTRAPPING ADMIN
-- =====================================================================
-- Kích hoạt ngay khi có tài khoản mới đăng ký (Email/Password hoặc Google OAuth).
-- Tự động kích hoạt trạng thái ACTIVE và vai trò ADMIN cho người dùng đầu tiên (Bootstrapping).

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  v_role TEXT := 'sales';
  v_status TEXT := 'pending';
  v_count INT;
BEGIN
  -- Kiểm tra xem đây có phải là tài khoản đầu tiên đăng ký trên hệ thống không
  SELECT COUNT(*) INTO v_count FROM public.profiles;
  IF v_count = 0 THEN
    v_role := 'admin';
    v_status := 'active';
  END IF;

  -- Chèn thông tin vào bảng profiles công khai
  -- Hỗ trợ giải nén metadata từ các nhà cung cấp như Google OAuth
  INSERT INTO public.profiles (id, email, full_name, avatar_url, role, status)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(
      NEW.raw_user_meta_data->>'full_name', 
      NEW.raw_user_meta_data->>'name', 
      split_part(NEW.email, '@', 1)
    ),
    COALESCE(
      NEW.raw_user_meta_data->>'avatar_url', 
      NEW.raw_user_meta_data->>'picture', 
      ''
    ),
    v_role,
    v_status
  )
  ON CONFLICT (id) DO NOTHING;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Gắn trigger sau khi một tài khoản auth.users được chèn mới
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- =====================================================================
-- 6. RÀNG BUỘC CẬP NHẬT HỒ SƠ TÀI KHOẢN (PROFILE SAFETY TRIGGER)
-- =====================================================================
-- Đảm bảo nhân viên KHÔNG THỂ tự nâng quyền hay mở khóa tài khoản của chính mình.
-- Chỉ Admin mới có quyền cập nhật các cột 'role' và 'status'.

CREATE OR REPLACE FUNCTION public.enforce_profile_update_rules()
RETURNS TRIGGER AS $$
BEGIN
  -- Nếu người thực hiện KHÔNG phải là admin
  IF NOT public.is_admin(auth.uid()) THEN
    -- Nhân viên chỉ được sửa hồ sơ của chính họ
    IF auth.uid() <> OLD.id THEN
      RAISE EXCEPTION 'Bạn chỉ có quyền cập nhật thông tin cá nhân của chính mình.';
    END IF;

    -- Nhân viên KHÔNG được thay đổi quyền (role)
    IF NEW.role <> OLD.role THEN
      RAISE EXCEPTION 'Bạn không được phép thay đổi quyền hạn (role) của tài khoản.';
    END IF;

    -- Nhân viên KHÔNG được thay đổi trạng thái kích hoạt (status)
    IF NEW.status <> OLD.status THEN
      RAISE EXCEPTION 'Bạn không được phép thay đổi trạng thái (status) hoạt động.';
    END IF;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER tr_enforce_profile_update_rules
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.enforce_profile_update_rules();

-- =====================================================================
-- 7. KÍCH HOẠT VÀ ĐỊNH NGHĨA ROW LEVEL SECURITY (RLS POLICIES)
-- =====================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pipeline_stages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lead_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lead_lists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lead_list_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

-- ---------------------------------------------------------------------
-- RLS CHO BẢNG: profiles
-- ---------------------------------------------------------------------
-- SELECT: Admin xem hết; Nhân viên hoạt động xem hết (để chọn sales phụ trách); Tài khoản chờ duyệt/khóa chỉ xem chính mình.
CREATE POLICY profile_select_policy ON public.profiles FOR SELECT
  USING (is_admin(auth.uid()) OR is_active(auth.uid()) OR auth.uid() = id);

-- INSERT: Chỉ Admin được phép tạo hồ sơ thủ công (mặc định đã có trigger từ auth.users).
CREATE POLICY profile_insert_policy ON public.profiles FOR INSERT
  WITH CHECK (is_admin(auth.uid()));

-- UPDATE: Admin hoặc bản thân người dùng (đã được lọc qua trigger bảo vệ tr_enforce_profile_update_rules).
CREATE POLICY profile_update_policy ON public.profiles FOR UPDATE
  USING (is_admin(auth.uid()) OR auth.uid() = id);

-- DELETE: Chỉ Admin mới có quyền xóa.
CREATE POLICY profile_delete_policy ON public.profiles FOR DELETE
  USING (is_admin(auth.uid()));

-- ---------------------------------------------------------------------
-- RLS CHO BẢNG: teams & team_members
-- ---------------------------------------------------------------------
-- Chỉ Admin có toàn quyền tạo nhóm, gán thành viên. Active users có quyền xem.
CREATE POLICY team_select_policy ON public.teams FOR SELECT USING (is_admin(auth.uid()) OR is_active(auth.uid()));
CREATE POLICY team_all_admin ON public.teams FOR ALL USING (is_admin(auth.uid()));

CREATE POLICY team_members_select_policy ON public.team_members FOR SELECT USING (is_admin(auth.uid()) OR is_active(auth.uid()));
CREATE POLICY team_members_all_admin ON public.team_members FOR ALL USING (is_admin(auth.uid()));

-- ---------------------------------------------------------------------
-- RLS CHO BẢNG: pipeline_stages
-- ---------------------------------------------------------------------
-- Cấu hình cột Kanban: Admin toàn quyền, Active user xem.
CREATE POLICY pipeline_select_policy ON public.pipeline_stages FOR SELECT USING (is_admin(auth.uid()) OR is_active(auth.uid()));
CREATE POLICY pipeline_all_admin ON public.pipeline_stages FOR ALL USING (is_admin(auth.uid()));

-- ---------------------------------------------------------------------
-- RLS CHO BẢNG: leads (Bảo mật 3 lớp cực kỳ quan trọng)
-- ---------------------------------------------------------------------
-- SELECT:
-- 1. Admin thấy toàn bộ dữ liệu.
-- 2. Trưởng nhóm thấy dữ liệu thuộc về chính mình hoặc nhân viên trong nhóm của mình.
-- 3. Sales chỉ thấy dữ liệu được giao hoặc do mình tạo ra.
-- 4. Người dùng chưa được kích hoạt (pending) hoặc bị khóa (inactive) không thấy gì.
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

-- INSERT: Người dùng active có thể tạo khách hàng mới và tự gán hoặc trưởng nhóm gán cho nhân viên của mình.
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

-- UPDATE: Chỉ được cập nhật các lead mình có quyền xem và không được gán bậy ngoài phạm vi quản lý.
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

-- DELETE: Chỉ Admin mới được phép xóa khách hàng (PRD Section 2.3).
CREATE POLICY lead_delete_policy ON public.leads FOR DELETE
  USING (is_admin(auth.uid()));

-- ---------------------------------------------------------------------
-- RLS CHO BẢNG PHỤ THUỘC VÀO LEADS (Tags, List members, Subscriptions, Payments)
-- ---------------------------------------------------------------------
-- Các bảng này phụ thuộc trực tiếp vào Leads. Người dùng chỉ được xem/sửa nếu họ có quyền truy cập vào Lead tương ứng.

-- Lead Tags
CREATE POLICY lead_tags_select ON public.lead_tags FOR SELECT USING (has_lead_access_by_id(auth.uid(), lead_id));
CREATE POLICY lead_tags_insert ON public.lead_tags FOR INSERT WITH CHECK (has_lead_access_by_id(auth.uid(), lead_id));
CREATE POLICY lead_tags_update ON public.lead_tags FOR UPDATE USING (has_lead_access_by_id(auth.uid(), lead_id));
CREATE POLICY lead_tags_delete ON public.lead_tags FOR DELETE USING (has_lead_access_by_id(auth.uid(), lead_id));

-- Lead Lists (Thanh công cụ danh sách VIP/Đại lý: Admin quản lý, Active users có quyền xem và tạo mới nhóm riêng)
CREATE POLICY list_select ON public.lead_lists FOR SELECT USING (is_admin(auth.uid()) OR is_active(auth.uid()));
CREATE POLICY list_insert ON public.lead_lists FOR INSERT WITH CHECK (is_admin(auth.uid()) OR is_active(auth.uid()));
CREATE POLICY list_update ON public.lead_lists FOR UPDATE USING (is_admin(auth.uid()) OR is_active(auth.uid()));
CREATE POLICY list_delete ON public.lead_lists FOR DELETE USING (is_admin(auth.uid()));

-- Lead List Members (Liên kết khách hàng vào danh sách)
CREATE POLICY list_member_select ON public.lead_list_members FOR SELECT USING (has_lead_access_by_id(auth.uid(), lead_id));
CREATE POLICY list_member_insert ON public.lead_list_members FOR INSERT WITH CHECK (has_lead_access_by_id(auth.uid(), lead_id));
CREATE POLICY list_member_delete ON public.lead_list_members FOR DELETE USING (has_lead_access_by_id(auth.uid(), lead_id));

-- Subscriptions
CREATE POLICY sub_select ON public.subscriptions FOR SELECT USING (has_lead_access_by_id(auth.uid(), lead_id));
CREATE POLICY sub_insert ON public.subscriptions FOR INSERT WITH CHECK (has_lead_access_by_id(auth.uid(), lead_id));
CREATE POLICY sub_update ON public.subscriptions FOR UPDATE USING (has_lead_access_by_id(auth.uid(), lead_id));
CREATE POLICY sub_delete ON public.subscriptions FOR DELETE USING (is_admin(auth.uid()));

-- Payments (Quản lý thanh toán & doanh thu)
CREATE POLICY pay_select ON public.payments FOR SELECT USING (has_lead_access_by_id(auth.uid(), lead_id));
CREATE POLICY pay_insert ON public.payments FOR INSERT WITH CHECK (has_lead_access_by_id(auth.uid(), lead_id));
CREATE POLICY pay_update ON public.payments FOR UPDATE USING (has_lead_access_by_id(auth.uid(), lead_id));
CREATE POLICY pay_delete ON public.payments FOR DELETE USING (is_admin(auth.uid()));

-- ---------------------------------------------------------------------
-- RLS CHO BẢNG: tasks
-- ---------------------------------------------------------------------
-- SELECT:
-- 1. Admin thấy toàn bộ công việc.
-- 2. Sales thấy việc được giao hoặc do mình tạo.
-- 3. Trưởng nhóm thấy việc giao cho nhân viên thuộc nhóm mình phụ trách.
CREATE POLICY task_select_policy ON public.tasks FOR SELECT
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

-- INSERT: Tạo công việc giao cho mình hoặc nhân viên trong nhóm.
CREATE POLICY task_insert_policy ON public.tasks FOR INSERT
  WITH CHECK (
    is_admin(auth.uid()) OR (
      is_active(auth.uid()) AND (
        assigned_to = auth.uid() OR
        is_team_leader_for(auth.uid(), assigned_to) OR
        assigned_to IS NULL
      )
    )
  );

-- UPDATE:
CREATE POLICY task_update_policy ON public.tasks FOR UPDATE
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

-- DELETE:
CREATE POLICY task_delete_policy ON public.tasks FOR DELETE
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

-- ---------------------------------------------------------------------
-- RLS CHO BẢNG: activity_logs
-- ---------------------------------------------------------------------
-- Bảo mật tuyệt đối lịch sử thao tác: Chỉ Admin mới được quyền đọc; Hệ thống ghi tự động; Tuyệt đối không ai sửa/xóa được.
CREATE POLICY activity_logs_select ON public.activity_logs FOR SELECT USING (is_admin(auth.uid()));
CREATE POLICY activity_logs_insert ON public.activity_logs FOR INSERT WITH CHECK (TRUE);

-- =====================================================================
-- 8. TRIGGER TỰ ĐỘNG AUDIT LOG (AUTOMATED AUDIT TRAIL)
-- =====================================================================
-- Tự động ghi lại lịch sử thao tác thay đổi dữ liệu của các bảng leads, tasks, payments.

CREATE OR REPLACE FUNCTION public.log_activity_trigger()
RETURNS TRIGGER AS $$
DECLARE
  v_action TEXT;
  v_entity_id UUID;
  v_old JSONB := NULL;
  v_new JSONB := NULL;
BEGIN
  IF (TG_OP = 'INSERT') THEN
    v_action := 'CREATE';
    v_entity_id := NEW.id;
    v_new := to_jsonb(NEW);
  ELSIF (TG_OP = 'UPDATE') THEN
    v_action := 'UPDATE';
    v_entity_id := OLD.id;
    v_old := to_jsonb(OLD);
    v_new := to_jsonb(NEW);
  ELSIF (TG_OP = 'DELETE') THEN
    v_action := 'DELETE';
    v_entity_id := OLD.id;
    v_old := to_jsonb(OLD);
  END IF;

  INSERT INTO public.activity_logs (user_id, action, entity_type, entity_id, old_data, new_data)
  VALUES (
    auth.uid(),
    v_action,
    TG_TABLE_NAME,
    v_entity_id,
    v_old,
    v_new
  );

  IF (TG_OP = 'DELETE') THEN
    RETURN OLD;
  ELSE
    RETURN NEW;
  END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER tr_audit_leads
  AFTER INSERT OR UPDATE OR DELETE ON public.leads
  FOR EACH ROW EXECUTE FUNCTION public.log_activity_trigger();

CREATE TRIGGER tr_audit_tasks
  AFTER INSERT OR UPDATE OR DELETE ON public.tasks
  FOR EACH ROW EXECUTE FUNCTION public.log_activity_trigger();

CREATE TRIGGER tr_audit_payments
  AFTER INSERT OR UPDATE OR DELETE ON public.payments
  FOR EACH ROW EXECUTE FUNCTION public.log_activity_trigger();

-- =====================================================================
-- 9. TỐI ƯU HÓA TRUY VẤN & BẢO MẬT (INDEXES)
-- =====================================================================
-- Đảm bảo tốc độ hiển thị Dashboard, Kanban, tìm kiếm tức thì và RLS Policy không bị chậm.

CREATE INDEX idx_profiles_role_status ON public.profiles(role, status);
CREATE INDEX idx_teams_leader_id ON public.teams(leader_id);
CREATE INDEX idx_team_members_member_id ON public.team_members(member_id);
CREATE INDEX idx_leads_assigned_to ON public.leads(assigned_to);
CREATE INDEX idx_leads_created_by ON public.leads(created_by);
CREATE INDEX idx_leads_stage_id ON public.leads(stage_id);
CREATE INDEX idx_leads_segment ON public.leads(segment);
CREATE INDEX idx_lead_tags_lead_id ON public.lead_tags(lead_id);
CREATE INDEX idx_lead_list_members_lead_id ON public.lead_list_members(lead_id);
CREATE INDEX idx_tasks_assigned_to ON public.tasks(assigned_to);
CREATE INDEX idx_tasks_created_by ON public.tasks(created_by);
CREATE INDEX idx_tasks_lead_id ON public.tasks(lead_id);
CREATE INDEX idx_payments_lead_id ON public.payments(lead_id);
CREATE INDEX idx_subscriptions_lead_id ON public.subscriptions(lead_id);
CREATE INDEX idx_activity_logs_entity ON public.activity_logs(entity_type, entity_id);
CREATE INDEX idx_activity_logs_created_at ON public.activity_logs(created_at DESC);

-- =====================================================================
-- 10. DỮ LIỆU SEED MẪU PHÂN KHÚC XA XỈ - POLARIS EYEWEAR
-- =====================================================================
-- Dữ liệu thực tế bám sát tài liệu thiết kế (Cormorant Garamond / Luxury theme)

-- Bước 1: Khởi tạo 4 tài khoản nhân viên trong hệ thống Auth
-- Sử dụng pgcrypto để băm mật khẩu đúng chuẩn. Mật khẩu mặc định: 'PolarisCRM2025!'
INSERT INTO auth.users (
  id, instance_id, email, encrypted_password, email_confirmed_at, invited_at, 
  confirmation_token, confirmation_sent_at, recovery_token, recovery_sent_at, 
  raw_app_meta_data, raw_user_meta_data, is_super_admin, created_at, updated_at, aud, role
)
VALUES
  -- 1. Admin chính (Giám đốc kinh doanh)
  ('a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a1a1', '00000000-0000-0000-0000-000000000000', 'admin@polariceyewear.com', crypt('PolarisCRM2025!', gen_salt('bf')), now(), null, '', null, '', null, '{"provider": "email", "providers": ["email"]}', '{"full_name": "Nguyễn Minh Tuấn"}', false, now(), now(), 'authenticated', 'authenticated'),
  -- 2. Trưởng nhóm bán hàng (Team Leader)
  ('b2b2b2b2-b2b2-b2b2-b2b2-b2b2b2b2b2b2', '00000000-0000-0000-0000-000000000000', 'thanhha@polariceyewear.com', crypt('PolarisCRM2025!', gen_salt('bf')), now(), null, '', null, '', null, '{"provider": "email", "providers": ["email"]}', '{"full_name": "Trần Thanh Hà"}', false, now(), now(), 'authenticated', 'authenticated'),
  -- 3. Nhân viên kinh doanh 1 (Sales)
  ('c3c3c3c3-c3c3-c3c3-c3c3-c3c3c3c3c3c3', '00000000-0000-0000-0000-000000000000', 'phuonglinh@polariceyewear.com', crypt('PolarisCRM2025!', gen_salt('bf')), now(), null, '', null, '', null, '{"provider": "email", "providers": ["email"]}', '{"full_name": "Lê Phương Linh"}', false, now(), now(), 'authenticated', 'authenticated'),
  -- 4. Nhân viên kinh doanh 2 (Sales)
  ('d4d4d4d4-d4d4-d4d4-d4d4-d4d4d4d4d4d4', '00000000-0000-0000-0000-000000000000', 'hoangnam@polariceyewear.com', crypt('PolarisCRM2025!', gen_salt('bf')), now(), null, '', null, '', null, '{"provider": "email", "providers": ["email"]}', '{"full_name": "Nguyễn Hoàng Nam"}', false, now(), now(), 'authenticated', 'authenticated');

-- Bước 2: Thiết lập thông tin quyền hạn và trạng thái kích hoạt chính thức trong profiles
-- (Ghi đè giá trị mặc định do trigger handle_new_user sinh ra)
UPDATE public.profiles SET role = 'admin', status = 'active' WHERE id = 'a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a1a1';
UPDATE public.profiles SET role = 'team_leader', status = 'active' WHERE id = 'b2b2b2b2-b2b2-b2b2-b2b2-b2b2b2b2b2b2';
UPDATE public.profiles SET role = 'sales', status = 'active' WHERE id = 'c3c3c3c3-c3c3-c3c3-c3c3-c3c3c3c3c3c3';
UPDATE public.profiles SET role = 'sales', status = 'active' WHERE id = 'd4d4d4d4-d4d4-d4d4-d4d4-d4d4d4d4d4d4';

-- Bước 3: Tạo nhóm bán hàng
INSERT INTO public.teams (id, name, description, leader_id)
VALUES ('e5e5e5e5-e5e5-e5e5-e5e5-e5e5e5e5e5e5', 'Đội ngũ Hà Nội', 'Nhóm kinh doanh chính khu vực Hà Nội chuyên phân khúc VIP & Đại lý', 'b2b2b2b2-b2b2-b2b2-b2b2-b2b2b2b2b2b2');

-- Gán nhân viên vào nhóm
INSERT INTO public.team_members (team_id, member_id)
VALUES
  ('e5e5e5e5-e5e5-e5e5-e5e5-e5e5e5e5e5e5', 'b2b2b2b2-b2b2-b2b2-b2b2-b2b2b2b2b2b2'), -- Trưởng nhóm
  ('e5e5e5e5-e5e5-e5e5-e5e5-e5e5e5e5e5e5', 'c3c3c3c3-c3c3-c3c3-c3c3-c3c3c3c3c3c3'), -- Sales 1
  ('e5e5e5e5-e5e5-e5e5-e5e5-e5e5e5e5e5e5', 'd4d4d4d4-d4d4-d4d4-d4d4-d4d4d4d4d4d4'); -- Sales 2

-- Bước 4: Tạo các bước phễu bán hàng (Kanban)
INSERT INTO public.pipeline_stages (id, name, position)
VALUES
  ('f1f1f1f1-f1f1-f1f1-f1f1-f1f1f1f1f1f1', 'Mới', 1),
  ('f2f2f2f2-f2f2-f2f2-f2f2-f2f2f2f2f2f2', 'Đang tư vấn', 2),
  ('f3f3f3f3-f3f3-f3f3-f3f3-f3f3f3f3f3f3', 'Đã báo giá', 3),
  ('f4f4f4f4-f4f4-f4f4-f4f4-f4f4f4f4f4f4', 'Sắp chốt', 4),
  ('f5f5f5f5-f5f5-f5f5-f5f5-f5f5f5f5f5f5', 'Thành công', 5),
  ('f6f6f6f6-f6f6-f6f6-f6f6-f6f6f6f6f6f6', 'Mất cơ hội', 6);

-- Bước 5: Tạo 6 cơ hội bán hàng xa xỉ mẫu (Design Brief Section 5.1)
INSERT INTO public.leads (id, full_name, phone, email, company, segment, interested_products, estimated_value, stage_id, assigned_to, created_by)
VALUES
  -- 1. Chị Nguyễn Thị Hoa - VIP (Giao dịch 285.000.000 đ)
  ('11111111-1111-1111-1111-111111111111', 'Nguyễn Thị Hoa', '0912 345 678', 'hoa.nguyen@vingroup.com', 'Tập đoàn Vingroup (Phó TGĐ)', 'vip', 
   '{"Kính vàng đúc Cartier C Décor 18k", "Mắt oval vintage 1990s"}', 285000000.00, 
   'f2f2f2f2-f2f2-f2f2-f2f2-f2f2f2f2f2f2', 'a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a1a1', 'a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a1a1'),

  -- 2. Anh Trần Minh Khoa - VIP (Giao dịch 145.000.000 đ)
  ('22222222-2222-2222-2222-222222222222', 'Trần Minh Khoa', '0903 211 099', 'khoa.tran@sungroup.com.vn', 'Sun Group (Giám đốc đầu tư)', 'vip', 
   '{"Chanel 5441 vintage", "Mắt vuông gold-plated"}', 145000000.00, 
   'f1f1f1f1-f1f1-f1f1-f1f1-f1f1f1f1f1f1', 'a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a1a1', 'a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a1a1'),

  -- 3. Chị Lê Thị Thu Hương - Đại lý (Giao dịch sỉ 320.000.000 đ)
  ('33333333-3333-3333-3333-333333333333', 'Lê Thị Thu Hương', '0979 887 442', 'huong.le@huongvietjewelry.com', 'Hương Việt Jewelry (Chủ DN)', 'agency', 
   '{"Matsuda M3103", "Masunaga GMS-806"}', 320000000.00, 
   'f3f3f3f3-f3f3-f3f3-f3f3-f3f3f3f3f3f3', 'd4d4d4d4-d4d4-d4d4-d4d4-d4d4d4d4d4d4', 'b2b2b2b2-b2b2-b2b2-b2b2-b2b2b2b2b2b2'),

  -- 4. Anh Phạm Văn Lộc - VIP (Giao dịch 210.000.000 đ)
  ('44444444-4444-4444-4444-444444444444', 'Phạm Văn Lộc', '0908 556 331', 'loc.pham@masangroup.com', 'Masan Group (Thành viên HĐQT)', 'vip', 
   '{"Dunhill Maverick vàng đúc 18k", "Mắt tròn classic vintage"}', 210000000.00, 
   'f4f4f4f4-f4f4-f4f4-f4f4-f4f4f4f4f4f4', 'c3c3c3c3-c3c3-c3c3-c3c3-c3c3c3c3c3c3', 'c3c3c3c3-c3c3-c3c3-c3c3-c3c3c3c3c3c3'),

  -- 5. Chị Hoàng Thị Ngọc - Khách lẻ (Giao dịch 42.000.000 đ)
  ('55555555-5555-5555-5555-555555555555', 'Hoàng Thị Ngọc', '0936 124 750', 'ngoc.hoang.md@gmail.com', 'Bác sĩ Hà Nội (Cá nhân)', 'retail', 
   '{"Gucci GG0061S vintage", "Dior So Real"}', 42000000.00, 
   'f2f2f2f2-f2f2-f2f2-f2f2-f2f2f2f2f2f2', 'a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a1a1', 'a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a1a1'),

  -- 6. Anh Vũ Đức Cường - Đại lý (Giao dịch sỉ 480.000.000 đ)
  ('66666666-6666-6666-6666-666666666666', 'Vũ Đức Cường', '0985 003 217', 'cuong.vu@luxuryeyes.vn', 'Luxury Eyes HCM (Giám đốc CH)', 'agency', 
   '{"Bvlgari BV4025", "Cartier Rimless vàng đúc"}', 480000000.00, 
   'f1f1f1f1-f1f1-f1f1-f1f1-f1f1f1f1f1f1', 'd4d4d4d4-d4d4-d4d4-d4d4-d4d4d4d4d4d4', 'd4d4d4d4-d4d4-d4d4-d4d4-d4d4d4d4d4d4');

-- Gắn nhãn phân loại (Lead Tags)
INSERT INTO public.lead_tags (lead_id, tag)
VALUES
  ('11111111-1111-1111-1111-111111111111', 'Cartier'),
  ('11111111-1111-1111-1111-111111111111', 'Vàng đúc 18k'),
  ('22222222-2222-2222-2222-222222222222', 'Chanel'),
  ('22222222-2222-2222-2222-222222222222', 'Mạ vàng'),
  ('33333333-3333-3333-3333-333333333333', 'Matsuda'),
  ('33333333-3333-3333-3333-333333333333', 'Kính Nhật'),
  ('44444444-4444-4444-4444-444444444444', 'Dunhill'),
  ('44444444-4444-4444-4444-444444444444', 'Vàng khối'),
  ('55555555-5555-5555-5555-555555555555', 'Gucci'),
  ('66666666-6666-6666-6666-666666666666', 'Bvlgari'),
  ('66666666-6666-6666-6666-666666666666', 'Bán sỉ Sài Gòn');

-- Bước 6: Tạo các nhóm danh sách tĩnh (Design Brief Section 5.3)
INSERT INTO public.lead_lists (id, name, description)
VALUES
  ('77777777-7777-7777-7777-777777777777', 'Khách hàng VIP', 'Khách hàng đã mua kính vàng đúc hoặc kính hàng hiệu vintage trên 100 triệu đồng'),
  ('88888888-8888-8888-8888-888888888888', 'Đại lý và Phân phối', 'Cửa hàng kính mắt, showroom và đại lý bán lẻ nhập sỉ số lượng lớn'),
  ('99999999-9999-9999-9999-999999999999', 'Khách lẻ Tiềm năng', 'Khách mua lẻ đã từng mua 1-2 lần hoặc đang tư vấn gọng vintage entry-level');

-- Gán thành viên vào danh sách tương ứng
INSERT INTO public.lead_list_members (list_id, lead_id)
VALUES
  ('77777777-7777-7777-7777-777777777777', '11111111-1111-1111-1111-111111111111'), -- Hoa (VIP)
  ('77777777-7777-7777-7777-777777777777', '22222222-2222-2222-2222-222222222222'), -- Khoa (VIP)
  ('77777777-7777-7777-7777-777777777777', '44444444-4444-4444-4444-444444444444'), -- Lộc (VIP)
  ('88888888-8888-8888-8888-888888888888', '33333333-3333-3333-3333-333333333333'), -- Hương (Đại lý)
  ('88888888-8888-8888-8888-888888888888', '66666666-6666-6666-6666-666666666666'), -- Cường (Đại lý)
  ('99999999-9999-9999-9999-999999999999', '55555555-5555-5555-5555-555555555555'); -- Ngọc (Khách lẻ)

-- Bước 7: Tạo 5 công việc mẫu chăm sóc khách hàng (Design Brief Section 5.2)
INSERT INTO public.tasks (id, title, description, type, priority, status, due_date, lead_id, assigned_to, created_by)
VALUES
  -- 1. Gửi video cho chị Hoa (Cao)
  ('aaaa1111-aaaa-1111-aaaa-111111111111', 'Gửi video chi tiết gọng vàng đúc Cartier C Décor', 'Chị Nguyễn Thị Hoa hỏi qua Zalo, cần ảnh macro 360 độ góc cạnh vàng 18k sắc nét.', 'Liên hệ / Gửi tài liệu', 'high', 'pending', now() + interval '2 days', '11111111-1111-1111-1111-111111111111', 'a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a1a1', 'a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a1a1'),
  
  -- 2. Hẹn gặp anh Lộc (Cao)
  ('bbbb2222-bbbb-2222-bbbb-222222222222', 'Hẹn gặp trực tiếp showroom thử kính Dunhill', 'Hẹn gặp trực tiếp tại showroom để anh Phạm Văn Lộc xem thực tế mẫu Dunhill Maverick vàng 18k và thử gọng.', 'Hẹn gặp', 'high', 'pending', now() + interval '3 days', '44444444-4444-4444-4444-444444444444', 'c3c3c3c3-c3c3-c3c3-c3c3-c3c3c3c3c3c3', 'c3c3c3c3-c3c3-c3c3-c3c3-c3c3c3c3c3c3'),
  
  -- 3. Báo giá sỉ cho công ty Hương Việt (Trung bình)
  ('cccc3333-cccc-3333-cccc-333333333333', 'Gửi báo giá sỉ 15 mẫu kính Nhật cho Hương Việt', 'Gửi báo giá sỉ bộ 15 mẫu kính nội địa Nhật Bản (Matsuda M3103, Masunaga GMS-806) cho công ty Hương Việt Jewelry.', 'Gửi báo giá', 'medium', 'pending', now() + interval '4 days', '33333333-3333-3333-3333-333333333333', 'd4d4d4d4-d4d4-d4d4-d4d4-d4d4d4d4d4d4', 'b2b2b2b2-b2b2-b2b2-b2b2-b2b2b2b2b2b2'),
  
  -- 4. Gọi điện hỏi thăm chị Ngọc - Đã hoàn thành (Trung bình)
  ('dddd4444-dddd-4444-dddd-444444444444', 'Gọi điện hỏi thăm chị Ngọc sau khi nhận kính Gucci', 'Gọi điện hỏi thăm chị Hoàng Thị Ngọc - đã nhận kính Gucci vintage tuần trước, kiểm tra độ hài lòng và hướng dẫn bảo quản.', 'Kiểm tra sau mua', 'medium', 'completed', now() - interval '1 day', '55555555-5555-5555-5555-555555555555', 'a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a1a1', 'a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a1a1'),
  
  -- 5. Soạn catalogue VIP mới - Việc chung không gắn khách hàng (Thấp)
  ('eeee5555-eeee-5555-eeee-555555555555', 'Soạn catalogue điện tử kính vàng đúc mới về', 'Soạn catalogue điện tử cho lô kính vàng đúc vintage mới về - chuẩn bị gửi danh sách 24 khách VIP qua Zalo.', 'Chăm sóc nhóm VIP', 'low', 'pending', now() + interval '10 days', null, 'b2b2b2b2-b2b2-b2b2-b2b2-b2b2b2b2b2b2', 'b2b2b2b2-b2b2-b2b2-b2b2-b2b2b2b2b2b2');

-- Bước 8: Ghi nhận thanh toán và doanh thu thực tế (PRD Section 2.6)
INSERT INTO public.payments (id, lead_id, amount, payment_date, payment_method, status, notes, created_by)
VALUES
  -- Chị Hoa đã thu đủ 285 Triệu
  ('9999aaaa-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 285000000.00, now() - interval '5 days', 'bank_transfer', 'paid', 'Đã nhận đủ 285 triệu qua Vietcombank. Khách đã nhận kính và hộp sổ thẻ đầy đủ.', 'a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a1a1'),
  
  -- Anh Khoa đã thu đủ 145 Triệu
  ('9999bbbb-2222-2222-2222-222222222222', '22222222-2222-2222-2222-222222222222', 145000000.00, now() - interval '3 days', 'bank_transfer', 'paid', 'Đã chuyển khoản Vietcombank 145 triệu. Đã bàn giao kính Chanel mạ vàng.', 'a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a1a1'),
  
  -- Anh Lộc cọc trước 70 Triệu (Tổng giao dịch 210 triệu)
  ('9999cccc-3333-3333-3333-333333333333', '44444444-4444-4444-4444-444444444444', 70000000.00, now() - interval '1 day', 'combination', 'partial', 'Khách cọc trước 70 triệu (20 triệu tiền mặt, 50 triệu chuyển khoản). Hẹn giao kính thu nốt 140 triệu.', 'c3c3c3c3-c3c3-c3c3-c3c3-c3c3c3c3c3c3');

-- Bước 9: Tạo một số subscription dịch vụ VIP Care trọn đời cho khách VIP
INSERT INTO public.subscriptions (lead_id, plan_name, status, start_date, end_date, price)
VALUES
  ('11111111-1111-1111-1111-111111111111', 'Thẻ VIP Care Gold - Trọn đời', 'active', '2025-05-18', '2035-05-18', 0.00),
  ('44444444-4444-4444-4444-444444444444', 'Thẻ VIP Care Gold - Trọn đời', 'active', '2025-05-18', '2035-05-18', 0.00);

-- =====================================================================
-- KẾT THÚC DDL SCRIPT. HỆ THỐNG SẴN SÀNG CHO DEPLOYMENT.
-- =====================================================================
