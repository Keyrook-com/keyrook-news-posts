---
title: "LimeSurvey: expired password reset keys still allow account takeover — no patch yet"
summary: "Hai lỗ hổng LimeSurvey công bố ngày 2 tháng 12: khóa đặt lại mật khẩu hết hạn vẫn dùng được để chiếm tài khoản mà không cần đăng nhập, và lỗi rò rỉ dữ liệu người tham gia khảo sát. Chỉ lỗi thứ hai đã có bản vá."
date: 2026-12-03T05:55:00Z
updated: 2026-12-03T06:49:00Z
section: patch-notes
tags: [limesurvey, vulnerabilities, patch]
layout: feature
accent: red
kicker: "Chưa có bản vá"
toc: true
points:
  - "CVE-2026-142254 (9.1): khóa đặt lại mật khẩu hết hạn vẫn được chấp nhận trong những cửa sổ lặp lại mỗi tháng, cho phép chiếm tài khoản mà không cần đăng nhập."
  - "CVE-2026-141590 (8.6): người dùng đã đăng nhập có thể sao chép bảng người tham gia của khảo sát khác, lấy tên, email và mã truy cập trả lời."
  - "Chưa có bản vá cho CVE-2026-142254; CVE-2026-141590 đã được sửa trong LimeSurvey 7.10.0."
cves:
  - id: CVE-2026-142254
    affects: "LimeSurvey"
    cvss: 9.1
  - id: CVE-2026-141590
    affects: "LimeSurvey"
    cvss: 8.6
affects:
  - name: "LimeSurvey"
image:
  file: "limesurvey-editor-screenshot.jpg"
  alt: "Trình soạn khảo sát của LimeSurvey"
  caption: "Trình soạn khảo sát của LimeSurvey. Ảnh: LimeSurvey"
sources:
  - url: "https://www.vulncheck.com/advisories/limesurvey-through-7.12.1-261125-expired-reset-key-acceptance-via-newpassword"
    title: "LimeSurvey through 7.12.1+261125 Expired Reset Key Acceptance via newPassword"
    publisher: "VulnCheck"
  - url: "https://www.vulncheck.com/advisories/limesurvey-6.16.0-before-7.10.0-authorization-bypass-via-participant-table-restore-oldtable"
    title: "LimeSurvey 6.16.0 before 7.10.0 Authorization Bypass via Participant Table Restore oldtable"
    publisher: "VulnCheck"
  - url: "https://www.cve.org/CVERecord?id=CVE-2026-142254"
    title: "CVE-2026-142254"
    publisher: "CVE Program"
  - url: "https://www.cve.org/CVERecord?id=CVE-2026-141590"
    title: "CVE-2026-141590"
    publisher: "CVE Program"
  - url: "https://community.limesurvey.org/release/261109/"
    title: "LimeSurvey 7.10.0 build 261109 released"
    publisher: "LimeSurvey"
related: [security]
---

LimeSurvey, nền tảng khảo sát mã nguồn mở được nhiều trường đại học, cơ quan nhà nước và tổ chức nghiên cứu tự vận hành, dính hai lỗ hổng nghiêm trọng mà VulnCheck công bố ngày 2 tháng 12. Lỗi nặng nhất cho phép kẻ tấn công dùng lại một khóa đặt lại mật khẩu đã hết hạn để chiếm tài khoản — không cần đăng nhập, không cần biết mật khẩu cũ. Tính đến ngày 3 tháng 12, lỗi này vẫn chưa có bản vá.

```stats
wide: true
caption: "Hai lỗ hổng LimeSurvey, công bố ngày 2 tháng 12, 2026"
items:
  - value: "9.1"
    label: "CVE-2026-142254"
    note: "Chưa có bản vá"
    tone: red
  - value: "8.6"
    label: "CVE-2026-141590"
    note: "Đã sửa trong 7.10.0"
    tone: yellow
  - value: "48 giờ"
    label: "Hạn dùng của khóa"
    note: "Theo thiết kế"
    tone: neutral
```

