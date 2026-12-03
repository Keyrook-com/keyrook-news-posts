---
title: "Inception names Delta, Hilton, Vail Resorts, Texas Roadhouse and Roche, threatens data leak in 48 hours"
summary: "Đêm 2/12, nhóm tống tiền Inception nêu tên Delta cùng bốn hãng lớn khác và hẹn tung dữ liệu vào 4/12. Riêng Delta bị rao 144GB, gồm 138.594 số hộ chiếu và 1,16 triệu mã SkyMiles."
date: "2026-12-03T03:05:00Z"
updated: 2026-12-03T06:49:00Z
section: "breach-watch"
tags: [delta-air-lines, inception, data-breach, ransomware, skymiles, passports, hilton, roche]
layout: "feature"
accent: "red"
kicker: "Tống tiền dữ liệu"
pointsTitle: "In short"
points:
  - "Inception nêu tên năm công ty lớn trong cùng một đêm 2/12 và hẹn tung dữ liệu vào 4/12 nếu các công ty không liên hệ trong 48 giờ."
  - "Phần dữ liệu Delta bị rao gồm 144GB, trong đó có 138.594 số hộ chiếu, 982 số thẻ đầy đủ và 1,16 triệu mã SkyMiles."
  - "Chưa công ty nào lên tiếng, và chưa có bằng chứng độc lập nào cho thấy dữ liệu thực sự bị lấy đi — mọi con số đều là lời của nhóm tấn công."
  - "Các tập tin vẫn chưa bị tung lên: cả năm mục đang ở trạng thái cảnh báo, chưa phải rò rỉ."
affects:
  - { name: "Delta Air Lines" }
  - { name: "Hilton Hotels & Resorts" }
  - { name: "Vail Resorts" }
  - { name: "Texas Roadhouse" }
  - { name: "F. Hoffmann-La Roche" }
image:
  file: "delta-a350-la28.jpg"
  alt: "Máy bay Airbus A350 của Delta mang màu sơn đặc biệt LA28 trên đường băng"
  caption: "Image: Delta Air Lines"
sources:
  - url: "https://breachnews.com/breaches/delta-hilton-roche-inception-leak-site-claim/"
    title: "Inception Claims Delta Air Lines Passport and Card Data"
    publisher: "BreachNews"
  - url: "https://www.okta.com/blog/threat-intelligence/former_shinyhunters_cluster_moves_to_new_inception_site/"
    title: "Former ShinyHunters-affiliated cluster O-UNC-053 moves to new INCEPTION leak site"
    publisher: "Okta Threat Intelligence"
  - url: "https://qpulse.quasarcybertech.com/news/9688/ransomware-group-inception-claims-data-theft-from-delta-air-lines-inc"
    title: "Ransomware Group Inception Claims Data Theft from Delta Air Lines, Inc."
    publisher: "QPulse"
related: ["security"]
---

Đêm 2/12 theo giờ miền Đông nước Mỹ, nhóm tống tiền dữ liệu Inception đưa thêm năm cái tên lớn lên trang rao của mình: Delta Air Lines, Hilton Hotels & Resorts, Vail Resorts, Texas Roadhouse và hãng dược F. Hoffmann-La Roche. Nhóm hẹn các công ty liên hệ trong 48 giờ, nếu không dữ liệu "sẽ có sẵn để tải về". Hạn chót ghi trên trang là ngày 4/12.

Đây là đợt đăng tải lớn nhất của nhóm từ trước tới nay, theo trang BreachNews, nơi đã xem trực tiếp trang rao vào tối 2/12. Tính tới lúc đó, chưa công ty nào trong năm cái tên lên tiếng, và chưa có bằng chứng độc lập nào cho thấy dữ liệu thực sự bị lấy đi. Mọi con số dưới đây đều là lời của nhóm tấn công, chưa được xác minh.

```stats
wide: true
caption: "Số liệu do nhóm Inception tự rao trên trang của mình, chưa được xác minh"
items:
  - value: "144GB"
    label: "Dữ liệu Delta bị rao"
    note: "108.964 tập tin"
    tone: red
  - value: "138.594"
    label: "Số hộ chiếu bị rao"
    note: "Trong phần dữ liệu Delta"
    tone: red
  - value: "1,16 triệu"
    label: "Mã SkyMiles bị rao"
    tone: yellow
  - value: "5"
    label: "Công ty bị nêu tên"
    note: "Trong cùng một đêm"
    tone: blue
  - value: "4/12"
    label: "Hạn chót nhóm đưa ra"
    tone: neutral
```

## Delta: hộ chiếu, thẻ và mã đặt chỗ

