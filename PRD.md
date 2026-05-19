# TÀI LIỆU XÁC NHẬN TÍNH NĂNG — QUYẾT ĐỊNH CUỐI CÙNG
## Hệ thống CRM — Công ty Polaris Eyewear
### Giai đoạn 1 — Phiên bản đã được Ban Lãnh đạo phê duyệt

---

**Ngày phê duyệt:** 18/05/2025  
**Người phê duyệt:** Ban Lãnh đạo Công ty Polaris Eyewear  
**Trạng thái:** Đã xác nhận — Sẵn sàng triển khai  

---

## 1. Tóm tắt Hệ thống

Polaris Eyewear đang kinh doanh trong phân khúc kính mắt cao cấp — kính hàng hiệu vintage và kính vàng đúc vintage — nơi mỗi giao dịch có thể kéo dài từ vài ngày đến vài tháng và đòi hỏi sự chăm sóc khách hàng cá nhân hóa ở mức độ cao. Hiện tại, toàn bộ thông tin khách hàng đang nằm rải rác trên Zalo, Messenger và file Excel cá nhân của từng nhân viên.

Hệ thống CRM được xây dựng để giải quyết ba vấn đề cốt lõi:

- Không để mất thông tin khách hàng khi nhân viên nghỉ việc hoặc chuyển công tác.
- Biết chính xác mỗi khách hàng đang ở đâu trong quá trình mua — từ lần đầu tiếp cận đến khi chốt đơn.
- Cho phép Ban Lãnh đạo và Trưởng nhóm nhìn thấy toàn bộ hiệu suất kinh doanh theo thời gian thực, không cần hỏi từng người.

**Nguyên tắc quan trọng nhất:** Dữ liệu khách hàng thuộc về công ty, không thuộc về cá nhân nhân viên. Dù nhân viên đăng nhập bằng cách nào hay rời đi vào lúc nào, toàn bộ lịch sử khách hàng vẫn được lưu lại và có thể bàn giao cho người khác ngay lập tức.

---

## 2. Tính năng Có trong Giai đoạn 1

### 2.1. Đăng nhập và Bảo mật Tài khoản

| Tính năng | Ý nghĩa thực tế với Polaris | Trạng thái |
|---|---|:---:|
| Đăng ký tài khoản bằng Email và Mật khẩu | Nhân viên tự tạo tài khoản bằng địa chỉ email công ty và đặt mật khẩu riêng. | Có |
| Đăng nhập bằng Google (một cú nhấp) | Nhân viên dùng tài khoản Google để vào hệ thống mà không cần nhớ thêm mật khẩu. | Có |
| Quên mật khẩu — Đặt lại qua Email | Khi quên mật khẩu, nhân viên nhận link đặt lại qua email trong vài giây, không cần liên hệ quản trị viên. | Có |
| Không tạo trùng tài khoản dù đăng nhập bằng nhiều cách | Nếu một người dùng Email hôm nay và dùng Google ngày mai, hệ thống tự nhận ra đây là cùng một người — không tạo hai hồ sơ riêng, không mất lịch sử, không lộn vai trò. | Có |
| Phân quyền 3 lớp: Admin / Trưởng nhóm / Nhân viên | Ba cấp độ quyền hạn rõ ràng. Admin thấy toàn bộ. Trưởng nhóm thấy nhóm mình. Nhân viên chỉ thấy khách hàng do mình phụ trách. Quyền hạn không thay đổi dù đăng nhập bằng cách nào. | Có |
| Khóa / Mở khóa tài khoản (chỉ Admin) | Khi nhân viên nghỉ việc, Admin khóa tài khoản ngay lập tức. Dữ liệu được giữ lại và bàn giao cho người mới mà không mất bất cứ thứ gì. | Có |

### 2.2. Trang Tổng quan (Dashboard)

| Nội dung hiển thị | Mô tả |
|---|---|
| Các thẻ số liệu chính | Tổng khách hàng, số lead mới trong tháng, số cơ hội đang theo đuổi, doanh thu ước tính, tỉ lệ chốt đơn. |
| Biểu đồ xu hướng | Đường biểu diễn lead mới và đơn hàng theo 7 ngày, 30 ngày, 90 ngày vừa qua. |
| Biểu đồ phân bổ khách hàng | Tỉ lệ giữa Khách lẻ, Đại lý và Khách VIP trình bày dạng biểu đồ tròn. |
| Hiệu suất nhân viên | Xếp hạng số cơ hội và đơn hàng theo từng nhân viên (chỉ Admin và Trưởng nhóm thấy). |
| Danh sách cần xử lý hôm nay | Công việc sắp đến hạn và khách hàng cần liên hệ lại trong ngày. |

