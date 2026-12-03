---
title: "CISA warns hospitals: a 9.8 flaw in Mirth Connect and a 9.1 flaw in medical imaging toolkit DCMTK"
summary: "CISA công bố hai khuyến cáo y tế ngày 1 tháng 12 với năm lỗ hổng, trong đó có lỗi mật khẩu mặc định 9.8 trong Mirth Connect và lỗi thiếu kiểm tra quyền 9.1 trong DCMTK. Bệnh viện nên vá và khóa cổng API ngay."
date: 2026-12-03T03:00:00Z
updated: 2026-12-03T06:49:00Z
section: patch-notes
tags: [cisa, mirth-connect, healthcare, dicom]
layout: feature
accent: red
kicker: "Cảnh báo bệnh viện"
points:
  - "CISA công bố hai khuyến cáo y tế ngày 1 tháng 12, bao phủ năm lỗ hổng trong phần mềm bệnh viện."
  - "Lỗi nặng nhất, 9.8, nằm ở Mirth Connect: mật khẩu quản trị mặc định còn nguyên và cổng API mở ra mạng."
  - "Lỗi 9.1 trong bộ công cụ ảnh DCMTK cho phép kẻ tấn công xóa và thay thế ảnh chẩn đoán đã lưu."
  - "Chưa ghi nhận khai thác ngoài thực tế, nhưng cả hai đều có bản vá — cập nhật và đừng để hệ thống y tế lộ ra Internet."
cves:
  - id: CVE-2026-128050
    affects: "NextGen Healthcare Mirth Connect"
    cvss: 9.8
  - id: CVE-2026-125130
    affects: "OFFIS DCMTK"
    cvss: 9.1
  - id: CVE-2026-128062
    affects: "NextGen Healthcare Mirth Connect"
    cvss: 6.5
  - id: CVE-2026-128061
    affects: "NextGen Healthcare Mirth Connect"
    cvss: 6.4
  - id: CVE-2026-126500
    affects: "OFFIS DCMTK"
    cvss: 5.9
affects:
  - name: "NextGen Healthcare Mirth Connect"
  - name: "OFFIS DCMTK"
image:
  file: "cisa-seal.png"
  alt: "Con dấu của Cơ quan An ninh mạng và Hạ tầng Hoa Kỳ (CISA)"
  caption: "Image: CISA"
sources:
  - url: https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-335-01
    title: "Nextgen Healthcare Mirth Connect"
    publisher: "CISA"
  - url: https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-335-02
    title: "OFFIS DCMTK (DICOM Toolkit)"
    publisher: "CISA"
related: [security]
---

Cơ quan An ninh mạng và Hạ tầng Hoa Kỳ (CISA) đã công bố hai khuyến cáo y tế trong cùng ngày 1 tháng 12 năm 2026, bao phủ năm lỗ hổng trong phần mềm mà bệnh viện và phòng khám dùng để chuyển dữ liệu bệnh nhân và ảnh chẩn đoán. Hai trong năm lỗi được chấm nghiêm trọng, và cả hai đều có bản vá sẵn. CISA cho biết chưa ghi nhận vụ khai thác nào nhắm vào các lỗi này, nhưng chúng nằm trong hệ thống xử lý dữ liệu sức khỏe nên đội công nghệ của bệnh viện cần xử lý trong đợt bảo trì gần nhất.

```stats
wide: true
items:
  - value: "5"
    label: "Lỗ hổng được cảnh báo"
    tone: red
  - value: "9.8"
    label: "Điểm cao nhất"
    tone: red
  - value: "2"
    label: "Khuyến cáo y tế"
    tone: blue
  - value: "0"
    label: "Vụ khai thác đã biết"
    tone: green
```

## Mirth Connect: mật khẩu mặc định mở đường chạy mã

Mirth Connect là phần mềm tích hợp y tế, dùng để chuyển dữ liệu giữa các hệ thống bệnh viện. Lỗi nặng nhất, CVE-2026-128050, được chấm 9.8, xuất phát từ một sai sót quen thuộc: khi cài đặt mới Mirth Connect, Open Integration Engine hoặc BridgeLink, mật khẩu quản trị mặc định vẫn còn nguyên, và cổng giao diện lập trình của hệ thống lại mở ra mạng. Kẻ tấn công từ xa chỉ cần đăng nhập bằng mật khẩu mặc định đó là có thể tạo các kênh tích hợp chạy đoạn mã tùy ý trên máy chủ.

Phiên bản 4.7.0 của Mirth Connect đã sửa lỗi này bằng cách tắt tính năng chạy mã trong kênh theo mặc định trên toàn máy chủ; quản trị viên phải bật lại bằng tay nếu thực sự cần. BridgeLink sửa trong bản 26.3.1, còn Open Integration Engine sửa trong bản 4.6.1.