Phần dữ liệu Delta bị rao là nặng nhất về rủi ro cá nhân. Theo mô tả trên trang rao, gói 144GB gồm khoảng 433.000 địa chỉ email, tên và số điện thoại của khách hàng; 138.594 số hộ chiếu, trong đó 80.745 số gắn với hồ sơ danh tính đầy đủ; 982 số thẻ thanh toán đầy đủ; và 109.793 mã thẻ quà tặng hoặc tín dụng điện tử eCredit.

Cùng với đó là khoảng 1,16 triệu mã tài khoản SkyMiles và gần 395.000 mã đặt chỗ, cùng khoảng 95.000 mục mà nhóm mô tả là thông tin hỗ trợ y tế hoặc cá nhân nhạy cảm. Phía nội bộ, nhóm nói có 53.712 hồ sơ nhân viên kèm số điện thoại và email, cùng khoảng 127.000 tài liệu nội bộ, trong đó có bảng lương, quy trình quản lý kho mật khẩu và 10GB bản ghi lưu lượng mạng.

Số hộ chiếu là phần đáng lo nhất. Ghép với tên và ngày sinh, số hộ chiếu giúp kẻ lừa đảo đóng giả thuyết phục hơn, và khác với mật khẩu, hộ chiếu không thể đổi trong một sớm một chiều. Nhóm không nói đã lấy dữ liệu bằng cách nào, vào lúc nào, và cũng không nêu số tiền đòi.

Một chi tiết đáng chú ý: cuối tháng 11, hãng nghiên cứu ReversingLabs công bố danh sách tên miền giả mạo mà họ gắn với chiến dịch của nhóm này, trong đó có một tên miền dùng tên Delta theo mẫu "pháp lý" mà nhóm hay dùng. Một tên miền giả chỉ cho thấy Delta từng nằm trong tầm ngắm, không chứng minh được hệ thống của hãng đã bị xâm nhập.

```chart
type: hbar
title: "Dữ liệu bị rao theo từng công ty"
unit: GB
source: "Trang rao của Inception, qua BreachNews"
labels: [Vail Resorts, Roche, Delta, Hilton, Texas Roadhouse]
series:
  - name: "GB bị rao"
    values: [270, 169, 144, 101, 70]
```

## Bốn cái tên còn lại

**Texas Roadhouse.** Nhóm nói đã lấy 70GB trên 5.132 tập tin và gọi đó là toàn bộ tài sản số của khách hàng của chuỗi nhà hàng. Con số gồm 57 triệu đơn hàng từ 2023 tới 2026 và 27,4 triệu hồ sơ khách hàng từ 2018 tới 2026, trong đó có 25,5 triệu địa chỉ email riêng biệt, 16,5 triệu số điện thoại và khoảng 66.000 địa chỉ nhà. Nhóm còn rao khoảng 18.300 mã thông báo thẻ, gồm hãng thẻ, bốn số cuối và mã xác thực, cùng 40GB tập tin OneDrive của công ty. Tính theo số khách hàng, đây là phần rao lớn nhất trong đợt này.

**Roche.** Hãng dược Thụy Sĩ bị rao 169GB trên 406.147 tập tin, với 3.061.816 người riêng biệt mà nhóm nói đã xác định được. Khoảng 2,89 triệu người trong số đó được mô tả là bệnh nhân, phần còn lại là chuyên gia y tế, nhân viên, người chăm sóc và đối tác. Trang rao không nói số hồ sơ này thuộc nước nào hay chương trình nào.

**Vail Resorts.** Nhà điều hành khu trượt tuyết bị rao gói lớn nhất tính theo dung lượng: 270GB trên 154.595 tập tin. Nhóm nói trong đó có hơn 120.000 hồ sơ nhân viên kèm lương và bảng lương, hơn 329.000 địa chỉ email khách hàng, 1.798 email đặt lại mật khẩu, 69GB dữ liệu trích xuất từ hệ thống kinh doanh, cùng khoảng 24.700 trang wiki nội bộ và 7.100 phiếu công việc về bảo mật, nhân sự và giá cả.

**Hilton.** Nhóm rao khoảng 101GB trên 43.000 tập tin, chủ yếu là dữ liệu OneDrive của công ty: video đào tạo và sự kiện, bài thuyết trình, bảng tính tài chính và tài liệu bảo mật, kèm một bản trích xuất 120.000 dòng tài khoản khách hàng từ Salesforce. Riêng phần Hilton không rao hộ chiếu hay dữ liệu thanh toán của khách lưu trú.

## Dữ liệu vẫn chưa bị tung lên

Điểm khác biệt quan trọng so với các vụ trước: cả năm mục mới đều đang ở trạng thái cảnh báo màu đỏ trên trang rao, chứ không phải đã rò rỉ. Nghĩa là theo lời nhóm, các tập tin vẫn chưa được công bố, và khác với các mục Costco hay Walmart trước đây, đợt này chưa kèm kho lưu trữ để tải về. Trang rao hiện liệt kê tổng cộng 19 công ty. Nhóm cũng không nói đã mã hóa hệ thống của bất kỳ công ty nào trong năm cái tên này — các mục chỉ mô tả hành vi lấy cắp dữ liệu.