### 2.3. Quản lý Khách hàng

- Thêm, sửa hồ sơ khách hàng: họ tên, số điện thoại, email, nguồn tiếp cận, ghi chú.
- Gắn nhãn phân khúc cho từng khách: **Khách lẻ**, **Đại lý**, hoặc **VIP**.
- Gắn sản phẩm khách quan tâm: Kính hàng hiệu vintage (Chanel, Gucci, Dior, Burberrys, Dunhill, Maybach, Cartier, thương hiệu nội địa Nhật Bản...) hoặc Kính vàng đúc vintage (Cartier, Lotos, Burberrys, Dunhill, Chanel, Bvlgari, mẫu vàng đúc Nhật Bản...).
- Tìm kiếm nhanh theo tên, số điện thoại.
- Lọc danh sách theo phân khúc, theo nhân viên phụ trách, theo sản phẩm quan tâm.
- Xem toàn bộ lịch sử tư vấn và mua hàng của từng khách.
- Nhập hàng loạt từ file CSV — tối đa 1.000 khách một lần, báo cáo lỗi rõ từng dòng.
- Xuất danh sách khách hàng ra file CSV, mở được bằng Excel không lỗi chữ tiếng Việt.
- Xóa khách hàng (chỉ Admin, có bước xác nhận trước khi xóa).

### 2.4. Bảng Theo dõi Cơ hội Bán hàng (Kanban)

Thay vì hỏi nhân viên "Khách này đến đâu rồi?", Trưởng nhóm và Admin nhìn vào bảng này là thấy ngay toàn cảnh. Nhân viên kéo thả thẻ khách hàng từ cột này sang cột khác — trạng thái cập nhật ngay lập tức cho toàn bộ nhóm thấy.

| Giai đoạn | Ý nghĩa |
|---|---|
| Mới | Lead vừa tiếp nhận, chưa bắt đầu tư vấn. |
| Đang tư vấn | Đang trao đổi với khách, chưa gửi giá. |
| Đã báo giá | Đã gửi báo giá, đang chờ khách phản hồi. |
| Sắp chốt | Khách đã đồng ý, đang hoàn tất thủ tục. |
| Thành công | Đã chốt đơn, giao dịch hoàn tất. |
| Mất cơ hội | Khách không mua lần này, ghi rõ lý do để học hỏi. |

### 2.5. Quản lý Công việc và Nhắc nhở

- Tạo việc cần làm: gọi lại cho khách, hẹn gặp, gửi báo giá, kiểm tra hài lòng sau mua, nhắc bảo hành.
- Đặt ngày giờ hạn chót và mức độ ưu tiên (Cao / Trung bình / Thấp).
- Gắn công việc vào đúng khách hàng hoặc cơ hội đang theo đuổi.
- Trưởng nhóm và Admin giao việc cho nhân viên cụ thể.
- Hệ thống tự động cảnh báo khi công việc sắp đến hạn hoặc đã quá hạn.
- Nhân viên xem danh sách việc riêng của mình theo ngày.

### 2.6. Ghi nhận Thanh toán

- Ghi nhận số tiền, ngày giao dịch, hình thức thanh toán (tiền mặt / chuyển khoản / kết hợp).
- Theo dõi trạng thái: Chờ thanh toán / Đã thanh toán một phần / Đã thanh toán đủ / Đã hủy.
- Xem báo cáo doanh thu theo tháng, theo nhân viên, theo sản phẩm.
- Xuất báo cáo thanh toán ra file CSV để đối chiếu kế toán.

### 2.7. Cài đặt Hệ thống (Admin)

- Thêm nhân viên mới, chỉnh sửa thông tin, khóa / mở khóa tài khoản.
- Gán và thay đổi vai trò: Admin, Trưởng nhóm, Nhân viên.
- Tạo và quản lý nhóm bán hàng, gán trưởng nhóm.
- Tùy chỉnh danh mục sản phẩm theo dõi (thêm thương hiệu mới khi cần).
- Tùy chỉnh tên và thứ tự các giai đoạn trong bảng Kanban.
- Xem lịch sử hoạt động: ai làm gì, lúc nào.

