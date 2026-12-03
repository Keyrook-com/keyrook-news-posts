---
title: "Joomla fixes a critical file-cache flaw that can lead to remote code execution — update to 5.4.12 or 6.2.2"
summary: "Joomla phát hành 5.4.12 và 6.2.2 ngày 1 tháng 12 để vá lỗi chèn đối tượng PHP trong bộ nhớ đệm tập tin, được chấm 9.4. Các trang dùng bộ nhớ đệm dạng tập tin nên cập nhật ngay."
date: 2026-12-03T03:00:00Z
updated: 2026-12-03T06:49:00Z
section: patch-notes
tags: [joomla, cms, php, remote-code-execution]
layout: feature
accent: red
kicker: "Vá ngay"
points:
  - "Joomla 5.4.12 và 6.2.2 vá một lỗi chèn đối tượng PHP trong bộ nhớ đệm tập tin, được chấm 9.4."
  - "Lỗi ảnh hưởng mọi phiên bản từ 1.5.0 tới 5.4.11 và từ 6.0.0 tới 6.2.1 dùng bộ nhớ đệm dạng tập tin."
  - "Chưa ghi nhận khai thác ngoài thực tế, nhưng bản vá đã công khai nên quản trị viên không nên chần chừ."
  - "Trang chưa cập nhật được có thể chuyển sang một bộ nhớ đệm khác thay vì dạng tập tin."
cves:
  - id: CVE-2026-133347
    affects: "Joomla"
    cvss: 9.4
affects:
  - name: "Joomla"
    logo: "joomla"
image:
  file: "joomla-logo.png"
  alt: "Logo của Joomla"
  caption: "Image: Joomla"
sources:
  - url: https://developer.joomla.org/security-centre/1158-20261201-core-php-object-injection-through-file-cache-guard-handling.html
    title: "[20261201] - Core - PHP object injection through file cache guard handling"
    publisher: "Joomla"
  - url: https://www.joomla.org/announcements/release-news/joomla-6-2-2-5-4-12-security-release.html
    title: "Joomla 6.2.2 and 5.4.12 Security Release"
    publisher: "Joomla"
related: [security]
---

Joomla đã phát hành hai bản vá bảo mật 5.4.12 và 6.2.2 vào ngày 1 tháng 12 năm 2026, sửa một lỗi duy nhất nhưng được nhóm bảo mật của dự án xếp hạng ảnh hưởng nghiêm trọng. Lỗi nằm trong cách Joomla đọc lại dữ liệu đã lưu trong bộ nhớ đệm dạng tập tin, và trong trường hợp xấu nhất kẻ tấn công có thể dùng nó để chạy mã trên máy chủ. Bản sửa chỉ mất sáu ngày kể từ khi lỗi được báo cáo, và cách cập nhật là bản nâng cấp thông thường qua bảng quản trị.

```stats
wide: true
items:
  - value: "9.4"
    label: "Điểm CVSS 4.0"
    tone: red
  - value: "1"
    label: "Lỗi được vá"
    tone: blue
  - value: "2"
    label: "Bản phát hành sửa lỗi"
    tone: green
  - value: "6 ngày"
    label: "Từ lúc báo cáo tới lúc vá"
    tone: yellow
```

## Lỗi nằm ở đâu

Joomla có thể lưu các trang và dữ liệu đã xử lý vào tập tin trong bộ nhớ đệm để lần sau khỏi tính lại. Mỗi tập tin đệm bắt đầu bằng một dòng bảo vệ ngắn, để trình duyệt không thể mở trực tiếp và đọc nội dung bên trong. Khi Joomla đọc tập tin đệm trở lại, nó phải gỡ đúng dòng bảo vệ ở đầu tập tin rồi mới dùng phần còn lại.

Bản vá lần này sửa đúng chỗ đó: trước đây Joomla gỡ mọi bản sao của dòng bảo vệ xuất hiện ở bất cứ đâu trong nội dung đã lưu, thay vì chỉ gỡ bản sao ở đầu tập tin. Kẻ tấn công nào đưa được đoạn dữ liệu đã sắp đặt vào bộ nhớ đệm có thể lợi dụng việc này để Joomla tái tạo những đối tượng PHP mà nó không bao giờ nên tạo ra. Dạng lỗi này gọi là chèn đối tượng PHP, và nó có thể kết thúc bằng việc thực thi mã từ xa trên máy chủ.

