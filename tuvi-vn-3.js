window.TuViTextPlus = window.TuViTextPlus || {};
(function(P){
  P['Tuyệt'] = { nguon: 'https://tuvi.vn/sao-tuyet-la-gi-y-nghia-va-tac-dong-cua-sao-tuyet-trong-tu-vi-a2546',
    tomTat: 'Sao thứ mười vòng Tràng Sinh, chủ sự chấm dứt, cạn kiệt, bế tắc. Bài xếp vào hung tinh: làm suy giảm tinh thần, tiền bạc và sức khỏe. Mặt còn lại là khép một giai đoạn để mở giai đoạn mới.',
    tot: 'Gặp Thiên Đức, Nguyệt Đức hoặc phúc tinh thì vẫn khó khăn nhưng có quý nhân đỡ, dễ tìm lối thoát.',
    xau: 'Gặp Đại Hao, Tiểu Hao thì hao tài nhanh và nặng; gặp Kiếp thì tai họa bất ngờ; gặp Đào Hoa thì tình cảm đổ vỡ.',
    cung: { 'Mệnh': 'Vị trí nặng nhất: sức lực và tinh thần sa sút, dễ tự ti, khó phát huy sở trường.', 'Tài Bạch': 'Tiền hao, đầu tư dễ lỗ, khó tích lũy, có thể mất nguồn thu chính.', 'Quan Lộc': 'Sự nghiệp bế tắc, dễ mất việc hoặc thăng tiến thất bại.', 'Phúc Đức': 'Phúc khí giảm, tâm trạng bi quan, thiếu niềm vui.', 'Điền Trạch': 'Nhà đất gặp vấn đề: bán lỗ, hư hại, tranh chấp.', 'Phu Thê': 'Vợ chồng rạn nứt, dễ chia tay, ly hôn.', 'Tử Tức': 'Căng thẳng với con, con gặp khó, việc sinh nở trở ngại.', 'Huynh Đệ': 'Anh em, đồng nghiệp tranh chấp, chia rẽ, ít giúp nhau.' },
    han: 'Hạn gặp Tuyệt thường là công việc đình trệ, quan hệ kết thúc đột ngột, tài chính giảm, kế hoạch bị hủy; không nên ra quyết định lớn về tiền, hôn nhân, nghề nghiệp.',
    hoaGiai: 'Thiên Đức, Nguyệt Đức làm nhẹ bớt; ngoài ra bài chỉ khuyên làm việc thiện, chấp nhận kết thúc và cắt bỏ thứ không còn hợp.' };

  P['Mộ'] = { nguon: 'https://tuvi.vn/sao-mo-la-gi-giai-nghia-and-y-nghia-chuyen-sau-cua-sao-mo-trong-tu-vi-a2545',
    tomTat: 'Sao vòng Tràng Sinh, hành Thổ, chủ sự tích tụ, cất giữ, ổn định nhưng trì trệ, bảo thủ. Đứng riêng thì thiên về bền bỉ, giữ của; gặp sát tinh thì thành cứng nhắc, dậm chân tại chỗ.',
    tot: 'Gặp Tử Vi, Thiên Phủ, Khoa Quyền Lộc, Lộc Tồn, Khôi Việt thì tích lũy tài sản và danh vọng chậm mà chắc.',
    xau: 'Gặp Kình Đà thì cứng đầu, bế tắc; gặp Không Kiếp thì nợ nần, khó khăn kéo dài; gặp Hỏa Linh thì trì trệ lâu rồi đổi thay đột ngột.',
    cung: { 'Mệnh': 'Thận trọng, kiên trì, đáng tin nhưng bảo thủ; thành công nhờ tích lũy dần, không nhờ bứt phá.', 'Phụ Mẫu': 'Gia đình nề nếp, truyền thống; quan hệ với cha mẹ có thể khô cứng.', 'Phúc Đức': 'Được hưởng nền nếp tổ tiên, tinh thần ổn định nhưng khó đón nhận cái mới.', 'Điền Trạch': 'Vị trí tốt nhất: giữ được nhà đất lâu dài, hợp đầu tư bất động sản dài hạn.', 'Quan Lộc': 'Làm lâu một chỗ, thăng tiến chậm mà chắc, thiếu đột phá.', 'Nô Bộc': 'Bạn ít nhưng lâu năm, trung thành; ít mở rộng quan hệ.', 'Thiên Di': 'Ngại đi xa, ngại đổi môi trường, kinh doanh không thích mở rộng.', 'Tài Bạch': 'Tiết kiệm giỏi, tài chính ổn định, ít mạo hiểm nên khó giàu đột biến.', 'Tử Tức': 'Dạy con nghiêm, bảo thủ; có khi sinh con muộn hoặc khó sinh.', 'Phu Thê': 'Hôn nhân bền, ít ly hôn nhưng nhạt, thiếu đổi mới.', 'Huynh Đệ': 'Anh em gắn bó lâu dài, ít đổi mới cách cư xử.', 'Tật Ách': 'Bệnh mãn tính kéo dài nhưng ít nguy hiểm, hay ở tiêu hóa, xương khớp.' },
    han: 'Hạn gặp Mộ hợp với việc tích lũy, cam kết dài hạn; không hợp đổi mới, mạo hiểm hay thay đổi lớn.',
    hoaGiai: 'Cát tinh (Tử Phủ, Khoa Quyền Lộc, Lộc Tồn, Khôi Việt) giảm tính trì trệ; bản thân nên chủ động linh hoạt, gần người năng động.' };

  P['Bệnh'] = { nguon: 'https://tuvi.vn/sao-benh-la-gi-giai-nghia-nguon-goc-va-ung-dung-thuc-tien-trong-tu-vi-phong-thuy-a2544',
    tomTat: 'Sao vòng Tràng Sinh, chủ giai đoạn sức lực sa sút, dễ mệt, dễ ốm. Thân bài lẫn với sao hạn Cửu Diệu và gọi là hung tinh mức trung bình, hành Thủy. Ảnh hưởng chính là sức khỏe và tinh thần, công việc chỉ bị kéo theo gián tiếp.',
    tot: 'Đi cùng cát tinh thì tác hại giảm, cơ thể hồi phục tốt hơn.',
    xau: 'Gặp Đà La, Kình Dương thì vấn đề sức khỏe nặng hơn: dễ bệnh hô hấp, tiêu hóa, mãn tính, lo âu kéo dài.',
    cung: { 'Mệnh': 'Thể trạng dễ mệt, cần nghỉ ngơi, tránh làm quá sức.' },
    han: 'Năm gặp sao Bệnh dễ ốm, người già, trẻ nhỏ, thai phụ chịu nặng hơn; bài cho là mạnh nhất vào tháng 2, 6, 10 âm lịch. Không nhất thiết phải hoãn việc lớn.',
    hoaGiai: 'Bài không nêu sao hóa giải cụ thể ngoài cát tinh chung; khuyên khám định kỳ, sống điều độ.' };

  P['Suy'] = { nguon: 'https://tuvi.vn/sao-suy-la-gi-giai-thich-da-chieu-ve-sao-suy-trong-tu-vi-va-y-nghia-tieng-viet-h-a2541',
    tomTat: 'Sao thứ sáu vòng Tràng Sinh, đứng sau Đế Vượng: năng lượng bắt đầu đi xuống. Chủ sự giảm sút về sức khỏe, tiền bạc, công việc; không nặng bằng Tử và Tuyệt.',
    tot: 'Gặp Thiên Khôi, Thiên Việt hoặc cát tinh thì thành giai đoạn lùi để chuẩn bị, giảm bớt khó khăn.',
    xau: 'Xung chiếu với Bệnh, Tử hoặc gặp hung tinh thì khó khăn dồn dập, dễ khủng hoảng tinh thần hay mất mát lớn.',
    cung: { 'Mệnh': 'Sức khỏe cần để ý, hay mệt mỏi.', 'Tài Bạch': 'Tài chính đi xuống, phải tiết kiệm, cẩn thận đầu tư.', 'Quan Lộc': 'Công việc trở ngại, có thể bị giáng chức hoặc đình trệ.', 'Phu Thê': 'Tình cảm qua giai đoạn thử thách, cần kiên nhẫn.' },
    han: 'Vận Suy nên giữ nguồn lực, củng cố nền tảng, học thêm, tránh mạo hiểm và mở rộng.',
    hoaGiai: 'Thiên Khôi, Thiên Việt; Thiên Tài, Thiên Lộc ở Tài Bạch làm giảm tác động xấu.' };

  P['Đế Vượng'] = { nguon: 'https://tuvi.vn/sao-de-vuong-y-nghia-vai-tro-and-ung-dung-trong-tu-vi-phong-thuy-a2540',
    tomTat: 'Sao đỉnh cao của vòng Tràng Sinh, chủ quyền lực, thịnh vượng, năng lực tổ chức và lãnh đạo. Là cát tinh; mặt trái là dễ độc đoán, kiêu ngạo, tham công việc bỏ bê gia đình.',
    tot: 'Đóng Mệnh, Tài, Quan hoặc Dần Thân Tỵ Hợi, gặp Tử Vi, Thiên Phủ, Thiên Lộc, Lộc Tồn, Thiên Tài, Thiên Mã thì thành cách mạnh về quyền và tiền.',
    xau: 'Gặp Kình Dương, Đà La, Hỏa Tinh hoặc bị Thái Tuế chiếu thì suy yếu; quá mạnh mà thiếu sao điều hòa thì kiêu ngạo, áp đặt.',
    cung: { 'Mệnh': 'Tự tin, quyết đoán, có khí chất lãnh đạo, tiềm năng thành công lớn; cần tránh tự mãn.', 'Tài Bạch': 'Giỏi tạo và giữ tiền, thu nhập cao; dễ quá tự tin mà đầu tư liều.', 'Quan Lộc': 'Vị trí lý tưởng: lên cao, được tin cậy, hợp quản lý cấp cao.', 'Thiên Di': 'Ra ngoài, làm ăn với nước ngoài dễ thành công.', 'Phu Thê': 'Dễ lấy người có địa vị hoặc được bạn đời đỡ sự nghiệp; cần tránh một bên lấn át.', 'Tử Tức': 'Con thông minh, có tài, có thể để lại cơ nghiệp cho con.' },
    han: 'Bài không nêu riêng hạn; chỉ nói các năm Thìn Tuất Sửu Mùi Đế Vượng có thể giảm, cần thận trọng việc lớn.',
    hoaGiai: 'Khi quá mạnh, cần sao điều hòa và bản thân khiêm tốn, lắng nghe, cân bằng gia đình.' };

  P['Lâm Quan'] = { nguon: 'https://tuvi.vn/sao-lam-quan-la-gi-y-nghia-dac-diem-va-ung-dung-trong-tu-vi-a2539',
    tomTat: 'Sao vòng Tràng Sinh, cát tinh chủ giai đoạn đang lên: thăng tiến, khẳng định bản thân, năng lực lãnh đạo. Mặt trái là tự cao, áp đặt, nôn nóng, căng thẳng vì áp lực.',
    tot: 'Gặp Lộc Tồn, Thiên Mã, Khôi Việt, Tả Hữu, Thiên Lương hoặc Khoa Quyền thì thăng tiến nhanh, có danh, có quý nhân.',
    xau: 'Gặp Hỏa Linh thì nóng vội gây họa; Địa Kiếp, Không Kiếp thì được rồi mất; Kình Dương thì va chạm, bị cô lập; Tuần Triệt thì thăng tiến chậm.',
    cung: { 'Mệnh': 'Cá tính mạnh, độc lập, tham vọng, uy nghiêm, dễ gặp may ở giai đoạn đầu sự nghiệp; dễ kiêu và độc đoán.', 'Quan Lộc': 'Lên nhanh, được giao trọng trách, có danh trong nghề; áp lực lớn.', 'Tài Bạch': 'Thu nhập tốt từ năng lực và vị trí quản lý; tham vọng vật chất cao.', 'Tật Ách': 'Sức đề kháng tốt nhưng dễ căng thẳng, bệnh vùng cổ họng, thần kinh.', 'Tử Tức': 'Con mạnh mẽ, độc lập, thành đạt; cha mẹ kỳ vọng cao dễ gây áp lực.', 'Điền Trạch': 'Có bất động sản giá trị, nhà cửa trang nghiêm; dễ tốn vì hình thức.', 'Phu Thê': 'Bạn đời có vị thế, giúp sự nghiệp; dễ tranh giành quyền trong nhà.', 'Nô Bộc': 'Quản lý cấp dưới tốt, được nể nhưng hơi nghiêm khắc.', 'Thiên Di': 'Đi xa gặp may, dễ tạo uy tín nơi xa.', 'Phúc Đức': 'Có phúc, mang danh dự cho dòng họ.' },
    han: 'Bài không nêu riêng về hạn.',
    hoaGiai: 'Bài không nêu sao hóa giải; khuyên khiêm tốn, kiểm soát cảm xúc, giữ sức khỏe.' };

  P['Quan Đới'] = { nguon: 'https://tuvi.vn/sao-quan-doi-y-nghia-vai-tro-and-ung-dung-trong-tu-vi-a2538',
    tomTat: 'Sao vòng Tràng Sinh, bài cho hành Kim, tính Dương. Chủ sự trưởng thành, đủ tư cách nhận chức vụ, công danh, quyền uy. Tài lộc chủ yếu từ lương bổng, phụ cấp, không phải kinh doanh.',
    tot: 'Gặp cát tinh, quý nhân, Tả Hữu (nhất là ở Quan Lộc) thì dễ được bổ nhiệm sớm; gặp Văn Xương, Văn Khúc thì lợi học hành.',
    xau: 'Gặp Kình Đà thì tranh quyền; Hỏa Linh thì áp lực, dễ mất chức; Không Kiếp thì chức hữu danh vô thực; Tang Hổ thì gián đoạn vì tang, bệnh; Thiên Hình thì kiện tụng.',
    cung: { 'Mệnh': 'Nghiêm túc, cá tính mạnh, có uy.', 'Tài Bạch': 'Tiền đến từ chức vụ, lương ổn định.', 'Quan Lộc': 'Công danh thuận, thăng tiến nhanh.', 'Điền Trạch': 'Nhà đất ổn định, giấy tờ rõ ràng.', 'Phụ Mẫu': 'Được cha mẹ, cấp trên nâng đỡ.', 'Phúc Đức': 'Phúc lộc bền, địa vị được công nhận.' },
    han: 'Bài không nêu riêng về hạn.',
    hoaGiai: 'Khi gặp hung tinh: tránh cạnh tranh gay gắt, tập trung chuyên môn, giữ quan hệ hòa hợp; không nêu sao giải.' };

  P['Mộc Dục'] = { nguon: 'https://tuvi.vn/sao-moc-duc-la-gi-y-nghia-vai-tro-anh-huong-va-huong-dan-chi-tiet-trong-tu-vi-a2537',
    tomTat: 'Sao thứ hai vòng Tràng Sinh, hành Thủy, thuộc dâm tinh (bại đào hoa). Chủ thích làm đẹp, chưng diện, ăn chơi, tính bất định, dễ bỏ dở giữa chừng; bài đánh giá nghiêng về xấu, nhất là cho gia đạo.',
    tot: 'Đắc địa và gặp sao tốt thì có tài, can đảm, công danh hiển đạt; đồng cung Văn Khúc là hợp cách (tài, quyền, lộc); gặp Tứ Linh thì đỗ đạt.',
    xau: 'Gặp sát tinh thì hiếu sắc, xa xỉ, xa cách người thân; gặp Hoa Cái, Thiên Riêu, Tham Lang thì dâm dật. Mệnh vô chính diệu gặp Mộc Dục thì học hành, công việc đứt đoạn.',
    cung: { 'Mệnh': 'Ưa đẹp, đa tình, thiếu kiên định; khó hưởng của tổ, sớm xa cha mẹ, dễ cô độc; nam khắc vợ con, nữ khó nuôi con đầu.', 'Phụ Mẫu': 'Nhiều ưu phiền, có thể mồ côi sớm.', 'Phúc Đức': 'Họ hàng lục đục, có người chết trẻ.', 'Điền Trạch': 'Tranh chấp nhà đất, hay dọn nhà, đi xa.', 'Quan Lộc': 'Hợp nghề kỹ thuật, kim hoàn, rèn; ở Dần tuổi Giáp, Kỷ thăng tiến, tuổi Bính, Mậu kém.', 'Nô Bộc': 'Bạn xấu, người giúp việc lười, bướng.', 'Thiên Di': 'Nên ở nhà, đi xa nhiều trắc trở.', 'Tật Ách': 'Bệnh tâm lý, buồn phiền; tim mạch, gân cốt; nữ kinh nguyệt thất thường, khó sinh.', 'Tài Bạch': 'Phải rất vất vả mới có tiền.', 'Tử Tức': 'Dễ sinh non, con khó nuôi.', 'Phu Thê': 'Dễ cưới chạy tang, góa bụa hoặc chia ly.' },
    han: 'Nhập hạn dễ sinh tai họa về tình cảm đôi lứa.',
    hoaGiai: 'Văn Khúc, Tứ Linh và các sao tốt làm giảm xấu; bài không nêu thêm.' };

  P['Tràng Sinh'] = { nguon: 'https://tuvi.vn/sao-truong-sinh-dinh-nghia-y-nghia-and-ung-dung-tron-ven-a2536',
    tomTat: 'Sao đứng đầu vòng Tràng Sinh, cát tinh chủ sinh khí, sức sống, tuổi thọ, khởi đầu bền vững. Mạnh về nền tảng lâu dài hơn là thành công nhanh.',
    tot: 'Đứng riêng hoặc có Thiên Đức, Nguyệt Đức, không bị xung phá thì hanh thông mọi mặt.',
    xau: 'Gặp Không Kiếp, Kình Dương, Linh Tinh hoặc Tuần Triệt thì bị kìm, phát triển khó; gặp Thiên Khốc, Bệnh Phù thì giảm lực, phải tự cố gắng nhiều.',
    cung: { 'Mệnh': 'Sức khỏe tốt, hồi phục nhanh, bền bỉ, thọ; rõ nhất sau 40 tuổi.', 'Tài Bạch': 'Tự lập tài chính sớm, nguồn thu ổn định.', 'Quan Lộc': 'Sự nghiệp đi lên từ gốc, bền, rõ sau 30 tuổi.', 'Thiên Di': 'Xa quê thuận, gặp quý nhân.', 'Phúc Đức': 'Hưởng phúc lâu, tâm hiền, hậu vận tốt.', 'Điền Trạch': 'Tạo dựng nhà đất sớm, tài sản ổn định.' },
    han: 'Bài không nêu riêng về hạn.',
    hoaGiai: 'Tự thân Tràng Sinh giúp phục hồi và giảm phần nào hung tinh; Thiên Đức, Nguyệt Đức tăng lực.' };

  P['Quan Phù'] = { nguon: 'https://tuvi.vn/sao-quan-phu-la-gi-dinh-nghia-vai-tro-va-anh-huong-cua-sao-quan-phu-a2535',
    tomTat: 'Sao thứ năm vòng Thái Tuế, hành Hỏa. Chủ lý luận, hùng biện, liên quan pháp luật, kiện tụng, thị phi; gặp sao xấu thì thù dai, đố kỵ, thích tranh chấp. Bài coi là sao xấu nhiều hơn tốt.',
    tot: 'Gặp Thái Tuế hội chiếu, Xương Khúc hoặc cát tinh thì giỏi lý luận, lợi nghề luật, việc pháp lý có lợi, có quý nhân.',
    xau: 'Gặp Kỵ, Đà thì mất ngủ vì kiện tụng; gặp Hình, Hổ thì tù tội; gặp Không Kiếp, Hình thì bị hãm hại, báo oán; gặp Tang, Hổ, Liêm thì tai nạn, tù tội.',
    cung: { 'Mệnh': 'Giỏi suy luận; nếu xấu thì thù dai, đố kỵ, dễ phản trắc, hay dính kiện cáo.', 'Nô Bộc': 'Dễ bị người dưới phản bội, bạn xấu hãm hại.', 'Quan Lộc': 'Hợp nghề luật; bị cạnh tranh, ganh ghét làm sự nghiệp ảnh hưởng.', 'Tử Tức': 'Đường con trắc trở: hiếm muộn, con bệnh tật hoặc khó nuôi.', 'Phu Thê': 'Tình duyên lận đận, cưới không chính thức hoặc không hợp; có thể nhiều đời vợ/chồng.', 'Tài Bạch': 'Phải cạnh tranh vất vả mới đủ ăn; hay tranh chấp, bị lừa, bị phản bội.' },
    han: 'Bài không nêu riêng về hạn.',
    hoaGiai: 'Khoa Quyền, Tả Hữu, Lộc Tồn ở Quan Lộc giúp vượt nạn; Xương Khúc giúp được che chở.' };

  P['Phục Binh'] = { nguon: 'https://tuvi.vn/sao-phuc-binh-la-gi-ban-chat-tac-dong-va-luan-giai-chi-tiet-trong-tu-vi-a2534',
    tomTat: 'Phụ tinh vòng Bác Sĩ, bài cho hành Thủy, là hung tinh. Chủ mai phục, việc ngầm, người hai mặt, nói xấu sau lưng, bệnh âm ỉ. Tác hại kéo dài, âm thầm; mặt tốt là cảnh giác, nhạy bén chiến lược.',
    tot: 'Gặp Thiên Lương, Văn Xương, Thiên Khôi, Thiên Việt, Tử Vi, Thiên Phủ thì tác hại giảm rõ, chuyển thành tính thận trọng và nhìn xa.',
    xau: 'Gặp Thiên Riêu, Kình Dương, Kiếp Sát, Thiên Không thì tác hại nhân lên: bị phản bội, lừa đảo bởi người quen, xung đột bùng phát sau thời gian âm ỉ.',
    cung: { 'Mệnh': 'Nhạy bén, biết đề phòng nhưng đa nghi, bất an.', 'Tài Bạch': 'Dễ mất tiền vì người quen, đối tác, đầu tư thiếu minh bạch.', 'Quan Lộc': 'Đồng nghiệp cạnh tranh ngầm, bị cản thăng tiến.', 'Điền Trạch': 'Tranh chấp tài sản, mâu thuẫn hàng xóm.', 'Phu Thê': 'Nghi kỵ trong hôn nhân, thiếu tin tưởng.', 'Tử Tức': 'Lo lắng thái quá, căng thẳng với con.', 'Phúc Đức': 'Âu lo, tâm lý bất an.', 'Thiên Di': 'Đi xa dễ gặp rủi ro, trắc trở.' },
    han: 'Bài không nêu riêng về hạn.',
    hoaGiai: 'Tử Vi, Thiên Phủ, Văn Xương, Thiên Lương, Khôi Việt làm nhẹ; bản thân giữ minh bạch, chọn lọc quan hệ.' };

  P['Đại Hao'] = { nguon: 'https://tuvi.vn/sao-dai-hao-la-gi-y-nghia-anh-huong-va-cach-hoa-giai-chi-tiet-trong-tu-vi-a2533',
    tomTat: 'Hung tinh thuộc Lục Bại, hành Hỏa, chủ hao tài lớn và đột ngột, kèm hao sức khỏe và mâu thuẫn vì tiền. Nặng hơn Tiểu Hao.',
    tot: 'Gặp cát tinh và sao giải thì mức thiệt hại có thể nhỏ hoặc không đáng kể.',
    xau: 'Gặp Kình Dương, Đà La, Địa Kiếp thì mất mát đến bất ngờ và nặng; cùng Tiểu Hao (Song Hao) thì tiền vào không kịp tiền ra.',
    cung: { 'Mệnh': 'Hào phóng tới xa xỉ, tiêu quá sức; dễ thương tích, bệnh tim mạch, tiêu hóa.', 'Tài Bạch': 'Vị trí xấu nhất: tiền đi nhanh, đầu tư dễ thất bại, chi phí lớn bất ngờ.', 'Điền Trạch': 'Nhà cửa bất ổn, hay dọn nhà, tốn sửa chữa, tranh chấp đất.', 'Quan Lộc': 'Sự nghiệp thăng trầm, công sức bỏ ra không tương xứng.', 'Nô Bộc': 'Người giúp việc, bạn bè không đáng tin, gây tổn thất.', 'Phúc Đức': 'Tinh thần kém, hay lo, phúc giảm.', 'Phụ Mẫu': 'Căng thẳng với cha mẹ, tốn kém vì gia đình.', 'Tử Tức': 'Con cái gây tốn kém, quan hệ khó.' },
    han: 'Nguy hiểm nhất khi hạn có Đại Hao cùng nhiều sao xấu, và lúc chuyển nhà, đổi việc, cưới hỏi; tránh đầu tư lớn, mạo hiểm.',
    hoaGiai: 'Cát tinh làm nhẹ, không triệt hẳn; bài chủ yếu khuyên lập quỹ dự phòng, kiểm soát chi tiêu.' };

  P['Trực Phù'] = { nguon: 'https://tuvi.vn/sao-truc-phu-y-nghia-luan-giai-and-ung-dung-trong-tu-vi-a2532',
    tomTat: 'Sao vòng Thái Tuế, bài cho hành Mộc, trung tính thiên cát. Chủ thẳng thắn, thật thà, trọng chữ tín, đời sống ổn định; nhược điểm là kém linh hoạt và dễ bị lợi dụng lòng tin. Tam hợp với Thiếu Âm, Long Đức.',
    tot: 'Gặp Tử Phủ thì lãnh đạo chân chính; Lương Đồng thì nhân cách cao; Xương Khúc thì học thuật kèm đạo đức; Nhật Nguyệt thì sự nghiệp ổn, được người quyền thế ủng hộ.',
    xau: 'Gặp Thái Tuế thì cứng, dễ va người quyền thế; Kình Đà thì thẳng tới gay gắt; Không Kiếp thì bị lừa, tổn thất; Hóa Kỵ thì sự thật thà thành điểm yếu.',
    cung: { 'Mệnh': 'Thẳng, giữ lời, được tin nhưng dễ thiệt thòi vì thật thà.', 'Phu Thê': 'Bạn đời chân thành, hôn nhân bền, ít lãng mạn.', 'Tài Bạch': 'Kiếm tiền chính đáng, đều đặn, ít đột phá; dễ bị lừa vì tin người.', 'Quan Lộc': 'Thăng tiến đều theo năng lực, ít nhảy vọt.', 'Điền Trạch': 'Nhà cửa bền, hợp an cư lâu.', 'Phúc Đức': 'Phúc lộc đều, đời yên.', 'Thiên Di': 'Đi xa có mục đích rõ, gặp người giúp thật lòng.', 'Tật Ách': 'Ít bệnh đột ngột, cần để ý bệnh mãn tính.', 'Huynh Đệ': 'Anh em, đồng nghiệp thật thà.', 'Tử Tức': 'Con hiền, trung thực, kém năng động.', 'Nô Bộc': 'Người dưới, bạn bè trung thành.' },
    han: 'Bài không nêu riêng về hạn.',
    hoaGiai: 'Khi gặp hung tinh, bài khuyên kiểm chứng trước khi tin người, học khéo léo; không nêu sao giải cụ thể.' };

  P['Hỷ Thần'] = { nguon: 'https://tuvi.vn/sao-hy-than-y-nghia-ung-dung-and-bang-so-sanh-tu-vi-a2531',
    tomTat: 'Cát tinh chủ niềm vui, tin mừng, hỷ sự (cưới hỏi, thăng chức). Bài cho hành Hỏa (phụ Thổ). Phần lớn bài nói về Hỷ Thần trong chọn ngày, ít luận trên lá số.',
    tot: 'Gặp Thiên Hỷ thì hỷ sự lớn; Hồng Loan thì tình duyên nở; Tử Vi thì công danh sáng; Lộc Tồn, Tài tinh thì tài lộc vượng.',
    xau: 'Đồng cung Đại Hao, Phá Toái, Thiên Hình thì vui trước buồn sau; bị Không Vong, Thái Tuế xung thì hiệu lực giảm mạnh.',
    cung: { 'Mệnh': 'Vận khí tốt, vui vẻ, hòa đồng.', 'Tài Bạch': 'Thu nhập tăng, có cơ hội tài chính mới.', 'Quan Lộc': 'Thăng tiến, công việc suôn sẻ.', 'Phu Thê': 'Tình cảm hòa hợp, thuận cưới hỏi.', 'Phúc Đức': 'Gia đình vui, sức khỏe tốt.', 'Điền Trạch': 'Nhà cửa yên, thuận mua bán nhà.' },
    han: 'Gặp Hỷ Thần thường có tin vui; năm Tam Tai, Thái Tuế xung thì nên thận trọng việc lớn.',
    hoaGiai: 'Bản thân Hỷ Thần được bài coi là sao giải: giảm Cô Thần, Quả Tú, Song Hao khi đi cùng sao tốt.' };

  P['Phi Liêm'] = { nguon: 'https://tuvi.vn/sao-phi-liem-la-gi-y-nghia-dac-tinh-and-ung-dung-chuyen-sau-trong-tu-vi-a2530',
    tomTat: 'Phụ tinh vòng Bác Sĩ (Lộc Tồn), bài cho hành Mộc, trung tính. Chủ biến động nhanh, đột ngột, linh hoạt, tự lập; dễ kéo theo thị phi và đào hoa. Tốt xấu tùy sao đi kèm.',
    tot: 'Gặp Lộc Tồn, Hóa Quyền thì thăng tiến đột ngột; Thiên Mã, Hóa Khoa thì đổi việc, chuyển nhà, du học thành công; Tả Hữu thì có quý nhân.',
    xau: 'Gặp Kình Đà thì tai họa, mất mát, đổ vỡ bất ngờ; Thái Tuế, Hỏa Tinh thì thị phi, kiện tụng; Đào Hoa, Hồng Loan hoặc Tham Lang thì tình cảm rối.',
    cung: { 'Mệnh': 'Đời nhiều thay đổi chỗ ở, việc làm; thích nghi nhanh nhưng thiếu kiên định.', 'Phụ Mẫu': 'Sớm tự lập, xa nhà.', 'Phúc Đức': 'Tâm trạng thất thường.', 'Điền Trạch': 'Hay đổi chỗ ở, mua bán nhà.', 'Quan Lộc': 'Hay đổi việc, đổi ngành; thường thành sau vài lần chuyển hướng.', 'Nô Bộc': 'Bạn bè hay thay, ít bền.', 'Thiên Di': 'Đi lại nhiều, phát triển ở xa.', 'Tật Ách': 'Dễ bệnh đột ngột.', 'Tài Bạch': 'Thu nhập lúc nhiều lúc ít, kiếm nhanh mất nhanh.', 'Tử Tức': 'Con độc lập, sớm xa nhà.', 'Phu Thê': 'Tình duyên nhiều thay đổi, hôn nhân thăng trầm.', 'Huynh Đệ': 'Anh em mỗi người một nơi, ít đỡ nhau.' },
    han: 'Năm hạn có Phi Liêm dễ có biến động lớn; tránh quyết định quan trọng lúc đang nhiều xáo trộn.',
    hoaGiai: 'Tử Vi, Thiên Lương, Thiên Phúc, Phúc Đức đi kèm làm biến động thành tích cực.' };

  P['Tấu Thư'] = { nguon: 'https://tuvi.vn/sao-tau-thu-giai-nghia-y-nghia-chuyen-sau-and-ung-dung-trong-tu-vi-phong-thuy-a2529',
    tomTat: 'Phụ tinh vòng Lộc Tồn, hành Kim, tính Dương, văn tinh phụ. Chủ văn thư, giấy tờ, hợp đồng, ăn nói, biện luận, thuyết phục. Cát khi gặp cát tinh, dễ dính tranh chấp giấy tờ khi gặp hung tinh.',
    tot: 'Gặp Văn Xương, Văn Khúc thì giỏi văn chương, học thuật; Tam Thai, Bát Tọa thì thuyết trình, thuyết phục giỏi, lên nhanh; Thiên Phủ, Thiên Tướng thì giỏi hành chính, công chức ổn định.',
    xau: 'Gặp Kình Dương, Đà La, Hỏa Tinh thì tranh chấp giấy tờ, kiện tụng; gặp Hóa Kỵ thì học hành, giấy tờ chậm trễ, giao tiếp trở ngại.',
    cung: { 'Mệnh': 'Ăn nói giỏi, tư duy logic, hợp truyền thông, giáo dục, luật; gặp hung tinh dễ thị phi.', 'Quan Lộc': 'Lên nhờ xử lý hồ sơ, thuyết phục cấp trên; hợp quản lý, hành chính.', 'Tài Bạch': 'Thu nhập từ viết lách, đàm phán, tư vấn pháp lý; dễ tranh chấp hợp đồng.', 'Tật Ách': 'Để ý thần kinh, căng thẳng, cơ quan phát âm; kiện tụng ảnh hưởng tinh thần.' },
    han: 'Bài chỉ khuyên kiểm kỹ văn bản trước khi ký, tránh tranh luận dẫn tới kiện tụng.',
    hoaGiai: 'Bài không nêu sao hóa giải; khuyên thận trọng ký kết.' };

  P['Tướng Quân'] = { nguon: 'https://tuvi.vn/sao-tuong-quan-la-gi-y-nghia-dac-tinh-va-ung-dung-trong-tu-vi-a2528',
    tomTat: 'Phụ tinh vòng Lộc Tồn, quyền tinh và võ tinh, bài cho hành Mộc. Chủ uy quyền, quyết đoán, trách nhiệm, kỷ luật, tính chủ động tấn công. Mặt trái là cứng nhắc, áp đặt, nóng.',
    tot: 'Gặp Lộc Tồn thì dựng nghiệp, tài lộc; Hóa Quyền thì quyền lực tăng mạnh; Khôi Việt thì sáng suốt, quyết đoán; Thiên Mã thì mở rộng cơ hội.',
    xau: 'Gặp Hỏa Linh thì xung đột, hấp tấp; Bệnh Phù thì áp lực làm suy sức khỏe; Kình Đà thì trở ngại bất ngờ, thương tích; Thiên Khốc thì thị phi, hiểu lầm.',
    cung: { 'Mệnh': 'Mạnh nhất: lãnh đạo bẩm sinh, gánh trách nhiệm; cứng nhắc, áp đặt.', 'Quan Lộc': 'Lên nhanh, được tin giao việc lớn; áp lực, dễ va đồng nghiệp.', 'Tài Bạch': 'Quản lý tiền tốt, chi có kế hoạch; quá thận trọng nên bỏ lỡ cơ hội.', 'Phụ Mẫu': 'Gia đình kỷ luật, có hiếu; đòi hỏi cao với người thân.', 'Phúc Đức': 'Tinh thần vững nhưng khó thư giãn.', 'Điền Trạch': 'Nhà ngăn nắp, quản lý tài sản tốt; quá cầu toàn.', 'Thiên Di': 'Tự lập khi ra ngoài, hợp làm xa; dễ cô đơn.', 'Tật Ách': 'Đề kháng tốt, nhưng dễ áp lực tâm lý kéo dài, huyết áp.', 'Phu Thê': 'Chung thủy, trọng trách nhiệm, thiếu lãng mạn.', 'Tử Tức': 'Con có kỷ luật; kỳ vọng cao dễ gây áp lực.', 'Huynh Đệ': 'Được tin, tôn trọng nhưng ít thân mật.' },
    han: 'Bài không nêu riêng về hạn.',
    hoaGiai: 'Bài không nêu sao giải; khuyên kiểm soát cảm xúc, cân bằng nghỉ ngơi, có kế hoạch dự phòng.' };

  P['Tiểu Hao'] = { nguon: 'https://tuvi.vn/sao-tieu-hao-la-gi-y-nghia-dac-diem-va-vai-tro-cua-sao-tieu-hao-trong-tu-vi-a2527',
    tomTat: 'Phụ tinh vòng Lộc Tồn, hung tinh cấp thấp, hành Hỏa. Chủ hao tài nhỏ nhưng đều đặn, chi tiêu vụn vặt khó kiểm soát, bệnh nhẹ dai dẳng, mâu thuẫn nhỏ. Mặt tích cực là tiền lưu thông, hào phóng.',
    tot: 'Gặp Hóa Lộc thì tiêu nhiều mà không thiếu, chi cho việc có lợi lâu dài; gặp Tử Vi, Thiên Phủ, Thiên Lương thì biết giữ tiền, phát hiện thất thoát sớm.',
    xau: 'Gặp Hóa Kỵ thì hao nặng, dễ nợ nần, kiện tụng; Linh Tinh, Hỏa Tinh thì mua sắm bốc đồng, dễ bị lừa; cùng Đại Hao thì vừa rỉ tiền vừa mất lớn.',
    cung: { 'Mệnh': 'Tiêu dễ dãi, không biết tiền đi đâu; hào phóng, dễ kết bạn.', 'Phụ Mẫu': 'Mâu thuẫn nhỏ thường xuyên với cha mẹ; tốn cho gia đình hoặc ít được đỡ.', 'Phúc Đức': 'Hay thấy thiếu dù đã đủ, tìm vui ở vật chất mà không thỏa.', 'Điền Trạch': 'Nhà hay hỏng vặt, tốn sửa chữa liên tục.', 'Quan Lộc': 'Công việc nhiều chi phí phát sinh, trở ngại nhỏ; chịu đầu tư cho bản thân.', 'Nô Bộc': 'Hào phóng với bạn nhưng dễ bị lợi dụng.', 'Thiên Di': 'Tốn kém đi lại, chuyến đi phát sinh chi phí.', 'Tật Ách': 'Bệnh nhỏ dai dẳng, tốn tiền thuốc men liên tục.', 'Tài Bạch': 'Vị trí điển hình: tiền chảy đi khó kiểm soát; có cát tinh thì nhạy cơ hội nhỏ sinh lời đều.', 'Tử Tức': 'Tốn nhiều cho con; lo lắng, va chạm nhỏ khi nuôi dạy.', 'Phu Thê': 'Cãi vặt thường xuyên; tốn cho gia đình.', 'Huynh Đệ': 'Hay phải đỡ anh em về tiền mà không được đáp lại.' },
    han: 'Cần để ý khi Tiểu Hao nhập hạn cùng sao xấu.',
    hoaGiai: 'Hóa Lộc, Tử Vi, Thiên Phủ, Thiên Lương giảm tính hao; còn lại là lập ngân sách, theo dõi chi tiêu.' };

  P['Thanh Long'] = { nguon: 'https://tuvi.vn/sao-thanh-long-la-gi-giai-ma-y-nghia-vai-tro-va-ung-dung-trong-tu-vi-phong-thuy-a2526',
    tomTat: 'Phụ tinh vòng Bác Sĩ, hành Thủy, cát tinh tượng dòng nước chảy. Chủ thông minh, nhanh trí, ăn nói trôi chảy, trực giác tốt, may mắn, hanh thông; liên quan giao thông thủy, hàng không, sinh nở thuận.',
    tot: 'Người mệnh Mộc hoặc Thủy gặp Thanh Long cùng Hóa Kỵ, Lưu Hà thì sự nghiệp có triển vọng lớn; ở Quan Lộc gặp Khoa Quyền, Tả Hữu, Lộc Tồn thì khởi sắc, có người cứu giúp.',
    xau: 'Bài ghi ở Tử Tức và Phu Thê lại là xấu (hiếm muộn, hôn nhân trắc trở); nội dung này trùng gần nguyên văn với bài Quan Phù nên độ tin cậy thấp.',
    cung: { 'Mệnh': 'Thông minh, nhanh nhạy, giỏi ứng đối, văn hay, nhiều may mắn; nên để ý bệnh tim mạch, máu huyết.', 'Nô Bộc': 'Bạn tốt, người giúp chăm chỉ; nếu bị phản thì nhận ra sớm.', 'Quan Lộc': 'Có uy quyền, tài lãnh đạo, công danh tiến nhanh; hay gặp cạnh tranh.', 'Tử Tức': 'Bài nói đường con trắc trở, hiếm muộn (nghi chép nhầm từ bài Quan Phù).', 'Phu Thê': 'Bài nói tình duyên lận đận, có thể nhiều đời vợ/chồng (nghi chép nhầm).', 'Tài Bạch': 'Phải cạnh tranh để đủ ăn, dễ tranh chấp tiền.', 'Phụ Mẫu': 'Cha mẹ có tiếng tăm, địa vị, ít xích mích.', 'Phúc Đức': 'Thọ nếu làm thiện, họ hàng có người hiển đạt; tình cảm hay bất hòa.', 'Điền Trạch': 'Lợi nhà đất, xây dựng, được thừa kế đất tốt.', 'Thiên Di': 'Ra ngoài có quyền, chỉ huy được người.', 'Tật Ách': 'Giải được tai bệnh nhỏ; tính nóng, hấp tấp dễ gặp rủi ro.' },
    han: 'Hạn gặp Thanh Long dễ có hỷ sự sinh con; cùng Cơ Nguyệt Đồng Lương thì hay đi máy bay.',
    hoaGiai: 'Bài không nêu.' };

  P['Lực Sĩ'] = { nguon: 'https://tuvi.vn/sao-luc-si-la-gi-y-nghia-dac-diem-and-anh-huong-trong-tu-vi-a2525',
    tomTat: 'Phụ tinh vòng Bác Sĩ, chủ sức khỏe, sức bền, ý chí, khả năng chịu áp lực. Bài gọi là trung tinh: thiên cát khi gặp cát tinh, thành hung (nóng, bạo) khi gặp sát tinh.',
    tot: 'Gặp Thiên Mã, Hóa Lộc thì thành công nơi xa, thu nhập từ sức lực; Thiên Khôi thì quyết đoán, lãnh đạo; Tử Phủ thì quyền uy vững; Thiên Trù thì khỏe, thọ.',
    xau: 'Gặp Kình Dương, Đà La, Địa Kiếp, Hỏa Linh thì nóng nảy, xung đột; Kình Dương cộng Hỏa Tinh dễ tai nạn, thương tích; bị Tuần Triệt thì sức mạnh không phát huy.',
    cung: { 'Mệnh': 'Rất mạnh: khỏe, kiên cường, thẳng tính, có thể cứng đầu.', 'Tài Bạch': 'Kiếm tiền bằng sự bền bỉ.', 'Quan Lộc': 'Ý chí vươn lên trong sự nghiệp.' },
    han: 'Bài không nêu riêng về hạn.',
    hoaGiai: 'Cát tinh (Xương, Khúc, Khôi, Việt) hướng sức mạnh vào việc tốt; khuyên kiểm soát nóng giận.' };

  P['Bác Sỹ'] = { nguon: 'https://tuvi.vn/sao-bac-sy-la-gi-y-nghia-cach-an-va-ung-dung-chuan-xac-trong-tu-vi-a2524',
    tomTat: 'Phụ tinh, bài cho hành Thủy, thuần cát. Chủ trí tuệ, học vấn, y thuật, sức khỏe và quý nhân có học; có khả năng làm nhẹ hung sát. (Bảng an sao trong bài theo chi năm sinh, khác cách an thông thường theo Lộc Tồn.)',
    tot: 'Gặp Thiên Đức, Nguyệt Đức thì học giỏi, đạo đức; Thiên Quý, Ân Quang thì được người có địa vị giúp; Thiên Tài, Hóa Lộc thì giàu nhờ trí tuệ; Thái Dương, Thái Âm thì nổi danh học thuật, y khoa.',
    xau: 'Bác Sỹ suy thì trí nhớ kém, học khó, sức khỏe không ổn, thiếu người giúp.',
    cung: { 'Mệnh': 'Thông minh, học giỏi, hợp nghiên cứu.', 'Phụ Mẫu': 'Cha mẹ có học, được quý nhân giúp.', 'Phúc Đức': 'Ít bệnh, phúc lộc, hậu vận tốt.', 'Điền Trạch': 'Nhà cửa yên, tài sản ổn định.', 'Quan Lộc': 'Thành công trong y, giáo dục.', 'Tài Bạch': 'Thu nhập ổn định từ trí tuệ, nghiên cứu.', 'Thiên Di': 'Du học, nghiên cứu ở xa thành công.', 'Tử Tức': 'Con thông minh, sáng tạo.' },
    han: 'Bài không nêu riêng về hạn.',
    hoaGiai: 'Bản thân Bác Sỹ là sao giải: gặp Kình Đà, Thiên Hình, Kiếp Sát thì làm nhẹ tai họa, thương tích.' };

  P['Lộc Tồn'] = { nguon: 'https://tuvi.vn/sao-loc-ton-la-gi-y-nghia-dac-diem-and-ung-dung-chi-tiet-a2523',
    tomTat: 'Cát tinh chủ tài lộc bền vững, của tích lũy, của thừa kế, lộc trời cho; tính chậm, chắc, ít biến động, khác Hóa Lộc là tiền tự tạo và lưu động. Không tự bảo đảm giàu nếu cả lá số xấu.',
    tot: 'Gặp Hóa Lộc là tổ hợp rất tốt (vừa có sẵn vừa tự tạo); gặp Tử Vi, Thiên Phủ, Tả Hữu thì càng giàu, sung túc.',
    xau: 'Gặp hung tinh, nhất là Địa Không, Địa Kiếp thì tiền đến rồi đi, dễ bị lừa, đầu tư thất bại; Lộc Tồn hãm thì khó tích lũy.',
    cung: { 'Mệnh': 'Phúc khí lớn, đời sung túc, ít thiếu tiền.', 'Tài Bạch': 'Dễ kiếm tiền, hợp tài chính, kinh doanh; có phái cho vị trí này vượng hơn ở Mệnh.', 'Quan Lộc': 'Công danh hanh thông, được trọng dụng.', 'Điền Trạch': 'Có lộc nhà đất, thừa kế hoặc đầu tư sinh lời.', 'Phúc Đức': 'Phúc dày, gia đạo êm, hậu vận ổn.', 'Phu Thê': 'Bạn đời giỏi, có tài lộc, là chỗ dựa.', 'Tử Tức': 'Con thành đạt, giúp đỡ cha mẹ.', 'Thiên Di': 'Đi xa, giao thương nước ngoài thuận.' },
    han: 'Vận hạn có Lộc Tồn chiếu là lúc thuận cho đầu tư lớn, mua nhà, mở rộng kinh doanh.',
    hoaGiai: 'Bài không nêu.' };

  P['Bệnh Phù'] = { nguon: 'https://tuvi.vn/sao-benh-phu-la-gi-luan-giai-chi-tiet-y-nghia-tac-dong-and-cach-hoa-giai-theo-tu-a2522',
    tomTat: 'Phụ tinh vòng Lộc Tồn, bại tinh, bài cho hành Thổ. Chủ bệnh âm ỉ, kéo dài, khó phát hiện sớm (thận, bài tiết, nội tiết, phù nề), kèm mệt mỏi, lo âu; gián tiếp làm hao tiền và căng thẳng gia đình.',
    tot: 'Gặp Tứ Đức (Thiên Đức, Nguyệt Đức, Thiên Phúc, Nguyệt Phúc) thì bệnh dễ chữa, hồi phục nhanh; Thiên Y, Hồng Loan thì gặp thầy gặp thuốc.',
    xau: 'Gặp Thái Tuế, Thiên Hình thì dễ bệnh nặng, phải mổ; Đại Hao, Tiểu Hao thì tốn viện phí; Thiên Không thì bệnh khó chẩn đoán; Kình Đà thì bệnh tái phát, khó dứt.',
    cung: { 'Mệnh': 'Thể trạng yếu từ nhỏ, dễ bệnh mãn tính, hồi phục chậm.', 'Phúc Đức': 'Tâm trạng bất ổn, dễ lo âu, khó vui.', 'Tài Bạch': 'Tốn tiền y tế, thu nhập thất thường vì sức khỏe.', 'Phu Thê': 'Vợ chồng căng thẳng, bạn đời có thể bệnh nặng.' },
    han: 'Đại, tiểu hạn gặp Bệnh Phù nên dự phòng tài chính cho chi phí y tế, để ý dấu hiệu mệt, phù nề kéo dài.',
    hoaGiai: 'Tứ Đức, Thiên Y, Hồng Loan; ngoài ra khám định kỳ, sống điều độ.' };

  P['Điếu Khách'] = { nguon: 'https://tuvi.vn/sao-dieu-khach-la-gi-y-nghia-and-ung-dung-trong-tu-vi-viet-nam-a2521',
    tomTat: 'Phụ tinh vòng Thái Tuế, hành Thủy, nghĩa gốc là khách viếng tang. Chủ biến động, giao tế, ăn chơi, phô trương, tiêu xài hoang phí; khó tích lũy, tình cảm nhiều nhưng không bền.',
    tot: 'Gặp Thiên Khôi, Thiên Việt thì dùng tài giao tiếp vào việc tốt; Tả Phù, Hữu Bật thì có mạng lưới quan hệ đỡ sự nghiệp.',
    xau: 'Gặp Tang Môn là tổ hợp rất xấu: mất của, bạn xấu, tổn danh dự; gặp Tuế Phá thì dễ bị lừa; gặp Quan Phù thì rắc rối pháp lý vì ăn chơi.',
    cung: { 'Mệnh': 'Hướng ngoại, thích được chú ý, giỏi xã giao; phô trương, tiêu cho giao tế.', 'Tài Bạch': 'Thu nhờ quan hệ nhưng chi nhiều, khó giữ tiền.', 'Phúc Đức': 'Tìm vui ở tiệc tùng, thiếu chiều sâu, dễ trống rỗng.', 'Quan Lộc': 'Hợp nghề giao tiếp, truyền thông; sự nghiệp phụ thuộc quan hệ, thiếu ổn định.' },
    han: 'Bài không nêu riêng về hạn.',
    hoaGiai: 'Khôi Việt, Tả Hữu làm giảm xấu; khuyên kiểm soát chi tiêu, tránh môi trường ăn chơi.' };

  P['Phúc Đức'] = { nguon: 'https://tuvi.vn/sao-phuc-duc-dinh-nghia-y-nghia-ung-dung-and-giai-thich-song-ngu-trong-tu-vi-dau-a2520',
    tomTat: 'Cát tinh phúc tinh, bài cho hành Thổ, chủ phúc phận, đức hạnh, được tổ tiên và thần linh che chở, tránh tai họa. Tác dụng bền, lâu dài, có khả năng giảm hung tinh. (Bài nêu cách an riêng theo can, khác cách an trong vòng Thái Tuế.)',
    tot: 'Gặp Thiên Phúc thì phúc tăng mạnh; Lộc Tồn thì tài lộc tăng; Thiên Quan thì công danh thuận.',
    xau: 'Bị Kình Dương, Đà La xung chiếu thì có trở ngại, nhưng nhẹ hơn nhiều so với không có Phúc Đức.',
    cung: { 'Mệnh': 'Sức khỏe tốt, hay thoát hiểm, đời bình an.', 'Phúc Đức': 'Đại cát: gia đình hòa thuận, con cháu hiếu thảo, thành đạt.', 'Quan Lộc': 'Được nâng đỡ, thăng tiến dễ.', 'Tài Bạch': 'Ít khi túng thiếu, nhiều cơ hội làm giàu.', 'Phu Thê': 'Hôn nhân hòa thuận, chung thủy.' },
    han: 'Bài không nêu riêng về hạn.',
    hoaGiai: 'Bản thân là sao giải: làm nhẹ Kình Dương; tăng lực bằng tích đức, làm thiện.' };

  P['Bạch Hổ'] = { nguon: 'https://tuvi.vn/sao-bach-ho-la-gi-y-nghia-dac-tinh-and-ung-dung-thuc-tien-trong-tu-vi-phong-thuy-a2519',
    tomTat: 'Hung tinh vòng Thái Tuế, hành Kim. Chủ thương tích, tai nạn (vật sắc, xe cộ, té ngã), phẫu thuật, nóng nảy, xung đột, kiện tụng, gia đạo bất an. Người già và người trẻ bốc đồng chịu nặng hơn.',
    tot: 'Gặp Thiên Quan, Ân Quang (bài viết Thiên Ân) hoặc ở Tý, Ngọ cùng Tả Phù, Hữu Bật thì chuyển thành sức mạnh bảo vệ, vượt khó.',
    xau: 'Đứng ở Dần, Mão, Thân, Dậu hoặc thiếu cát tinh thì dễ thương tích, mâu thuẫn, kiện cáo.',
    cung: { 'Phúc Đức': 'Chiếu mạnh dễ làm gia đình tan vỡ, bất hòa.', 'Phu Thê': 'Vợ chồng xung đột, dễ đổ vỡ.' },
    han: 'Hạn có Bạch Hổ chiếu mệnh dễ xung đột bất ngờ, tai nạn, trục trặc giấy tờ, kiện tụng, phải mổ; cần cẩn thận lái xe, vận hành máy.',
    hoaGiai: 'Thiên Quan, Ân Quang, Tả Hữu; còn lại bài khuyên cúng lễ, vật phẩm, giữ bình tĩnh.' };

  P['Long Đức'] = { nguon: 'https://tuvi.vn/sao-long-duc-y-nghia-anh-huong-and-ung-dung-trong-tu-vi-phong-thuy-a2518',
    tomTat: 'Cát tinh (phúc tinh) vòng Thái Tuế, bài cho hành Mộc. Chủ đức độ, quý nhân, che chở, giảm nhẹ hung tinh, nhất là họa liên quan con người, quan hệ; tác dụng bền, tích lũy dần.',
    tot: 'Đóng Mệnh, Quan, Tài, Điền, đồng cung Tử Vi, Thiên Phủ, Thiên Lương và không bị Kình Đà xung thì phát huy mạnh nhất.',
    xau: 'Bị Không Kiếp đồng cung hoặc chiếu thì yếu; lá số quá nhiều hung tinh thì khả năng giải bị lấn át.',
    cung: { 'Mệnh': 'Có đức, thu hút quý nhân, đời thuận.', 'Phụ Mẫu': 'Cha mẹ có phúc, nhà hòa thuận.', 'Phúc Đức': 'Phúc khí tăng, tâm an, ít trắc trở.', 'Điền Trạch': 'Nhà đất vững.', 'Quan Lộc': 'Được trọng dụng, lên nhanh.', 'Nô Bộc': 'Người dưới, đồng nghiệp trung thành.', 'Thiên Di': 'Đi xa gặp quý nhân.', 'Tài Bạch': 'Thu nhập ổn định, tích lũy tốt.', 'Tử Tức': 'Con hiếu thảo, có đức.', 'Phu Thê': 'Vợ chồng hòa thuận, giúp nhau.', 'Huynh Đệ': 'Anh em đoàn kết.', 'Tật Ách': 'Ít bệnh nặng, mau hồi phục.' },
    han: 'Bài không nêu riêng về hạn.',
    hoaGiai: 'Bản thân là sao giải: gặp Đà Kỵ thì họa thành cảnh báo, gặp Không Kiếp thì tổn thất giảm quá nửa (theo bài).' };

  P['Tuế Phá'] = { nguon: 'https://tuvi.vn/sao-tue-pha-la-gi-y-nghia-dac-diem-and-anh-huong-trong-tu-vi-a2517',
    tomTat: 'Bại tinh vòng Thái Tuế, đóng đối xung Thái Tuế, bài cho hành Hỏa. Chủ phá cách, phản kháng, đối đầu người có quyền, biến động đột ngột; nếu biết dẫn hướng thì thành sức đổi mới, cải cách.',
    tot: 'Gặp Tử Vi, Thiên Phủ thì thành người cải cách có ảnh hưởng; Thiên Mã, Lộc Tồn thì biến động mang cơ hội; Xương Khúc thì sáng tạo vượt khuôn khổ.',
    xau: 'Gặp Thái Tuế thì xung đột cực mạnh; Kình Đà thì tranh chấp, kiện tụng, tai nạn; Hỏa Linh thì sự cố lửa, điện; Tang Môn, Bạch Hổ thì hại sức khỏe, tinh thần.',
    cung: { 'Mệnh': 'Cá tính mạnh, đi ngược đám đông, đời nhiều biến động; để ý răng miệng, tiêu hóa.', 'Tài Bạch': 'Tiền thăng trầm, có ý tưởng kiếm tiền nhưng dễ chi đột xuất, đầu tư hỏng.', 'Quan Lộc': 'Khó theo lối mòn, dễ va cấp trên; hợp tự làm chủ.', 'Phúc Đức': 'Tâm trạng dao động, nhiều thử thách tinh thần.', 'Điền Trạch': 'Nhà cửa hay sự cố, phải đổi chỗ ở nhiều lần.' },
    han: 'Năm Tuế Phá chiếu dễ biến động lớn, xung đột với người quyền thế; thận trọng quyết định quan trọng.',
    hoaGiai: 'Tử Vi, Thiên Phủ chế được tính phá; còn lại khuyên kiểm soát nóng giận.' };

  P['Tử Phù'] = { nguon: 'https://tuvi.vn/sao-tu-phu-la-gi-giai-ma-y-nghia-tac-dong-and-hoa-giai-a2516',
    tomTat: 'Phụ tinh vòng Thái Tuế, thân bài xếp vào hung tinh nhẹ (phần tóm tắt đầu bài lại gọi là sao quý nhân, mâu thuẫn). Chủ buồn phiền, rắc rối nhỏ, tang thương, ảnh hưởng tinh thần nhiều hơn thể chất.',
    tot: 'Gặp Thiên Quan, Thiên Phúc thì có người quyền thế giúp; Thiên Đức, Nguyệt Đức thì giảm xấu; Lộc Tồn thì có tiền vượt khó; Hóa Khoa thì sáng suốt giải quyết.',
    xau: 'Gặp Đà La thì trì trệ; Kình Dương thì tai nạn, tổn thương; Hỏa Tinh thì nóng giận gây mâu thuẫn; Không Kiếp thì tổn thất lớn về tiền, danh dự.',
    cung: { 'Mệnh': 'Hay buồn, lo âu; gặp hung tinh dễ khủng hoảng tâm lý.', 'Tài Bạch': 'Chi hơn thu, mất tiền vô lý; gặp hung tinh dễ bị lừa, mất lớn.', 'Quan Lộc': 'Công việc bấp bênh, bị gièm pha; gặp hung tinh dễ mất chức.', 'Phúc Đức': 'Phúc không trọn, buồn trong lòng; gặp hung tinh mất người thân.', 'Điền Trạch': 'Nhà hay hỏng vặt; gặp hung tinh dễ cháy, hư nặng.', 'Phu Thê': 'Vợ chồng cãi vặt; gặp hung tinh dễ ly thân.', 'Tử Tức': 'Con khó bảo một thời gian; gặp hung tinh con gây phiền lớn.', 'Phụ Mẫu': 'Ít gắn kết, hiểu lầm với cha mẹ.', 'Huynh Đệ': 'Bất hòa vì tiền, trách nhiệm.' },
    han: 'Mạnh nhất ở đại hạn khoảng 28–42 tuổi; tiểu hạn thường chỉ tác động rõ 2–3 tháng.',
    hoaGiai: 'Thiên Quan, Thiên Phúc, Thiên Đức, Nguyệt Đức, Giải Thần, Lộc Tồn, Hóa Khoa.' };
})(window.TuViTextPlus);
window.TuViRules = (window.TuViRules || []).concat((function(){
  var B = 'https://tuvi.vn/';
  var U = {
    tuyet: B+'sao-tuyet-la-gi-y-nghia-va-tac-dong-cua-sao-tuyet-trong-tu-vi-a2546',
    mo: B+'sao-mo-la-gi-giai-nghia-and-y-nghia-chuyen-sau-cua-sao-mo-trong-tu-vi-a2545',
    benh: B+'sao-benh-la-gi-giai-nghia-nguon-goc-va-ung-dung-thuc-tien-trong-tu-vi-phong-thuy-a2544',
    suy: B+'sao-suy-la-gi-giai-thich-da-chieu-ve-sao-suy-trong-tu-vi-va-y-nghia-tieng-viet-h-a2541',
    dv: B+'sao-de-vuong-y-nghia-vai-tro-and-ung-dung-trong-tu-vi-phong-thuy-a2540',
    lq: B+'sao-lam-quan-la-gi-y-nghia-dac-diem-va-ung-dung-trong-tu-vi-a2539',
    qd: B+'sao-quan-doi-y-nghia-vai-tro-and-ung-dung-trong-tu-vi-a2538',
    md: B+'sao-moc-duc-la-gi-y-nghia-vai-tro-anh-huong-va-huong-dan-chi-tiet-trong-tu-vi-a2537',
    ts: B+'sao-truong-sinh-dinh-nghia-y-nghia-and-ung-dung-tron-ven-a2536',
    qp: B+'sao-quan-phu-la-gi-dinh-nghia-vai-tro-va-anh-huong-cua-sao-quan-phu-a2535',
    pb: B+'sao-phuc-binh-la-gi-ban-chat-tac-dong-va-luan-giai-chi-tiet-trong-tu-vi-a2534',
    dh: B+'sao-dai-hao-la-gi-y-nghia-anh-huong-va-cach-hoa-giai-chi-tiet-trong-tu-vi-a2533',
    tp: B+'sao-truc-phu-y-nghia-luan-giai-and-ung-dung-trong-tu-vi-a2532',
    ht: B+'sao-hy-than-y-nghia-ung-dung-and-bang-so-sanh-tu-vi-a2531',
    pl: B+'sao-phi-liem-la-gi-y-nghia-dac-tinh-and-ung-dung-chuyen-sau-trong-tu-vi-a2530',
    tt: B+'sao-tau-thu-giai-nghia-y-nghia-chuyen-sau-and-ung-dung-trong-tu-vi-phong-thuy-a2529',
    tq: B+'sao-tuong-quan-la-gi-y-nghia-dac-tinh-va-ung-dung-trong-tu-vi-a2528',
    th: B+'sao-tieu-hao-la-gi-y-nghia-dac-diem-va-vai-tro-cua-sao-tieu-hao-trong-tu-vi-a2527',
    tl: B+'sao-thanh-long-la-gi-giai-ma-y-nghia-vai-tro-va-ung-dung-trong-tu-vi-phong-thuy-a2526',
    ls: B+'sao-luc-si-la-gi-y-nghia-dac-diem-and-anh-huong-trong-tu-vi-a2525',
    bs: B+'sao-bac-sy-la-gi-y-nghia-cach-an-va-ung-dung-chuan-xac-trong-tu-vi-a2524',
    lt: B+'sao-loc-ton-la-gi-y-nghia-dac-diem-and-ung-dung-chi-tiet-a2523',
    bp: B+'sao-benh-phu-la-gi-luan-giai-chi-tiet-y-nghia-tac-dong-and-cach-hoa-giai-theo-tu-a2522',
    dk: B+'sao-dieu-khach-la-gi-y-nghia-and-ung-dung-trong-tu-vi-viet-nam-a2521',
    pd: B+'sao-phuc-duc-dinh-nghia-y-nghia-ung-dung-and-giai-thich-song-ngu-trong-tu-vi-dau-a2520',
    bh: B+'sao-bach-ho-la-gi-y-nghia-dac-tinh-and-ung-dung-thuc-tien-trong-tu-vi-phong-thuy-a2519',
    ld: B+'sao-long-duc-y-nghia-anh-huong-and-ung-dung-trong-tu-vi-phong-thuy-a2518',
    tph: B+'sao-tue-pha-la-gi-y-nghia-dac-diem-and-anh-huong-trong-tu-vi-a2517',
    tuphu: B+'sao-tu-phu-la-gi-giai-ma-y-nghia-tac-dong-and-hoa-giai-a2516'
  };
  function R(o){
    var d = { cung: 'any', chi: null, dongCung: [], tamPhuong: [], giap: [], khongCo: [], coMotTrong: [], dac: null, canNam: null, chiNam: null, gioiTinh: null, amDuong: null, tuanTriet: null };
    for (var k in o) d[k] = o[k];
    d.id = 'tvvn3-' + o.id;
    return d;
  }
  return [
    // Tuyệt
    R({ id: 'tuyet-hao', ten: 'Tuyệt gặp Hao', sao: ['Tuyệt'], coMotTrong: ['Đại Hao','Tiểu Hao'], loai: 'xau', y: 'Tổn thất tài sản nhanh và nặng; dễ phá sản, lỗ lớn hoặc mất của vì sự cố.', nguon: U.tuyet }),
    R({ id: 'tuyet-kiep', ten: 'Tuyệt gặp Kiếp', sao: ['Tuyệt'], coMotTrong: ['Địa Kiếp','Kiếp Sát'], loai: 'xau', y: 'Tai họa bất ngờ, thay đổi đột ngột ngoài dự tính.', nguon: U.tuyet }),
    R({ id: 'tuyet-daohoa', ten: 'Tuyệt gặp Đào Hoa', sao: ['Tuyệt','Đào Hoa'], loai: 'xau', y: 'Tình cảm đổ vỡ, thất bại trong chuyện yêu đương.', nguon: U.tuyet }),
    R({ id: 'tuyet-ma', ten: 'Tuyệt gặp Thiên Mã', sao: ['Tuyệt','Thiên Mã'], loai: 'honhop', y: 'Phải đổi chỗ ở, di chuyển vì hoàn cảnh bắt buộc chứ không do muốn.', nguon: U.tuyet }),
    R({ id: 'tuyet-duc', ten: 'Tuyệt gặp Thiên/Nguyệt Đức', sao: ['Tuyệt'], coMotTrong: ['Thiên Đức','Nguyệt Đức'], loai: 'honhop', y: 'Vẫn gặp khó nhưng có quý nhân giúp hoặc bất ngờ tìm được lối thoát.', nguon: U.tuyet }),
    R({ id: 'tuyet-menh', ten: 'Tuyệt thủ Mệnh', sao: ['Tuyệt'], cung: 'Mệnh', loai: 'xau', y: 'Thể chất và tinh thần suy giảm rõ, khó phát huy sở trường; cần nhìn lại bản thân để điều chỉnh.', nguon: U.tuyet }),
    R({ id: 'tuyet-tai', ten: 'Tuyệt tại Tài Bạch', sao: ['Tuyệt'], cung: 'Tài Bạch', loai: 'xau', y: 'Tiền hao, đầu tư dễ lỗ, khó tích lũy; nên cắt chi tiêu, tránh đầu tư rủi ro.', nguon: U.tuyet }),
    R({ id: 'tuyet-phuthe', ten: 'Tuyệt tại Phu Thê', sao: ['Tuyệt'], cung: 'Phu Thê', loai: 'xau', y: 'Hôn nhân rạn nứt, dễ chia tay, ly hôn.', nguon: U.tuyet }),
    // Mộ
    R({ id: 'mo-tuphu', ten: 'Mộ gặp Tử Phủ', sao: ['Mộ'], coMotTrong: ['Tử Vi','Thiên Phủ'], loai: 'tot', y: 'Tích lũy tài sản giỏi, sự nghiệp ổn định, quản lý tiền tốt, nhìn xa.', nguon: U.mo }),
    R({ id: 'mo-tamhoa', ten: 'Mộ gặp Khoa Quyền Lộc', sao: ['Mộ'], coMotTrong: ['Hóa Khoa','Hóa Quyền','Hóa Lộc'], loai: 'tot', y: 'Của cải và danh vọng đến chậm mà chắc, nhờ kiên trì tích kinh nghiệm.', nguon: U.mo }),
    R({ id: 'mo-luongdong', ten: 'Mộ gặp Lương/Đồng', sao: ['Mộ'], coMotTrong: ['Thiên Lương','Thiên Đồng'], loai: 'tot', y: 'Tinh thần ổn định, giữ đạo đức và giá trị truyền thống tốt.', nguon: U.mo }),
    R({ id: 'mo-kinhda', ten: 'Mộ gặp Kình Đà', sao: ['Mộ'], coMotTrong: ['Kình Dương','Đà La'], loai: 'xau', y: 'Cứng đầu, bảo thủ quá mức, sự nghiệp và quan hệ bế tắc.', nguon: U.mo }),
    R({ id: 'mo-khongkiep', ten: 'Mộ gặp Không Kiếp', sao: ['Mộ'], coMotTrong: ['Địa Không','Địa Kiếp'], loai: 'xau', y: 'Khó khăn tích tụ kéo dài, có thể mắc nợ khó trả.', nguon: U.mo }),
    R({ id: 'mo-hoalinh', ten: 'Mộ gặp Hỏa Linh', sao: ['Mộ'], coMotTrong: ['Hỏa Tinh','Linh Tinh'], loai: 'xau', y: 'Trì trệ lâu rồi đổi thay đột ngột, đời sống mất cân bằng.', nguon: U.mo }),
    R({ id: 'mo-dien', ten: 'Mộ tại Điền Trạch', sao: ['Mộ'], cung: 'Điền Trạch', loai: 'tot', y: 'Giữ được nhà đất lâu dài, ít phải dời chỗ, hợp đầu tư bất động sản dài hạn.', nguon: U.mo }),
    R({ id: 'mo-kinh-quan', ten: 'Mộ – Kình Dương tại Quan Lộc', sao: ['Mộ','Kình Dương'], cung: 'Quan Lộc', loai: 'xau', y: 'Mắc kẹt trong sự nghiệp, có năng lực mà khó lên vì làm việc cứng nhắc.', nguon: U.mo }),
    // Bệnh
    R({ id: 'benh-kinhda', ten: 'Bệnh gặp Kình Đà', sao: ['Bệnh'], coMotTrong: ['Kình Dương','Đà La'], loai: 'xau', y: 'Sức khỏe phải đặc biệt chú ý: dễ bệnh hô hấp, tiêu hóa, mãn tính.', nguon: U.benh }),
    // Suy
    R({ id: 'suy-khoiviet', ten: 'Suy gặp Khôi Việt', sao: ['Suy'], coMotTrong: ['Thiên Khôi','Thiên Việt'], loai: 'honhop', y: 'Giai đoạn lùi một bước để tiến; khó khăn giảm, có thời gian tái tạo sức.', nguon: U.suy }),
    R({ id: 'suy-tai', ten: 'Suy tại Tài Bạch', sao: ['Suy'], cung: 'Tài Bạch', loai: 'xau', y: 'Tài chính đi xuống, phải tiết kiệm, thận trọng khi đầu tư.', nguon: U.suy }),
    R({ id: 'suy-tai-loc', ten: 'Suy tại Tài có Thiên Tài/Lộc', sao: ['Suy'], cung: 'Tài Bạch', coMotTrong: ['Thiên Tài','Lộc Tồn','Hóa Lộc'], loai: 'honhop', y: 'Có sao tài hỗ trợ nên tác động xấu của Suy lên tiền bạc nhẹ hơn.', nguon: U.suy }),
    R({ id: 'suy-quan', ten: 'Suy tại Quan Lộc', sao: ['Suy'], cung: 'Quan Lộc', loai: 'xau', y: 'Sự nghiệp gặp trở ngại, dễ đình trệ hoặc bị giáng chức.', nguon: U.suy }),
    // Đế Vượng
    R({ id: 'dv-tai-loc', ten: 'Đế Vượng tại Tài gặp Tài Lộc', sao: ['Đế Vượng'], cung: 'Tài Bạch', coMotTrong: ['Thiên Tài','Lộc Tồn','Hóa Lộc'], loai: 'tot', y: 'Thành công tài chính vượt trội, thu nhập cao, nhiều nguồn; tránh tự tin quá mà đầu tư liều.', nguon: U.dv }),
    R({ id: 'dv-tuphu', ten: 'Đế Vượng gặp Tử Phủ', sao: ['Đế Vượng'], coMotTrong: ['Tử Vi','Thiên Phủ','Thiên Mã'], loai: 'tot', y: 'Tạo cách mạnh về quyền lực và thịnh vượng.', nguon: U.dv }),
    R({ id: 'dv-hung', ten: 'Đế Vượng gặp sát tinh', sao: ['Đế Vượng'], coMotTrong: ['Kình Dương','Đà La','Hỏa Tinh','Thái Tuế'], loai: 'xau', y: 'Sức mạnh của Đế Vượng bị suy giảm, khó phát huy quyền và lộc.', nguon: U.dv }),
    R({ id: 'dv-tusinh', ten: 'Đế Vượng ở Tứ Sinh', sao: ['Đế Vượng'], chi: ['Dần','Thân','Tỵ','Hợi'], loai: 'tot', y: 'Bài cho rằng Đế Vượng phát huy mạnh nhất tại Dần, Thân, Tỵ, Hợi.', nguon: U.dv }),
    R({ id: 'dv-quan', ten: 'Đế Vượng tại Quan Lộc', sao: ['Đế Vượng'], cung: 'Quan Lộc', loai: 'tot', y: 'Vị trí lý tưởng cho sự nghiệp: lên vị trí cao, được tin trọng, hợp quản lý cấp cao.', nguon: U.dv }),
    R({ id: 'dv-thiendi', ten: 'Đế Vượng tại Thiên Di', sao: ['Đế Vượng'], cung: 'Thiên Di', loai: 'tot', y: 'Xa quê, làm ăn với nước ngoài dễ thành công.', nguon: U.dv }),
    // Lâm Quan
    R({ id: 'lq-loc', ten: 'Lâm Quan gặp Lộc Tồn', sao: ['Lâm Quan','Lộc Tồn'], loai: 'tot', y: 'Tài lộc và sự nghiệp cùng mạnh: lên nhanh, thu nhập cao, được giao trọng trách.', nguon: U.lq }),
    R({ id: 'lq-ma', ten: 'Lâm Quan gặp Thiên Mã', sao: ['Lâm Quan','Thiên Mã'], loai: 'tot', y: 'Cơ hội rộng, thành công khi xa quê, làm ăn nhiều nơi.', nguon: U.lq }),
    R({ id: 'lq-khoiviet', ten: 'Lâm Quan gặp Khôi Việt', sao: ['Lâm Quan'], coMotTrong: ['Thiên Khôi','Thiên Việt'], loai: 'tot', y: 'Học thức cao, dễ có danh tiếng và thành tựu học thuật.', nguon: U.lq }),
    R({ id: 'lq-tahuu', ten: 'Lâm Quan gặp Tả Hữu', sao: ['Lâm Quan'], coMotTrong: ['Tả Phù','Hữu Bật'], loai: 'tot', y: 'Quý nhân phù trợ, quan hệ rộng, lên chức nhờ người ủng hộ.', nguon: U.lq }),
    R({ id: 'lq-luong', ten: 'Lâm Quan gặp Thiên Lương', sao: ['Lâm Quan','Thiên Lương'], loai: 'tot', y: 'Phát triển bền, chính trực, được tin dùng ở vị trí cần uy tín.', nguon: U.lq }),
    R({ id: 'lq-hoalinh', ten: 'Lâm Quan gặp Hỏa Linh', sao: ['Lâm Quan'], coMotTrong: ['Hỏa Tinh','Linh Tinh'], loai: 'xau', y: 'Nóng nảy, quyết định vội vàng, thất bại vì hấp tấp, mâu thuẫn nặng nơi làm việc.', nguon: U.lq }),
    R({ id: 'lq-khongkiep', ten: 'Lâm Quan gặp Không Kiếp', sao: ['Lâm Quan'], coMotTrong: ['Địa Không','Địa Kiếp'], loai: 'xau', y: 'Thành quả không bền: được đề bạt rồi bị hạ, tài sản mất sau thành công lớn.', nguon: U.lq }),
    R({ id: 'lq-tuantriet', ten: 'Lâm Quan bị Tuần Triệt', sao: ['Lâm Quan'], tuanTriet: true, loai: 'xau', y: 'Đường tiến thân bị cản, thăng tiến chậm, phải gấp đôi nỗ lực.', nguon: U.lq }),
    R({ id: 'lq-kinh', ten: 'Lâm Quan gặp Kình Dương', sao: ['Lâm Quan','Kình Dương'], loai: 'xau', y: 'Cứng đầu, va chạm cấp trên, dễ bị cô lập trong tập thể.', nguon: U.lq }),
    R({ id: 'lq-kinh-menh', ten: 'Lâm Quan – Kình Dương tại Mệnh', sao: ['Lâm Quan','Kình Dương'], cung: 'Mệnh', loai: 'xau', y: 'Tính quá cứng, hay áp đặt, nhiều mâu thuẫn nơi làm việc dù có năng lực.', nguon: U.lq }),
    R({ id: 'lq-loc-khoaquyen', ten: 'Lâm Quan, Lộc Tồn, Khoa/Quyền đồng cung', sao: ['Lâm Quan','Lộc Tồn'], coMotTrong: ['Hóa Khoa','Hóa Quyền'], loai: 'tot', y: 'Tài năng phát huy tối đa, dễ đạt danh vọng và địa vị cao.', nguon: U.lq }),
    R({ id: 'lq-tai-thaitue', ten: 'Lâm Quan tại Tài gặp Thái Tuế', sao: ['Lâm Quan','Thái Tuế'], cung: 'Tài Bạch', loai: 'honhop', y: 'Tài lộc dồi dào nhưng nhiều biến động, đầu tư dễ sóng gió.', nguon: U.lq }),
    R({ id: 'lq-tulinh', ten: 'Lâm Quan gặp Tứ Linh', sao: ['Lâm Quan'], coMotTrong: ['Long Trì','Phượng Các','Bạch Hổ','Hoa Cái'], loai: 'tot', y: 'Được hỗ trợ cả phúc lộc, học vấn, quý nhân; sự nghiệp, học hành thuận.', nguon: U.lq }),
    // Quan Đới
    R({ id: 'qd-tahuu-quan', ten: 'Quan Đới tại Quan Lộc gặp Tả Hữu', sao: ['Quan Đới'], cung: 'Quan Lộc', coMotTrong: ['Tả Phù','Hữu Bật'], loai: 'tot', y: 'Dễ được bổ nhiệm quản lý từ trẻ, lên nhanh trong hành chính, công quyền.', nguon: U.qd }),
    R({ id: 'qd-xuongkhuc', ten: 'Quan Đới gặp Xương Khúc', sao: ['Quan Đới'], coMotTrong: ['Văn Xương','Văn Khúc'], loai: 'tot', y: 'Lợi học vấn, thi cử đỗ đạt (bài nhấn mạnh khi ở Phúc Đức hoặc Tài Bạch).', nguon: U.qd }),
    R({ id: 'qd-kinhda', ten: 'Quan Đới gặp Kình Đà', sao: ['Quan Đới'], coMotTrong: ['Kình Dương','Đà La'], loai: 'xau', y: 'Tranh giành quyền lực, công danh bị cản, hay mâu thuẫn đồng nghiệp.', nguon: U.qd }),
    R({ id: 'qd-hoalinh', ten: 'Quan Đới gặp Hỏa Linh', sao: ['Quan Đới'], coMotTrong: ['Hỏa Tinh','Linh Tinh'], loai: 'xau', y: 'Áp lực lớn, dễ mất chức, bị chỉ trích, điều tra.', nguon: U.qd }),
    R({ id: 'qd-khongkiep', ten: 'Quan Đới gặp Không Kiếp', sao: ['Quan Đới'], coMotTrong: ['Địa Không','Địa Kiếp'], loai: 'xau', y: 'Địa vị không bền, chức chỉ trên danh nghĩa, dễ mất uy tín.', nguon: U.qd }),
    R({ id: 'qd-tangho', ten: 'Quan Đới gặp Tang Hổ', sao: ['Quan Đới'], coMotTrong: ['Tang Môn','Bạch Hổ'], loai: 'xau', y: 'Công danh gián đoạn vì tang chế, bệnh tật.', nguon: U.qd }),
    R({ id: 'qd-hinh', ten: 'Quan Đới gặp Thiên Hình', sao: ['Quan Đới','Thiên Hình'], loai: 'xau', y: 'Dễ vướng kiện tụng, tranh chấp pháp lý trong công việc.', nguon: U.qd }),
    // Mộc Dục
    R({ id: 'md-vankhuc', ten: 'Mộc Dục đồng cung Văn Khúc', sao: ['Mộc Dục','Văn Khúc'], loai: 'tot', y: 'Hợp cách: chủ tài lộc, quyền chức, phúc lộc hanh thông.', nguon: U.md }),
    R({ id: 'md-dam', ten: 'Mộc Dục gặp dâm tinh', sao: ['Mộc Dục'], coMotTrong: ['Hoa Cái','Thiên Riêu','Tham Lang'], loai: 'xau', y: 'Tính dâm dật, phóng túng, quan hệ tình dục bừa bãi.', nguon: U.md }),
    R({ id: 'md-menh-sat', ten: 'Mộc Dục tại Mệnh gặp sát tinh', sao: ['Mộc Dục'], cung: 'Mệnh', coMotTrong: ['Kình Dương','Đà La','Địa Không','Địa Kiếp','Hỏa Tinh','Linh Tinh'], loai: 'xau', y: 'Hiếu sắc, xa xỉ, thiếu sáng suốt, thiên vị; tai họa nối nhau, xa cách cha mẹ anh em.', nguon: U.md }),
    R({ id: 'md-vcd', ten: 'Mệnh vô chính diệu có Mộc Dục', sao: ['Mộc Dục'], cung: 'Mệnh', khongCo: ['Tử Vi','Thiên Cơ','Thái Dương','Vũ Khúc','Thiên Đồng','Liêm Trinh','Thiên Phủ','Thái Âm','Tham Lang','Cự Môn','Thiên Tướng','Thiên Lương','Thất Sát','Phá Quân'], loai: 'xau', y: 'Học hành, công việc hay đứt đoạn, học nhiều mà khó thành danh.', nguon: U.md }),
    R({ id: 'md-quan-dan-tot', ten: 'Mộc Dục tại Quan Lộc ở Dần (Giáp, Kỷ)', sao: ['Mộc Dục'], cung: 'Quan Lộc', chi: ['Dần'], canNam: ['Giáp','Kỷ'], loai: 'tot', y: 'Gặp thời, công danh suôn sẻ, thăng tiến dần.', nguon: U.md }),
    R({ id: 'md-quan-dan-xau', ten: 'Mộc Dục tại Quan Lộc ở Dần (Bính, Mậu)', sao: ['Mộc Dục'], cung: 'Quan Lộc', chi: ['Dần'], canNam: ['Bính','Mậu'], loai: 'xau', y: 'Cùng vị trí nhưng tuổi Bính, Mậu thì công danh không tốt.', nguon: U.md }),
    R({ id: 'md-quan-tulinh', ten: 'Mộc Dục tại Quan Lộc gặp Tứ Linh', sao: ['Mộc Dục'], cung: 'Quan Lộc', coMotTrong: ['Long Trì','Phượng Các','Bạch Hổ','Hoa Cái'], loai: 'tot', y: 'Thành danh học vấn, vinh hiển khoa bảng và sự nghiệp.', nguon: U.md }),
    R({ id: 'md-tutuc-satkinh', ten: 'Mộc Dục tại Tử Tức gặp Sát, Kình', sao: ['Mộc Dục','Thất Sát','Kình Dương'], cung: 'Tử Tức', loai: 'xau', y: 'Bài nói chịu cảnh vô sinh.', nguon: U.md }),
    R({ id: 'md-tutuc-khongkiep', ten: 'Mộc Dục tại Tử Tức gặp Không Kiếp', sao: ['Mộc Dục'], cung: 'Tử Tức', coMotTrong: ['Địa Không','Địa Kiếp'], loai: 'xau', y: 'Sinh nhiều nhưng giữ được ít, liên quan sảy, phá thai.', nguon: U.md }),
    // Tràng Sinh
    R({ id: 'ts-duc', ten: 'Tràng Sinh gặp Thiên/Nguyệt Đức', sao: ['Tràng Sinh'], coMotTrong: ['Thiên Đức','Nguyệt Đức'], loai: 'tot', y: 'Tràng Sinh vượng: năng lượng tốt phát huy tối đa, hanh thông nhiều mặt.', nguon: U.ts }),
    R({ id: 'ts-phacach', ten: 'Tràng Sinh bị phá cách', sao: ['Tràng Sinh'], coMotTrong: ['Địa Không','Địa Kiếp','Kình Dương','Linh Tinh'], loai: 'xau', y: 'Bị kìm hãm, phát triển khó, phải kiên trì và cẩn trọng.', nguon: U.ts }),
    R({ id: 'ts-tuantriet', ten: 'Tràng Sinh gặp Tuần Triệt', sao: ['Tràng Sinh'], tuanTriet: true, loai: 'xau', y: 'Sinh khí bị chặn, phát triển chậm, khó khăn ban đầu nhiều.', nguon: U.ts }),
    R({ id: 'ts-suy', ten: 'Tràng Sinh gặp Khốc/Bệnh Phù', sao: ['Tràng Sinh'], coMotTrong: ['Thiên Khốc','Bệnh Phù'], loai: 'honhop', y: 'Tràng Sinh suy: vẫn còn tác dụng tốt nhưng phải tự nỗ lực nhiều hơn.', nguon: U.ts }),
    R({ id: 'ts-tai-kinh', ten: 'Tràng Sinh – Kình Dương tại Tài', sao: ['Tràng Sinh','Kình Dương'], cung: 'Tài Bạch', loai: 'honhop', y: 'Đầu đời làm ăn nhiều trở ngại, sau khoảng 35 tuổi tài chính mới ổn định.', nguon: U.ts }),
    // Quan Phù
    R({ id: 'qp-thaitue', ten: 'Quan Phù hội Thái Tuế', sao: ['Quan Phù'], tamPhuong: ['Thái Tuế'], loai: 'honhop', y: 'Thiên về luật, tòa án: lợi nghề pháp lý, có nền móng thăng tiến; cũng dễ dính kiện tụng, thị phi.', nguon: U.qp }),
    R({ id: 'qp-xuongkhuc', ten: 'Quan Phù gặp Xương Khúc', sao: ['Quan Phù'], coMotTrong: ['Văn Xương','Văn Khúc'], loai: 'tot', y: 'Được lợi trong việc pháp luật, có quý nhân, được che chở.', nguon: U.qp }),
    R({ id: 'qp-kyda', ten: 'Quan Phù gặp Kỵ Đà', sao: ['Quan Phù'], coMotTrong: ['Hóa Kỵ','Đà La'], loai: 'xau', y: 'Tai tiếng, kiện cáo bất ngờ, mất ăn mất ngủ; có thể bị người thân, người dưới phản.', nguon: U.qp }),
    R({ id: 'qp-hinh-ho', ten: 'Quan Phù, Thiên Hình hội Bạch Hổ', sao: ['Quan Phù','Thiên Hình'], tamPhuong: ['Bạch Hổ'], loai: 'xau', y: 'Kiện cáo, có thể bị tù.', nguon: U.qp }),
    R({ id: 'qp-hinh-khongkiep', ten: 'Quan Phù, Thiên Hình gặp Không Kiếp', sao: ['Quan Phù','Thiên Hình'], coMotTrong: ['Địa Không','Địa Kiếp'], loai: 'xau', y: 'Bị người lạ hãm hại, báo oán, thậm chí mưu sát vì thù riêng.', nguon: U.qp }),
    R({ id: 'qp-liem-tangho', ten: 'Quan Phù, Liêm Trinh gặp Tang Hổ', sao: ['Quan Phù','Liêm Trinh'], coMotTrong: ['Tang Môn','Bạch Hổ'], loai: 'xau', y: 'Nguy cơ tù tội, kiện cáo, tai nạn; gia đạo có tang vì báo thù, phản bội.', nguon: U.qp }),
    R({ id: 'qp-pha-hinh-phuthe', ten: 'Quan Phù, Phá Quân, Thiên Hình tại Phu Thê', sao: ['Quan Phù','Phá Quân','Thiên Hình'], cung: 'Phu Thê', loai: 'xau', y: 'Vợ chồng khó tránh ly thân, ly dị hoặc kiện tụng nhau.', nguon: U.qp }),
    R({ id: 'qp-quan-cat', ten: 'Quan Phù tại Quan Lộc gặp cát tinh', sao: ['Quan Phù'], cung: 'Quan Lộc', coMotTrong: ['Hóa Khoa','Hóa Quyền','Tả Phù','Hữu Bật','Lộc Tồn'], loai: 'tot', y: 'Số khởi sắc, được nhiều người cứu giúp, dần vượt qua đại nạn.', nguon: U.qp }),
    R({ id: 'qp-menh-hung', ten: 'Quan Phù tại Mệnh gặp sao xấu', sao: ['Quan Phù'], cung: 'Mệnh', coMotTrong: ['Kình Dương','Đà La','Địa Không','Địa Kiếp','Hóa Kỵ','Thiên Hình'], loai: 'xau', y: 'Thù dai, đố kỵ, ưa kiện cáo; hay bị báo thù, thưa kiện, người dưới hãm hại ngầm.', nguon: U.qp }),
    // Phục Binh
    R({ id: 'pb-cat', ten: 'Phục Binh gặp cát tinh', sao: ['Phục Binh'], coMotTrong: ['Thiên Lương','Văn Xương','Thiên Khôi','Tử Vi','Thiên Phủ'], loai: 'honhop', y: 'Tác hại giảm nhiều; tính ngầm chuyển thành thận trọng, biết phòng rủi ro, đọc được ý đối phương.', nguon: U.pb }),
    R({ id: 'pb-hung', ten: 'Phục Binh gặp hung tinh', sao: ['Phục Binh'], coMotTrong: ['Thiên Riêu','Thiên Không','Kiếp Sát'], loai: 'xau', y: 'Tác hại nhân lên: biến cố lớn, bị người quen phản bội, lừa đảo.', nguon: U.pb }),
    R({ id: 'pb-kinh', ten: 'Phục Binh gặp Kình Dương', sao: ['Phục Binh','Kình Dương'], loai: 'xau', y: 'Xung đột âm ỉ lâu ngày rồi bùng phát dữ dội.', nguon: U.pb }),
    R({ id: 'pb-quan-khoiviet', ten: 'Phục Binh tại Quan Lộc gặp Khôi Việt', sao: ['Phục Binh'], cung: 'Quan Lộc', coMotTrong: ['Thiên Khôi','Thiên Việt'], loai: 'honhop', y: 'Môi trường có cạnh tranh ngầm nhưng chuyển được thành khả năng nhìn xa, làm chiến lược.', nguon: U.pb }),
    R({ id: 'pb-phuthe', ten: 'Phục Binh tại Phu Thê', sao: ['Phục Binh'], cung: 'Phu Thê', loai: 'xau', y: 'Vợ chồng nghi kỵ, thiếu tin nhau; cần nói chuyện thẳng, tránh giấu giếm.', nguon: U.pb }),
    // Đại Hao
    R({ id: 'dh-hung', ten: 'Đại Hao gặp sát tinh', sao: ['Đại Hao'], coMotTrong: ['Kình Dương','Đà La','Địa Kiếp'], loai: 'xau', y: 'Tổn thất tài chính đến bất ngờ và nặng nề hơn nhiều.', nguon: U.dh }),
    R({ id: 'dh-tai', ten: 'Đại Hao tại Tài Bạch', sao: ['Đại Hao'], cung: 'Tài Bạch', loai: 'xau', y: 'Tiền đi nhanh, đầu tư dễ thất bại, chi phí lớn bất ngờ; nên lập quỹ dự phòng.', nguon: U.dh }),
    R({ id: 'dh-songhao', ten: 'Song Hao', sao: ['Đại Hao'], tamPhuong: ['Tiểu Hao'], loai: 'xau', y: 'Vừa hao vặt đều đặn vừa mất lớn đột ngột: tiền vào không kịp tiền ra.', nguon: U.dh }),
    R({ id: 'dh-songhao-tai', ten: 'Song Hao chiếu Tài Bạch', sao: ['Đại Hao'], cung: 'Tài Bạch', tamPhuong: ['Tiểu Hao'], loai: 'xau', y: 'Thu nhập cao vẫn khó giữ, chi phí phát sinh liên tục, khó kiểm soát dòng tiền.', nguon: U.dh }),
    // Trực Phù
    R({ id: 'tp-tuphu', ten: 'Trực Phù gặp Tử Phủ', sao: ['Trực Phù'], coMotTrong: ['Tử Vi','Thiên Phủ'], loai: 'tot', y: 'Lãnh đạo chính trực, được cấp trên giao trọng trách.', nguon: U.tp }),
    R({ id: 'tp-luongdong', ten: 'Trực Phù gặp Lương/Đồng', sao: ['Trực Phù'], coMotTrong: ['Thiên Lương','Thiên Đồng'], loai: 'tot', y: 'Nhân cách cao, lòng trong sáng, hay làm việc thiện.', nguon: U.tp }),
    R({ id: 'tp-xuongkhuc', ten: 'Trực Phù gặp Xương Khúc', sao: ['Trực Phù'], coMotTrong: ['Văn Xương','Văn Khúc'], loai: 'tot', y: 'Học thuật đi cùng đạo đức, hợp nghề dạy học, nghiên cứu.', nguon: U.tp }),
    R({ id: 'tp-nhatnguyet', ten: 'Trực Phù gặp Nhật Nguyệt', sao: ['Trực Phù'], coMotTrong: ['Thái Dương','Thái Âm'], loai: 'tot', y: 'Sự nghiệp ổn, được người có quyền ủng hộ.', nguon: U.tp }),
    R({ id: 'tp-kinhda', ten: 'Trực Phù gặp Kình Đà', sao: ['Trực Phù'], coMotTrong: ['Kình Dương','Đà La'], loai: 'xau', y: 'Thẳng thắn thành gay gắt, thiếu khéo, dễ bị hiểu lầm.', nguon: U.tp }),
    R({ id: 'tp-khongkiep', ten: 'Trực Phù gặp Không Kiếp', sao: ['Trực Phù'], coMotTrong: ['Địa Không','Địa Kiếp'], loai: 'xau', y: 'Lòng tin bị lợi dụng, dễ bị lừa gây tổn thất tiền bạc, tình cảm.', nguon: U.tp }),
    R({ id: 'tp-ky', ten: 'Trực Phù gặp Hóa Kỵ', sao: ['Trực Phù','Hóa Kỵ'], loai: 'xau', y: 'Thật thà quá mức thành điểm yếu, dễ bị người khác lợi dụng.', nguon: U.tp }),
    R({ id: 'tp-tamhop', ten: 'Thiếu Âm – Long Đức – Trực Phù', sao: ['Trực Phù'], tamPhuong: ['Thiếu Âm','Long Đức'], loai: 'tot', y: 'Cân bằng trí tuệ, phúc đức và chân thật: thành công bền, được kính trọng.', nguon: U.tp }),
    R({ id: 'tp-tai-diakhong', ten: 'Trực Phù tại Tài gặp Địa Không', sao: ['Trực Phù','Địa Không'], cung: 'Tài Bạch', loai: 'xau', y: 'Nhiều lần bị đối tác lừa; cần kiểm chứng kỹ trước khi tin.', nguon: U.tp }),
    // Hỷ Thần
    R({ id: 'ht-hongloan-phuthe', ten: 'Hỷ – Hồng tương phùng tại Phu Thê', sao: ['Hỷ Thần','Hồng Loan'], cung: 'Phu Thê', loai: 'tot', y: 'Rất tốt cho hôn nhân, tình cảm, cưới hỏi.', nguon: U.ht }),
    R({ id: 'ht-thienhy', ten: 'Hỷ Thần gặp Thiên Hỷ', sao: ['Hỷ Thần','Thiên Hỷ'], loai: 'tot', y: 'Niềm vui nhân đôi, đại cát cho hỷ sự, lễ cưới.', nguon: U.ht }),
    R({ id: 'ht-tuvi', ten: 'Hỷ Thần gặp Tử Vi', sao: ['Hỷ Thần','Tử Vi'], loai: 'tot', y: 'Công danh rực rỡ, sự nghiệp phát triển.', nguon: U.ht }),
    R({ id: 'ht-hung', ten: 'Hỷ Thần gặp Phá Toái/Thiên Hình', sao: ['Hỷ Thần'], coMotTrong: ['Phá Toái','Thiên Hình','Đại Hao'], loai: 'honhop', y: 'Niềm vui bị giảm, dễ vui trước buồn sau; cân nhắc kỹ việc quan trọng.', nguon: U.ht }),
    // Phi Liêm
    R({ id: 'pl-quyen', ten: 'Phi Liêm gặp Hóa Quyền', sao: ['Phi Liêm','Hóa Quyền'], loai: 'tot', y: 'Thăng tiến đột ngột, được cất nhắc nhanh, bất ngờ.', nguon: U.pl }),
    R({ id: 'pl-loc-menh', ten: 'Phi Liêm chiếu Lộc Tồn tại Mệnh', sao: ['Lộc Tồn'], cung: 'Mệnh', tamPhuong: ['Phi Liêm'], loai: 'honhop', y: 'Tài lộc biến động: có thể giàu nhanh nhưng cũng dễ mất của.', nguon: U.pl }),
    R({ id: 'pl-kinhda', ten: 'Phi Liêm gặp Kình Đà', sao: ['Phi Liêm'], coMotTrong: ['Kình Dương','Đà La'], loai: 'xau', y: 'Tai họa bất ngờ: tai nạn, mất mát, quan hệ đổ vỡ đột ngột.', nguon: U.pl }),
    R({ id: 'pl-daohoa', ten: 'Phi Liêm gặp Đào Hồng', sao: ['Phi Liêm'], coMotTrong: ['Đào Hoa','Hồng Loan'], loai: 'honhop', y: 'Đào hoa, nhiều mối quan hệ, dễ vướng tình tay ba.', nguon: U.pl }),
    R({ id: 'pl-daohoa-phuthe', ten: 'Phi Liêm, Đào Hoa, Hồng Loan tại Phu Thê', sao: ['Phi Liêm','Đào Hoa','Hồng Loan'], cung: 'Phu Thê', loai: 'honhop', y: 'Đời sống tình cảm phong phú, có thể trải qua nhiều mối quan hệ.', nguon: U.pl }),
    R({ id: 'pl-ma-khoa', ten: 'Phi Liêm gặp Thiên Mã, Hóa Khoa', sao: ['Phi Liêm','Thiên Mã','Hóa Khoa'], loai: 'tot', y: 'Thay đổi tích cực: chuyển nhà, đổi việc, du học thành công.', nguon: U.pl }),
    R({ id: 'pl-khoa-quan', ten: 'Phi Liêm – Hóa Khoa tại Quan Lộc', sao: ['Phi Liêm','Hóa Khoa'], cung: 'Quan Lộc', loai: 'tot', y: 'Sự nghiệp có bước đột phá, hay đổi vị trí nhưng theo hướng tốt.', nguon: U.pl }),
    R({ id: 'pl-thaitue-hoa', ten: 'Phi Liêm, Thái Tuế, Hỏa Tinh ở Tứ Sinh/Tứ Chính', sao: ['Phi Liêm','Thái Tuế','Hỏa Tinh'], chi: ['Hợi','Mão','Dậu','Tỵ'], loai: 'xau', y: 'Thị phi, hiểu lầm, tranh chấp không đáng có, có thể thành kiện tụng.', nguon: U.pl }),
    R({ id: 'pl-tahuu', ten: 'Phi Liêm đắc địa (Tả Hữu)', sao: ['Phi Liêm'], coMotTrong: ['Tả Phù','Hữu Bật'], loai: 'tot', y: 'Có quý nhân phù trợ trong các lần biến động.', nguon: U.pl }),
    R({ id: 'pl-tham', ten: 'Phi Liêm gặp Tham Lang', sao: ['Phi Liêm','Tham Lang'], loai: 'xau', y: 'Dễ sinh đào hoa, thị phi trong chuyện tình cảm.', nguon: U.pl }),
    // Tấu Thư
    R({ id: 'tt-xuongkhuc', ten: 'Tấu Thư gặp Xương Khúc', sao: ['Tấu Thư'], coMotTrong: ['Văn Xương','Văn Khúc'], loai: 'tot', y: 'Tài văn chương, học thuật xuất sắc; hợp nghiên cứu, giảng dạy, sáng tác.', nguon: U.tt }),
    R({ id: 'tt-thaitoa', ten: 'Tấu Thư gặp Thai Tọa', sao: ['Tấu Thư'], coMotTrong: ['Tam Thai','Bát Tọa'], loai: 'tot', y: 'Thuyết trình, thuyết phục giỏi, thăng tiến nhanh.', nguon: U.tt }),
    R({ id: 'tt-phutuong', ten: 'Tấu Thư gặp Phủ Tướng', sao: ['Tấu Thư'], coMotTrong: ['Thiên Phủ','Thiên Tướng'], loai: 'tot', y: 'Giỏi hành chính, giấy tờ; sự nghiệp công chức, thư ký cấp cao ổn định.', nguon: U.tt }),
    R({ id: 'tt-hung', ten: 'Tấu Thư gặp Kình Đà Hỏa', sao: ['Tấu Thư'], coMotTrong: ['Kình Dương','Đà La','Hỏa Tinh'], loai: 'xau', y: 'Dễ tranh chấp giấy tờ, kiện tụng; phải rất cẩn thận khi ký hợp đồng.', nguon: U.tt }),
    R({ id: 'tt-ky', ten: 'Tấu Thư gặp Hóa Kỵ', sao: ['Tấu Thư','Hóa Kỵ'], loai: 'xau', y: 'Học hành, giấy tờ chậm trễ, giao tiếp trở ngại.', nguon: U.tt }),
    R({ id: 'tt-menh-luong', ten: 'Tấu Thư – Thiên Lương tại Mệnh', sao: ['Tấu Thư','Thiên Lương'], cung: 'Mệnh', loai: 'tot', y: 'Hay thành công trong ngành luật, tư vấn chính sách, giáo dục đại học.', nguon: U.tt }),
    // Tướng Quân
    R({ id: 'tq-loc', ten: 'Tướng Quân hội Lộc Tồn', sao: ['Tướng Quân'], tamPhuong: ['Lộc Tồn'], loai: 'tot', y: 'Tăng khả năng dựng nghiệp và tài lộc.', nguon: U.tq }),
    R({ id: 'tq-quyen', ten: 'Tướng Quân gặp Hóa Quyền', sao: ['Tướng Quân','Hóa Quyền'], loai: 'tot', y: 'Quyền lực và khả năng lãnh đạo tăng mạnh.', nguon: U.tq }),
    R({ id: 'tq-ma', ten: 'Tướng Quân gặp Thiên Mã', sao: ['Tướng Quân','Thiên Mã'], loai: 'honhop', y: 'Nhiều cơ hội, đi lại nhiều, cũng nhiều biến động.', nguon: U.tq }),
    R({ id: 'tq-khoiviet', ten: 'Tướng Quân gặp Khôi Việt', sao: ['Tướng Quân'], coMotTrong: ['Thiên Khôi','Thiên Việt'], loai: 'tot', y: 'Sáng suốt, quyết đoán, có chuyên môn sâu.', nguon: U.tq }),
    R({ id: 'tq-hoalinh', ten: 'Tướng Quân gặp Hỏa Linh', sao: ['Tướng Quân'], coMotTrong: ['Hỏa Tinh','Linh Tinh'], loai: 'xau', y: 'Dễ xung đột, tranh chấp, hành động vội vàng nóng nảy.', nguon: U.tq }),
    R({ id: 'tq-benhphu', ten: 'Tướng Quân hội Bệnh Phù', sao: ['Tướng Quân'], tamPhuong: ['Bệnh Phù'], loai: 'xau', y: 'Áp lực công việc làm suy sức khỏe, nhất là huyết áp, tim mạch, bài tiết.', nguon: U.tq }),
    R({ id: 'tq-kinhda', ten: 'Tướng Quân gặp Kình Đà', sao: ['Tướng Quân'], coMotTrong: ['Kình Dương','Đà La'], loai: 'xau', y: 'Bị cản trở bất ngờ, dễ thương tích; cần kế hoạch dự phòng.', nguon: U.tq }),
    R({ id: 'tq-khoc', ten: 'Tướng Quân gặp Thiên Khốc', sao: ['Tướng Quân','Thiên Khốc'], loai: 'xau', y: 'Dễ vướng thị phi, tranh chấp, hiểu lầm; nên giữ lời, tránh cãi vã.', nguon: U.tq }),
    // Tiểu Hao
    R({ id: 'th-hoaloc', ten: 'Tiểu Hao gặp Hóa Lộc', sao: ['Tiểu Hao','Hóa Lộc'], loai: 'honhop', y: 'Chi nhiều nhưng không thiếu vì thu đều; tiền chi cho việc có lợi lâu dài.', nguon: U.th }),
    R({ id: 'th-cat', ten: 'Tiểu Hao gặp Tử/Phủ/Lương', sao: ['Tiểu Hao'], coMotTrong: ['Tử Vi','Thiên Phủ','Thiên Lương'], loai: 'honhop', y: 'Có hao nhưng biết quản tiền, có dự phòng, rút bài học từ mất mát nhỏ.', nguon: U.th }),
    R({ id: 'th-ky', ten: 'Tiểu Hao gặp Hóa Kỵ', sao: ['Tiểu Hao','Hóa Kỵ'], loai: 'xau', y: 'Hao tài nặng, dễ nợ nần, kiện tụng; tiêu theo cảm xúc hoặc vì tin nhầm người.', nguon: U.th }),
    R({ id: 'th-hoalinh', ten: 'Tiểu Hao gặp Hỏa Linh', sao: ['Tiểu Hao'], coMotTrong: ['Hỏa Tinh','Linh Tinh'], loai: 'xau', y: 'Mua sắm bốc đồng, đầu tư sai, dễ bị dụ, mua phải hàng lỗi.', nguon: U.th }),
    R({ id: 'th-tai-ky-songhao', ten: 'Tiểu Hao tại Tài gặp Kỵ và Đại Hao', sao: ['Tiểu Hao','Hóa Kỵ'], cung: 'Tài Bạch', tamPhuong: ['Đại Hao'], loai: 'xau', y: 'Vừa mất tiền nhỏ liên tục vừa tổn thất lớn vì quyết định vội hoặc rắc rối pháp lý.', nguon: U.th }),
    R({ id: 'th-tai-loc', ten: 'Tiểu Hao tại Tài có Lộc', sao: ['Tiểu Hao'], cung: 'Tài Bạch', coMotTrong: ['Lộc Tồn','Hóa Lộc'], loai: 'honhop', y: 'Chi phí phát sinh nhiều nhưng nhờ để ý chi tiết mà tối ưu được, lợi nhuận tăng về sau.', nguon: U.th }),
    // Thanh Long
    R({ id: 'tl-quan-cat', ten: 'Thanh Long tại Quan Lộc gặp cát tinh', sao: ['Thanh Long'], cung: 'Quan Lộc', coMotTrong: ['Hóa Khoa','Hóa Quyền','Tả Phù','Hữu Bật','Lộc Tồn'], loai: 'tot', y: 'Số khởi sắc, có người cứu giúp, công danh tiến nhanh.', nguon: U.tl }),
    R({ id: 'tl-ky-luuha', ten: 'Thanh Long gặp Kỵ hoặc Lưu Hà tại Mệnh', sao: ['Thanh Long'], cung: 'Mệnh', coMotTrong: ['Hóa Kỵ','Lưu Hà'], loai: 'tot', y: 'Như rồng gặp nước: nhiều triển vọng gây dựng sự nghiệp (bài nhấn mạnh người mệnh Mộc, Thủy).', nguon: U.tl }),
    R({ id: 'tl-phuthe', ten: 'Thanh Long tại Phu Thê', sao: ['Thanh Long'], cung: 'Phu Thê', loai: 'xau', y: 'Bài ghi tình duyên lận đận, hôn nhân trắc trở (đoạn này trùng gần nguyên văn bài Quan Phù, độ tin cậy thấp).', nguon: U.tl }),
    // Lực Sĩ
    R({ id: 'ls-ma', ten: 'Lực Sĩ gặp Thiên Mã', sao: ['Lực Sĩ','Thiên Mã'], loai: 'tot', y: 'Bền bỉ trên đường xa, thành công nơi xa; đổi lại ít ổn định, xa nhà.', nguon: U.ls }),
    R({ id: 'ls-loc', ten: 'Lực Sĩ gặp Hóa Lộc', sao: ['Lực Sĩ','Hóa Lộc'], loai: 'tot', y: 'Thu nhập tốt từ công việc dùng sức; dễ bị vật chất chi phối.', nguon: U.ls }),
    R({ id: 'ls-ma-loc', ten: 'Lực Sĩ, Hóa Lộc, Thiên Mã', sao: ['Lực Sĩ','Hóa Lộc','Thiên Mã'], loai: 'tot', y: 'Bộ rất tốt cho phát triển sự nghiệp, đi xa tìm thành công.', nguon: U.ls }),
    R({ id: 'ls-kinh', ten: 'Lực Sĩ gặp Kình Dương', sao: ['Lực Sĩ','Kình Dương'], loai: 'honhop', y: 'Sức đột phá, dám làm lớn nhưng bốc đồng, dễ nổi nóng.', nguon: U.ls }),
    R({ id: 'ls-kinh-hoa', ten: 'Lực Sĩ, Kình Dương, Hỏa Tinh', sao: ['Lực Sĩ','Kình Dương','Hỏa Tinh'], loai: 'xau', y: 'Dễ dẫn đến tai nạn, thương tích.', nguon: U.ls }),
    R({ id: 'ls-khoi', ten: 'Lực Sĩ gặp Thiên Khôi', sao: ['Lực Sĩ','Thiên Khôi'], loai: 'tot', y: 'Quyết đoán, có tài lãnh đạo; có thể độc đoán.', nguon: U.ls }),
    R({ id: 'ls-ho', ten: 'Lực Sĩ gặp Bạch Hổ', sao: ['Lực Sĩ','Bạch Hổ'], loai: 'honhop', y: 'Gan dạ, dám đối mặt thử thách lớn nhưng dễ bị thương, gặp rủi ro.', nguon: U.ls }),
    R({ id: 'ls-tru', ten: 'Lực Sĩ gặp Thiên Trù', sao: ['Lực Sĩ','Thiên Trù'], loai: 'tot', y: 'Sức khỏe dồi dào, thọ, làm việc năng suất; dễ chủ quan sức khỏe.', nguon: U.ls }),
    R({ id: 'ls-tuphu', ten: 'Lực Sĩ gặp Tử Phủ', sao: ['Lực Sĩ'], coMotTrong: ['Tử Vi','Thiên Phủ'], loai: 'tot', y: 'Quyền uy vững, kiểm soát tốt người và tiền; cần tránh lạm quyền.', nguon: U.ls }),
    R({ id: 'ls-sat', ten: 'Lực Sĩ gặp sát tinh', sao: ['Lực Sĩ'], coMotTrong: ['Đà La','Địa Kiếp','Hỏa Tinh','Linh Tinh'], loai: 'xau', y: 'Quá nóng nảy, dễ gây xung đột, có thể dùng sức vào việc xấu.', nguon: U.ls }),
    R({ id: 'ls-tuantriet', ten: 'Lực Sĩ bị Tuần Triệt', sao: ['Lực Sĩ'], tuanTriet: true, loai: 'xau', y: 'Sức mạnh bị hạn chế, không phát huy được.', nguon: U.ls }),
    // Bác Sỹ
    R({ id: 'bs-duc', ten: 'Bác Sỹ gặp Thiên/Nguyệt Đức', sao: ['Bác Sỹ'], coMotTrong: ['Thiên Đức','Nguyệt Đức'], loai: 'tot', y: 'Học vấn xuất sắc, đỗ cao, đạo đức tốt.', nguon: U.bs }),
    R({ id: 'bs-quyquang', ten: 'Bác Sỹ gặp Quang Quý', sao: ['Bác Sỹ'], coMotTrong: ['Thiên Quý','Ân Quang'], loai: 'tot', y: 'Được người có địa vị giúp, thăng tiến nhanh.', nguon: U.bs }),
    R({ id: 'bs-tailoc', ten: 'Bác Sỹ gặp Thiên Tài/Hóa Lộc', sao: ['Bác Sỹ'], coMotTrong: ['Thiên Tài','Hóa Lộc'], loai: 'tot', y: 'Kiếm tiền tốt từ trí tuệ, nghề nghiệp được trọng.', nguon: U.bs }),
    R({ id: 'bs-nhatnguyet', ten: 'Bác Sỹ gặp Nhật Nguyệt', sao: ['Bác Sỹ'], coMotTrong: ['Thái Dương','Thái Âm'], loai: 'tot', y: 'Nổi danh trong học thuật, y khoa.', nguon: U.bs }),
    R({ id: 'bs-giai', ten: 'Bác Sỹ gặp hung sát', sao: ['Bác Sỹ'], coMotTrong: ['Kình Dương','Đà La','Thiên Hình','Kiếp Sát'], loai: 'honhop', y: 'Bác Sỹ làm giảm hung khí: tai họa, thương tích, bệnh tật nhẹ hơn.', nguon: U.bs }),
    // Lộc Tồn
    R({ id: 'lt-hoaloc', ten: 'Song Lộc (Lộc Tồn – Hóa Lộc)', sao: ['Lộc Tồn','Hóa Lộc'], loai: 'tot', y: 'Vừa có của sẵn vừa tự tạo ra của: giàu bền, tài sản tăng mạnh.', nguon: U.lt }),
    R({ id: 'lt-tuphu', ten: 'Lộc Tồn gặp Tử Phủ', sao: ['Lộc Tồn'], coMotTrong: ['Tử Vi','Thiên Phủ'], loai: 'tot', y: 'Khả năng làm giàu tăng, đời sung túc, vững vàng.', nguon: U.lt }),
    R({ id: 'lt-khongkiep', ten: 'Lộc Tồn gặp Không Kiếp', sao: ['Lộc Tồn'], coMotTrong: ['Địa Không','Địa Kiếp'], loai: 'xau', y: 'Của đến rồi đi, dễ bị lừa, đầu tư sai, tiêu hoang.', nguon: U.lt }),
    R({ id: 'lt-thiendi-khongkiep', ten: 'Lộc Tồn tại Thiên Di gặp Không Kiếp', sao: ['Lộc Tồn'], cung: 'Thiên Di', coMotTrong: ['Địa Không','Địa Kiếp'], loai: 'xau', y: 'Có cơ hội làm ăn xa, với nước ngoài nhưng hay rủi ro, thua lỗ lớn.', nguon: U.lt }),
    R({ id: 'lt-quan-ma-khoa', ten: 'Lộc Tồn tại Quan Lộc gặp Mã, Khoa', sao: ['Lộc Tồn','Thiên Mã','Hóa Khoa'], cung: 'Quan Lộc', loai: 'tot', y: 'Sự nghiệp vượt bậc, được công nhận, tích lũy được tài sản từ nghề.', nguon: U.lt }),
    R({ id: 'lt-menh-tuphu', ten: 'Lộc Tồn tại Mệnh hội Tử Phủ', sao: ['Lộc Tồn'], cung: 'Mệnh', tamPhuong: ['Tử Vi','Thiên Phủ'], loai: 'tot', y: 'Dễ thừa kế cơ nghiệp và phát triển lớn.', nguon: U.lt }),
    // Bệnh Phù
    R({ id: 'bp-tuduc', ten: 'Bệnh Phù gặp Tứ Đức', sao: ['Bệnh Phù'], coMotTrong: ['Thiên Đức','Nguyệt Đức','Thiên Phúc'], loai: 'honhop', y: 'Bệnh dễ chữa, hồi phục nhanh, tác hại giảm rõ.', nguon: U.bp }),
    R({ id: 'bp-y-loan', ten: 'Bệnh Phù gặp Thiên Y/Hồng Loan', sao: ['Bệnh Phù'], coMotTrong: ['Thiên Y','Hồng Loan'], loai: 'honhop', y: 'Có quý nhân hoặc thầy thuốc giỏi, gặp đúng thầy đúng thuốc.', nguon: U.bp }),
    R({ id: 'bp-tue-hinh', ten: 'Bệnh Phù gặp Thái Tuế/Thiên Hình', sao: ['Bệnh Phù'], coMotTrong: ['Thái Tuế','Thiên Hình'], loai: 'xau', y: 'Nguy cơ bệnh nặng, tai nạn hoặc phải phẫu thuật tăng.', nguon: U.bp }),
    R({ id: 'bp-thienkhong', ten: 'Bệnh Phù gặp Thiên Không', sao: ['Bệnh Phù','Thiên Không'], loai: 'xau', y: 'Bệnh mơ hồ, khó chẩn đoán, dễ chữa sai hướng.', nguon: U.bp }),
    R({ id: 'bp-kinhda', ten: 'Bệnh Phù gặp Kình Đà', sao: ['Bệnh Phù'], coMotTrong: ['Kình Dương','Đà La'], loai: 'xau', y: 'Bệnh kéo dài, tái phát nhiều lần, khó dứt điểm.', nguon: U.bp }),
    R({ id: 'bp-menh', ten: 'Bệnh Phù tại Mệnh', sao: ['Bệnh Phù'], cung: 'Mệnh', loai: 'xau', y: 'Thể trạng yếu từ nhỏ, dễ mệt, bệnh mãn tính (thận, bài tiết, nội tiết), hồi phục chậm.', nguon: U.bp }),
    R({ id: 'bp-phuthe', ten: 'Bệnh Phù tại Phu Thê', sao: ['Bệnh Phù'], cung: 'Phu Thê', loai: 'xau', y: 'Vợ chồng căng thẳng; bạn đời có thể gặp vấn đề sức khỏe nặng.', nguon: U.bp }),
    // Điếu Khách
    R({ id: 'dk-tangmon', ten: 'Điếu Khách hội Tang Môn', sao: ['Điếu Khách'], tamPhuong: ['Tang Môn'], loai: 'xau', y: 'Một trong những tổ hợp xấu nhất: mất của vì ăn chơi, bạn xấu, tổn hại danh dự và sức khỏe.', nguon: U.dk }),
    R({ id: 'dk-tuepha', ten: 'Điếu Khách hội Tuế Phá', sao: ['Điếu Khách'], tamPhuong: ['Tuế Phá'], loai: 'xau', y: 'Quan hệ xã hội biến động mạnh, dễ bị lừa, mất tiền vì tin người.', nguon: U.dk }),
    R({ id: 'dk-khoiviet', ten: 'Điếu Khách gặp Khôi Việt', sao: ['Điếu Khách'], coMotTrong: ['Thiên Khôi','Thiên Việt'], loai: 'honhop', y: 'Giảm tác hại; tận dụng tài giao tiếp cho công việc.', nguon: U.dk }),
    R({ id: 'dk-tahuu', ten: 'Điếu Khách gặp Tả Hữu', sao: ['Điếu Khách'], coMotTrong: ['Tả Phù','Hữu Bật'], loai: 'tot', y: 'Tạo được mạng lưới quan hệ tốt, hỗ trợ sự nghiệp.', nguon: U.dk }),
    R({ id: 'dk-tai', ten: 'Điếu Khách tại Tài Bạch', sao: ['Điếu Khách'], cung: 'Tài Bạch', loai: 'xau', y: 'Kiếm nhờ quan hệ nhưng chi nhiều cho giao tế, phô trương, khó tích lũy.', nguon: U.dk }),
    // Phúc Đức (sao)
    R({ id: 'pd-thienphuc', ten: 'Sao Phúc Đức gặp Thiên Phúc', sao: ['Phúc Đức','Thiên Phúc'], loai: 'tot', y: 'Phúc khí tăng mạnh, nhiều may mắn.', nguon: U.pd }),
    R({ id: 'pd-loc', ten: 'Sao Phúc Đức gặp Lộc Tồn', sao: ['Phúc Đức','Lộc Tồn'], loai: 'tot', y: 'Tài lộc tăng rõ.', nguon: U.pd }),
    R({ id: 'pd-kinh', ten: 'Sao Phúc Đức gặp Kình Dương', sao: ['Phúc Đức','Kình Dương'], loai: 'honhop', y: 'Phúc Đức làm giảm bớt tác hại của Kình Dương.', nguon: U.pd }),
    R({ id: 'pd-cungphuc', ten: 'Sao Phúc Đức tại cung Phúc Đức', sao: ['Phúc Đức'], cung: 'Phúc Đức', loai: 'tot', y: 'Đại cát: gia đình hòa thuận, con cháu hiếu thảo, thành đạt.', nguon: U.pd }),
    // Bạch Hổ
    R({ id: 'bh-quan-an', ten: 'Bạch Hổ gặp Thiên Quan/Ân Quang', sao: ['Bạch Hổ'], coMotTrong: ['Thiên Quan','Ân Quang'], loai: 'honhop', y: 'Hung tinh chuyển thành sức bảo vệ, giúp vượt khó mạnh mẽ.', nguon: U.bh }),
    R({ id: 'bh-tyngo-tahuu', ten: 'Bạch Hổ ở Tý/Ngọ gặp Tả Hữu', sao: ['Bạch Hổ'], chi: ['Tý','Ngọ'], coMotTrong: ['Tả Phù','Hữu Bật'], loai: 'honhop', y: 'Bạch Hổ được chế, thành che chở thay vì gây họa.', nguon: U.bh }),
    R({ id: 'bh-hung-dia', ten: 'Bạch Hổ ở Dần Mão Thân Dậu', sao: ['Bạch Hổ'], chi: ['Dần','Mão','Thân','Dậu'], loai: 'xau', y: 'Báo hiệu nhiều thách thức: thương tích, xung đột, kiện tụng.', nguon: U.bh }),
    R({ id: 'bh-phuthe', ten: 'Bạch Hổ tại Phu Thê', sao: ['Bạch Hổ'], cung: 'Phu Thê', loai: 'xau', y: 'Vợ chồng xung đột, dễ tan vỡ.', nguon: U.bh }),
    R({ id: 'bh-phuc', ten: 'Bạch Hổ tại Phúc Đức', sao: ['Bạch Hổ'], cung: 'Phúc Đức', loai: 'xau', y: 'Gia đạo bất an, có thể tan vỡ gia đình.', nguon: U.bh }),
    // Long Đức
    R({ id: 'ld-cat', ten: 'Long Đức gặp Tử Phủ Lương', sao: ['Long Đức'], coMotTrong: ['Tử Vi','Thiên Phủ','Thiên Lương'], loai: 'tot', y: 'Long Đức phát huy tối đa: nhiều quý nhân, may mắn, thành tựu bền.', nguon: U.ld }),
    R({ id: 'ld-khongkiep', ten: 'Long Đức gặp Không Kiếp', sao: ['Long Đức'], coMotTrong: ['Địa Không','Địa Kiếp'], loai: 'honhop', y: 'Long Đức bị yếu đi; theo bài tổn thất vẫn giảm được khoảng một nửa.', nguon: U.ld }),
    R({ id: 'ld-kyda', ten: 'Long Đức gặp Đà Kỵ', sao: ['Long Đức'], coMotTrong: ['Đà La','Hóa Kỵ'], loai: 'honhop', y: 'Tai họa giảm xuống thành lời cảnh báo.', nguon: U.ld }),
    // Tuế Phá
    R({ id: 'tph-thaitue', ten: 'Tuế Phá xung Thái Tuế', sao: ['Tuế Phá'], tamPhuong: ['Thái Tuế'], loai: 'honhop', y: 'Xung đột rất mạnh, biến động bắt buộc phải thích nghi; áp lực có thể tạo đột phá.', nguon: U.tph }),
    R({ id: 'tph-kinhda', ten: 'Tuế Phá gặp Kình Đà', sao: ['Tuế Phá'], coMotTrong: ['Kình Dương','Đà La'], loai: 'xau', y: 'Xung đột dữ dội, tranh chấp, kiện tụng hoặc tai nạn.', nguon: U.tph }),
    R({ id: 'tph-tuphu', ten: 'Tuế Phá gặp Tử Phủ', sao: ['Tuế Phá'], coMotTrong: ['Tử Vi','Thiên Phủ'], loai: 'tot', y: 'Tính phá được kiểm soát, thành động lực cải cách; người đổi mới có ảnh hưởng.', nguon: U.tph }),
    R({ id: 'tph-ma-loc', ten: 'Tuế Phá gặp Mã/Lộc', sao: ['Tuế Phá'], coMotTrong: ['Thiên Mã','Lộc Tồn'], loai: 'honhop', y: 'Thay đổi đột ngột nhưng mang cơ hội: đi xa, đổi môi trường thuận lợi.', nguon: U.tph }),
    R({ id: 'tph-xuongkhuc', ten: 'Tuế Phá gặp Xương Khúc', sao: ['Tuế Phá'], coMotTrong: ['Văn Xương','Văn Khúc'], loai: 'tot', y: 'Tư duy sáng tạo, đổi mới, vượt khuôn khổ.', nguon: U.tph }),
    R({ id: 'tph-hoalinh', ten: 'Tuế Phá gặp Hỏa Linh', sao: ['Tuế Phá'], coMotTrong: ['Hỏa Tinh','Linh Tinh'], loai: 'xau', y: 'Dễ sự cố bất ngờ liên quan lửa, điện, tai nạn.', nguon: U.tph }),
    R({ id: 'tph-tang', ten: 'Tuế Phá hội Tang Môn', sao: ['Tuế Phá'], tamPhuong: ['Tang Môn'], loai: 'xau', y: 'Ảnh hưởng xấu đến sức khỏe và tinh thần.', nguon: U.tph }),
    // Tử Phù
    R({ id: 'tuphu-da', ten: 'Tử Phù gặp Đà La', sao: ['Tử Phù','Đà La'], loai: 'xau', y: 'Nhiều trở ngại, công việc và kế hoạch chậm trễ.', nguon: U.tuphu }),
    R({ id: 'tuphu-kinh', ten: 'Tử Phù gặp Kình Dương', sao: ['Tử Phù','Kình Dương'], loai: 'xau', y: 'Tăng nguy cơ tai nạn, tổn thương cả thể chất lẫn tinh thần.', nguon: U.tuphu }),
    R({ id: 'tuphu-hoa', ten: 'Tử Phù gặp Hỏa Tinh', sao: ['Tử Phù','Hỏa Tinh'], loai: 'xau', y: 'Dễ bị kích động, nóng giận gây mâu thuẫn.', nguon: U.tuphu }),
    R({ id: 'tuphu-khongkiep', ten: 'Tử Phù gặp Không Kiếp', sao: ['Tử Phù'], coMotTrong: ['Địa Không','Địa Kiếp'], loai: 'xau', y: 'Tổn thất lớn về tài sản, danh dự.', nguon: U.tuphu }),
    R({ id: 'tuphu-quanphuc', ten: 'Tử Phù gặp Thiên Quan/Thiên Phúc', sao: ['Tử Phù'], coMotTrong: ['Thiên Quan','Thiên Phúc'], loai: 'honhop', y: 'Được người có quyền giúp vượt khó.', nguon: U.tuphu }),
    R({ id: 'tuphu-duc', ten: 'Tử Phù gặp Thiên/Nguyệt Đức', sao: ['Tử Phù'], coMotTrong: ['Thiên Đức','Nguyệt Đức','Giải Thần'], loai: 'honhop', y: 'Tác hại giảm, buồn phiền thành dịp tự xét lại bản thân.', nguon: U.tuphu }),
    R({ id: 'tuphu-loc', ten: 'Tử Phù gặp Lộc Tồn', sao: ['Tử Phù','Lộc Tồn'], loai: 'honhop', y: 'Có khó khăn nhưng vẫn có tài lộc để vượt qua.', nguon: U.tuphu }),
    R({ id: 'tuphu-khoa', ten: 'Tử Phù gặp Hóa Khoa', sao: ['Tử Phù','Hóa Khoa'], loai: 'honhop', y: 'Có trí tuệ, sáng suốt để giải quyết rắc rối.', nguon: U.tuphu })
  ];
})());