## Khóa hết hạn vẫn mở được cửa

Quy trình đặt lại mật khẩu của LimeSurvey gửi cho người dùng một liên kết chứa khóa xác nhận. Theo thiết kế, khóa này chỉ có hiệu lực 48 giờ. Lỗi nằm ở đoạn mã kiểm tra hạn trong hàm `newPassword`: hệ thống tính khoảng cách giữa ngày hết hạn và thời điểm hiện tại, nhưng chỉ đọc phần ngày trong kết quả — bỏ qua phần tháng và năm.

Hệ quả là một khóa hết hạn từ lâu có thể được tính nhầm thành chỉ mới hết hạn vài giờ. Cụ thể, khóa hết hạn khoảng 31–33 ngày trước sẽ được tính thành 0–48 giờ và được chấp nhận; hiện tượng này lặp lại sau mỗi tháng, chẳng hạn khóa hết hạn 62–64 ngày trước cũng rơi vào cùng một cửa sổ. Kẻ tấn công chỉ cần giữ một khóa cũ chưa dùng — lấy từ email đặt lại mật khẩu hay thư mời đã gửi đi từ trước — rồi gửi lại đúng vào một trong những cửa sổ đó để đặt mật khẩu mới và chiếm tài khoản. Nạn nhân không cần bấm vào bất cứ thứ gì.

Phạm vi ảnh hưởng bao trùm mọi phiên bản tới 7.12.1. Bản 7.13.0 ra mắt ngày 30 tháng 11 không nhắc tới cách sửa cho lỗi này, và đoạn mã kiểm tra hạn bị lỗi vẫn còn trong mã nguồn hiện tại của dự án. Chưa có báo cáo về việc lỗi bị khai thác ngoài thực tế. Diễn biến: LimeSurvey 7.10.0 sửa CVE-2026-141590 ngày 9 tháng 11, bản 7.13.0 ra mắt ngày 30 tháng 11 mà không sửa CVE-2026-142254, rồi VulnCheck công bố cả hai CVE ngày 2 tháng 12.

## Lỗi thứ hai: rò rỉ bảng người tham gia

Lỗi còn lại, CVE-2026-141590, ảnh hưởng LimeSurvey 6.16.0 tới trước 7.10.0. Hàm khôi phục bảng người tham gia trong `Tokens.php` không kiểm tra quyền đầy đủ: một người dùng đã đăng nhập có thể gửi yêu cầu khôi phục với tên bảng của một khảo sát khác để sao chép toàn bộ bảng người tham gia của khảo sát đó — gồm tên, email, thuộc tính và cả mã truy cập hợp lệ để gửi câu trả lời. Lỗi này đã được sửa trong LimeSurvey 7.10.0, phát hành ngày 9 tháng 11.

## Cần làm gì ngay

```steps
title: "Hành động cho quản trị viên LimeSurvey"
items:
  - title: "Nâng cấp lên 7.10.0 trở lên"
    body: "Bản 7.10.0 đóng CVE-2026-141590; nên lên bản mới nhất để nhận các sửa khác."
  - title: "Vô hiệu hóa khóa đặt lại mật khẩu cũ"
    body: "Xóa các khóa xác nhận chưa dùng còn lưu trong bảng người dùng, rồi yêu cầu người dùng xin liên kết mới và dùng ngay."
  - title: "Rà soát nhật ký đổi mật khẩu"
    body: "Tìm lần đổi mật khẩu bất thường gần đây và đặt lại mật khẩu cho tài khoản nghi ngờ bị chiếm."
  - title: "Theo dõi bản vá cho CVE-2026-142254"
    body: "Chưa có bản vá; kiểm tra bản phát hành mới của LimeSurvey và cập nhật ngay khi có."
```

Quản trị viên cũng nên hạn chế truy cập trang quản trị từ mạng ngoài trong lúc chờ bản vá, vì kẻ tấn công chỉ cần một khóa cũ là đủ — không cần tài khoản, không cần nạn nhân hợp tác.