Lỗi được định danh CVE-2026-133347, thuộc nhóm lỗi giải mã dữ liệu không đáng tin, với điểm CVSS 4.0 là 9.4. Điểm cao phản ánh mức tác động lớn, nhưng cần một điều kiện quan trọng: kẻ tấn công phải có quyền đủ cao để đưa dữ liệu đã sắp đặt vào bộ nhớ đệm. Vì vậy đây không phải lỗi mà bất cứ khách truy cập nào cũng chạm tới được, song với các trang cho phép người dùng gửi nội dung lên, rủi ro là có thật.

## Ai bị ảnh hưởng

Mọi phiên bản Joomla từ 1.5.0 tới 5.4.11 và từ 6.0.0 tới 6.2.1 đều nằm trong diện ảnh hưởng, nhưng chỉ khi trang bật bộ nhớ đệm dạng tập tin. Các trang dùng bộ nhớ đệm khác, chẳng hạn APCu, Memcached hay Redis, không dính lỗi này. Các nhánh đã hết hỗ trợ như 3.x và 4.x cũng vẫn còn lỗi và sẽ không có bản vá — cách duy nhất là chuyển lên phiên bản được hỗ trợ.

Nhóm bảo mật Joomla đánh giá tác động là nghiêm trọng, mức độ nghiêm trọng tổng thể ở mức vừa, và khả năng xảy ra cũng ở mức vừa. Tính tới ngày 1 tháng 12, Joomla chưa ghi nhận vụ khai thác nào ngoài thực tế, và lỗi này chưa có tên trong danh sách lỗ hổng đang bị khai thác của CISA.

## Cách cập nhật

```steps
title: "Cập nhật Joomla"
items:
  - title: "Sao lưu trước khi cập nhật"
    body: "Sao lưu tập tin và cơ sở dữ liệu của trang, để có thể quay lại nếu bản cập nhật gặp sự cố."
  - title: "Cài bản vá"
    body: "Vào System, chọn Update, rồi chọn Joomla trong bảng quản trị và bấm Update để cài 5.4.12 hoặc 6.2.2 tùy theo nhánh đang dùng."
  - title: "Xóa bộ nhớ đệm"
    body: "Sau khi cập nhật, vào System rồi Clear Cache để xóa các tập tin đệm cũ có thể còn chứa dữ liệu đã sắp đặt."
  - title: "Kiểm tra phiên bản"
    body: "Vào System rồi System Information để xác nhận trang đang chạy 5.4.12 hoặc 6.2.2."
```

Trang nào chưa cập nhật được ngay có thể dùng cách tạm thời trong khuyến cáo của Joomla: vào System, chọn Global Configuration, rồi trong mục System của phần Cache, đổi Cache Handler sang một lựa chọn khác thay vì File, sau đó lưu và xóa bộ nhớ đệm. Cách này loại bỏ đường tấn công, nhưng không thay thế bản vá.

```callout
tone: yellow
title: "Trang chạy Joomla 5.4 nên lên kế hoạch chuyển sang Joomla 6"
body: |
  Joomla 5.4 chỉ còn nhận bản vá bảo mật tới ngày 12 tháng 10 năm 2027. Bản 5.4.12 giúp trang an toàn ngay lúc này mà không cần đổi nhánh, nhưng quản trị viên nên lên lịch chuyển sang Joomla 6 trong năm tới.
```

Lỗi do Nicolas Markitanis báo cáo ngày 25 tháng 11, và Joomla công bố bản vá cùng hồ sơ CVE chỉ sáu ngày sau đó. Tốc độ đó là tốt, nhưng cũng có nghĩa chi tiết kỹ thuật của lỗi đã công khai — trang nào còn chạy phiên bản cũ với bộ nhớ đệm dạng tập tin nên cập nhật trong đợt bảo trì gần nhất.
