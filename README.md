# Lá Số Bát Tự — bản chạy cục bộ

Ứng dụng lập lá số Bát Tự (Tứ Trụ) chạy hoàn toàn trên máy, không cần tài khoản, không cần Internet.

## Cách chạy
Mở tệp `index.html` bằng trình duyệt (Edge/Chrome/Firefox). Không cần cài đặt gì.

## Tính năng
- Nhập ngày sinh **dương lịch hoặc âm lịch Việt Nam** (có tháng nhuận), giờ sinh hoặc "không rõ giờ".
- **Giờ Mặt Trời thực** theo kinh độ nơi sinh (63 tỉnh/thành) + phương trình thời gian.
- Múi giờ tự động (UTC+8 cho miền Nam 1960 – 6/1975), có thể chọn thủ công.
- Tứ Trụ: Thập Thần, Tàng Can, Trường Sinh, Tự Tọa, Nạp Âm, Không Vong, Thần Sát.
- Thai Nguyên, Mệnh Cung; Ngũ Hành, vượng/nhược.
- Ngũ thần Dụng – Hỷ – Kỵ – Cừu – Nhàn: Dụng chọn theo phù ức (xét Ấn hay Tỷ Kiếp làm thân vượng; Quan Sát, Tài hay Thực Thương làm thân nhược), điều hậu ưu tiên khi lá số cực hàn/cực táo (hành cần < 5%), ngoại cách (Tòng/Chuyên vượng) thuận thế; Hỷ sinh/trợ Dụng, Kỵ khắc Dụng, Cừu sinh Kỵ, Nhàn còn lại; Nhàn nằm cùng phía chỗ lệch (thân vượng gặp Tỷ/Ấn, thân nhược gặp Thực/Tài/Quan) được đánh dấu "thiên kỵ" và chấm −0,5.
- Giờ Mặt Trời thực: phương trình thời gian theo công thức NOAA (sai số < ~0,5 phút).
- Tử Vi: Khôi/Việt theo bài phú "Giáp Mậu Canh ngưu dương… Lục Tân phùng mã hổ" (lasotuvi dùng bảng khác cho Đinh, Mậu, Canh, Nhâm); Mệnh chủ an theo chi năm (sách Việt), kèm giá trị theo chi cung Mệnh (sách Trung Quốc) khi khác.
- Cung vị Tứ Trụ: luận lục thân & giai đoạn đời theo từng trụ (Năm 1–16, Tháng 17–32, Ngày 33–48, Giờ 49+ – quy ước theo tuvi.vn), xét thập thần, ngũ thần, trường sinh, Không Vong, xung hợp.
- Hợp hôn (tab ♥): so với lá số thứ hai (nhập tay hoặc chọn từ lá số đã lưu) – Nhật can & Thê/Phu tinh, cung phu thê, ngũ thần bổ trợ, tuổi & nạp âm, đại vận hiện tại, 6 năm tới. Ngưỡng Thuận ≥ 2 / Nghịch ≤ −2,75 hiệu chỉnh trên 1.500 cặp ngẫu nhiên.
- Hạn năm (`han-dan-gian.js`): hạn dân gian – Tam Tai, Thái Tuế (trực/xung/hình/hại/phá), sao chiếu mệnh Cửu Diệu, vận hạn 8 hạn (bảng đối chiếu tuvisonlong.com, download.vn, ngaydep.com), Kim Lâu, Hoang Ốc – ghi rõ là tục lệ, không thuộc an sao Tử Vi; luật lưu niên Tử Vi bổ sung – Lưu Thái Tuế/Tuế Phá nhập tiểu hạn, Lưu Thiên Khốc/Thiên Hư, La Võng gặp sát tinh. Mục "Hạn năm theo dân gian – 10 năm tới" trong tab Tử Vi.
- Thần số học (tab 🔢, `thansohoc.js`): Pythagoras theo trường phái phổ biến ở Việt Nam – số chủ đạo (2–11, giữ 22/33), ngày sinh, thái độ, biểu đồ ngày sinh 3×3 với 8 mũi tên (đủ/trống), số vắng và số lặp, 4 đỉnh cao & 4 thử thách (đỉnh 1 kết thúc ở 36 − số chủ đạo), năm cá nhân 9 năm; từ họ tên (bỏ dấu, Đ→D, Y là nguyên âm khi không đứng cạnh nguyên âm): số sứ mệnh, linh hồn, nhân cách, trưởng thành.
- Nhãn giới tính Càn tạo (nam) / Khôn tạo (nữ).
- Luận Bát Tự bổ sung (`luan-them.js`): Tóm tắt nhanh; Ngũ hành chi tiết (thừa/thiếu theo vai trò ngũ thần); Tương tác giữa các trụ (hợp hóa có/không hóa, tam hợp/hội, xung/hình/hại theo lĩnh vực đời sống); Đại vận chi tiết từng 10 năm (can 5 năm đầu, chi 5 năm sau, trạng thái trường sinh, tác động lên lá số gốc); Lưu niên 10 năm tới (Thái Tuế, Đào Hoa, Dịch Mã, Thê/Phu tinh); Định hướng hành động.
- Văn bản luận được viết lại bằng tiếng Việt phổ thông (giữ giọng khách quan, thẳng thắn); không còn chữ Hán trong phần hiển thị. Thuật ngữ khó có gạch chân chấm – rê chuột/chạm để xem giải thích (`thuat-ngu.js`), kèm bảng "Giải thích thuật ngữ".
- Hợp – Xung – Hình – Hại – Phá; Đại Vận (khởi vận chính xác đến phút), Lưu Niên và tác động với nguyên cục.
- Lưu lá số trong trình duyệt (localStorage), xuất/nhập JSON, in lá số.
- **Luận giải lá số** (tự động, theo nguyên lý Tử Bình): tổng quan & cách cục (Tử Bình Chân Thuyên), điều hậu (Cùng Thông Bảo Giám),
  tính cách, bố cục thập thần, sự nghiệp, tài chính, tình cảm – hôn nhân, quan hệ & nội tâm, sức khỏe, ứng dụng ngũ hành,
  Cung Phi Bát Trạch, thần sát, đánh giá từng đại vận và dự báo năm hiện tại/năm sau.