---

## 3. Tính năng Không có trong Giai đoạn 1

| Tính năng chưa có | Ảnh hưởng thực tế | Dự kiến đưa vào |
|---|---|:---:|
| Tích hợp Zalo / Facebook Messenger tự động | Tin nhắn từ Zalo hoặc Messenger chưa tự động chạy vào CRM. Nhân viên vẫn cần nhập tay. | Giai đoạn 2 |
| Gửi Email / SMS hàng loạt cho khách hàng | Chưa có tính năng gửi thông báo hoặc chương trình khuyến mãi đến nhiều khách cùng lúc. | Giai đoạn 2 |
| Hệ thống điểm thưởng / khách hàng thân thiết | Chưa tích hợp chương trình tích điểm hoặc quản lý thẻ VIP tự động. | Giai đoạn 2 |
| Quản lý kho và danh mục sản phẩm chi tiết | CRM không quản lý tồn kho. Thông tin sản phẩm chỉ dùng để gắn nhãn sở thích khách hàng. | Giai đoạn 2 |
| Kết nối phần mềm kế toán | Dữ liệu thanh toán trong CRM chưa tự động đồng bộ sang phần mềm kế toán. | Giai đoạn 2–3 |
| Ứng dụng điện thoại (mobile app) | Giai đoạn 1 chỉ hoạt động trên trình duyệt máy tính và máy tính bảng. | Giai đoạn 3 |
| Phân tích nâng cao bằng trí tuệ nhân tạo | Chưa có tính năng gợi ý sản phẩm tự động hoặc dự đoán khách hàng có khả năng mua lại. | Giai đoạn 3 |

---

## 4. Bảy Câu hỏi Xác nhận — Quyết định của Ban Lãnh đạo

> Với tư cách Ban Lãnh đạo Polaris Eyewear, dưới đây là quyết định chính thức cho từng câu hỏi, kèm lý do cụ thể.

---

### Câu hỏi 1
**Polaris Eyewear đồng ý rằng dữ liệu khách hàng thuộc về công ty và nhân viên sẽ không thể mang dữ liệu đi khi rời công ty?**

**Quyết định: CÓ**

Đây là nguyên tắc không thể thỏa hiệp. Trong nhiều năm qua, mỗi lần nhân viên nghỉ việc là một lần mất đi một phần danh sách khách hàng — có những khách VIP mua kính vàng giá trị cao mà chúng tôi không còn biết cách liên hệ lại. Hệ thống mới phải chấm dứt hoàn toàn tình trạng này. Dữ liệu khách hàng là tài sản của công ty, được xây dựng bằng ngân sách marketing và công sức của cả đội ngũ, không phải tài sản riêng của bất kỳ cá nhân nào.

---

### Câu hỏi 2
**Ban Lãnh đạo chấp nhận phạm vi 6 khu vực chức năng của Giai đoạn 1 (Tổng quan, Cơ hội bán hàng, Công việc, Khách hàng, Thanh toán, Cài đặt) như đã mô tả?**

**Quyết định: CÓ**

Sáu khu vực này bao phủ đúng những gì đội sales cần làm hàng ngày. Chúng tôi không muốn hệ thống quá phức tạp ngay từ đầu vì sẽ khó để nhân viên chịu dùng. Tập trung vào 6 khu vực cốt lõi, vận hành tốt, sau đó mở rộng — đó là cách tiếp cận đúng đắn. Quan trọng hơn, 6 khu vực này đã giải quyết được 3 vấn đề lớn nhất mà chúng tôi đang gặp phải.

---

### Câu hỏi 3
**Ban Lãnh đạo xác nhận rằng tích hợp Zalo, Messenger và gửi tin hàng loạt sẽ KHÔNG có trong Giai đoạn 1?**

**Quyết định: CÓ — Chấp nhận giới hạn này**

Chúng tôi hiểu rõ đây là điểm hạn chế trong giai đoạn đầu. Nhân viên sẽ vẫn phải nhập tay thông tin từ Zalo và Messenger vào hệ thống. Tuy nhiên, ngay cả việc nhập tay vào một hệ thống tập trung vẫn tốt hơn nhiều so với để thông tin nằm rải rác như hiện tại. Chúng tôi chấp nhận điều này với điều kiện tích hợp Zalo phải được ưu tiên đưa vào Giai đoạn 2, vì Zalo là kênh liên lạc chính với khách hàng của Polaris.

