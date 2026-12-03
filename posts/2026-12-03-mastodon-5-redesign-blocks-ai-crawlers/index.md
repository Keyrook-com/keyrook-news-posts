---
title: "Mastodon 5.0 redesigns the interface and blocks AI crawlers by default"
summary: "Mastodon 5.0 ra mắt ngày 2/12/2026 nhân 10 năm thành lập: khung soạn bài mới, tên gọi dễ hiểu hơn và robots.txt mặc định chặn các trình thu thập AI lớn."
date: 2026-12-03T03:10:00Z
updated: 2026-12-03T06:49:00Z
section: tech
tags: [mastodon, social-media, fediverse, privacy]
layout: feature
accent: green
kicker: "Release"
toc: true
points:
  - "Mastodon 5.0 ra mắt ngày 2 tháng 12, đúng mùa kỷ niệm 10 năm nền tảng."
  - "Khung soạn bài thành cửa sổ bật lên, có thể thu nhỏ; tên gọi đổi sang từ quen thuộc như Like và Save Post."
  - "File robots.txt mặc định nay chặn các trình thu thập AI lớn; quản trị viên vẫn tự chỉnh được."
  - "Quản trị viên có trang sức khỏe máy chủ mới; người kiểm duyệt gom quy trình về một trang."
affects:
  - { name: Mastodon, logo: mastodon }
image:
  file: "mastodon-hero.png"
  alt: "Mastodon 5.0 release artwork"
  caption: "Image: Mastodon"
sources:
  - url: "https://blog.joinmastodon.org/2026/12/mastodon-5.0/"
    title: "Mastodon 5.0"
    publisher: "Mastodon Blog"
---

Mastodon vừa phát hành phiên bản 5.0, bản cập nhật lớn nhất của mạng xã hội phi tập trung này sau nhiều năm. Nhóm phát triển công bố bản mới ngày 2 tháng 12, đúng mùa kỷ niệm 10 năm Mastodon ra đời, sau sáu tháng làm việc bắt đầu từ một tuần nghiên cứu với cộng đồng hồi tháng 5.

Điểm nhấn lớn nhất nằm ở giao diện và ở một quyết định về quyền riêng tư: file robots.txt mặc định của mọi máy chủ Mastodon nay cấm các trình thu thập dữ liệu AI lớn lập chỉ mục nội dung. Người dùng không cần làm gì, còn quản trị viên vẫn có thể tự viết file robots.txt của riêng mình nếu muốn chính sách khác.

## Người dùng thấy gì mới

Khung soạn bài là thay đổi dễ nhận ra nhất. Thay vì nằm cố định ở cột bên, khung soạn nay mở ra thành cửa sổ bật lên ở giữa màn hình, cho nhiều chỗ viết hơn, và có thể thu nhỏ lại để xem tiếp chuỗi bài đang trả lời, bài viết nháp vẫn nằm nguyên đó khi quay lại. Các tùy chọn về ai được xem bài, ngôn ngữ và trích dẫn nằm ngay trên thanh công cụ phía trên ô nhập liệu.

Mastodon cũng đổi tên nhiều tính năng sang từ ngữ quen thuộc hơn, để người mới không phải đoán nghĩa:

```cards
columns: 3
wide: true
items:
  - title: "Like"
    tone: green
    body: "Tên mới của Favourite: thích một bài viết, như cách gọi quen thuộc ở các mạng xã hội khác."
  - title: "Save Post"
    tone: blue
    body: "Tên mới của Bookmark: lưu bài viết để đọc lại sau."
  - title: "Custom Feeds"
    tone: yellow
    body: "Tên mới của Lists: tự tạo nguồn cấp riêng và chuyển đổi ngay từ thanh bên."
  - title: "Messages"
    tone: blue
    body: "Tên mới của Private mentions: tin nhắn riêng, hiển rõ người nhận ngay từ đầu."
  - title: "Explore"
    tone: green
    body: "Tên cũ trở lại thay cho Trending: trang khám phá nội dung đang được chú ý."
  - title: "Hide from search"
    tone: yellow
    body: "Tên mới của Quiet public: bài viết công khai nhưng ẩn khỏi kết quả tìm kiếm."
```