Trước đợt này, nhóm từng nêu tên AMD, PepsiCo và Cigna, rồi sau đó là GoDaddy, Walmart và Costco, trong đó Walmart và Costco nay đã bị đánh dấu là rò rỉ. Mattel vẫn đang ở trạng thái cảnh báo.

## Nhóm Inception là ai

Ngày 23/11, bộ phận tình báo đe dọa của Okta cho biết một nhóm mà họ theo dõi với mã O-UNC-053, từng gắn với thương hiệu ShinyHunters, rất có khả năng đã chuyển các bài đăng tống tiền sang trang Inception mới. Nhóm này gọi điện cho nhân viên và giả làm bộ phận hỗ trợ kỹ thuật, lừa họ nhập thông tin đăng nhập và mã dùng một lần qua trang lừa đảo, rồi lấy dữ liệu từ các ứng dụng đám mây. Okta nói biện pháp phòng ngừa chính vẫn là xác thực chống lừa đảo, như khóa bảo mật và passkey. Inception đã công khai phủ nhận mọi liên hệ với ShinyHunters.

Chưa có bằng chứng công khai nào cho thấy cách thức trên đã được dùng với năm công ty trong đợt này. Chỉ các công ty mới xác nhận được dữ liệu của mình có bị truy cập hay không, và bằng cách nào.

```timeline
title: "Diễn biến của nhóm Inception"
items:
  - date: "16 Nov 2026"
    title: "Trang rao Inception xuất hiện"
    body: "Okta ghi nhận trang rao mới mang tên Inception, với các mục tiêu từng bị nhóm O-UNC-053 nhắm tới."
  - date: "23 Nov 2026"
    title: "Okta công bố mối liên hệ"
    body: "Okta cho biết nhóm O-UNC-053 rất có khả năng đã chuyển các bài đăng tống tiền sang trang Inception."
  - date: "Cuối tháng 11/2026"
    title: "Tên miền giả mạo lộ diện"
    body: "ReversingLabs công bố các tên miền giả mạo gắn với chiến dịch, trong đó có tên miền dùng tên Delta."
  - date: "Tối 2 Dec 2026"
    title: "Năm công ty mới xuất hiện"
    body: "BreachNews xem trực tiếp trang rao lúc khoảng 18:55 giờ miền Đông và ghi lại năm mục mới."
  - date: "4 Dec 2026"
    title: "Hạn chót nhóm đưa ra"
    tone: red
    body: "Nhóm hẹn các công ty liên hệ trong 48 giờ, nếu không dữ liệu sẽ có sẵn để tải về."
```

## Khách hàng và nhân viên cần làm gì

```callout
tone: red
title: "Đừng bấm vào đường link lạ nhắc tới vụ việc"
icon: warning
body: |
  Kẻ lừa đảo thường lợi dụng tin tức rò rỉ để gửi email, tin nhắn giả mạo về hoàn tiền, tài khoản bị khóa hay đặt chỗ gặp sự cố. Mở ứng dụng hoặc gõ địa chỉ trang của hãng thay vì bấm vào đường link trong những tin nhắn đó.
```

```steps
title: "Bốn việc nên làm ngay"
items:
  - title: "Đi thẳng tới trang chính thức"
    body: "Mở ứng dụng của hãng hoặc gõ địa chỉ trang web của hãng, thay vì bấm vào đường link trong email, tin nhắn hay cuộc gọi nhắc tới vụ rò rỉ."
  - title: "Bật xác minh hai bước"
    body: "Bật cho tài khoản SkyMiles, Hilton Honors và Epic Pass, và đổi mật khẩu nếu mật khẩu đó từng dùng ở nơi khác."
  - title: "Theo dõi sao kê thẻ"
    body: "Kiểm tra các giao dịch lạ trên thẻ, kể cả khoản nhỏ, và báo ngân hàng ngay khi thấy giao dịch không nhận ra."
  - title: "Cảnh giác với cuộc gọi hỗ trợ kỹ thuật"
    body: "Nhân viên của năm công ty nên xem mọi cuộc gọi bất ngờ tự xưng là bộ phận hỗ trợ là đáng ngờ, và không bao giờ đọc mật khẩu hay mã dùng một lần qua điện thoại."
```

BreachNews cho biết sẽ cập nhật nếu bất kỳ công ty nào trong năm cái tên lên tiếng. Cho tới lúc đó, toàn bộ vụ việc vẫn chỉ là lời của nhóm tấn công — nghiêm trọng về quy mô bị rao, nhưng chưa được xác minh.