---

### Câu hỏi 4
**Phân quyền 3 lớp (Admin / Trưởng nhóm / Nhân viên) như mô tả đã đáp ứng đúng cấu trúc tổ chức hiện tại của Polaris?**

**Quyết định: CÓ**

Cơ cấu hiện tại của Polaris vận hành theo đúng 3 lớp này. Admin là tôi và người quản lý trực tiếp. Trưởng nhóm là các team leader đang quản lý từ 3 đến 5 nhân viên mỗi người. Nhân viên là đội sales và tư vấn trực tiếp. Phân quyền này phản ánh chính xác thực tế công ty và đảm bảo mỗi người chỉ thấy những gì họ cần thấy để làm việc hiệu quả, không nhiều hơn, không ít hơn.

---

### Câu hỏi 5
**Ban Lãnh đạo đồng ý để nhân viên tự đăng nhập bằng Google hoặc email mà không cần bộ phận IT cấp tài khoản thủ công?**

**Quyết định: CÓ — Có điều kiện**

Chúng tôi đồng ý để nhân viên tự đăng ký và đăng nhập. Tuy nhiên, cần làm rõ một điểm quan trọng: tài khoản mới tạo ra phải ở trạng thái chờ phê duyệt, và chỉ sau khi Admin kích hoạt và gán vai trò thì nhân viên mới có thể truy cập dữ liệu thực sự. Điều này đảm bảo không ai có thể tự ý vào hệ thống mà không qua kiểm soát. Đây là điều kiện bắt buộc chúng tôi yêu cầu đội kỹ thuật xác nhận lại trước khi triển khai.

---

### Câu hỏi 6
**Danh mục sản phẩm ban đầu (kính hàng hiệu vintage và kính vàng đúc vintage với các thương hiệu đã liệt kê) đã đủ để nhân viên bắt đầu sử dụng?**

**Quyết định: CÓ — Với bổ sung nhỏ**

Danh mục đã bao gồm các thương hiệu chính mà chúng tôi đang kinh doanh. Tuy nhiên, chúng tôi cần đảm bảo Admin có thể tự thêm thương hiệu mới vào danh mục bất cứ lúc nào mà không cần nhờ đội kỹ thuật can thiệp. Thị trường kính vintage luôn có những thương hiệu mới nổi lên, đặc biệt là các thương hiệu nội địa Nhật Bản — danh mục phải linh hoạt và do chúng tôi tự quản lý được.

---

### Câu hỏi 7
**Ban Lãnh đạo cam kết phân công ít nhất một người làm Admin hệ thống chịu trách nhiệm cấp quyền và quản lý tài khoản người dùng?**

**Quyết định: CÓ**

Chúng tôi chỉ định hai người làm Admin hệ thống: Giám đốc kinh doanh (Admin chính) và Trưởng phòng vận hành (Admin dự phòng). Lý do chỉ định hai người thay vì một là để tránh tình huống Admin duy nhất vắng mặt mà không ai có thể cấp quyền cho nhân viên mới hoặc xử lý sự cố tài khoản. Hai Admin này sẽ chịu trách nhiệm hoàn toàn về việc quản lý người dùng, phân quyền và đảm bảo dữ liệu được bàn giao đúng cách khi có nhân sự thay đổi.

---

## 5. Timeline Dự kiến — Đã Xác nhận

| Giai đoạn | Thời gian | Tên mốc | Nội dung chính |
|---|---|---|---|
| Giai đoạn 0 | Tuần 1 – 2 | Khởi động | Thu thập dữ liệu khách hàng hiện có từ Excel và các nguồn rải rác. Xác nhận danh mục sản phẩm. Thiết lập hệ thống. Tạo tài khoản Admin đầu tiên. |
| Giai đoạn 1A | Tuần 3 – 5 | Xây dựng cốt lõi | Hoàn thiện đăng nhập, phân quyền, quản lý khách hàng, nhập/xuất CSV, bảng Kanban cơ hội bán hàng. |
| Giai đoạn 1B | Tuần 6 – 8 | Hoàn thiện | Trang Tổng quan với biểu đồ, quản lý công việc và nhắc nhở, ghi nhận thanh toán, khu vực Cài đặt. |
| Kiểm thử | Tuần 9 | Chạy thử thực tế | Đội sales dùng thử song song với quy trình hiện tại. Thu thập phản hồi, sửa lỗi phát sinh. |
| Bàn giao | Tuần 10 | Đưa vào vận hành | Đào tạo toàn bộ nhân viên. Nhập dữ liệu lịch sử. Chuyển hoàn toàn sang hệ thống mới. Hỗ trợ 2 tuần sau bàn giao. |
| Giai đoạn 2 | Từ tuần 14+ | Mở rộng | Ưu tiên tích hợp Zalo. Xem xét thêm gửi thông báo hàng loạt và các tính năng nâng cao dựa trên phản hồi thực tế. |