Giao diện còn có thêm 5 màu chủ đề, kết hợp với chế độ sáng, tối và tương phản cao thành tối đa 20 kiểu hiển thị. Phông chữ chính đổi từ Roboto sang Inter, dễ đọc hơn ở cỡ nhỏ và hỗ trợ nhiều ngôn ngữ hơn, còn bộ biểu tượng chuyển sang thư viện mã nguồn mở Phosphor.

## Chặn trình thu thập AI theo mặc định

Đây là thay đổi gây bàn tán nhiều nhất. File robots.txt mặc định của Mastodon 5.0 cấm các trình thu thập AI lớn lập chỉ mục nội dung trên máy chủ. Đây là tín hiệu kỹ thuật gửi tới các công ty thu thập dữ liệu để huấn luyện mô hình, chứ không phải một bức tường chặn tuyệt đối: các trình thu thập tôn trọng robots.txt sẽ tuân theo, còn quản trị viên từng máy chủ có thể thay file này bằng chính sách của riêng mình.

Với người dùng, ý nghĩa thực tế là bài viết công khai trên Mastodon mặc định không còn nằm trong tầm quét của các trình thu thập AI lớn, trừ khi máy chủ họ dùng tự đổi chính sách. Đây cũng là một phần trong lập trường lâu nay của Mastodon: nội dung của người dùng không phải nguyên liệu mặc định cho việc huấn luyện mô hình.

## Người kiểm duyệt và quản trị viên nhận gì

```compare
wide: true
columns:
  - title: "Người dùng thường"
    tone: green
    items:
      - "Khung soạn bài bật lên, thu nhỏ được"
      - "Tên gọi quen thuộc: Like, Save Post, Messages"
      - "Tự tạo Custom Feeds từ thanh bên"
      - "Ẩn bài của chính mình khỏi trang chủ, ẩn số lượt tương tác"
  - title: "Quản trị viên máy chủ"
    tone: blue
    items:
      - "Trang Server health kiểm tra cấu hình máy chủ"
      - "Đặt biểu tượng ứng dụng riêng cho máy chủ"
      - "Relay có chế độ opt-in và broadcast-only tiết kiệm dung lượng"
      - "Tự chỉnh file robots.txt nếu muốn"
```

Người kiểm duyệt có một trang duy nhất gom mọi quy trình xử lý, kèm giải thích rõ mỗi thao tác sẽ làm gì. Các mẫu phản hồi kiểm duyệt nay có thể gắn với từng loại thao tác cụ thể. Bước đầu của tính năng đồng bộ danh sách chặn và cho phép giữa các máy chủ cũng đã có mặt, nhưng còn sau cờ thử nghiệm, để quản trị viên dùng thử trước khi mở rộng cho tất cả ở bản sau.

Mastodon cũng sửa một vấn đề hiệu năng tồn tại đã lâu: khi nhiều tài khoản bị xóa cùng lúc, hệ thống từng gửi hàng trăm triệu thông báo xóa tới mọi máy chủ nó biết. Từ 5.0, máy chủ chỉ gửi thông báo tới những máy chủ thực sự biết tài khoản đó, nhờ yêu cầu các yêu cầu lấy dữ liệu tài khoản phải có chữ ký.

## Người dùng cần làm gì

Không cần làm gì ngay. Bản 5.0 tới tay người dùng khi quản trị viên máy chủ họ dùng nâng cấp, và giao diện mới áp dụng tự động. Nếu muốn biết máy chủ của mình đã lên 5.0 hay chưa, người dùng có thể hỏi quản trị viên hoặc xem phần giới thiệu của máy chủ. Những ai tự vận hành máy chủ Mastodon thì cần nâng cấp lên 5.0 để nhận các thay đổi này, và có thể tự quyết định chính sách robots.txt cho cộng đồng của mình.