Cùng khuyến cáo còn hai lỗi khác trong cùng nhóm sản phẩm. CVE-2026-128062, chấm 6.5, cho thấy bản cài đặt mặc định không đặt ra yêu cầu tối thiểu nào về độ dài hay độ phức tạp của mật khẩu. CVE-2026-128061, chấm 6.4, là mật khẩu kho khóa mặc định còn nguyên trong ảnh Docker chính thức của Mirth Connect và trong BridgeLink. Cả hai đều khiến mật khẩu yếu hoặc đoán được trở thành cửa vào hệ thống.

## DCMTK: kẻ tấn công có thể thay thế ảnh chẩn đoán

Khuyến cáo thứ hai nhắm vào OFFIS DCMTK, bộ công cụ xử lý ảnh y khoa theo chuẩn DICOM mà nhiều hệ thống lưu trữ và xem ảnh chẩn đoán dùng làm nền tảng. Lỗi CVE-2026-125130, chấm 9.1, là lỗi thiếu kiểm tra quyền: kẻ tấn công không cần đăng nhập cũng có thể xóa các đối tượng đã lưu trong khu vực lưu trữ chỉ đọc, rồi chèn đối tượng khác vào chỗ đó. Nói cách khác, ảnh chẩn đoán đã lưu có thể bị thay bằng ảnh khác mà hệ thống vẫn tin là thật.

Lỗi thứ hai trong DCMTK, CVE-2026-126500, chấm 5.9, nằm ở cơ chế dọn dẹp theo hạn mức: khi xóa nghiên cứu cũ nhất, hệ thống so sánh mã nghiên cứu theo từng phần chữ, nên có thể xóa nhầm thêm các bản ghi khác. Cả hai lỗi ảnh hưởng bộ công cụ DCMTK từ phiên bản 3.5.4 tới 3.7.0, và nhà cung cấp cho biết bản sửa đã nằm trong các bản ghi mới nhất của mã nguồn.

```chart
type: hbar
title: "Năm lỗ hổng theo điểm CVSS"
unit: "CVSS"
source: "CISA"
labels: ["CVE-2026-128050", "CVE-2026-125130", "CVE-2026-128062", "CVE-2026-128061", "CVE-2026-126500"]
series:
  - name: "Điểm CVSS"
    values: [9.8, 9.1, 6.5, 6.4, 5.9]
```

## Cần làm gì

```steps
title: "Vá hệ thống y tế"
items:
  - title: "Cập nhật Mirth Connect"
    body: "Nâng cấp Mirth Connect lên 4.7.0, BridgeLink lên 26.3.1 và Open Integration Engine lên 4.6.1, rồi đổi mọi mật khẩu mặc định còn sót lại."
  - title: "Cập nhật DCMTK"
    body: "Lấy bản mới nhất của bộ công cụ DCMTK có chứa bản sửa, rồi kiểm tra các bản ghi ảnh đã lưu có dấu hiệu bị thay đổi hay không."
  - title: "Khóa cổng API khỏi mạng ngoài"
    body: "Đảm bảo cổng giao diện lập trình của Mirth Connect không lộ ra Internet, và đặt hệ thống sau tường lửa, tách khỏi mạng văn phòng."
  - title: "Đặt quy tắc mật khẩu"
    body: "Đặt yêu cầu tối thiểu về độ dài và độ phức tạp cho mật khẩu trong tập tin cấu hình, và thay mật khẩu kho khóa mặc định bằng giá trị ngẫu nhiên."
```

```callout
tone: red
title: "Đừng để hệ thống y tế lộ ra Internet"
body: |
  Lỗi Mirth Connect chỉ nguy hiểm khi cổng giao diện lập trình mở ra mạng và mật khẩu mặc định chưa đổi. CISA nhắc lại khuyến cáo quen thuộc: hệ thống điều khiển và y tế không nên truy cập được từ Internet, mà phải nằm sau tường lửa và chỉ mở qua mạng riêng khi thật sự cần.
```

Hai lỗi này do Jeroen van der Ham-de Vos và Gus Verbeek báo cáo cho CISA, còn hai lỗi DCMTK do Abhinav Agarwal báo cáo. Cả năm hồ sơ CVE đều đã công bố trong cơ sở dữ liệu quốc gia về lỗ hổng vào ngày 1 tháng 12. Bệnh viện dùng Mirth Connect hoặc DCMTK nên kiểm tra phiên bản đang chạy và lên lịch vá ngay, thay vì chờ tới đợt bảo trì thường kỳ tiếp theo.
