---
title: "Chrome 158 patches 229 flaws, 21 of them critical — restart your browser to get the update"
summary: "Google phát hành bản cập nhật Chrome 158 ngày 1 tháng 12 với 229 bản vá, trong đó 21 lỗi nghiêm trọng, chủ yếu là lỗi bộ nhớ. Người dùng nên cập nhật lên 158.0.8127.107 trở lên."
date: 2026-12-03T03:00:00Z
updated: 2026-12-03T06:49:00Z
section: patch-notes
tags: [chrome, google, browser, memory-safety]
layout: feature
accent: blue
kicker: "Cập nhật Chrome"
points:
  - "Chrome 158.0.8127.107 sửa 229 lỗi bảo mật, trong đó 21 lỗi được xếp hạng nghiêm trọng."
  - "Phần lớn là lỗi bộ nhớ trong các thành phần đồ họa, kết xuất trang và công cụ JavaScript."
  - "Google chưa ghi nhận vụ khai thác nào nhắm vào các lỗi này, nhưng chi tiết lỗi sẽ giữ kín tới khi đa số người dùng đã cập nhật."
  - "Bản cập nhật phát hành theo từng đợt — kiểm tra mục About Chrome để nhận bản mới, rồi khởi động lại trình duyệt."
affects:
  - name: "Google Chrome"
    logo: "googlechrome"
image:
  file: "chrome-logo.png"
  alt: "Logo của Google Chrome"
  caption: "Image: Google"
sources:
  - url: https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-desktop.html
    title: "Stable Channel Update for Desktop"
    publisher: "Google"
  - url: https://www.securityweek.com/chrome-158-update-patches-229-vulnerabilities/
    title: "Chrome 158 Update Patches 229 Vulnerabilities"
    publisher: "SecurityWeek"
  - url: https://www.malwarebytes.com/blog/bugs/2026/12/21-critical-vulnerabilities-in-the-latest-chrome-update
    title: "21 critical vulnerabilities in the latest Chrome update"
    publisher: "Malwarebytes"
related: [security]
---

Google đã phát hành bản cập nhật bảo mật cho Chrome 158 vào ngày 1 tháng 12 năm 2026, sửa tới 229 lỗi trong trình duyệt trên máy tính và điện thoại. Đây là một trong những đợt vá lớn nhất của Chrome trong năm: 21 lỗi được xếp hạng nghiêm trọng, 182 lỗi ở mức cao, 21 lỗi mức trung bình và 5 lỗi mức thấp. Người dùng chỉ cần cập nhật rồi khởi động lại trình duyệt là xong, nhưng vì bản cập nhật phát hành theo từng đợt nên có máy nhận được ngay, có máy phải chờ vài ngày.

```stats
wide: true
items:
  - value: "229"
    label: "Lỗi được sửa"
    tone: blue
  - value: "21"
    label: "Lỗi nghiêm trọng"
    tone: red
  - value: "101"
    label: "Lỗi dùng sau khi giải phóng"
    tone: yellow
  - value: "0"
    label: "Vụ khai thác đã biết"
    tone: green
```

## Những lỗi nghiêm trọng nằm ở đâu

Phần lớn các lỗi trong đợt này là lỗi bộ nhớ — trình duyệt dùng một vùng nhớ đã giải phóng, ghi dữ liệu ra ngoài vùng an toàn, hoặc đọc dữ liệu vượt giới hạn. Riêng dạng lỗi dùng sau khi giải phóng đã chiếm 101 lỗi, trong đó 14 lỗi được xếp hạng nghiêm trọng. Kiểu lỗi này nguy hiểm vì một trang web độc hại có thể dùng nó để chạy mã trên máy của người xem, vượt qua lớp cách ly của trình duyệt.

Các lỗi nghiêm trọng tập trung ở những thành phần xử lý nội dung web trực tiếp: ANGLE, lớp chuyển đổi lệnh đồ họa dùng để hiển thị hình 3D trên trang web; Skia, thư viện vẽ đồ họa; Blink, công cụ kết xuất trang; V8, công cụ chạy JavaScript; và thành phần xử lý đồ họa của trình duyệt. Một số lỗi nghiêm trọng khác nằm ở tính năng hỗ trợ viết bằng trí tuệ nhân tạo và ở tính năng xác thực web dùng cho khóa truy cập và khóa bảo mật.

Một điểm đáng chú ý trong đợt vá này là vai trò của trí tuệ nhân tạo trong việc tìm lỗi: theo SecurityWeek, gần 80 lỗi trong đợt này do các nhà nghiên cứu tại Anthropic, với sự hỗ trợ của Claude, và nhóm bảo mật của OpenAI Codex tìm ra. Google chưa công bố chi tiết kỹ thuật của từng lỗi và sẽ giữ kín cho tới khi đa số người dùng đã cập nhật — cách làm quen thuộc để không đưa hướng dẫn khai thác tới kẻ tấn công trước khi bản vá tới tay người dùng.

## Phiên bản nào đã vá

Bản sửa cho máy tính để bàn là Chrome 158.0.8127.107 và 158.0.8127.108 trên Windows và macOS, và 158.0.8127.107 trên Linux. Google cũng phát hành cùng ngày bản 158.0.8127.107 cho Android với cùng các bản vá. Người dùng bản Extended Stable, thường là máy tính trong doanh nghiệp, nhận được bản 156.0.8078.129.

```chart
type: bar
title: "229 lỗi theo mức nghiêm trọng"
unit: "lỗi"
source: "SecurityWeek"
labels: ["Nghiêm trọng", "Cao", "Trung bình", "Thấp"]
series:
  - name: "Số lỗi"
    values: [21, 182, 21, 5]
```

## Cách cập nhật

```steps
title: "Cập nhật Chrome"
items:
  - title: "Mở trang About Chrome"
    body: "Trên máy tính, bấm menu ba chấm ở góc phải, chọn Help rồi About Google Chrome. Chrome sẽ tự kiểm tra và tải bản cập nhật."
  - title: "Khởi động lại trình duyệt"
    body: "Bấm Relaunch sau khi tải xong để bản vá có hiệu lực. Các thẻ đang mở sẽ được khôi phục lại."
  - title: "Kiểm tra số phiên bản"
    body: "Sau khi khởi động lại, xác nhận máy đang chạy 158.0.8127.107 trở lên trên Windows, macOS và Linux, hoặc 158.0.8127.107 trên Android."
  - title: "Cập nhật trình duyệt khác dùng Chromium"
    body: "Edge, Brave, Opera và Vivaldi dùng cùng nền tảng Chromium nên cũng cần bản vá riêng — cập nhật chúng qua kênh phát hành của từng trình duyệt."
```

```callout
tone: blue
title: "Chưa thấy bản cập nhật thì kiểm tra lại sau"
body: |
  Google phát hành bản vá theo từng đợt trong nhiều ngày, nên có máy chưa thấy bản mới ngay hôm nay. Nếu mục About Chrome chưa báo bản 158.0.8127.107, hãy kiểm tra lại vào ngày hôm sau thay vì tải trình cài đặt từ nguồn lạ.
```

Bản cập nhật lần này không vá một lỗ hổng đang bị khai thác nào mà Google biết tới, nhưng quy mô của nó — 229 lỗi, trong đó hơn 200 lỗi ở mức cao trở lên — cho thấy trình duyệt là mục tiêu thường xuyên và bản vá theo đợt vẫn là cách bảo vệ đơn giản nhất. Người dùng chỉ cần khởi động lại trình duyệt một lần là nhận đủ các bản sửa.