---

## 6. Tổng hợp Quyết định

| Câu hỏi | Quyết định | Ghi chú |
|---|:---:|---|
| Dữ liệu khách hàng thuộc về công ty | CÓ | Nguyên tắc không thỏa hiệp |
| Chấp nhận phạm vi 6 khu vực Giai đoạn 1 | CÓ | Đủ để giải quyết 3 vấn đề lớn nhất |
| Chấp nhận không có Zalo/Messenger ở GĐ1 | CÓ | Yêu cầu ưu tiên Zalo ở Giai đoạn 2 |
| Phân quyền 3 lớp phù hợp cơ cấu Polaris | CÓ | Phản ánh đúng thực tế tổ chức |
| Nhân viên tự đăng nhập, không cần IT cấp | CÓ | Tài khoản mới phải chờ Admin kích hoạt |
| Danh mục sản phẩm ban đầu đủ dùng | CÓ | Admin tự thêm thương hiệu mới được |
| Cam kết phân công Admin hệ thống | CÓ | Chỉ định 2 Admin: chính và dự phòng |

---

## 7. Các Yêu cầu Bổ sung từ Ban Lãnh đạo

Trong quá trình xem xét tài liệu, Ban Lãnh đạo bổ sung thêm 3 yêu cầu sau cần được đưa vào phạm vi Giai đoạn 1:

**Yêu cầu bổ sung 1 — Kiểm soát tài khoản mới:**
Mọi tài khoản đăng ký mới (dù bằng email hay Google) phải ở trạng thái chờ kích hoạt. Admin phải xem xét và kích hoạt thủ công trước khi nhân viên đó có thể truy cập bất kỳ dữ liệu nào. Không được phép tự động vào hệ thống ngay sau khi đăng ký.

**Yêu cầu bổ sung 2 — Tích hợp Zalo là ưu tiên số 1 của Giai đoạn 2:**
Ngay sau khi Giai đoạn 1 vận hành ổn định, tích hợp Zalo phải được khởi động sớm nhất có thể. Zalo là kênh chính để nhân viên Polaris tiếp cận khách hàng và đây là điểm nghẽn lớn nhất nếu không được giải quyết sớm.

**Yêu cầu bổ sung 3 — Đào tạo bắt buộc trước khi bàn giao:**
Trước khi chuyển hoàn toàn sang hệ thống mới, toàn bộ nhân viên phải được đào tạo thực hành ít nhất một buổi. Tài liệu hướng dẫn sử dụng bằng tiếng Việt phải được cung cấp kèm theo.

---

## 8. Xác nhận Chính thức

Tài liệu này xác nhận rằng Ban Lãnh đạo Công ty Polaris Eyewear đã:

- Đọc và hiểu rõ toàn bộ phạm vi tính năng Giai đoạn 1.
- Đưa ra quyết định rõ ràng cho tất cả 7 câu hỏi xác nhận.
- Bổ sung 3 yêu cầu cụ thể cần được tích hợp vào kế hoạch triển khai.
- Chỉ định 2 Admin hệ thống chịu trách nhiệm quản lý toàn bộ người dùng.
- Cho phép đội kỹ thuật bắt đầu triển khai ngay theo phạm vi đã thống nhất.

**Mọi thay đổi phạm vi sau ngày này cần được thông báo bằng văn bản và thống nhất lại timeline tương ứng.**

---

| Thông tin | Chi tiết |
|---|---|
| Đại diện Ban Lãnh đạo | Ban Lãnh đạo Công ty Polaris Eyewear |
| Ngày phê duyệt | 18/05/2025 |
| Trạng thái tài liệu | Đã xác nhận — Hiệu lực ngay |
| Phiên bản | 1.0 — Cuối cùng |

---

*Tài liệu nội bộ — Không phân phối bên ngoài*  
*Polaris Eyewear CRM — Tài liệu Xác nhận Tính năng Giai đoạn 1*
