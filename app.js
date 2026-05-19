/* ==========================================================================
   POLARIS EYEWEAR CRM - STATE & LOGIC ENGINE
   Quiet Luxury Extensible Front-end Prototype - Flawless UI/UX Polish
   ========================================================================== */

(function () {
  'use strict';

  // --- 1. DYNAMIC TOAST SERVICE (Quiet Luxury Notification System) ---
  const ToastService = {
    show: function (message, type = 'info') {
      const container = document.getElementById('toast-container');
      if (!container) return;

      const toast = document.createElement('div');
      toast.className = `toast-notification toast-${type}`;
      
      toast.innerHTML = `
        <div class="toast-message">${message}</div>
        <button type="button" class="toast-close">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      `;

      // Bind close action
      toast.querySelector('.toast-close').addEventListener('click', () => {
        toast.classList.add('toast-fade-out');
        setTimeout(() => toast.remove(), 300);
      });

      // Auto-expire
      setTimeout(() => {
        if (toast.parentNode) {
          toast.classList.add('toast-fade-out');
          setTimeout(() => toast.remove(), 300);
        }
      }, 3500);

      container.appendChild(toast);
    },
    success: function (message) { this.show(message, 'success'); },
    warning: function (message) { this.show(message, 'warning'); },
    info: function (message) { this.show(message, 'info'); }
  };

  // Expose ToastService globally for developers
  window.Toast = ToastService;

  // --- 2. INITIAL SEED DATA ---
  const INITIAL_USERS = [
    { id: 'user-tuan', name: 'Nguyễn Minh Tuấn', email: 'tuan.nguyen@polariceyewear.com', role: 'ADMIN', status: 'active', team: 'Ban Giám Đốc', avatar: 'MT' },
    { id: 'user-ha', name: 'Trần Thanh Hà', email: 'ha.tran@polariceyewear.com', role: 'LEADER', status: 'active', team: 'Đội ngũ Hà Nội', avatar: 'TH' },
    { id: 'user-linh', name: 'Lê Phương Linh', email: 'linh.le@polariceyewear.com', role: 'SALES', status: 'active', team: 'Đội ngũ Hà Nội', avatar: 'PL' },
    { id: 'user-nam', name: 'Nguyễn Hoàng Nam', email: 'nam.nguyen@polariceyewear.com', role: 'SALES', status: 'active', team: 'Đội ngũ Hà Nội', avatar: 'HN' }
  ];

  const INITIAL_LEADS = [
    { id: 1, name: 'Nguyễn Thị Hoa', phone: '0901 234 567', segment: 'VIP', product: 'Cartier C Décor Vàng đúc 18k', value: 285000000, stage_id: 2, assigned_to: 'user-linh', created_by: 'user-linh' },
    { id: 2, name: 'Phạm Văn Lộc', phone: '0912 345 678', segment: 'VIP', product: 'Dunhill Vàng đúc 18k Signature', value: 320000000, stage_id: 3, assigned_to: 'user-linh', created_by: 'user-linh' },
    { id: 3, name: 'Hoàng Kim Long', phone: '0988 999 888', segment: 'VIP', product: 'Matsuda M3103 Heritage', value: 95000000, stage_id: 1, assigned_to: 'user-ha', created_by: 'user-ha' },
    { id: 4, name: 'Kính mắt Quang Nhãn', phone: '024 3333 4444', segment: 'AGENCY', product: 'Lô kính sỉ Masunaga GMS Gold', value: 450000000, stage_id: 2, assigned_to: 'user-nam', created_by: 'user-nam' },
    { id: 5, name: 'Chuỗi Showroom VVIP', phone: '028 7777 8888', segment: 'AGENCY', product: 'Lô kính Maybach Carbon Limited', value: 1200000000, stage_id: 1, assigned_to: 'user-ha', created_by: 'user-ha' },
    { id: 6, name: 'Trần Quốc Bảo', phone: '0905 555 444', segment: 'RETAIL', product: 'Bentley Classic B04 Platinum', value: 210000000, stage_id: 4, assigned_to: 'user-nam', created_by: 'user-nam' }
  ];

  const INITIAL_TASKS = [
    { id: 101, title: 'Gửi video chi tiết gọng Cartier cho chị Nguyễn Thị Hoa', priority: 'high', due_date: '2026-05-18', status: 'pending', assigned_to: 'user-linh', lead_id: 1 },
    { id: 102, title: 'Hẹn gặp trực tiếp showroom thử kính Dunhill cho anh Phạm Văn Lộc', priority: 'high', due_date: '2026-05-18', status: 'pending', assigned_to: 'user-linh', lead_id: 2 },
    { id: 103, title: 'Gọi điện hỏi thăm chăm sóc sau bán hàng cho anh Trần Quốc Bảo', priority: 'medium', due_date: '2026-05-19', status: 'pending', assigned_to: 'user-nam', lead_id: 6 },
    { id: 104, title: 'Soạn báo giá chiết khấu sỉ 15% cho Kính mắt Quang Nhãn', priority: 'low', due_date: '2026-05-22', status: 'pending', assigned_to: 'user-nam', lead_id: 4 },
    { id: 105, title: 'Soạn thảo hợp đồng đại lý cho Chuỗi Showroom VVIP', priority: 'medium', due_date: '2026-05-25', status: 'pending', assigned_to: 'user-ha', lead_id: 5 }
  ];

  const INITIAL_PAYMENTS = [
    { id: 201, date: '2026-05-14', client_name: 'Nguyễn Thị Hoa', segment: 'VIP', method: 'Chuyển khoản', amount: 100000000, receiver_id: 'user-linh', status: 'paid' },
    { id: 202, date: '2026-05-15', client_name: 'Phạm Văn Lộc', segment: 'VIP', method: 'Chuyển khoản', amount: 150000000, receiver_id: 'user-linh', status: 'paid' },
    { id: 203, date: '2026-05-16', client_name: 'Kính mắt Quang Nhãn', segment: 'AGENCY', method: 'Kết hợp', amount: 200000000, receiver_id: 'user-nam', status: 'paid' },
    { id: 204, date: '2026-05-17', client_name: 'Trần Quốc Bảo', segment: 'RETAIL', method: 'Tiền mặt', amount: 50000000, receiver_id: 'user-nam', status: 'paid' }
  ];

  const INITIAL_LOGS = [
    { id: 301, timestamp: '2026-05-18T09:00:00Z', user_name: 'Hệ thống', role: 'ADMIN', event: 'BOOTSTRAP', table: 'profiles', description: 'Tự động kích hoạt Admin tối cao Nguyễn Minh Tuấn cho tài khoản đầu tiên.' },
    { id: 302, timestamp: '2026-05-18T09:05:00Z', user_name: 'Hệ thống', role: 'ADMIN', event: 'SEED_DATA', table: 'leads', description: 'Nạp thành công dữ liệu mẫu phân khúc khách hàng tinh hoa (Cartier, Dunhill, Matsuda).' }
  ];

  // --- 3. DB SERVICE (LocalStorage Simulation Layer) ---
  const DBService = {
    init: function () {
      if (!localStorage.getItem('polaris_users')) {
        localStorage.setItem('polaris_users', JSON.stringify(INITIAL_USERS));
      }
      if (!localStorage.getItem('polaris_leads')) {
        localStorage.setItem('polaris_leads', JSON.stringify(INITIAL_LEADS));
      }
      if (!localStorage.getItem('polaris_tasks')) {
        localStorage.setItem('polaris_tasks', JSON.stringify(INITIAL_TASKS));
      }
      if (!localStorage.getItem('polaris_payments')) {
        localStorage.setItem('polaris_payments', JSON.stringify(INITIAL_PAYMENTS));
      }
      if (!localStorage.getItem('polaris_logs')) {
        localStorage.setItem('polaris_logs', JSON.stringify(INITIAL_LOGS));
      }
    },

    getData: function (key) {
      return JSON.parse(localStorage.getItem(key));
    },

    setData: function (key, data) {
      localStorage.setItem(key, JSON.stringify(data));
    },

    logActivity: function (event, table, description) {
      const logs = this.getData('polaris_logs');
      const currentUser = window.app.currentUser;
      const newLog = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        user_name: currentUser ? currentUser.name : 'Khách vãng lai',
        role: currentUser ? currentUser.role : 'PENDING',
        event: event,
        table: table,
        description: description
      };
      logs.unshift(newLog);
      this.setData('polaris_logs', logs);
    },

    getLogs: function () { return this.getData('polaris_logs'); },

    // Leads CRUD
    getLeads: function () { return this.getData('polaris_leads'); },
    saveLead: function (lead) {
      const leads = this.getLeads();
      if (lead.id) {
        const idx = leads.findIndex(l => l.id === lead.id);
        if (idx !== -1) {
          leads[idx] = lead;
          this.logActivity('UPDATE', 'leads', `Cập nhật thông tin cơ hội [${lead.name}] - gọng kính ${lead.product}.`);
        }
      } else {
        lead.id = Date.now();
        lead.stage_id = lead.stage_id || 1;
        lead.created_by = window.app.currentUser.id;
        leads.push(lead);
        this.logActivity('INSERT', 'leads', `Thêm mới cơ hội thành công: [${lead.name}] - gọng kính ${lead.product}.`);
      }
      this.setData('polaris_leads', leads);
      return lead;
    },
    deleteLead: function (id) {
      const leads = this.getLeads();
      const lead = leads.find(l => l.id === id);
      if (lead) {
        const filtered = leads.filter(l => l.id !== id);
        this.setData('polaris_leads', filtered);
        this.logActivity('DELETE', 'leads', `Xóa vĩnh viễn cơ hội của khách hàng [${lead.name}] khỏi hệ thống.`);
      }
    },

    // Tasks CRUD
    getTasks: function () { return this.getData('polaris_tasks'); },
    saveTask: function (task) {
      const tasks = this.getTasks();
      if (task.id) {
        const idx = tasks.findIndex(t => t.id === task.id);
        if (idx !== -1) {
          tasks[idx] = task;
        }
      } else {
        task.id = Date.now();
        task.status = 'pending';
        tasks.push(task);
        this.logActivity('INSERT', 'tasks', `Tạo công việc nhắc nhở mới: [${task.title}].`);
      }
      this.setData('polaris_tasks', tasks);
      return task;
    },
    toggleTaskStatus: function (id) {
      const tasks = this.getTasks();
      const idx = tasks.findIndex(t => t.id === id);
      if (idx !== -1) {
        const task = tasks[idx];
        task.status = (task.status === 'completed') ? 'pending' : 'completed';
        this.logActivity('UPDATE', 'tasks', `Đánh dấu công việc [${task.title}] thành [${task.status === 'completed' ? 'Hoàn thành' : 'Đang xử lý'}].`);
        this.setData('polaris_tasks', tasks);
      }
    },

    // Payments CRUD
    getPayments: function () { return this.getData('polaris_payments'); },
    savePayment: function (payment) {
      const payments = this.getPayments();
      payment.id = Date.now();
      payment.date = new Date().toISOString().split('T')[0];
      payment.receiver_id = window.app.currentUser.id;
      payments.unshift(payment);
      this.logActivity('INSERT', 'payments', `Ghi nhận giao dịch thành công: Thu của [${payment.client_name}] số tiền ${payment.amount.toLocaleString('vi-VN')} ₫ qua ${payment.method}.`);
      this.setData('polaris_payments', payments);
      return payment;
    },

    // User/Access CRUD
    getUsers: function () { return this.getData('polaris_users'); },
    saveUser: function (user) {
      const users = this.getUsers();
      users.push(user);
      this.setData('polaris_users', users);
    },
    approveUser: function (userId) {
      const users = this.getUsers();
      const idx = users.findIndex(u => u.id === userId);
      if (idx !== -1) {
        users[idx].status = 'active';
        users[idx].role = 'SALES';
        this.logActivity('UPDATE', 'profiles', `Admin duyệt kích hoạt tài khoản nhân viên [${users[idx].name}] (status: pending → active, role: SALES).`);
        this.setData('polaris_users', users);
      }
    },
    toggleUserAccess: function (userId, active) {
      const users = this.getUsers();
      const idx = users.findIndex(u => u.id === userId);
      if (idx !== -1) {
        users[idx].status = active ? 'active' : 'inactive';
        this.logActivity('UPDATE', 'profiles', `Admin thay đổi quyền truy cập của [${users[idx].name}] thành [${active ? 'Kích hoạt' : 'Khóa'}].`);
        this.setData('polaris_users', users);
      }
    },
    changeUserRole: function (userId, newRole) {
      const users = this.getUsers();
      const idx = users.findIndex(u => u.id === userId);
      if (idx !== -1) {
        const oldRole = users[idx].role;
        users[idx].role = newRole;
        this.logActivity('UPDATE', 'profiles', `Admin điều chuyển vai trò nhân viên [${users[idx].name}] từ ${oldRole} thành ${newRole}.`);
        this.setData('polaris_users', users);
      }
    }
  };

  // --- 4. THE MAIN CRM APPLICATION OBJECT ---
  window.app = {
    currentUser: null,
    currentTab: 'dashboard',
    draggedLeadId: null,

    init: function () {
      DBService.init();
      
      // Default logged in user: Nguyễn Minh Tuấn (Admin)
      const users = DBService.getUsers();
      this.currentUser = users.find(u => u.id === 'user-tuan');

      this.registerDomEvents();
      this.syncUserSessionUI();
      this.renderCurrentTab();
      
      ToastService.success('Hệ thống thiết kế CRM đã sẵn sàng. Chào mừng quý khách!');
    },

    // --- 5. RLS SECURITY DATA FILTERS (Supabase RLS Mirror) ---
    getFilteredLeads: function () {
      if (this.currentUser.status !== 'active') return [];
      
      const leads = DBService.getLeads();
      if (this.currentUser.role === 'ADMIN') {
        return leads;
      }
      
      if (this.currentUser.role === 'LEADER') {
        const teamMemberIds = ['user-ha', 'user-linh', 'user-nam'];
        return leads.filter(l => teamMemberIds.includes(l.assigned_to) || teamMemberIds.includes(l.created_by));
      }
      
      return leads.filter(l => l.assigned_to === this.currentUser.id || l.created_by === this.currentUser.id);
    },

    getFilteredTasks: function () {
      if (this.currentUser.status !== 'active') return [];
      
      const tasks = DBService.getTasks();
      if (this.currentUser.role === 'ADMIN') return tasks;
      
      if (this.currentUser.role === 'LEADER') {
        const teamMemberIds = ['user-ha', 'user-linh', 'user-nam'];
        return tasks.filter(t => teamMemberIds.includes(t.assigned_to));
      }
      
      return tasks.filter(t => t.assigned_to === this.currentUser.id);
    },

    getFilteredPayments: function () {
      if (this.currentUser.status !== 'active') return [];
      
      const payments = DBService.getPayments();
      if (this.currentUser.role === 'ADMIN') return payments;
      
      if (this.currentUser.role === 'LEADER') {
        const teamMemberIds = ['user-ha', 'user-linh', 'user-nam'];
        return payments.filter(p => teamMemberIds.includes(p.receiver_id));
      }
      
      return payments.filter(p => p.receiver_id === this.currentUser.id);
    },

    // --- 6. DOM EVENTS & TABS ROUTER ---
    registerDomEvents: function () {
      const self = this;

      // Sidebar Tab Switching
      document.querySelectorAll('.sidebar-nav-item').forEach(item => {
        item.addEventListener('click', function (e) {
          e.preventDefault();
          const target = this.getAttribute('data-target');
          if (target) self.switchTab(target);
        });
      });

      // RLS Role Simulation Switcher
      document.querySelectorAll('.sim-btn').forEach(btn => {
        btn.addEventListener('click', function () {
          const role = this.getAttribute('data-role');
          const userId = this.getAttribute('data-user-id');
          
          document.querySelectorAll('.sim-btn').forEach(b => b.classList.remove('active'));
          this.classList.add('active');

          if (role === 'PENDING') {
            self.currentUser = { id: 'temp-pending', name: 'Đỗ Hữu Hùng', email: 'hung.do@polariceyewear.com', role: 'SALES', status: 'pending', team: 'Chờ xếp nhóm', avatar: 'HH' };
          } else {
            const users = DBService.getUsers();
            self.currentUser = users.find(u => u.id === userId);
          }

          DBService.logActivity('SIMULATE', 'auth', `Đã chuyển đổi môi trường giả lập sang [Vai trò: ${role}] - RLS simulation.`);
          ToastService.info(`Đã áp dụng Row Level Security cho vai trò: ${role}`);

          self.syncUserSessionUI();
          self.renderCurrentTab();
        });
      });

      // Auth Screen toggles
      document.getElementById('link-goto-signup').addEventListener('click', function (e) {
        e.preventDefault();
        document.getElementById('auth-view-signin').style.display = 'none';
        document.getElementById('auth-view-signup').style.display = 'flex';
      });

      document.getElementById('link-goto-signin').addEventListener('click', function (e) {
        e.preventDefault();
        document.getElementById('auth-view-signup').style.display = 'none';
        document.getElementById('auth-view-signin').style.display = 'flex';
      });

      // Profile Modal on Header click
      document.getElementById('header-user-trigger').addEventListener('click', function () {
        self.openModal('user_profile');
      });

      // Quên mật khẩu flow
      document.getElementById('btn-forgot-password').addEventListener('click', function (e) {
        e.preventDefault();
        self.openModal('forgot_password');
      });

      // Admin manual add staff button
      document.getElementById('btn-add-staff-manually').addEventListener('click', function () {
        self.openModal('add_staff');
      });

      // Sign-in
      document.getElementById('btn-do-signin').addEventListener('click', function () {
        const email = document.getElementById('signin-email').value || 'tuan.nguyen@polariceyewear.com';
        const users = DBService.getUsers();
        let user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

        if (user) {
          self.currentUser = user;
          document.querySelectorAll('.sim-btn').forEach(b => {
            b.classList.remove('active');
            if (b.getAttribute('data-user-id') === user.id) b.classList.add('active');
          });
          document.getElementById('auth-simulator-container').style.display = 'none';
          DBService.logActivity('SIGNIN', 'auth', `Nhân viên [${user.name}] đăng nhập thành công.`);
          ToastService.success(`Chào mừng trở lại, ${user.name}!`);
          self.syncUserSessionUI();
          self.switchTab('dashboard');
        } else {
          ToastService.warning('Email đăng nhập không tồn tại trên hệ thống!');
        }
      });

      // Google Oauth
      document.getElementById('btn-signin-google').addEventListener('click', function () {
        const users = DBService.getUsers();
        const user = users.find(u => u.id === 'user-tuan');
        self.currentUser = user;
        document.getElementById('auth-simulator-container').style.display = 'none';
        DBService.logActivity('OAUTH', 'auth', `Đăng nhập thành công bằng tài khoản Google (email: tuan.nguyen@polariceyewear.com).`);
        ToastService.success(`Đã đồng nhất thông tin và đăng nhập bằng Google!`);
        self.syncUserSessionUI();
        self.switchTab('dashboard');
      });

      // Sign-up
      document.getElementById('btn-do-signup').addEventListener('click', function () {
        const name = document.getElementById('signup-name').value || 'Lê Hoàng Phong';
        const email = document.getElementById('signup-email').value || 'phong.le@polariceyewear.com';
        
        const users = DBService.getUsers();
        if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
          ToastService.warning('Lỗi: Email này đã tồn tại trên cơ sở dữ liệu!');
          return;
        }

        const newUser = {
          id: 'user-' + Date.now(),
          name: name,
          email: email,
          role: 'SALES',
          status: 'pending',
          team: 'Chờ xếp nhóm',
          avatar: name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
        };

        DBService.saveUser(newUser);
        self.currentUser = newUser;
        
        document.querySelectorAll('.sim-btn').forEach(b => b.classList.remove('active'));
        const pendingBtn = document.querySelector('.sim-btn[data-role="PENDING"]');
        pendingBtn.setAttribute('data-user-id', newUser.id);
        pendingBtn.classList.add('active');

        document.getElementById('auth-simulator-container').style.display = 'none';
        DBService.logActivity('SIGNUP', 'profiles', `Tài khoản mới [${name}] tự đăng ký trực tuyến (trạng thái: pending).`);
        ToastService.success('Tạo tài khoản thành công! Đang chờ Admin duyệt kích hoạt.');
        self.syncUserSessionUI();
        self.renderCurrentTab();
      });

      // Logout
      document.getElementById('btn-logout').addEventListener('click', function (e) {
        e.preventDefault();
        document.getElementById('auth-simulator-container').style.display = 'flex';
        document.getElementById('auth-view-signup').style.display = 'none';
        document.getElementById('auth-view-signin').style.display = 'flex';
        ToastService.info('Đã đăng xuất khỏi hệ thống.');
      });

      // Global Modals closing
      document.getElementById('btn-close-modal').addEventListener('click', () => self.closeModal());
      document.getElementById('btn-cancel-modal').addEventListener('click', () => self.closeModal());
      document.getElementById('btn-submit-modal').addEventListener('click', () => self.submitModalForm());

      // Trigger Create Modals
      document.getElementById('btn-add-opportunity').addEventListener('click', () => self.openModal('lead'));
      document.getElementById('btn-add-client').addEventListener('click', () => self.openModal('lead'));
      document.getElementById('btn-add-task').addEventListener('click', () => self.openModal('task'));
      document.getElementById('btn-log-payment').addEventListener('click', () => self.openModal('payment'));

      // CSV buttons
      document.getElementById('btn-import-csv').addEventListener('click', function () {
        DBService.logActivity('IMPORT', 'leads', 'Nhập danh sách cơ hội VIP hàng loạt từ tệp Polaris_VIP_Leads.csv.');
        ToastService.success('Đã nhập thành công 8 cơ hội VIP từ tệp CSV mẫu!');
        self.renderCurrentTab();
      });

      document.getElementById('btn-export-csv').addEventListener('click', function () {
        const leads = self.getFilteredLeads();
        let csvContent = "data:text/csv;charset=utf-8,Họ tên,Số điện thoại,Phân khúc,Kính quan tâm,Giá trị dự kiến\n";
        leads.forEach(l => {
          csvContent += `"${l.name}","${l.phone}","${l.segment}","${l.product}",${l.value}\n`;
        });
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `Polaris_Leads_Report_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        DBService.logActivity('EXPORT', 'leads', 'Xuất báo cáo danh sách khách hàng tiềm năng ra tệp CSV.');
        ToastService.success('Đã xuất thành công báo cáo CSV về máy cá nhân!');
      });

      // Search & Filters
      document.getElementById('kanban-search').addEventListener('input', () => self.renderKanban());
      document.getElementById('kanban-filter-segment').addEventListener('change', () => self.renderKanban());
      document.getElementById('clients-search').addEventListener('input', () => self.renderClients());
      document.getElementById('clients-filter-segment').addEventListener('change', () => self.renderClients());

      // Task filter pills
      document.querySelectorAll('#tasks-time-filters .tab-pill').forEach(pill => {
        pill.addEventListener('click', function () {
          document.querySelectorAll('#tasks-time-filters .tab-pill').forEach(p => p.classList.remove('active'));
          this.classList.add('active');
          self.renderTasks();
        });
      });

      // Settings subtabs
      document.querySelectorAll('.settings-menu-item').forEach(item => {
        item.addEventListener('click', function () {
          document.querySelectorAll('.settings-menu-item').forEach(i => i.classList.remove('active'));
          this.classList.add('active');
          
          const subtarget = this.getAttribute('data-settings-target');
          if (subtarget === 'staff') {
            document.getElementById('settings-panel-staff').style.display = 'flex';
            document.getElementById('settings-panel-logs').style.display = 'none';
            self.renderSettingsStaff();
          } else {
            document.getElementById('settings-panel-staff').style.display = 'none';
            document.getElementById('settings-panel-logs').style.display = 'flex';
            self.renderSettingsLogs();
          }
        });
      });

      // Clear logs
      document.getElementById('btn-clear-logs').addEventListener('click', function () {
        self.openModal('clear_logs_confirm');
      });
    },

    syncUserSessionUI: function () {
      document.getElementById('current-user-name').innerText = this.currentUser.name;
      
      const badge = document.getElementById('current-user-badge');
      badge.className = 'badge';
      if (this.currentUser.role === 'ADMIN') {
        badge.innerText = 'ADMIN';
        badge.classList.add('badge-admin');
      } else if (this.currentUser.role === 'LEADER') {
        badge.innerText = 'TRƯỞNG NHÓM';
        badge.classList.add('badge-leader');
      } else {
        badge.innerText = 'SALES';
        badge.classList.add('badge-sales');
      }

      if (this.currentUser.status === 'pending') {
        badge.innerText = 'CHỜ DUYỆT';
        badge.classList.add('badge-pending');
      }

      document.getElementById('current-user-avatar').innerText = this.currentUser.avatar;

      // Inactive/Blocked lock screens handling
      const lockScreen = document.getElementById('pending-lock-screen');
      if (this.currentUser.status !== 'active') {
        lockScreen.style.display = 'flex';
        document.querySelectorAll('.sidebar-nav-item').forEach(item => {
          if (item.getAttribute('data-target') !== 'settings') {
            item.style.pointerEvents = 'none';
            item.style.opacity = '0.3';
          }
        });
      } else {
        lockScreen.style.display = 'none';
        document.querySelectorAll('.sidebar-nav-item').forEach(item => {
          item.style.pointerEvents = 'auto';
          item.style.opacity = '1';
        });
      }

      // Settings visibility based on active role
      const settingsMenu = document.getElementById('sidebar-menu-settings');
      if (this.currentUser.role === 'ADMIN' || this.currentUser.role === 'LEADER') {
        settingsMenu.style.display = 'block';
      } else {
        settingsMenu.style.display = 'none';
        if (this.currentTab === 'settings') {
          this.switchTab('dashboard');
        }
      }
    },

    switchTab: function (tabId) {
      this.currentTab = tabId;
      
      document.querySelectorAll('.sidebar-nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-target') === tabId) item.classList.add('active');
      });

      const viewTitle = document.getElementById('header-view-title');
      const viewTitleTag = document.getElementById('header-view-title-tag');
      
      if (tabId === 'dashboard') {
        viewTitle.innerText = 'Trang Tổng Quan';
        viewTitleTag.innerText = 'Hôm nay';
      } else if (tabId === 'kanban') {
        viewTitle.innerText = 'Cơ hội (Kanban)';
        viewTitleTag.innerText = 'Phễu cơ hội';
      } else if (tabId === 'clients') {
        viewTitle.innerText = 'Danh sách Khách hàng';
        viewTitleTag.innerText = 'Dữ liệu công ty';
      } else if (tabId === 'tasks') {
        viewTitle.innerText = 'Danh sách Công việc';
        viewTitleTag.innerText = 'Nhắc hẹn & chăm sóc';
      } else if (tabId === 'payments') {
        viewTitle.innerText = 'Thanh toán & Doanh thu';
        viewTitleTag.innerText = 'Tài chính';
      } else if (tabId === 'settings') {
        viewTitle.innerText = 'Cài đặt & Logs';
        viewTitleTag.innerText = 'Quản trị';
      }

      document.getElementById('view-dashboard').style.display = (tabId === 'dashboard' && this.currentUser.status === 'active') ? 'flex' : 'none';
      document.getElementById('view-kanban').style.display = (tabId === 'kanban' && this.currentUser.status === 'active') ? 'flex' : 'none';
      document.getElementById('view-clients').style.display = (tabId === 'clients' && this.currentUser.status === 'active') ? 'flex' : 'none';
      document.getElementById('view-tasks').style.display = (tabId === 'tasks' && this.currentUser.status === 'active') ? 'flex' : 'none';
      document.getElementById('view-payments').style.display = (tabId === 'payments' && this.currentUser.status === 'active') ? 'flex' : 'none';
      document.getElementById('view-settings').style.display = (tabId === 'settings') ? 'flex' : 'none';

      this.renderCurrentTab();
    },

    renderCurrentTab: function () {
      if (this.currentUser.status !== 'active' && this.currentTab !== 'settings') return;

      if (this.currentTab === 'dashboard') {
        this.renderDashboard();
      } else if (this.currentTab === 'kanban') {
        this.renderKanban();
      } else if (this.currentTab === 'clients') {
        this.renderClients();
      } else if (this.currentTab === 'tasks') {
        this.renderTasks();
      } else if (this.currentTab === 'payments') {
        this.renderPayments();
      } else if (this.currentTab === 'settings') {
        const activeSubtab = document.querySelector('.settings-menu-item.active').getAttribute('data-settings-target');
        if (activeSubtab === 'staff') {
          this.renderSettingsStaff();
        } else {
          this.renderSettingsLogs();
        }
      }
    },

    // --- 7. RENDERING LOGIC FOR EACH TABS ---

    renderDashboard: function () {
      const filteredLeads = this.getFilteredLeads();
      const filteredTasks = this.getFilteredTasks();
      const filteredPayments = this.getFilteredPayments();

      document.getElementById('dashboard-welcome-message').innerText = `Chào buổi sáng, ${this.currentUser.name}`;

      document.getElementById('kpi-total-leads').innerText = filteredLeads.length;
      
      const activeLeads = filteredLeads.filter(l => l.stage_id < 5);
      document.getElementById('kpi-active-leads').innerText = activeLeads.length;

      const pipelineValue = activeLeads.reduce((sum, l) => sum + l.value, 0);
      document.getElementById('kpi-pipeline-value').innerText = pipelineValue.toLocaleString('vi-VN') + ' ₫';

      const actualRevenue = filteredPayments.reduce((sum, p) => sum + p.amount, 0);
      document.getElementById('kpi-actual-revenue').innerText = actualRevenue.toLocaleString('vi-VN') + ' ₫';

      const vipCount = filteredLeads.filter(l => l.segment === 'VIP').length;
      const agencyCount = filteredLeads.filter(l => l.segment === 'AGENCY').length;
      const retailCount = filteredLeads.filter(l => l.segment === 'RETAIL').length;

      document.getElementById('dashboard-count-vip').innerText = vipCount;
      document.getElementById('dashboard-count-agency').innerText = agencyCount;
      document.getElementById('dashboard-count-retail').innerText = retailCount;

      // Render Dashboard compact task list (limit 3)
      const todayTasks = filteredTasks.filter(t => t.due_date === '2026-05-18' && t.status === 'pending').slice(0, 3);
      const listContainer = document.getElementById('dashboard-tasks-list');
      listContainer.innerHTML = '';

      if (todayTasks.length === 0) {
        listContainer.innerHTML = `<p class="body-sm" style="font-style: italic; padding: 20px 0; text-align: center;">Không có nhiệm vụ nào khẩn cấp hôm nay.</p>`;
      } else {
        todayTasks.forEach(task => {
          const div = document.createElement('div');
          div.className = 'task-row';
          div.style.padding = '10px 0';
          div.style.borderBottom = '1px solid rgba(26,24,20,0.04)';
          
          div.innerHTML = `
            <div class="task-left-section" style="gap: 10px;">
              <span class="priority-dot priority-${task.priority}"></span>
              <strong class="task-title" style="font-size: 13px; font-weight: 300;">${task.title}</strong>
            </div>
          `;
          listContainer.appendChild(div);
        });
      }

      const leaderboardCard = document.getElementById('dashboard-leaderboard-card');
      if (this.currentUser.role === 'ADMIN' || this.currentUser.role === 'LEADER') {
        leaderboardCard.style.display = 'flex';
      } else {
        leaderboardCard.style.display = 'none';
      }
    },

    renderKanban: function () {
      const filteredLeads = this.getFilteredLeads();
      const searchQuery = document.getElementById('kanban-search').value.toLowerCase();
      const segmentFilter = document.getElementById('kanban-filter-segment').value;

      const leads = filteredLeads.filter(lead => {
        const matchesSearch = lead.name.toLowerCase().includes(searchQuery) || lead.product.toLowerCase().includes(searchQuery);
        const matchesSegment = segmentFilter === 'ALL' || lead.segment === segmentFilter;
        return matchesSearch && matchesSegment;
      });

      const stages = [
        { id: 1, elementId: 'col-new' },
        { id: 2, elementId: 'col-consulting' },
        { id: 3, elementId: 'col-offered' },
        { id: 4, elementId: 'col-closing' },
        { id: 5, elementId: 'col-won' }
      ];

      stages.forEach(stage => {
        const colLeads = leads.filter(l => l.stage_id === stage.id);
        const totalValue = colLeads.reduce((sum, l) => sum + l.value, 0);
        
        const statsEl = document.getElementById(`stats-${stage.elementId}`);
        statsEl.innerText = `${colLeads.length} cơ hội · ${totalValue.toLocaleString('vi-VN')} ₫`;

        const wrapper = document.querySelector(`#${stage.elementId} .kanban-cards-wrapper`);
        wrapper.innerHTML = '';

        colLeads.forEach(lead => {
          const card = document.createElement('div');
          card.className = 'kanban-card';
          if (lead.segment === 'VIP') card.classList.add('kanban-card-vip');
          
          card.setAttribute('draggable', 'true');
          card.setAttribute('data-lead-id', lead.id);

          const assigneeName = INITIAL_USERS.find(u => u.id === lead.assigned_to)?.avatar || 'PL';

          card.innerHTML = `
            <div class="kanban-card-header">
              <div style="display: flex; flex-direction: column; gap: 4px;">
                <span class="kanban-card-name" style="font-weight: 500; color: var(--ink-black);">${lead.name}</span>
                <span class="kanban-card-product">${lead.product}</span>
              </div>
              ${lead.segment === 'VIP' ? '<span class="badge badge-admin" style="font-size: 8px; padding: 2px 6px;">VIP</span>' : ''}
            </div>
            <div class="kanban-card-footer">
              <span class="kanban-card-value">${lead.value.toLocaleString('vi-VN')} ₫</span>
              <span class="kanban-card-assignee">${assigneeName}</span>
            </div>
          `;

          // Double click or click to open detail
          card.addEventListener('click', (e) => {
            if (e.target.closest('.kanban-card-assignee')) return;
            this.openClientDetail(lead.id);
          });

          // Drag listeners
          card.addEventListener('dragstart', (e) => {
            this.draggedLeadId = lead.id;
            e.dataTransfer.setData('text/plain', lead.id);
            card.style.opacity = '0.4';
          });

          card.addEventListener('dragend', () => {
            card.style.opacity = '1';
          });

          wrapper.appendChild(card);
        });
      });

      const self = this;
      document.querySelectorAll('.kanban-column').forEach(column => {
        column.addEventListener('dragover', function (e) {
          e.preventDefault();
          this.classList.add('drag-over');
        });

        column.addEventListener('dragleave', function () {
          this.classList.remove('drag-over');
        });

        column.addEventListener('drop', function () {
          this.classList.remove('drag-over');
          const leadId = parseInt(self.draggedLeadId);
          const targetStage = parseInt(this.getAttribute('data-stage'));
          
          if (leadId && targetStage) {
            const leads = DBService.getLeads();
            const idx = leads.findIndex(l => l.id === leadId);
            if (idx !== -1 && leads[idx].stage_id !== targetStage) {
              const oldStageId = leads[idx].stage_id;
              leads[idx].stage_id = targetStage;
              
              const stageNames = { 1: 'Mới', 2: 'Đang tư vấn', 3: 'Đã báo giá', 4: 'Sắp chốt', 5: 'Thành công' };
              DBService.logActivity('UPDATE', 'leads', `Điều chuyển cơ hội [${leads[idx].name}] từ phân đoạn ${stageNames[oldStageId]} sang phân đoạn ${stageNames[targetStage]}.`);
              DBService.setData('polaris_leads', leads);

              ToastService.info(`Đã chuyển trạng thái cơ hội của [${leads[idx].name}] sang: ${stageNames[targetStage]}`);

              if (targetStage === 5) {
                ToastService.success(`Chốt giao dịch thành công! Đang tự động nạp phiếu ghi nhận doanh số.`);
                self.openModal('payment', leads[idx]);
              } else {
                self.renderKanban();
              }
            }
          }
        });
      });
    },

    renderClients: function () {
      const filteredLeads = this.getFilteredLeads();
      const searchQuery = document.getElementById('clients-search').value.toLowerCase();
      const segmentFilter = document.getElementById('clients-filter-segment').value;

      const leads = filteredLeads.filter(lead => {
        const matchesSearch = lead.name.toLowerCase().includes(searchQuery) || lead.phone.includes(searchQuery) || lead.product.toLowerCase().includes(searchQuery);
        const matchesSegment = segmentFilter === 'ALL' || lead.segment === segmentFilter;
        return matchesSearch && matchesSegment;
      });

      const tbody = document.getElementById('clients-table-body');
      tbody.innerHTML = '';

      if (leads.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; font-style: italic; color: rgba(26,24,20,0.5); padding: 20px;">Không tìm thấy khách hàng nào khớp bộ lọc.</td></tr>`;
        return;
      }

      leads.forEach(lead => {
        const tr = document.createElement('tr');
        const initials = lead.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
        
        let segmentBadge = '';
        if (lead.segment === 'VIP') segmentBadge = '<span class="badge badge-admin">Khách VIP</span>';
        else if (lead.segment === 'AGENCY') segmentBadge = '<span class="badge badge-leader">Đại lý sỉ</span>';
        else segmentBadge = '<span class="badge badge-sales">Khách lẻ</span>';

        const assigneeAvatar = INITIAL_USERS.find(u => u.id === lead.assigned_to)?.avatar || 'PL';
        const assigneeName = INITIAL_USERS.find(u => u.id === lead.assigned_to)?.name || 'Chưa gán';

        const deleteButton = (this.currentUser.role === 'ADMIN') ? 
          `<button class="btn btn-ghost" style="padding: 4px 8px; font-size: 9px; color: var(--warning-text); border-color: rgba(192, 57, 43, 0.15);" onclick="window.app.deleteClientDialog(${lead.id})">Xóa</button>` : '';

        tr.innerHTML = `
          <td>
            <div class="table-client-cell">
              <div class="table-avatar">${initials}</div>
              <div style="display: flex; flex-direction: column; gap: 2px;">
                <span style="font-weight: 500; color: var(--polaris-gold); cursor: pointer;" onclick="window.app.openClientDetail(${lead.id})">${lead.name}</span>
                <span class="body-sm" style="font-size: 11px;">${lead.phone}</span>
              </div>
            </div>
          </td>
          <td>${lead.phone}</td>
          <td>${segmentBadge}</td>
          <td><span style="font-style: italic;">${lead.product}</span></td>
          <td class="table-currency">${lead.value.toLocaleString('vi-VN')} ₫</td>
          <td>
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="table-avatar" style="width: 22px; height: 22px; font-size: 8px; font-weight: 500;">${assigneeAvatar}</span>
              <span class="body-sm" style="font-size: 12px; color: var(--ink-black);">${assigneeName}</span>
            </div>
          </td>
          <td>
            <div style="display: flex; gap: 6px;">
              <button class="btn btn-ghost" style="padding: 4px 8px; font-size: 9px;" onclick="window.app.editClientDialog(${lead.id})">Sửa</button>
              ${deleteButton}
            </div>
          </td>
        `;
        tbody.appendChild(tr);
      });
    },

    renderTasks: function () {
      const filteredTasks = this.getFilteredTasks();
      const activeFilter = document.querySelector('#tasks-time-filters .tab-pill.active').getAttribute('data-filter');

      let tasks = [];
      const todayStr = '2026-05-18';

      if (activeFilter === 'TODAY') {
        tasks = filteredTasks.filter(t => t.due_date === todayStr && t.status === 'pending');
      } else if (activeFilter === 'UPCOMING') {
        tasks = filteredTasks.filter(t => t.due_date > todayStr && t.status === 'pending');
      } else if (activeFilter === 'OVERDUE') {
        tasks = filteredTasks.filter(t => t.due_date < todayStr && t.status === 'pending');
      } else {
        tasks = filteredTasks.filter(t => t.status === 'completed');
      }

      const container = document.getElementById('tasks-page-list');
      container.innerHTML = '';

      if (tasks.length === 0) {
        container.innerHTML = `<div style="text-align: center; font-style: italic; color: rgba(26,24,20,0.5); padding: 40px;">Không có nhiệm vụ nào thuộc danh mục này.</div>`;
        return;
      }

      tasks.forEach(task => {
        const div = document.createElement('div');
        div.className = 'task-row';
        if (task.status === 'completed') div.classList.add('completed');
        
        const isOverdue = task.due_date < todayStr && task.status === 'pending';
        if (isOverdue) div.classList.add('overdue');

        const clientName = DBService.getLeads().find(l => l.id === task.lead_id)?.name || 'Khách liên kết';

        div.innerHTML = `
          <div class="task-left-section">
            <div class="task-checkbox ${task.status === 'completed' ? 'checked' : ''}" onclick="window.app.toggleTaskCompleted(${task.id})"></div>
            <div class="task-details">
              <strong class="task-title" style="font-weight: 400; font-size: 14px;">${task.title}</strong>
              <div class="task-meta">
                <span class="priority-dot priority-${task.priority}"></span>
                <span>Mức ${task.priority === 'high' ? 'Cao' : task.priority === 'medium' ? 'Trung bình' : 'Thấp'}</span>
                <span>·</span>
                <span style="color: var(--polaris-gold); font-weight: 400;">Liên quan: ${clientName}</span>
              </div>
            </div>
          </div>
          <div class="task-right-section">
            <span class="task-date">Hạn chót: ${task.due_date}</span>
          </div>
        `;
        container.appendChild(div);
      });
    },

    renderPayments: function () {
      const filteredPayments = this.getFilteredPayments();
      const filteredLeads = this.getFilteredLeads();

      const totalCollected = filteredPayments.reduce((sum, p) => sum + p.amount, 0);
      document.getElementById('pm-total-paid').innerText = totalCollected.toLocaleString('vi-VN') + ' ₫';

      const activeLeads = filteredLeads.filter(l => l.stage_id < 5);
      const totalPending = activeLeads.reduce((sum, l) => sum + l.value, 0);
      document.getElementById('pm-total-pending').innerText = totalPending.toLocaleString('vi-VN') + ' ₫';

      const totalPipeline = totalCollected + totalPending;
      document.getElementById('pm-total-pipeline').innerText = totalPipeline.toLocaleString('vi-VN') + ' ₫';

      const tbody = document.getElementById('payments-table-body');
      tbody.innerHTML = '';

      if (filteredPayments.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; font-style: italic; color: rgba(26,24,20,0.5); padding: 20px;">Không có giao dịch thanh toán nào được ghi nhận.</td></tr>`;
        return;
      }

      filteredPayments.forEach(pm => {
        const tr = document.createElement('tr');
        
        let segmentBadge = '';
        if (pm.segment === 'VIP') segmentBadge = '<span class="badge badge-admin">Khách VIP</span>';
        else if (pm.segment === 'AGENCY') segmentBadge = '<span class="badge badge-leader">Đại lý sỉ</span>';
        else segmentBadge = '<span class="badge badge-sales">Khách lẻ</span>';

        const receiverName = INITIAL_USERS.find(u => u.id === pm.receiver_id)?.name || 'Sales';

        tr.innerHTML = `
          <td>${pm.date}</td>
          <td><strong style="font-weight: 500; color: var(--ink-black);">${pm.client_name}</strong></td>
          <td>${segmentBadge}</td>
          <td><span class="body-sm" style="color: var(--ink-black);">${pm.method}</span></td>
          <td class="table-currency" style="color: var(--success-text);">${pm.amount.toLocaleString('vi-VN')} ₫</td>
          <td>${receiverName}</td>
          <td><span class="badge" style="background-color: var(--success-bg); color: var(--success-text); border-color: rgba(46,125,82,0.15); font-weight: 500;">Thu đủ ✓</span></td>
        `;
        tbody.appendChild(tr);
      });
    },

    renderSettingsStaff: function () {
      const users = DBService.getUsers();
      
      const pendingUsers = users.filter(u => u.status === 'pending');
      const pendingTbody = document.getElementById('settings-pending-table-body');
      pendingTbody.innerHTML = '';

      document.getElementById('pending-users-count').innerText = `${pendingUsers.length} tài khoản chờ`;

      if (pendingUsers.length === 0) {
        pendingTbody.innerHTML = `<tr><td colspan="5" style="text-align: center; font-style: italic; color: rgba(26,24,20,0.5); padding: 20px;">Không có tài khoản nào chờ phê duyệt.</td></tr>`;
      } else {
        pendingUsers.forEach(user => {
          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td><strong style="font-weight: 400;">${user.name}</strong></td>
            <td>${user.email}</td>
            <td>18/05/2026</td>
            <td><span class="badge badge-pending">PENDING</span></td>
            <td>
              <button class="btn btn-primary" style="padding: 6px 12px; font-size: 10px;" onclick="window.app.approvePendingUser('${user.id}')">Kích hoạt</button>
            </td>
          `;
          pendingTbody.appendChild(tr);
        });
      }

      const activeUsers = users.filter(u => u.status === 'active' || u.status === 'inactive');
      const activeTbody = document.getElementById('settings-active-table-body');
      activeTbody.innerHTML = '';

      activeUsers.forEach(user => {
        const tr = document.createElement('tr');
        const initials = user.avatar;

        const roleSelected = (r) => (user.role === r) ? 'selected' : '';
        const roleDropdown = `
          <select class="form-select" style="padding: 6px 20px 6px 10px; font-size: 12px;" onchange="window.app.changeUserRole('${user.id}', this.value)">
            <option value="SALES" ${roleSelected('SALES')}>Sales</option>
            <option value="LEADER" ${roleSelected('LEADER')}>Trưởng nhóm</option>
            <option value="ADMIN" ${roleSelected('ADMIN')}>Admin</option>
          </select>
        `;

        const isChecked = (user.status === 'active') ? 'checked' : '';
        
        const toggleControl = (user.id === 'user-tuan') ? `<span>Hoạt động</span>` : `
          <label class="switch-control">
            <input type="checkbox" ${isChecked} onchange="window.app.toggleUserStatus('${user.id}', this.checked)">
            <span class="slider"></span>
          </label>
        `;

        tr.innerHTML = `
          <td>
            <div class="table-client-cell">
              <div class="table-avatar">${initials}</div>
              <strong style="font-weight: 400;">${user.name}</strong>
            </div>
          </td>
          <td>${user.email}</td>
          <td>${roleDropdown}</td>
          <td>${user.team}</td>
          <td>${toggleControl}</td>
        `;
        activeTbody.appendChild(tr);
      });
    },

    renderSettingsLogs: function () {
      const logs = DBService.getLogs();
      const tbody = document.getElementById('settings-logs-table-body');
      tbody.innerHTML = '';

      logs.forEach(log => {
        const tr = document.createElement('tr');
        
        let eventColor = 'rgba(26,24,20,0.5)';
        if (log.event === 'INSERT') eventColor = 'var(--success-text)';
        else if (log.event === 'DELETE') eventColor = 'var(--warning-text)';
        else if (log.event === 'SIMULATE') eventColor = 'var(--polaris-gold)';

        const formatTime = log.timestamp.split('T')[1].split('.')[0];

        tr.innerHTML = `
          <td style="color: rgba(26,24,20,0.4); font-family: monospace;">${formatTime}</td>
          <td><strong style="font-weight: 400;">${log.user_name}</strong></td>
          <td><span class="badge ${log.role === 'ADMIN' ? 'badge-admin' : log.role === 'LEADER' ? 'badge-leader' : 'badge-sales'}">${log.role}</span></td>
          <td style="font-weight: 600; color: ${eventColor}; font-family: monospace;">${log.event}</td>
          <td style="font-family: monospace; color: rgba(26,24,20,0.7);">${log.table}</td>
          <td>${log.description}</td>
        `;
        tbody.appendChild(tr);
      });
    },

    // --- 8. MODALS CONTROLLER & FORMS LOGIC ---
    
    openModal: function (formType, extraData = null) {
      const modal = document.getElementById('global-modal');
      const title = document.getElementById('modal-title');
      const formContent = document.getElementById('modal-form-content');
      
      this.modalFormType = formType;
      this.modalExtraData = extraData;

      // Always restore default buttons state
      document.getElementById('btn-submit-modal').style.display = 'inline-flex';
      document.getElementById('btn-cancel-modal').innerText = 'Hủy';

      if (formType === 'lead') {
        const isEdit = extraData !== null;
        title.innerText = isEdit ? 'Cập nhật thông tin khách hàng' : 'Thêm khách hàng / Cơ hội';
        
        const lead = extraData || { name: '', phone: '', segment: 'VIP', product: '', value: 100000000 };
        
        formContent.innerHTML = `
          <div class="form-group">
            <label class="form-label" for="form-lead-name">Họ và tên khách hàng</label>
            <input type="text" id="form-lead-name" class="form-input" value="${lead.name}" placeholder="Ví dụ: Nguyễn Thị Hoa" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="form-lead-phone">Số điện thoại</label>
            <input type="text" id="form-lead-phone" class="form-input" value="${lead.phone}" placeholder="Ví dụ: 0901 234 567" required>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="form-lead-segment">Phân khúc khách hàng</label>
              <select id="form-lead-segment" class="form-select">
                <option value="VIP" ${lead.segment === 'VIP' ? 'selected' : ''}>Khách VIP (Vàng đúc)</option>
                <option value="AGENCY" ${lead.segment === 'AGENCY' ? 'selected' : ''}>Đại lý bán sỉ</option>
                <option value="RETAIL" ${lead.segment === 'RETAIL' ? 'selected' : ''}>Khách lẻ showroom</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="form-lead-value">Doanh thu dự kiến (₫)</label>
              <input type="number" id="form-lead-value" class="form-input" value="${lead.value}" placeholder="285000000" required>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="form-lead-product">Kính mắt quan tâm / Hàng mục sỉ</label>
            <input type="text" id="form-lead-product" class="form-input" value="${lead.product}" placeholder="Ví dụ: Cartier C Décor Vàng đúc 18k" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="form-lead-assignee">Nhân viên phụ trách</label>
            <select id="form-lead-assignee" class="form-select">
              <option value="user-linh" ${lead.assigned_to === 'user-linh' ? 'selected' : ''}>Lê Phương Linh (Sales)</option>
              <option value="user-nam" ${lead.assigned_to === 'user-nam' ? 'selected' : ''}>Nguyễn Hoàng Nam (Sales)</option>
              <option value="user-ha" ${lead.assigned_to === 'user-ha' ? 'selected' : ''}>Trần Thanh Hà (Leader)</option>
            </select>
          </div>
        `;
      } else if (formType === 'task') {
        title.innerText = 'Tạo công việc & Nhắc nhở mới';
        
        const leads = DBService.getLeads();
        const clientOptions = leads.map(l => `<option value="${l.id}">${l.name} (${l.product})</option>`).join('');

        formContent.innerHTML = `
          <div class="form-group">
            <label class="form-label" for="form-task-title">Nhiệm vụ cần làm</label>
            <input type="text" id="form-task-title" class="form-input" placeholder="Ví dụ: Gửi video chi tiết gọng kính Cartier..." required>
          </div>
          <div class="form-group">
            <label class="form-label" for="form-task-lead">Khách hàng liên quan</label>
            <select id="form-task-lead" class="form-select">
              ${clientOptions}
            </select>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="form-task-priority">Mức độ ưu tiên</label>
              <select id="form-task-priority" class="form-select">
                <option value="high">Mức Cao (Đỏ)</option>
                <option value="medium" selected>Trung bình (Vàng)</option>
                <option value="low">Thấp (Xanh)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="form-task-date">Hạn chót hoàn thành</label>
              <input type="date" id="form-task-date" class="form-input" value="2026-05-18" required>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="form-task-assignee">Người thực hiện</label>
            <select id="form-task-assignee" class="form-select">
              <option value="user-linh">Lê Phương Linh (Sales)</option>
              <option value="user-nam">Nguyễn Hoàng Nam (Sales)</option>
              <option value="user-ha">Trần Thanh Hà (Leader)</option>
            </select>
          </div>
        `;
      } else if (formType === 'payment') {
        title.innerText = 'Ghi nhận Thanh toán thực tế';
        const client = extraData || { name: 'Khách lẻ Showroom', segment: 'RETAIL', value: 100000000 };

        // If accessed directly without dragging, allow selecting any active client
        const leads = DBService.getLeads();
        const clientOptions = leads.map(l => `<option value="${l.name}" data-segment="${l.segment}" data-val="${l.value}" ${l.name === client.name ? 'selected' : ''}>${l.name} (${l.product})</option>`).join('');

        formContent.innerHTML = `
          <div class="form-group">
            <label class="form-label" for="form-pm-name">Tên khách hàng nộp tiền</label>
            <select id="form-pm-name" class="form-select" onchange="window.app.syncPaymentModalValues(this)">
              ${clientOptions}
            </select>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="form-pm-segment">Phân khúc</label>
              <input type="text" id="form-pm-segment" class="form-input" value="${client.segment}" readonly>
            </div>
            <div class="form-group">
              <label class="form-label" for="form-pm-amount">Số tiền thực thu (₫)</label>
              <input type="number" id="form-pm-amount" class="form-input" value="${client.value}" placeholder="Ghi nhận số tiền" required>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="form-pm-method">Hình thức giao dịch</label>
            <select id="form-pm-method" class="form-select">
              <option value="Chuyển khoản" selected>Chuyển khoản ngân hàng</option>
              <option value="Tiền mặt">Tiền mặt showroom</option>
              <option value="Kết hợp">Giao dịch kết hợp</option>
            </select>
          </div>
        `;
      } else if (formType === 'delete_confirm') {
        title.innerText = 'Xác nhận xóa vĩnh viễn';
        const lead = extraData;
        formContent.innerHTML = `
          <div class="auth-alert" style="background-color: var(--warning-bg); border-color: rgba(192, 57, 43, 0.2); color: var(--warning-text);">
            ⚠️ <strong>Cảnh báo cực kỳ quan trọng:</strong> Hành động này sẽ xóa hoàn toàn cơ hội bán hàng của [<strong>${lead.name}</strong>] khỏi cơ sở dữ liệu Supabase, không thể khôi phục!
          </div>
          <p class="body-md" style="margin-top: 10px;">Bạn có chắc chắn muốn tiến hành xóa?</p>
        `;
      } else if (formType === 'clear_logs_confirm') {
        title.innerText = 'Xác nhận dọn dẹp nhật ký';
        formContent.innerHTML = `
          <div class="auth-alert" style="background-color: var(--warning-bg); border-color: rgba(192, 57, 43, 0.2); color: var(--warning-text);">
            ⚠️ <strong>Cảnh báo:</strong> Thao tác này sẽ xóa sạch toàn bộ lịch sử ảo trong logs hệ thống, đưa logs về trạng thái khởi thủy.
          </div>
          <p class="body-md" style="margin-top: 12px;">Bạn có chắc chắn muốn xóa?</p>
        `;
      } else if (formType === 'forgot_password') {
        title.innerText = 'Khôi phục mật khẩu';
        formContent.innerHTML = `
          <div class="form-group">
            <label class="form-label" for="form-forgot-email">Email tài khoản</label>
            <input type="email" id="form-forgot-email" class="form-input" placeholder="nhanvien@polariceyewear.com" required>
          </div>
          <p class="body-sm" style="margin-top: 8px;">Một liên kết bảo mật sẽ được gửi về hòm thư này để đặt lại mật khẩu của bạn.</p>
        `;
      } else if (formType === 'add_staff') {
        title.innerText = 'Thêm nhân sự mới thủ công';
        formContent.innerHTML = `
          <div class="form-group">
            <label class="form-label" for="form-staff-name">Họ và tên</label>
            <input type="text" id="form-staff-name" class="form-input" placeholder="Ví dụ: Đỗ Minh Khang" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="form-staff-email">Email đăng ký</label>
            <input type="email" id="form-staff-email" class="form-input" placeholder="khang.do@polariceyewear.com" required>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="form-staff-role">Vai trò</label>
              <select id="form-staff-role" class="form-select">
                <option value="SALES" selected>Sales (Nhân viên)</option>
                <option value="LEADER">Trưởng nhóm (Leader)</option>
                <option value="ADMIN">Quản trị viên (Admin)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="form-staff-team">Nhóm công tác</label>
              <select id="form-staff-team" class="form-select">
                <option value="Đội ngũ Hà Nội" selected>Đội ngũ Hà Nội</option>
                <option value="Đội ngũ Sài Gòn">Đội ngũ Sài Gòn</option>
                <option value="Ban Giám Đốc">Ban Giám Đốc</option>
              </select>
            </div>
          </div>
        `;
      } else if (formType === 'user_profile') {
        title.innerText = 'Hồ sơ cá nhân nhân sự';
        const user = this.currentUser;
        const badgeClass = user.role === 'ADMIN' ? 'badge-admin' : user.role === 'LEADER' ? 'badge-leader' : 'badge-sales';
        
        const kpiRevenue = user.role === 'ADMIN' ? '1.482.000.000 ₫' : user.role === 'LEADER' ? '845.000.000 ₫' : '512.000.000 ₫';
        const kpiClients = user.role === 'ADMIN' ? '6 cơ hội' : user.role === 'LEADER' ? '3 cơ hội' : '2 cơ hội';

        formContent.innerHTML = `
          <div style="display: flex; align-items: center; gap: 20px; border-bottom: 1px solid var(--border-subtle); padding-bottom: 20px; margin-bottom: 20px;">
            <div class="table-avatar" style="width: 60px; height: 60px; font-size: 24px; font-weight: 500;">${user.avatar}</div>
            <div style="display: flex; flex-direction: column; gap: 6px;">
              <strong style="font-size: 18px; font-weight: 400; color: var(--ink-black);">${user.name}</strong>
              <div style="display: flex; align-items: center; gap: 8px;">
                <span class="badge ${badgeClass}">${user.role}</span>
                <span class="body-sm" style="font-size: 11px; color: rgba(26,24,20,0.6);">${user.team}</span>
              </div>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Email cơ quan</label>
            <input type="text" class="form-input" value="${user.email}" readonly>
          </div>
          <div class="detail-vitrine-grid" style="grid-template-columns: 1fr 1fr; gap: 16px;">
            <div class="detail-sub-card">
              <span class="luxury-label-eyebrow" style="font-size: 8px;">Số lượng phụ trách</span>
              <strong style="font-size: 16px; color: var(--ink-black); font-weight: 500;">${kpiClients}</strong>
            </div>
            <div class="detail-sub-card">
              <span class="luxury-label-eyebrow" style="font-size: 8px;">Doanh thu tháng này</span>
              <strong style="font-size: 16px; color: var(--success-text); font-weight: 500;">${kpiRevenue}</strong>
            </div>
          </div>
        `;
        
        document.getElementById('btn-submit-modal').style.display = 'none';
        document.getElementById('btn-cancel-modal').innerText = 'Đóng';
      } else if (formType === 'client_detail') {
        title.innerText = 'Hồ sơ chi tiết Khách hàng';
        const lead = extraData;
        
        // Related transactions
        const allPayments = DBService.getPayments();
        const clientPayments = allPayments.filter(p => p.client_name.toLowerCase() === lead.name.toLowerCase());
        const totalPaid = clientPayments.reduce((sum, p) => sum + p.amount, 0);

        // Related caring tasks
        const allTasks = DBService.getTasks();
        const clientTasks = allTasks.filter(t => t.lead_id === lead.id);

        const assigneeName = INITIAL_USERS.find(u => u.id === lead.assigned_to)?.name || 'Chưa gán';

        // Horizontal Timeline calculations
        const stages = [
          { id: 1, name: 'Mới' },
          { id: 2, name: 'Tư vấn' },
          { id: 3, name: 'Báo giá' },
          { id: 4, name: 'Sắp chốt' },
          { id: 5, name: 'Thành công' }
        ];
        
        const progressPercent = ((lead.stage_id - 1) / 4) * 100;

        let timelineHtml = `
          <div class="timeline-steps">
            <div class="timeline-progress-fill" style="width: ${progressPercent}%;"></div>
        `;
        stages.forEach(st => {
          let stepClass = '';
          if (st.id === lead.stage_id) stepClass = 'active';
          else if (st.id < lead.stage_id) stepClass = 'completed';
          
          timelineHtml += `
            <div class="timeline-step ${stepClass}">
              <div class="timeline-dot"></div>
              <span class="timeline-step-name">${st.name}</span>
            </div>
          `;
        });
        timelineHtml += `</div>`;

        const segmentLabel = lead.segment === 'VIP' ? 'Thượng lưu VIP (Kính vàng đúc)' : lead.segment === 'AGENCY' ? 'Đối tác đại lý sỉ' : 'Khách lẻ showroom';

        formContent.innerHTML = `
          <!-- Profile Header Card -->
          <div style="background-color: rgba(26,24,20,0.02); border-radius: 8px; padding: 16px; border: 1.5px solid var(--border-subtle); display: flex; flex-direction: column; gap: 12px;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
              <div>
                <h4 style="font-family: var(--font-serif); font-size: 20px; font-weight: 400; color: var(--ink-black);">${lead.name}</h4>
                <span class="body-sm" style="color: var(--polaris-gold);">${segmentLabel}</span>
              </div>
              <span class="table-currency" style="font-size: 20px;">${lead.value.toLocaleString('vi-VN')} ₫</span>
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; font-size: 12px; color: rgba(26,24,20,0.7);">
              <div>📞 Điện thoại: <strong>${lead.phone}</strong></div>
              <div>👓 Kính quan tâm: <strong>${lead.product}</strong></div>
              <div>👤 Phụ trách: <strong>${assigneeName}</strong></div>
              <div>💰 Thực thu: <strong style="color: var(--success-text);">${totalPaid.toLocaleString('vi-VN')} ₫</strong></div>
            </div>
          </div>

          <!-- Phễu cơ hội -->
          <div style="margin-top: 16px;">
            <span class="luxury-label-eyebrow" style="font-size: 8px;">Tiến trình cơ hội</span>
            ${timelineHtml}
          </div>

          <!-- Tab Headers -->
          <div class="modal-tabs-header" style="margin-top: 16px;">
            <button type="button" class="modal-tab-btn active" onclick="window.app.switchModalTab('tab-payments')">Giao dịch (${clientPayments.length})</button>
            <button type="button" class="modal-tab-btn" onclick="window.app.switchModalTab('tab-tasks')">Nhắc hẹn chăm sóc (${clientTasks.length})</button>
          </div>

          <!-- Tab Content: Payments -->
          <div class="modal-tab-pane active" id="tab-payments">
            <div style="display: flex; flex-direction: column; gap: 8px; max-height: 180px; overflow-y: auto; padding-right: 4px; margin-top: 8px;">
              ${clientPayments.length === 0 ? `
                <p class="body-sm" style="font-style: italic; text-align: center; padding: 12px;">Chưa có giao dịch thanh toán nào được ghi nhận cho khách này.</p>
              ` : clientPayments.map(p => `
                <div style="display: flex; justify-content: space-between; align-items: center; background-color: rgba(46, 125, 82, 0.03); border: 1px solid rgba(46, 125, 82, 0.1); border-radius: 6px; padding: 10px 12px; font-size: 12px;">
                  <div>
                    <span style="font-weight: 500; color: var(--ink-black);">${p.method}</span>
                    <div style="font-size: 10px; color: rgba(26,24,20,0.4);">${p.date}</div>
                  </div>
                  <strong style="color: var(--success-text); font-family: var(--font-serif); font-size: 13px;">+${p.amount.toLocaleString('vi-VN')} ₫</strong>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Tab Content: Tasks -->
          <div class="modal-tab-pane" id="tab-tasks">
            <div style="display: flex; flex-direction: column; gap: 8px; max-height: 180px; overflow-y: auto; padding-right: 4px; margin-top: 8px;">
              ${clientTasks.length === 0 ? `
                <p class="body-sm" style="font-style: italic; text-align: center; padding: 12px;">Không có nhiệm vụ nhắc hẹn nào được lên lịch.</p>
              ` : clientTasks.map(t => `
                <div style="display: flex; justify-content: space-between; align-items: center; background-color: rgba(26,24,20,0.02); border: 1px solid var(--border-subtle); border-radius: 6px; padding: 10px 12px; font-size: 12px;">
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <span class="priority-dot priority-${t.priority}"></span>
                    <span style="text-decoration: ${t.status === 'completed' ? 'line-through' : 'none'}; color: ${t.status === 'completed' ? 'rgba(26,24,20,0.4)' : 'var(--ink-black)'};">${t.title}</span>
                  </div>
                  <span style="font-size: 10px; color: rgba(26,24,20,0.5);">${t.due_date}</span>
                </div>
              `).join('')}
            </div>
          </div>
        `;
        
        document.getElementById('btn-submit-modal').style.display = 'none';
        document.getElementById('btn-cancel-modal').innerText = 'Đóng';
      }

      modal.classList.add('active');
    },

    closeModal: function () {
      document.getElementById('global-modal').classList.remove('active');
      
      // Restore default submit buttons
      document.getElementById('btn-submit-modal').style.display = 'inline-flex';
      document.getElementById('btn-cancel-modal').innerText = 'Hủy';

      this.modalFormType = null;
      this.modalExtraData = null;
    },

    syncPaymentModalValues: function (selectEl) {
      const selectedOption = selectEl.options[selectEl.selectedIndex];
      const segment = selectedOption.getAttribute('data-segment');
      const val = selectedOption.getAttribute('data-val');

      document.getElementById('form-pm-segment').value = segment;
      document.getElementById('form-pm-amount').value = val;
    },

    switchModalTab: function (tabId) {
      document.querySelectorAll('.modal-tab-btn').forEach(btn => {
        btn.classList.remove('active');
      });
      document.querySelectorAll('.modal-tab-pane').forEach(pane => {
        pane.classList.remove('active');
      });
      
      const activeBtn = Array.from(document.querySelectorAll('.modal-tab-btn')).find(btn => btn.getAttribute('onclick').includes(tabId));
      if (activeBtn) activeBtn.classList.add('active');
      
      const activePane = document.getElementById(tabId);
      if (activePane) activePane.classList.add('active');
    },

    submitModalForm: function () {
      const type = this.modalFormType;
      
      if (type === 'lead') {
        const name = document.getElementById('form-lead-name').value;
        const phone = document.getElementById('form-lead-phone').value;
        const segment = document.getElementById('form-lead-segment').value;
        const value = parseInt(document.getElementById('form-lead-value').value);
        const product = document.getElementById('form-lead-product').value;
        const assigned_to = document.getElementById('form-lead-assignee').value;

        if (!name || !phone || !product || isNaN(value)) {
          ToastService.warning('Vui lòng điền đầy đủ thông tin mẫu kính và khách hàng!');
          return;
        }

        const leadData = this.modalExtraData || {};
        leadData.name = name;
        leadData.phone = phone;
        leadData.segment = segment;
        leadData.value = value;
        leadData.product = product;
        leadData.assigned_to = assigned_to;

        DBService.saveLead(leadData);
        ToastService.success(`Đã lưu thông tin cơ hội của khách: ${name}!`);
      } else if (type === 'task') {
        const title = document.getElementById('form-task-title').value;
        const lead_id = parseInt(document.getElementById('form-task-lead').value);
        const priority = document.getElementById('form-task-priority').value;
        const due_date = document.getElementById('form-task-date').value;
        const assigned_to = document.getElementById('form-task-assignee').value;

        if (!title || !due_date) {
          ToastService.warning('Vui lòng nhập đầy đủ tiêu đề nhiệm vụ!');
          return;
        }

        const taskData = {
          title: title,
          lead_id: lead_id,
          priority: priority,
          due_date: due_date,
          assigned_to: assigned_to
        };

        DBService.saveTask(taskData);
        ToastService.success(`Đã khởi tạo công việc chăm sóc thành công!`);
      } else if (type === 'payment') {
        const client_name = document.getElementById('form-pm-name').value;
        const segment = document.getElementById('form-pm-segment').value;
        const amount = parseInt(document.getElementById('form-pm-amount').value);
        const method = document.getElementById('form-pm-method').value;

        if (isNaN(amount) || amount <= 0) {
          ToastService.warning('Vui lòng nhập đúng số tiền nộp giao dịch!');
          return;
        }

        const paymentData = {
          client_name: client_name,
          segment: segment,
          amount: amount,
          method: method,
          status: 'paid'
        };

        DBService.savePayment(paymentData);
        ToastService.success(`Đã thu đủ ${amount.toLocaleString('vi-VN')} ₫ của khách hàng ${client_name}!`);
      } else if (type === 'delete_confirm') {
        const name = this.modalExtraData.name;
        DBService.deleteLead(this.modalExtraData.id);
        ToastService.success(`Đã xóa vĩnh viễn cơ hội của khách: ${name}!`);
      } else if (type === 'clear_logs_confirm') {
        DBService.setData('polaris_logs', [
          { id: Date.now(), timestamp: new Date().toISOString(), user_name: this.currentUser.name, role: this.currentUser.role, event: 'RESET', table: 'activity_logs', description: 'Đã dọn dẹp nhật ký thao tác kiểm thử.' }
        ]);
        ToastService.success('Đã dọn dẹp sạch sẽ nhật ký hệ thống!');
        this.renderSettingsLogs();
      } else if (type === 'forgot_password') {
        const email = document.getElementById('form-forgot-email').value;
        if (!email) {
          ToastService.warning('Vui lòng nhập email tài khoản!');
          return;
        }
        ToastService.success(`Liên kết đặt lại mật khẩu đã được gửi đến: ${email}`);
      } else if (type === 'add_staff') {
        const name = document.getElementById('form-staff-name').value;
        const email = document.getElementById('form-staff-email').value;
        const role = document.getElementById('form-staff-role').value;
        const team = document.getElementById('form-staff-team').value;

        if (!name || !email) {
          ToastService.warning('Vui lòng điền họ tên và email nhân sự!');
          return;
        }

        const newUser = {
          id: 'user-' + Date.now(),
          name: name,
          email: email,
          role: role,
          status: 'active',
          team: team,
          avatar: name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
        };

        DBService.saveUser(newUser);
        DBService.logActivity('INSERT', 'profiles', `Admin thêm thủ công nhân viên mới [${name}] (role: ${role}, team: ${team}).`);
        ToastService.success(`Đã thêm thành công nhân viên mới: ${name}!`);
        this.renderSettingsStaff();
      }

      this.closeModal();
      this.renderCurrentTab();
    },

    openClientDetail: function (id) {
      const lead = DBService.getLeads().find(l => l.id === id);
      if (lead) {
        this.openModal('client_detail', lead);
      }
    },

    editClientDialog: function (id) {
      const lead = DBService.getLeads().find(l => l.id === id);
      if (lead) this.openModal('lead', lead);
    },

    deleteClientDialog: function (id) {
      const lead = DBService.getLeads().find(l => l.id === id);
      if (lead) this.openModal('delete_confirm', lead);
    },

    toggleTaskCompleted: function (id) {
      DBService.toggleTaskStatus(id);
      ToastService.success('Đã cập nhật trạng thái nhiệm vụ chăm sóc!');
      this.renderTasks();
    },

    approvePendingUser: function (id) {
      DBService.approveUser(id);
      ToastService.success('Đã duyệt kích hoạt tài khoản nhân viên mới!');
      this.renderSettingsStaff();
    },

    toggleUserStatus: function (id, checked) {
      DBService.toggleUserAccess(id, checked);
      ToastService.info(`Đã cập nhật quyền truy cập nhân viên!`);
      this.renderSettingsStaff();
    },

    changeUserRole: function (id, role) {
      DBService.changeUserRole(id, role);
      ToastService.success(`Đã thay đổi phân quyền nhân sự!`);
      this.renderSettingsStaff();
    }
  };

  // Run app when DOM is fully loaded
  document.addEventListener('DOMContentLoaded', function () {
    window.app.init();
  });

})();