- **Tử Vi Đẩu Số** (tab riêng): lá số 12 cung truyền thống (~110 sao, đắc tính Miếu/Vượng/Đắc/Bình/Hãm, Tuần/Triệt, Tứ Hóa,
  vòng Tràng Sinh/Lộc Tồn/Thái Tuế, đại hạn, tiểu hạn) theo trường phái Việt Nam; luận giải tổng quan (Cục–Mệnh, âm dương,
  Thân cư), cách cục, từng cung với xếp hạng, đại hạn, lưu niên (Lưu Tứ Hóa, Lưu Thái Tuế, Lưu Kình Đà Mã) và tổng hợp Tử Vi + Bát Tự.
  Tháng nhuận: từ ngày 16 tính sang tháng sau. Cần giờ sinh.
- **Quy tắc đặc biệt & ngoại lệ**:
  - Bát Tự (`bazi-rules.js`, theo Tam Mệnh Thông Hội): ngoại cách (Khôi Cương, Nhật Đức, Nhật Quý, Kim Thần, Lục Âm Triều Dương,
    Lục Giáp Xu Càn, Nhâm Kỵ Long Bối, Nhất Khí, Lưỡng Can Bất Tạp, 5 cách Chuyên Vượng, Tòng Tài/Sát/Nhi/Thế/Cường, Hóa khí /
    hợp mà không hóa), thần sát mở rộng, cảnh báo cấu trúc (xung Đề Cương, tam hình đủ bộ, hư phù, sát trọng thân khinh, kiêu đoạt thực,
    Thương Quan kiến Quan có ngoại lệ…), phục ngâm/phản ngâm trong vận – năm. Ngoại cách tự đổi hỷ/kỵ thần.
  - Tử Vi (`tuvi-rules-a/b/c.js`, ~370 luật trích từ các bài phân tích sao công khai, diễn đạt lại): cách cục có điều kiện vị trí, tuổi,
    giới tính, đắc/hãm, Tuần/Triệt, giáp, tam phương; luật lưu niên (Song Kỵ, Lộc chồng Lộc, tiểu hạn trùng đại hạn, Tang Hổ, Kình Đà giáp…).
  - Bất đồng giữa các trường phái được ghi rõ trong văn bản luận.
  - **Chế độ luận chặt Tử Vi** (theo hướng Tử Vi Chân Thuyên / tuvi.vn "Tự học Tử Vi"): không cộng trừ điểm sao – mỗi cung được
    đánh giá Thuận / Hỗn hợp / Nghịch bằng điều kiện cấu trúc (chính tinh đắc/hãm, bộ trợ lực đủ cặp, phá cách, giáp cung, bộ sao đặc thù)
    kèm "Căn cứ đánh giá"; Tuần/Triệt hạn chế liên hệ tam phương, không đảo chiều tự động (`tuvi-rules-strict.js` loại luật đảo chiều và luật
    đếm sao chung chung, siết Hỏa/Linh Tham và Quân thần khánh hội); Tứ Hóa 3 lớp (năm sinh, đại hạn, lưu niên); sinh khắc sao–cung, nhị hợp.
    `tuvi-rules-hopnhat.js` gộp luật trùng giữa các nguồn.
  - tuvi.vn "Hệ thống sao trong tử vi" (`tuvi-vn-1..4.js`, 110 sao, ~1.000 luật bổ sung): luận từng sao theo 12 cung, khi vào hạn, hóa giải.
    `tuvi-vn-merge.js` gộp các file (giữ bài chuyên sâu nạp trước). Tần suất nền của mỗi luật được tự đo (800 lá số mẫu, lưu cache):
    luật xuất hiện ≥60% lá số bị bỏ (hiển nhiên do cấu trúc), 25–60% được gom vào mục "Tổ hợp thường gặp", luật hiếm được xếp trước và có trọng số cao hơn.

## Cấu trúc
- `engine.js` — bộ tính toán Bát Tự (độc lập).
- `amlich.js` — chuyển đổi âm lịch Việt Nam (thuật toán thiên văn, theo múi giờ).
- `luan.js` — bộ luận giải (quy tắc + văn bản diễn giải viết mới, gồm ngũ thần và cung vị); `hophon.js` — hợp hôn hai lá số; `dieuhau.js` — bảng điều hậu (có dị bản giữa các bản sách).
- `tuvi.js` — an sao Tử Vi (quy tắc đối chiếu với [lasotuvi](https://github.com/doanguyen/lasotuvi), MIT; riêng thứ tự Thai/Dưỡng theo chuẩn vòng Tràng Sinh);
  `tuvi-luan.js` — luận giải Tử Vi; `tuvi-text.js` — từ điển diễn giải sao/cung/cách cục (viết mới).
- `app.js`, `index.html`, `style.css` — giao diện.
- `vendor/lunar.js` — thư viện [lunar-javascript](https://github.com/6tail/lunar-javascript) (MIT), chỉ dùng để lấy thời điểm tiết khí.

Phần diễn giải chỉ mang tính tham khảo.
