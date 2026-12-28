/* Luận giải lá số Bát Tự — rule-based, dựa trên nguyên lý cổ điển (Tử Bình Chân Thuyên, Cùng Thông Bảo Giám, Trích Thiên Tủy).
   Văn bản diễn giải được viết mới, mang tính tham khảo. */
(function (global) {
  'use strict';
  var E = global.BaziEngine;
  var CAN = E.CAN, CHI = E.CHI, HANH = E.HANH, CAN_HANH = E.CAN_HANH;
  var TANG_W = [1, 0.5, 0.3];
  function mod(a, n) { return ((a % n) + n) % n; }

  var NHOM = ['Tỷ Kiếp', 'Thực Thương', 'Tài Tinh', 'Quan Sát', 'Ấn Tinh'];
  var TT_NHOM = { 'Tỷ Kiên': 0, 'Kiếp Tài': 0, 'Thực Thần': 1, 'Thương Quan': 1, 'Thiên Tài': 2, 'Chính Tài': 2, 'Thất Sát': 3, 'Chính Quan': 3, 'Thiên Ấn': 4, 'Chính Ấn': 4 };
  var TT_ORDER = ['Tỷ Kiên', 'Kiếp Tài', 'Thực Thần', 'Thương Quan', 'Thiên Tài', 'Chính Tài', 'Thất Sát', 'Chính Quan', 'Thiên Ấn', 'Chính Ấn'];

  // ---------- Dữ liệu diễn giải (viết mới) ----------
  var NHAT_CHU_CHI_TIET = [
    { tinh: 'Giáp Mộc – cây đại thụ. Thẳng, tự trọng cao, muốn làm người dẫn đầu và che chở người khác; làm việc theo mục tiêu dài hạn, chịu khó vươn lên bằng thực lực.', luuY: 'Cứng nhắc, khó cúi mình, ít chịu nhận sai; khi bị cản thì đối đầu thay vì xoay hướng, dễ mất quan hệ với cấp trên. Thiếu linh hoạt khi môi trường thay đổi nhanh.', can: 'Cần Thủy (học vấn, nguồn hỗ trợ) và Hỏa (cơ hội thể hiện); thiếu Kim thì khó thành khí – không có kỷ luật/áp lực bên ngoài sẽ phát triển tản mạn.' },
    { tinh: 'Ất Mộc – hoa cỏ, dây leo. Mềm mỏng, quan sát tốt, thích nghi nhanh, giỏi tận dụng quan hệ và hoàn cảnh để đi lên.', luuY: 'Phụ thuộc vào người khác, thiếu chủ kiến khi bị áp lực, hay lo âu; dễ thỏa hiệp quá mức và bị lợi dụng. Ý chí bền nhưng thiếu sức bứt phá.', can: 'Cần chỗ dựa vững (Giáp, Mậu/Kỷ có gốc) và ánh sáng (Bính); gặp Kim quá nặng thì bị chặt phá – môi trường khắc nghiệt làm suy kiệt.' },
    { tinh: 'Bính Hỏa – Mặt Trời. Nhiệt tình, cởi mở, hào phóng, thẳng thắn; năng lượng lớn, thích công khai, có khả năng truyền cảm hứng.', luuY: 'Nóng vội, cả thèm chóng chán, phô trương, nói trước làm sau; dễ tiêu hao sức và tiền vào việc bề nổi. Không chịu được bị phớt lờ.', can: 'Cần Nhâm Thủy để "phản chiếu" thành tựu (kỷ luật, mục tiêu cụ thể); thiếu Thủy thì cháy hết sức mà không đọng lại kết quả.' },
    { tinh: 'Đinh Hỏa – ngọn đèn. Tinh tế, chu đáo, giàu nội tâm, tập trung sâu; giỏi việc cần sự tỉ mỉ, tận tụy, chiếu sáng người khác từ phía sau.', luuY: 'Nhạy cảm, dễ tổn thương, hay nghĩ nhiều và giữ trong lòng; tâm trạng dao động, dễ đa nghi. Sức bền thể chất và tinh thần hạn chế khi thiếu gốc.', can: 'Cần Giáp Mộc làm "củi" (người dìu dắt, tri thức nền) và Canh để bổ củi; thiếu Mộc thì lửa yếu, dễ tắt giữa chừng.' },
    { tinh: 'Mậu Thổ – núi lớn. Điềm tĩnh, đáng tin, chịu trách nhiệm, chịu được áp lực; là trụ cột cho tập thể.', luuY: 'Chậm thay đổi, cố chấp, bảo thủ; ít bộc lộ cảm xúc nên bị cho là lạnh lùng; dễ bỏ lỡ cơ hội vì do dự. Thổ quá dày thì trì trệ, thiếu sáng tạo.', can: 'Cần Bính (ấm), Giáp (khai thông) và Quý (nhuận); khô thiếu Thủy thì cằn cỗi, hôn nhân và tài chính khô khan.' },
    { tinh: 'Kỷ Thổ – đất ruộng vườn. Khiêm tốn, thực tế, biết vun đắp, giỏi chăm lo chi tiết và nuôi dưỡng người khác.', luuY: 'Lo xa, đa nghi, ôm việc, khó từ chối; tính toán thiệt hơn nhiều nên chậm quyết; dễ bị lợi dụng lòng tốt. Thổ ướt nặng thì trì trệ, thiếu chủ động.', can: 'Cần Bính Hỏa sưởi ấm và Quý Thủy tưới; thiếu Hỏa thì lạnh – thiếu động lực, sức khỏe tiêu hóa kém.' },
    { tinh: 'Canh Kim – sắt thép, đao kiếm. Quyết đoán, nghĩa khí, dám làm dám chịu, cạnh tranh mạnh, thích thử thách khó.', luuY: 'Cứng rắn, nóng nảy, nói thẳng gây mất lòng; dễ va chạm, kiện tụng, tai nạn kim khí; khó làm việc dưới quyền người yếu hơn.', can: 'Cần Đinh Hỏa rèn (kỷ luật, áp lực có định hướng) và Giáp để dẫn lửa; không được rèn thì là "kim thô" – sức mạnh không thành sự nghiệp.' },
    { tinh: 'Tân Kim – châu ngọc. Tinh tế, thẩm mỹ cao, trọng danh dự và hình ảnh, suy nghĩ sắc sảo, chú ý chi tiết.', luuY: 'Nhạy cảm với phê bình, sĩ diện, tự ái; cầu toàn quá mức, hay so sánh; dễ thù dai. Gặp Hỏa mạnh thì "ngọc bị nung" – áp lực làm suy sụp.', can: 'Cần Nhâm Thủy rửa sáng (môi trường được thể hiện); bị Thổ vùi (Mậu Kỷ quá nhiều) thì tài năng bị chôn, không được công nhận.' },
    { tinh: 'Nhâm Thủy – sông lớn, biển. Thông minh, linh hoạt, tầm nhìn rộng, ưa tự do, giỏi giao tiếp và xoay xở.', luuY: 'Khó gò bó, thay đổi liên tục, thiếu kiên trì; dễ buông thả, ham vui; Thủy quá vượng thì phiêu bạt, quan hệ tình cảm phức tạp.', can: 'Cần Mậu Thổ làm đê (kỷ luật, mục tiêu) và Canh làm nguồn; không có đê thì năng lực tràn lan, khó tích lũy.' },
    { tinh: 'Quý Thủy – mưa, sương. Trực giác tốt, kín đáo, giàu tưởng tượng, nhẫn nại, thấm sâu và bền bỉ.', luuY: 'Mơ mộng, khó đoán, dễ bi quan, tự cô lập; thiếu thực tế trong quyết định tiền bạc; cơ thể dễ suy nhược khi nhược.', can: 'Cần Canh/Tân làm nguồn (người thầy, nền tảng) và Bính để điều hậu; mùa đông thiếu Hỏa thì lạnh lẽo, trầm cảm.' }
  ];

  var NHOM_Y = [
    { manh: ['Tự lập, ý chí mạnh, không dễ bị khuất phục', 'Có mạng lưới bạn bè, đồng nghiệp sẵn sàng hỗ trợ', 'Chịu cạnh tranh, bền bỉ theo đuổi mục tiêu'],
      luuY: ['Cố chấp, khó nghe góp ý, hay đối đầu', 'Hao tài vì bạn bè, hùn hạp, cho vay – thường không đòi lại được', 'Tranh giành quyền lợi; nam giới dễ có cạnh tranh/tổn thương trong hôn nhân (Tỷ Kiếp khắc Tài = vợ)'],
      thieu: 'Thiếu Tỷ Kiếp: thân không có người cùng gánh, khi gặp vận Tài/Quan nặng sẽ quá tải; ít được bạn bè hậu thuẫn, phải tự chống đỡ.',
      giaiPhap: 'Không hùn vốn, không đứng bảo lãnh; giữ tài khoản riêng; chọn môi trường cạnh tranh có luật chơi rõ.' },
    { manh: ['Sáng tạo, có năng khiếu chuyên môn hoặc nghệ thuật', 'Biểu đạt tốt, tư duy độc lập', 'Kiếm tiền bằng tài năng, sản phẩm của mình'],
      luuY: ['Nói thẳng, phản biện – mâu thuẫn cấp trên, dễ mất việc hoặc vướng thị phi/kiện tụng', 'Khó chịu khuôn khổ, bỏ dở giữa chừng', 'Hao tổn sức khỏe, cảm xúc thất thường; nữ giới Thương Quan nặng thì hôn nhân dễ trục trặc (khắc Quan = chồng)'],
      thieu: 'Thiếu Thực Thương: ý tưởng không thoát ra được, khó tạo sản phẩm riêng; tài lộc phụ thuộc lương/người khác.',
      giaiPhap: 'Chọn nghề tự chủ/chuyên gia; tránh môi trường quan liêu; kiểm soát lời nói và văn bản pháp lý.' },
    { manh: ['Thực tế, nhạy bén cơ hội tiền bạc', 'Quản lý nguồn lực, giỏi giao dịch', 'Chăm chỉ, có trách nhiệm kinh tế với gia đình'],
      luuY: ['Đặt nặng vật chất, áp lực tiền bạc thường trực', '"Tài đa thân nhược": thấy tiền nhiều nhưng không giữ nổi – đầu tư quá sức, nợ nần, sức khỏe sa sút vì làm quá tải', 'Tài phá Ấn: bỏ học dở, quan hệ với mẹ/người đỡ đầu kém'],
      thieu: 'Thiếu Tài Tinh: thu nhập chủ yếu từ lương/chuyên môn, khó giàu nhờ kinh doanh; nam giới duyên vợ đến muộn hoặc nhạt.',
      giaiPhap: 'Đầu tư trong khả năng chịu lỗ; ưu tiên tài sản tích lũy dài hạn; không vay đòn bẩy khi thân nhược.' },
    { manh: ['Kỷ luật, trách nhiệm, tuân thủ quy tắc', 'Tham vọng, chịu được áp lực lớn', 'Được tín nhiệm, có năng lực quản lý, hợp hệ thống tổ chức'],
      luuY: ['Căng thẳng kéo dài, tự tạo áp lực', 'Sát trọng thân khinh: bị chèn ép, tai nạn, bệnh tật, kiện tụng; cấp trên khắc nghiệt', 'Nữ giới Quan Sát hỗn tạp: tình cảm phức tạp, nhiều mối'],
      thieu: 'Thiếu Quan Sát: tự do nhưng thiếu khung kỷ luật, khó thăng tiến trong tổ chức; nữ giới duyên chồng muộn/nhạt.',
      giaiPhap: 'Dùng Ấn hóa Sát (bằng cấp, chứng chỉ, người bảo trợ) hoặc Thực Thần chế Sát (năng lực chuyên môn vượt trội).' },
    { manh: ['Hiểu biết, ham học, có chiều sâu', 'Được che chở, có quý nhân/ người đỡ đầu', 'Suy nghĩ chín chắn, tầm nhìn dài'],
      luuY: ['Ỷ lại, ngại hành động, trì hoãn', 'Ấn quá nặng ("mẫu từ diệt tử"): bao bọc quá mức thành thụ động, thiếu khả năng tự kiếm tiền', 'Thiên Ấn nặng đoạt Thực: cô độc, đa nghi, ăn uống/tiêu hóa kém, con cái muộn'],
      thieu: 'Thiếu Ấn Tinh: không có hậu thuẫn, phải tự học tự lập; học hành gián đoạn; sức chịu áp lực tinh thần thấp.',
      giaiPhap: 'Đặt hạn chót cho mọi quyết định; chuyển kiến thức thành sản phẩm/thu nhập cụ thể.' }
  ];
  var TT_TINH = {
    'Tỷ Kiên': 'tự chủ, kiên định, coi trọng sự công bằng',
    'Kiếp Tài': 'quyết liệt, hào sảng, thích cạnh tranh và mạo hiểm',
    'Thực Thần': 'ôn hòa, sáng tạo, biết hưởng thụ, giỏi chuyên môn',
    'Thương Quan': 'tài hoa, sắc sảo, phá cách, thích thể hiện',
    'Thiên Tài': 'hào phóng, linh hoạt, nhạy cơ hội kinh doanh',
    'Chính Tài': 'cần cù, tiết kiệm, thực tế, giữ chữ tín',
    'Thất Sát': 'dũng cảm, quyết đoán, chịu áp lực, có uy',
    'Chính Quan': 'nề nếp, trách nhiệm, trọng danh dự',
    'Thiên Ấn': 'độc đáo, sâu sắc, thiên về nghiên cứu, trực giác',
    'Chính Ấn': 'nhân hậu, ham học, điềm đạm, có lòng bao dung'
  };

  var HANH_UNG_DUNG = [
    { mau: 'xanh lá, xanh ngọc', huong: 'Đông, Đông Nam', so: '3, 8', mua: 'Xuân', nghe: 'giáo dục, xuất bản, thiết kế, thời trang – dệt may, nông lâm nghiệp, dược liệu, đồ gỗ, y tế', tang: 'gan, mật, gân cơ, mắt', benhThua: 'dễ căng thẳng, đau đầu, gân cơ co cứng', benhThieu: 'gan mật yếu, mắt kém, thiếu sức bật' },
    { mau: 'đỏ, hồng, cam, tím', huong: 'Nam', so: '2, 7', mua: 'Hạ', nghe: 'năng lượng, điện – điện tử, công nghệ, truyền thông, quảng cáo, ẩm thực, làm đẹp, biểu diễn', tang: 'tim, ruột non, huyết mạch', benhThua: 'nóng trong, mất ngủ, huyết áp cao, nóng nảy', benhThieu: 'tuần hoàn kém, tay chân lạnh, thiếu nhiệt huyết' },
    { mau: 'vàng, nâu đất, be', huong: 'Trung cung, Đông Bắc, Tây Nam', so: '5, 10 (0)', mua: 'tháng giao mùa (Thìn, Tuất, Sửu, Mùi)', nghe: 'bất động sản, xây dựng, vật liệu, nông nghiệp, bảo hiểm, quản trị, tư vấn, kho vận', tang: 'tỳ (lá lách), dạ dày, cơ bắp', benhThua: 'đầy bụng, tích trệ, nặng nề, ì ạch', benhThieu: 'tiêu hóa kém, ăn uống thất thường' },
    { mau: 'trắng, ghi, bạc, vàng kim', huong: 'Tây, Tây Bắc', so: '4, 9', mua: 'Thu', nghe: 'tài chính – ngân hàng, cơ khí, kim loại, luật, kỹ thuật, ô tô, trang sức, quân đội – an ninh', tang: 'phổi, ruột già, da, hô hấp', benhThua: 'khô hanh, viêm họng, da khô, cứng nhắc', benhThieu: 'hô hấp yếu, dễ cảm mạo, da nhạy cảm' },
    { mau: 'đen, xanh dương, xanh nước biển', huong: 'Bắc', so: '1, 6', mua: 'Đông', nghe: 'vận tải – logistics, du lịch, thương mại, xuất nhập khẩu, thủy sản, đồ uống, truyền thông, tư vấn', tang: 'thận, bàng quang, xương, tai', benhThua: 'phù nề, lạnh bụng, hay lo âu', benhThieu: 'thận yếu, đau lưng, ù tai, thiếu sức bền' }
  ];

  var THAN_SAT_Y = {
    'Thiên Ất Quý Nhân': 'Sao quý nhân bậc nhất: gặp khó có người giúp, dễ được nâng đỡ.',
    'Văn Xương': 'Thông minh, học hành thuận lợi, có năng khiếu văn chương.',
    'Lộc Thần': 'Có lộc ăn, nguồn thu ổn định, tự lực cánh sinh.',
    'Dương Nhận': 'Cương mãnh, quyết liệt; cần kiềm chế nóng nảy, cẩn thận va chạm.',
    'Đào Hoa': 'Duyên dáng, dễ được yêu mến; cần tiết chế trong chuyện tình cảm.',
    'Dịch Mã': 'Hay di chuyển, đổi chỗ ở/công việc; hợp nghề đi lại, xuất ngoại.',
    'Hoa Cái': 'Thiên về nghệ thuật, tâm linh, triết học; đôi lúc cô độc.',
    'Không Vong': 'Năng lượng trụ này hư, khó nắm bắt; nên hướng về giá trị tinh thần.'
  };

  // Điều hậu (Cùng Thông Bảo Giám) — điền từ dữ liệu nghiên cứu: [nhật can][chi tháng] = [can ưu tiên...]
  var DIEU_HAU = global.BaziDieuHau || null;

  // Cung phi Bát Trạch
  var CUNG = { 1: 'Khảm', 2: 'Khôn', 3: 'Chấn', 4: 'Tốn', 6: 'Càn', 7: 'Đoài', 8: 'Cấn', 9: 'Ly' };
  var CUNG_HANH = { 1: 'Thủy', 2: 'Thổ', 3: 'Mộc', 4: 'Mộc', 6: 'Kim', 7: 'Kim', 8: 'Thổ', 9: 'Hỏa' };
  // [Sinh Khí, Thiên Y, Diên Niên, Phục Vị, Tuyệt Mệnh, Ngũ Quỷ, Lục Sát, Họa Hại]
  var CUNG_HUONG = {
    1: ['Đông Nam', 'Đông', 'Nam', 'Bắc', 'Tây Nam', 'Đông Bắc', 'Tây Bắc', 'Tây'],
    9: ['Đông', 'Đông Nam', 'Bắc', 'Nam', 'Tây Bắc', 'Tây', 'Tây Nam', 'Đông Bắc'],
    3: ['Nam', 'Bắc', 'Đông Nam', 'Đông', 'Tây', 'Tây Bắc', 'Đông Bắc', 'Tây Nam'],
    4: ['Bắc', 'Nam', 'Đông', 'Đông Nam', 'Đông Bắc', 'Tây Nam', 'Tây', 'Tây Bắc'],
    6: ['Tây', 'Đông Bắc', 'Tây Nam', 'Tây Bắc', 'Nam', 'Đông', 'Bắc', 'Đông Nam'],
    2: ['Đông Bắc', 'Tây', 'Tây Bắc', 'Tây Nam', 'Bắc', 'Đông Nam', 'Nam', 'Đông'],
    8: ['Tây Nam', 'Tây Bắc', 'Tây', 'Đông Bắc', 'Đông Nam', 'Bắc', 'Đông', 'Nam'],
    7: ['Tây Bắc', 'Tây Nam', 'Đông Bắc', 'Tây', 'Đông', 'Nam', 'Đông Nam', 'Bắc']
  };
  var HUONG_TEN = ['Sinh Khí', 'Thiên Y', 'Diên Niên', 'Phục Vị', 'Tuyệt Mệnh', 'Ngũ Quỷ', 'Lục Sát', 'Họa Hại'];
  var HUONG_Y = ['tài lộc, thăng tiến', 'sức khỏe, quý nhân', 'tình cảm, hòa thuận', 'bình an, tĩnh tâm', 'rất xấu, tổn hại lớn', 'thị phi, tai họa', 'bất hòa, thất bại', 'rắc rối nhỏ'];

  function cungPhi(year, male) {
    var r = mod(year, 9);
    var k = male ? mod(11 - r, 9) : mod(4 + r, 9);
    if (k === 0) k = 9;
    if (k === 5) k = male ? 2 : 8;
    return k;
  }

  // ---------- Tính toán phụ ----------
  function thapThanPhanBo(r) {
    var w = {}; TT_ORDER.forEach(function (k) { w[k] = 0; });
    var grp = [0, 0, 0, 0, 0];
    r.pillars.forEach(function (p, k) {
      var mw = k === 1 ? 2 : 1;
      if (p.role !== 'Ngày') { w[p.thapThanCan] += 1; }
      p.tangCan.forEach(function (h, j) { w[h.thapThan] += TANG_W[j] * mw; });
    });
    var total = 0; TT_ORDER.forEach(function (k) { total += w[k]; grp[TT_NHOM[k]] += w[k]; });
    var pct = {}; TT_ORDER.forEach(function (k) { pct[k] = Math.round(w[k] / total * 1000) / 10; });
    return { weight: w, pct: pct, group: grp.map(function (g) { return Math.round(g / total * 1000) / 10; }) };
  }

  function lo(r, ttName) {
    // vị trí thập thần lộ trên thiên can
    return r.pillars.filter(function (p) { return p.role !== 'Ngày' && p.thapThanCan === ttName; }).map(function (p) { return p.role; });
  }
  function tang(r, ttName) {
    return r.pillars.filter(function (p) { return p.tangCan.some(function (h) { return h.thapThan === ttName; }); }).map(function (p) { return p.role; });
  }
  function coThong(r, hanh) {
    return r.pillars.some(function (p) { return p.tangCan.some(function (h) { return h.hanh === hanh; }); });
  }

  // Cách cục theo Tử Bình Chân Thuyên: lấy chi tháng, ưu tiên tàng can thấu lộ
  function cachCuc(r) {
    var dm = r.dayMaster.gan, month = r.pillars[1];
    var stems = r.pillars.filter(function (p) { return p.role !== 'Ngày'; }).map(function (p) { return p.gan; });
    var tc = month.tangCan;
    var main = tc[0];
    var mainTT = main.thapThan;
    var LOC = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
    var NHAN = [3, null, 6, null, 6, null, 9, null, 0, null];
    var isLoc = LOC[dm] === month.zhi, isNhan = NHAN[dm] === month.zhi;
    var lo1 = tc.find(function (h) { return TT_NHOM[h.thapThan] !== 0 && stems.indexOf(h.gan) >= 0; });
    if (!isLoc && !isNhan && TT_NHOM[mainTT] === 0 && lo1) {
      return { name: lo1.thapThan.replace('Thiên Ấn', 'Thiên Ấn (Kiêu)') + ' cách', tt: lo1.thapThan, note: 'Bản khí lệnh tháng là Tỷ Kiếp, lấy tàng can thấu lộ ' + lo1.name + ' (' + lo1.thapThan + ') định cách.' };
    }
    if (isLoc || isNhan || TT_NHOM[mainTT] === 0) {
      var base = isLoc ? 'Kiến Lộc cách' : (isNhan ? 'Dương Nhận cách' : 'Nguyệt Kiếp cách');
      var other = tc.find(function (h) { return TT_NHOM[h.thapThan] !== 0 && stems.indexOf(h.gan) >= 0; });
      return { name: base, tt: base.replace(' cách', ''), note: other ? 'Lệnh tháng là Lộc/Nhận/Kiếp của Nhật chủ; xét ' + other.thapThan + ' (' + other.name + ') thấu can làm dụng.' : 'Lệnh tháng là Lộc/Nhận/Kiếp của Nhật chủ; dụng thần tìm ở Tài, Quan hoặc Thực Thương lộ trên can.', helper: other ? other.thapThan : null };
    }
    var chosen = main, how = 'bản khí lệnh tháng';
    if (stems.indexOf(main.gan) >= 0) how = 'bản khí lệnh tháng thấu can';
    else {
      var t = tc.slice(1).find(function (h) { return stems.indexOf(h.gan) >= 0 && TT_NHOM[h.thapThan] !== 0; });
      if (t) { chosen = t; how = 'tàng can lệnh tháng thấu lộ'; }
    }
    var n = chosen.thapThan.replace('Thiên Ấn', 'Thiên Ấn (Kiêu)');
    return { name: n + ' cách', tt: chosen.thapThan, note: 'Lấy theo ' + how + ' (' + chosen.name + ' tại tháng ' + CHI[month.zhi] + ').' };
  }

  var CACH_Y = {
    'Kiến Lộc': { y: 'Tự lực cánh sinh, thân có gốc vững; thành công nhờ nỗ lực bản thân hơn là thừa hưởng.', thanh: 'Thành cách khi có Tài, Quan thấu can được dụng (Lộc kiếp dụng Tài/Quan), hoặc Thực Thương tiết tú.', bai: 'Phá cách khi không có Tài Quan, Tỷ Kiếp trùng điệp tranh đoạt.' },
    'Dương Nhận': { y: 'Cương quyết, dám nghĩ dám làm, có uy; hợp lĩnh vực cạnh tranh, kỷ luật, kỹ thuật.', thanh: 'Thành cách khi có Quan Sát chế Nhận (Dương Nhận giá Sát), Tài Ấn phối hợp.', bai: 'Phá cách khi Nhận vượng không chế, lại gặp xung Nhận.' },
    'Nguyệt Kiếp': { y: 'Nhiều bạn bè, tinh thần cạnh tranh; cần tìm điểm tựa ở Tài, Quan hoặc Thực Thương.', thanh: 'Thành cách khi Quan Sát chế Kiếp hoặc Thực Thương hóa Kiếp sinh Tài.', bai: 'Phá cách khi Tài lộ bị Kiếp đoạt, không có chế hóa.' },
    'Chính Quan': { y: 'Người nề nếp, trọng danh dự; hợp môi trường tổ chức, hành chính, quản lý.', thanh: 'Thành cách khi Quan được Tài sinh, Ấn hộ, không gặp Thương Quan và không lẫn Thất Sát.', bai: 'Phá cách khi gặp Thương Quan khắc Quan hoặc Quan Sát hỗn tạp.' },
    'Thất Sát': { y: 'Bản lĩnh, chịu áp lực, có uy; hợp lĩnh vực cạnh tranh, kỹ thuật, quân sự, quản trị khủng hoảng.', thanh: 'Thành cách khi Sát được Thực Thần chế hoặc Ấn hóa.', bai: 'Phá cách khi Sát nặng không chế, lại gặp Tài sinh Sát mà thân nhược.' },
    'Chính Tài': { y: 'Thực tế, chăm chỉ, giỏi quản lý tài chính; hợp kinh doanh ổn định, kế toán, tài chính.', thanh: 'Thành cách khi thân đủ mạnh, Tài sinh Quan hoặc có Thực Thương sinh Tài.', bai: 'Phá cách khi Tỷ Kiếp nặng tranh Tài, hoặc Tài lộ mà thân quá nhược.' },
    'Thiên Tài': { y: 'Hào phóng, nhạy cơ hội, giỏi xoay vốn; hợp kinh doanh, đầu tư, thương mại.', thanh: 'Thành cách khi thân vượng gánh được Tài, có Thực Thương sinh Tài.', bai: 'Phá cách khi Tỷ Kiếp đoạt Tài hoặc thân nhược không gánh nổi.' },
    'Chính Ấn': { y: 'Ham học, nhân hậu, được che chở; hợp giáo dục, nghiên cứu, văn hóa, y tế.', thanh: 'Thành cách khi Ấn được Quan sinh, thân không quá vượng.', bai: 'Phá cách khi Tài nặng phá Ấn (tham tài hoại Ấn).' },
    'Thiên Ấn': { y: 'Tư duy khác biệt, giỏi nghiên cứu chuyên sâu, huyền học, kỹ thuật đặc thù.', thanh: 'Thành cách khi có Tài chế Kiêu hoặc Sát sinh Ấn có tình.', bai: 'Phá cách khi Kiêu đoạt Thực (Thiên Ấn khắc Thực Thần) mà không có Tài cứu.' },
    'Thực Thần': { y: 'Tài năng, ôn hòa, biết hưởng thụ; hợp sáng tạo, ẩm thực, nghệ thuật, chuyên gia.', thanh: 'Thành cách khi Thực Thần sinh Tài hoặc chế Sát, thân có gốc.', bai: 'Phá cách khi gặp Thiên Ấn đoạt Thực.' },
    'Thương Quan': { y: 'Tài hoa, sắc sảo, phá cách; hợp sáng tạo, truyền thông, luật, công nghệ, tự kinh doanh.', thanh: 'Thành cách khi Thương Quan sinh Tài, hoặc đeo Ấn (Thương Quan bội Ấn).', bai: 'Phá cách khi Thương Quan gặp Chính Quan (Thương Quan kiến Quan).' }
  };

  // ---------- Đánh giá vận ----------
  function chamVan(r, gan, zhi) {
    var nh = r.nguHanh;
    var s = 0, ghi = [];
    var hc = CAN_HANH[gan], hz = E.CHI_HANH[zhi];
    if (nh.than) {
      s += VAI_DIEM[vaiTro(nh, hc)] / 2 + VAI_DIEM[vaiTro(nh, hz)] * 0.75;
    } else {
      var dung = nh.dungThan, ky = nh.kyThan;
      if (dung.indexOf(hc) >= 0) { s += 1; } else if (ky.indexOf(hc) >= 0) { s -= 1; }
      if (dung.indexOf(hz) >= 0) { s += 1.5; } else if (ky.indexOf(hz) >= 0) { s -= 1.5; }
    }
    var day = r.pillars[2];
    if (mod(zhi - day.zhi, 12) === 6) { s -= 1; ghi.push('xung Nhật chi (cung phu thê, bản thân) – biến động'); }
    if (mod(zhi + day.zhi, 12) === 1) { s += 0.5; ghi.push('lục hợp Nhật chi – gắn kết, thuận hòa'); }
    var lo = Math.min(gan, day.gan), hi = Math.max(gan, day.gan);
    if (hi - lo === 6 && lo <= 3 && mod(zhi - day.zhi, 12) === 6) { s -= 1; ghi.push('Thiên khắc địa xung với trụ Ngày – năm/vận nhiều thay đổi lớn'); }
    if (mod(gan - day.gan, 10) === 5) ghi.push('can hợp Nhật chủ – có cơ duyên, hợp tác');
    if (gan === day.gan && zhi === day.zhi) { s -= 0.5; ghi.push('phục ngâm trụ Ngày – sự việc lặp lại, phiền muộn'); }
    var level = s >= 1.5 ? 'tot' : (s <= -1.5 ? 'xau' : 'binh');
    return { score: s, level: level, label: { tot: 'Thuận lợi', binh: 'Bình hòa', xau: 'Thử thách' }[level], notes: ghi };
  }

  function thaiTue(r, zhi) {
    var yz = r.pillars[0].zhi, out = [];
    if (zhi === yz) out.push('Trực Thái Tuế (trùng tuổi)');
    if (mod(zhi - yz, 12) === 6) out.push('Xung Thái Tuế');
    if (mod(zhi + yz, 12) === 7) out.push('Hại Thái Tuế');
    var key = Math.min(zhi, yz) + '-' + Math.max(zhi, yz);
    if (['2-5', '5-8', '2-8', '1-10', '7-10', '1-7', '0-3'].indexOf(key) >= 0) out.push('Hình Thái Tuế');
    if (mod(zhi + yz, 12) === 1) out.push('Hợp Thái Tuế (thuận)');
    return out;
  }

  // ---------- Ngũ thần: Dụng – Hỷ – Kỵ – Cừu – Nhàn ----------
  // Hỷ sinh/trợ Dụng, Kỵ khắc Dụng, Cừu sinh Kỵ, Nhàn là hành còn lại.
  function xacDinhThan(r, RB) {
    var nh = r.nguHanh, d = r.dayMaster.hanh, s = nh.score, pc = nh.percent;
    var A = mod(d - 1, 5), T = d, TT = mod(d + 1, 5), TA = mod(d + 2, 5), Q = mod(d + 3, 5);
    var lyDo = [], dung, hy, pp;
    var pu, puHy, puLy;
    if (nh.supportPct >= 50) {
      if (s[A] > s[T]) { pu = TA; puHy = TT; puLy = 'thân vượng chủ yếu nhờ Ấn → dùng Tài chế Ấn, cắt bớt nguồn sinh'; }
      else if (s[Q] >= 1) { pu = Q; puHy = TA; puLy = 'thân vượng do Tỷ Kiếp, lá số có Quan Sát đủ lực → dùng Quan Sát chế Tỷ Kiếp'; }
      else { pu = TT; puHy = TA; puLy = 'thân vượng do Tỷ Kiếp, Quan Sát yếu/vắng → dùng Thực Thương tiết tú, sinh Tài'; }
    } else {
      var m = Math.max(s[TT], s[TA], s[Q]);
      if (s[TA] === m) { pu = T; puHy = A; puLy = 'thân nhược, Tài nặng nhất → dùng Tỷ Kiếp gánh Tài (Ấn gặp Tài nặng dễ bị phá nên chỉ làm Hỷ)'; }
      else if (s[Q] === m) { pu = A; puHy = T; puLy = 'thân nhược, Quan Sát nặng nhất → dùng Ấn hóa Sát sinh thân'; }
      else { pu = A; puHy = T; puLy = 'thân nhược, Thực Thương tiết khí nặng nhất → dùng Ấn chế Thực Thương, sinh thân'; }
    }
    if (nh.dacBiet) {
      pp = 'ngoại cách ' + nh.dacBiet;
      if (RB.chuyen) { dung = T; hy = A; lyDo.push('Chuyên vượng: thuận theo thế vượng – Dụng Tỷ Kiếp, Hỷ Ấn; Thực Thương (Nhàn) tiết tú vẫn thuận; kỵ nhất Quan Sát nghịch thế.'); }
      else if (RB.tong === 'the') { dung = TA; hy = TT; lyDo.push('Tòng Thế: Thực Thương, Tài, Quan Sát cùng vượng – lấy Tài làm cầu nối (Thực Thương sinh Tài, Tài sinh Quan); kỵ Ấn và Tỷ Kiếp trợ thân.'); }
      else {
        dung = mod(d + RB.tong, 5); hy = mod(dung - 1, 5);
        if (hy === T || hy === A) hy = mod(dung + 1, 5);
        lyDo.push('Tòng cách: thuận theo hành vượng nhất (' + HANH[dung] + '); Ấn hoặc Tỷ Kiếp xuất hiện làm thân "có gốc" trở lại là phá cách – vận đó biến động mạnh.');
      }
      lyDo.push('Theo phù ức thông thường Dụng thần sẽ là ' + HANH[pu] + ' – không áp dụng cho ngoại cách.');
    } else {
      dung = pu; hy = puHy; pp = 'phù ức';
      lyDo.push('Căn cứ chọn Dụng thần: ' + puLy + '.');
      var mz = r.pillars[1].zhi, dh = null;
      if ([11, 0, 1].indexOf(mz) >= 0 && pc[1] < 5) dh = 1;
      if ([5, 6, 7].indexOf(mz) >= 0 && pc[4] < 5) dh = 4;
      if (dh != null && dh !== dung) {
        var dhN = mod(dh - d, 5), khi = dh === 1 ? 'cực hàn' : 'cực táo';
        if (nh.supportPct >= 50 || dhN === 0 || dhN === 4) {
          lyDo.push('Điều hậu được ưu tiên: sinh tháng ' + CHI[mz] + ' (' + khi + '), ' + HANH[dh] + ' chỉ ' + pc[dh] + '% → lấy ' + HANH[dh] + ' làm Dụng thần (Cùng Thông Bảo Giám: điều hậu là việc cấp bách). Dụng thần phù ức (' + HANH[pu] + ') lùi xuống làm Hỷ nếu không xung đột.');
          hy = pu; dung = dh; pp = 'điều hậu';
        } else {
          lyDo.push('Lá số ' + khi + ' (sinh tháng ' + CHI[mz] + ', ' + HANH[dh] + ' ' + pc[dh] + '%) cần ' + HANH[dh] + ', nhưng ' + HANH[dh] + ' là ' + NHOM[dhN] + ' – thân nhược không gánh nổi, nên vẫn giữ phù ức. Đây là mâu thuẫn nội tại: thiếu điều hậu thì đời sống/sức khỏe dễ mất cân bằng dù vận phù ức tốt.');
        }
      }
      if (nh.supportPct >= 45 && nh.supportPct < 55) lyDo.push('Thân gần trung hòa (' + nh.supportPct + '%): Dụng thần chỉ mang tính điều chỉnh, vận hỷ/kỵ tác động không mạnh bằng lá số lệch rõ.');
    }
    var ky = mod(dung - 2, 5), cuu = mod(dung - 3, 5);
    if (hy === dung || hy === ky || hy === cuu) hy = mod(dung - 1, 5);
    var nhan = [0, 1, 2, 3, 4].filter(function (h) { return [dung, hy, ky, cuu].indexOf(h) < 0; })[0];
    var nhanKy = !nh.dacBiet && (nh.supportPct >= 50 ? (nhan === T || nhan === A) : (nhan === TT || nhan === TA || nhan === Q));
    lyDo.push(nhanKy
      ? 'Nhàn thần ' + HANH[nhan] + ' (' + NHOM[mod(nhan - d, 5)] + ') <b>thiên kỵ</b>: theo định nghĩa nó không khắc Dụng, nhưng nằm cùng phía với chỗ lệch của lá số (' + (nh.supportPct >= 50 ? 'trợ thêm cho thân vốn đã vượng' : 'tiết/khắc thêm thân vốn đã nhược') + ') nên thực tế vẫn bất lợi, nhẹ hơn Kỵ/Cừu.'
      : 'Nhàn thần ' + HANH[nhan] + ' (' + NHOM[mod(nhan - d, 5)] + ') tác động trung tính – tốt hay xấu tùy nó đi cùng Dụng hay Kỵ trong vận.');
    return { dung: dung, hy: hy, ky: ky, cuu: cuu, nhan: nhan, nhanKy: nhanKy, phuongPhap: pp, lyDo: lyDo };
  }

  var VAI_TRO_TEN = { dung: 'Dụng thần', hy: 'Hỷ thần', ky: 'Kỵ thần', cuu: 'Cừu thần', nhan: 'Nhàn thần', nhanKy: 'Nhàn thần (thiên kỵ)' };
  function vaiTro(nh, h) {
    var t = nh.than;
    return h === t.dung ? 'dung' : h === t.hy ? 'hy' : h === t.ky ? 'ky' : h === t.cuu ? 'cuu' : (t.nhanKy ? 'nhanKy' : 'nhan');
  }
  var VAI_DIEM = { dung: 2, hy: 1, nhan: 0, nhanKy: -0.5, cuu: -1, ky: -2 };

  // ---------- Cung vị Tứ Trụ ----------
  var CUNG_VI = [
    { luc: 'tổ nghiệp, ông bà, gia cảnh xuất thân', tuoi: '1–16 tuổi',
      tot: 'Gia cảnh xuất thân có nền tảng; tuổi nhỏ được bao bọc, nhận hỗ trợ từ gia đình/dòng họ.',
      xau: 'Xuất thân thiếu hậu thuẫn hoặc gia đình nhiều biến cố (kinh tế, sức khỏe, chia ly); tuổi nhỏ chịu thiệt, phải tự lập sớm, ít trông cậy được vào tổ nghiệp.',
      binh: 'Gia cảnh trung bình: có hỗ trợ nhưng kèm ràng buộc hoặc thăng trầm.' },
    { luc: 'cha mẹ, anh chị em, môi trường trưởng thành, nghề nghiệp đầu đời', tuoi: '17–32 tuổi',
      tot: 'Quan hệ cha mẹ, anh chị em thuận; giai đoạn học hành – lập nghiệp có trợ lực, dễ vào nghề đúng hướng.',
      xau: 'Giai đoạn học hành – lập nghiệp nhiều trắc trở: công việc đầu đời khó ổn định, quan hệ cha mẹ – anh em dễ bất đồng hoặc phải gánh vác thay. Trụ Tháng giữ lệnh tháng nên ảnh hưởng này nặng nhất trong bốn trụ.',
      binh: 'Có trợ lực từ gia đình/môi trường nhưng không trọn; thành bại phụ thuộc nỗ lực bản thân.' },
    { luc: 'bản thân (Nhật can) và vợ/chồng – cung phu thê (Nhật chi)', tuoi: '33–48 tuổi',
      tot: 'Cung phu thê mang khí hỷ dụng: bạn đời có xu hướng trợ lực; giai đoạn trung niên là thời kỳ tự chủ và gặt hái.',
      xau: 'Cung phu thê mang khí kỵ: hôn nhân dễ hao tổn tinh thần/tài chính, bạn đời khó trợ lực hoặc hai người lệch nhịp; trung niên phải tự gánh vác nhiều.',
      binh: 'Cung phu thê trung tính: hôn nhân tốt xấu phụ thuộc vận và cách ứng xử, không có lợi thế sẵn.' },
    { luc: 'con cái, người dưới quyền, thành quả cuối đời', tuoi: 'từ 49 tuổi',
      tot: 'Con cái/người dưới trợ lực; hậu vận ổn định, có thành quả.',
      xau: 'Hậu vận vất vả: con cái/cấp dưới tốn công lo, ít nhờ cậy; cần chuẩn bị tài chính, sức khỏe cho tuổi già từ sớm.',
      binh: 'Hậu vận bình ổn, có điều được điều mất; nên chủ động tích lũy.' }
  ];
  var CUNG_VI_TT = [
    ['Tỷ Kiếp ở trụ Năm: nhà đông anh em/họ hàng, tài sản tổ tiên bị chia nhỏ, ít thừa hưởng.',
      'Thực Thương ở trụ Năm: gia đình có truyền thống tay nghề/nghệ thuật; riêng Thương Quan thì tổ nghiệp suy, dễ rời quê lập nghiệp.',
      'Tài ở trụ Năm: gia đình có của hoặc làm kinh doanh, xuất thân tương đối khá giả.',
      'Quan Sát ở trụ Năm: gia đình nề nếp, kỷ luật; Thất Sát không chế thì tuổi nhỏ chịu áp lực, nghiêm khắc.',
      'Ấn ở trụ Năm: gia đình coi trọng học vấn, được ông bà che chở.'],
    ['Tỷ Kiếp ở trụ Tháng: anh em/bạn đồng lứa nhiều nhưng cạnh tranh; tiền bạc dễ bị chia, phải tự lực.',
      'Thực Thương ở trụ Tháng: năng khiếu bộc lộ sớm, hợp nghề chuyên môn/sáng tạo; Thương Quan dễ bất đồng với cha mẹ, cấp trên.',
      'Tài ở trụ Tháng: sớm có ý thức kiếm tiền, môi trường gia đình thực tế; thân đủ mạnh thì lập nghiệp sớm.',
      'Quan Sát ở trụ Tháng: sớm chịu kỷ luật, hợp môi trường tổ chức; Thất Sát không chế thì áp lực từ cha mẹ/cấp trên lớn.',
      'Ấn ở trụ Tháng: được cha mẹ (nhất là mẹ) nâng đỡ, học hành thuận; Ấn quá nặng thì ỷ lại, chậm tự lập.'],
    ['Nhật chi là Tỷ Kiếp: bạn đời cá tính mạnh, ngang hàng; nam mệnh Kiếp Tài tọa thê cung dễ hao tài, tranh chấp tiền bạc trong hôn nhân.',
      'Nhật chi là Thực Thương: bạn đời tình cảm, biểu đạt nhiều; nữ mệnh Thương Quan tọa phu cung dễ chê trách chồng, hôn nhân kém bền.',
      'Nhật chi là Tài: nam mệnh được vợ giúp về tài chính, vợ đảm đang; nữ mệnh bạn đời thực tế, nặng chuyện tiền.',
      'Nhật chi là Quan Sát: nữ mệnh chồng có năng lực/địa vị (Thất Sát thì cứng rắn, dễ áp đặt); nam mệnh chịu áp lực từ gia đình vợ hoặc trách nhiệm nặng.',
      'Nhật chi là Ấn: bạn đời chăm sóc, bao dung; nam mệnh dễ có xung khắc mẹ – vợ.'],
    ['Tỷ Kiếp ở trụ Giờ: về già vẫn phải lo toan, tài sản dễ chia cho con cháu; con cái độc lập, ít nhờ.',
      'Thực Thương ở trụ Giờ: con cái thông minh, có tài; Thực Thần thì hậu vận an nhàn, Thương Quan thì con cái cá tính, khó bảo.',
      'Tài ở trụ Giờ: hậu vận có của tích lũy; con cái biết làm ăn.',
      'Quan Sát ở trụ Giờ: con cái có nề nếp/địa vị; Thất Sát không chế thì con cái khó bảo, hậu vận nhiều trách nhiệm.',
      'Ấn ở trụ Giờ: hậu vận được con cháu chăm sóc, đời sống tinh thần tốt.']
  ];
  var TS_MANH = ['Trường Sinh', 'Quan Đới', 'Lâm Quan', 'Đế Vượng'], TS_YEU = ['Bệnh', 'Tử', 'Mộ', 'Tuyệt'];

  function cungViTuTru(r) {
    var nh = r.nguHanh, P = r.pillars, d = r.dayMaster.hanh, out = [];
    out.push('<span class="muted">Quy ước phân kỳ 1–16 / 17–32 / 33–48 / 49+ tuổi theo cung vị (tuvi.vn). Có trường phái chia khác; đây chỉ là khung tham chiếu – thời điểm cụ thể vẫn phải xét theo đại vận, lưu niên.</span>');
    var vtTxt = function (h) { var v = vaiTro(nh, h); return HANH[h] + ' – <span class="lv ' + (VAI_DIEM[v] > 0 ? 'tot' : VAI_DIEM[v] < 0 ? 'xau' : 'binh') + '">' + VAI_TRO_TEN[v] + '</span>'; };
    P.forEach(function (p, i) {
      var cv = CUNG_VI[i], isDay = i === 2;
      var chiTT = p.tangCan[0].thapThan, chiH = E.CHI_HANH[p.zhi];
      var diem = 1.5 * VAI_DIEM[vaiTro(nh, chiH)] + (isDay ? 0 : VAI_DIEM[vaiTro(nh, p.canHanh)]);
      var nguong = isDay ? 1.5 : 2;
      var lv = diem >= nguong ? 'tot' : diem <= -nguong ? 'xau' : 'binh';
      var h = '<b>Trụ ' + p.role + ' ' + p.name + '</b> – ' + cv.luc + ' · <i>' + cv.tuoi + '</i>. ';
      h += (isDay ? 'Nhật can ' + p.canName + ' (bản thân)' : 'Can ' + p.canName + ' ' + p.thapThanCan + ' (' + vtTxt(p.canHanh) + ')') + '; chi ' + p.chiName + ' bản khí ' + chiTT + ' (' + vtTxt(chiH) + '). ';
      h += '<span class="lv ' + lv + '">' + { tot: 'Thuận', binh: 'Hỗn hợp', xau: 'Nghịch' }[lv] + '</span> ' + cv[lv];
      out.push(h);
      var tt = isDay ? chiTT : p.thapThanCan;
      var sub = [CUNG_VI_TT[i][TT_NHOM[tt]]];
      if (TS_MANH.indexOf(p.truongSinh) >= 0) sub.push('Nhật chủ tại chi này ở ' + p.truongSinh + ' – có lực, giai đoạn/lục thân này là chỗ dựa.');
      if (TS_YEU.indexOf(p.truongSinh) >= 0) sub.push('Nhật chủ tại chi này ở ' + p.truongSinh + ' – lực yếu, giai đoạn này dễ hụt sức, lục thân tương ứng khó nhờ.');
      if (!isDay && P[2].khongVong.indexOf(p.zhi) >= 0) sub.push('Chi rơi Không Vong (theo trụ Ngày): lục thân/giai đoạn tương ứng "hư", có mà như không, khó trông cậy.');
      var lbl = 'Trụ ' + p.role;
      var rel = r.quanHe.filter(function (x) { return x.where.split(' – ').indexOf(lbl) >= 0; });
      var xau = rel.filter(function (x) { return x.type !== 'hop'; }).map(function (x) { return x.text + ' (' + x.where + ')'; });
      var hop = rel.filter(function (x) { return x.type === 'hop'; }).map(function (x) { return x.text + ' (' + x.where + ')'; });
      if (xau.length) sub.push('Bị xung/hình/hại: ' + xau.join('; ') + ' – lục thân hoặc giai đoạn này có va chạm, biến động.');
      if (hop.length) sub.push('Có hợp: ' + hop.join('; ') + ' – gắn kết, nhưng hợp cũng làm chữ bị "trói", giảm tác dụng.');
      out.push('<span class="sub">' + sub.join(' ') + '</span>');
    });
    if (P.length < 4) out.push('Không có trụ Giờ – không luận con cái, hậu vận theo cung vị.');
    return out;
  }

  // ---------- Luận giải chính ----------
  function luan(r) {
    var male = r.input.gender !== 'nu';
    var dm = r.dayMaster, nh = r.nguHanh, P = r.pillars;
    var RB = global.BaziRules ? global.BaziRules.check(r) : { cach: [], thanSat: [], canhBao: [] };
    nh.dacBiet = null;
    if (RB.chuyen) nh.dacBiet = RB.chuyen.ten;
    else if (RB.tong === 'the') nh.dacBiet = 'Tòng Thế';
    else if (RB.tong) nh.dacBiet = RB.cach.find(function (c) { return /^Tòng/.test(c.ten); }).ten;
    var than = xacDinhThan(r, RB);
    nh.than = than;
    nh.dungThan = [than.dung, than.hy];
    nh.kyThan = [than.ky, than.cuu];
    nh.nhanThan = than.nhan;
    var pb = thapThanPhanBo(r);
    var cc = cachCuc(r);
    var sections = [];
    var hName = function (h) { return HANH[h]; };
    var dungTxt = nh.dungThan.map(hName).join(', '), kyTxt = nh.kyThan.map(hName).join(', ');

    // Điều hậu
    var dieuHau = null;
    if (DIEU_HAU && DIEU_HAU[dm.gan] && DIEU_HAU[dm.gan][P[1].zhi]) {
      var need = DIEU_HAU[dm.gan][P[1].zhi];
      var all = []; P.forEach(function (p) { all.push(p.gan); p.tangCan.forEach(function (h) { all.push(h.gan); }); });
      var visible = P.map(function (p) { return p.gan; });
      dieuHau = need.map(function (g) { return { gan: g, name: CAN[g], hanh: CAN_HANH[g], lo: visible.indexOf(g) >= 0, tang: all.indexOf(g) >= 0 }; });
    }

    // 1. Tổng quan
    var nc = NHAT_CHU_CHI_TIET[dm.gan];
    var tq = [];
    tq.push('Nhật chủ <b>' + dm.name + ' ' + HANH[dm.hanh] + '</b> (' + dm.amDuong + '), sinh tháng <b>' + CHI[P[1].zhi] + '</b>, ở trạng thái ' + nh.monthStage + ' – ' + (nh.dacLenh ? 'đắc lệnh' : 'thất lệnh') + '. Lực trợ thân ' + nh.supportPct + '% → <b>' + nh.level + '</b>.');
    tq.push('Cách cục: <b>' + cc.name + '</b>. ' + cc.note + (CACH_Y[cc.tt] ? ' ' + CACH_Y[cc.tt].y : ''));
    if (nh.supportPct >= 85) tq.push('Lực trợ thân rất cao – có thể xét <b>Chuyên vượng / Tòng cường</b>: khi đó nên thuận theo thế vượng (dùng Ấn, Tỷ, Thực Thương tiết tú) thay vì khắc chế.');
    if (nh.supportPct <= 15 && !coThong(r, dm.hanh) ) tq.push('Nhật chủ rất nhược và không có gốc – có thể xét <b>Tòng cách</b> (thuận theo hành vượng nhất trong lá số).');
    var tLbl = function (h) { return '<b>' + HANH[h] + '</b> (' + NHOM[mod(h - dm.hanh, 5)] + ')'; };
    tq.push('Ngũ thần (' + than.phuongPhap + '): Dụng thần ' + tLbl(than.dung) + ' · Hỷ thần ' + tLbl(than.hy) + ' · Kỵ thần ' + tLbl(than.ky) + ' · Cừu thần ' + tLbl(than.cuu) + ' · Nhàn thần ' + tLbl(than.nhan) + '.');
    than.lyDo.forEach(function (x) { tq.push(x); });
    if (dieuHau) {
      tq.push('Điều hậu (Cùng Thông Bảo Giám) cho ' + dm.name + ' sinh tháng ' + CHI[P[1].zhi] + ': ưu tiên ' + dieuHau.map(function (d) {
        return '<b>' + d.name + '</b> (' + HANH[d.hanh] + (d.lo ? ', đã thấu can' : d.tang ? ', tàng trong chi' : ', vắng') + ')';
      }).join(' → ') + '.');
    }
    var mua = [11, 0, 1].indexOf(P[1].zhi) >= 0 ? 'đông' : ([5, 6, 7].indexOf(P[1].zhi) >= 0 ? 'hạ' : null);
    if (mua === 'đông') tq.push('Sinh mùa đông, khí hàn – lá số cần <b>Hỏa</b> sưởi ấm để cân bằng (điều hậu).');
    if (mua === 'hạ') tq.push('Sinh mùa hạ, khí nóng – lá số cần <b>Thủy</b> làm mát để cân bằng (điều hậu).');
    sections.push({ id: 'tongquan', title: 'Tổng quan lá số', paras: tq });

    // Ngoại cách, thần sát mở rộng, cảnh báo
    var fmt = function (x) { return '<span class="lv ' + ({ tot: 'tot', xau: 'xau', honhop: 'binh' })[x.loai] + '">' + ({ tot: 'Tốt', xau: 'Xấu', honhop: 'Hỗn hợp' })[x.loai] + '</span> <b>' + x.ten + '</b>: ' + x.y + (x.tranhCai ? ' <i class="muted">[Lưu ý trường phái: ' + x.tranhCai + ']</i>' : '') + (x.nguon ? ' <a class="src" href="' + x.nguon + '" target="_blank" rel="noopener">nguồn</a>' : ''); };
    var dbParas = [];
    if (RB.cach.length) { dbParas.push('<b>Cách đặc biệt / ngoại cách:</b>'); RB.cach.forEach(function (x) { dbParas.push(fmt(x)); }); }
    if (RB.canhBao.length) { dbParas.push('<b>Cảnh báo cấu trúc:</b>'); RB.canhBao.forEach(function (x) { dbParas.push(fmt(x)); }); }
    if (RB.thanSat.length) { dbParas.push('<b>Thần sát bổ sung:</b>'); RB.thanSat.forEach(function (x) { dbParas.push(fmt(x)); }); }
    if (!dbParas.length) dbParas.push('Không phát hiện ngoại cách, thần sát đặc biệt hay cảnh báo cấu trúc – luận theo cách cục chính.');
    sections.push({ id: 'dacbiet', title: 'Cách đặc biệt, thần sát & cảnh báo', paras: dbParas });
    sections.push({ id: 'cungvi', title: 'Cung vị Tứ Trụ – lục thân & giai đoạn đời', paras: cungViTuTru(r) });

    // 2. Tính cách
    var tc = [];
    tc.push(nc.tinh);
    var top = TT_ORDER.slice().sort(function (a, b) { return pb.weight[b] - pb.weight[a]; }).slice(0, 3);
    tc.push('Các thập thần nổi bật: ' + top.map(function (k) { return '<b>' + k + '</b> (' + pb.pct[k] + '%) – ' + TT_TINH[k]; }).join('; ') + '.');
    tc.push(nh.level === 'Thân vượng' ? 'Thân vượng nên có chủ kiến, nghị lực tốt, thích tự quyết; cần học cách lắng nghe và san sẻ.' :
      nh.level === 'Thân nhược' ? 'Thân nhược nên tinh tế, biết nương theo hoàn cảnh; phát huy tốt nhất khi có hậu thuẫn và môi trường ổn định.' :
        'Thân trung hòa: tính cách cân bằng, linh hoạt giữa chủ động và hợp tác.');
    sections.push({ id: 'tinhcach', title: 'Tính cách & con người', paras: tc, manh: [nc.tinh.split(';')[0]].concat(NHOM_Y[TT_NHOM[top[0]]].manh.slice(0, 2)), luuY: [nc.luuY].concat(NHOM_Y[TT_NHOM[top[0]]].luuY.slice(0, 2)) });

    // 3. Bố cục thập thần
    var g = pb.group;
    var maxG = g.indexOf(Math.max.apply(null, g));
    var tt = [];
    tt.push('Phân bố theo nhóm: ' + NHOM.map(function (n, i) { return n + ' ' + g[i] + '%'; }).join(' · ') + '.');
    tt.push('Nhóm vượng nhất là <b>' + NHOM[maxG] + '</b>.');
    var absent = NHOM.filter(function (n, i) { return g[i] < 5; });
    absent.forEach(function (n) { tt.push(NHOM_Y[NHOM.indexOf(n)].thieu); });
    sections.push({ id: 'thapthan', title: 'Bố cục Thập Thần', paras: tt, manh: NHOM_Y[maxG].manh, luuY: NHOM_Y[maxG].luuY, giaiPhap: NHOM_Y[maxG].giaiPhap, chart: pb });

    // 4. Sự nghiệp
    var sn = [];
    if (CACH_Y[cc.tt]) { sn.push(CACH_Y[cc.tt].y); sn.push(CACH_Y[cc.tt].thanh + ' ' + CACH_Y[cc.tt].bai); }
    var qs = g[3], ts = g[1], tai = g[2];
    if (qs >= 20 && nh.level !== 'Thân nhược') sn.push('Quan Sát mạnh, thân gánh được: hợp vị trí quản lý, nhà nước, tổ chức lớn, có cơ hội thăng tiến.');
    if (qs >= 20 && nh.level === 'Thân nhược') sn.push('Quan Sát mạnh mà thân nhược: áp lực công việc lớn; nên chọn môi trường có người dìu dắt, nâng cao chuyên môn (Ấn) để hóa áp lực.');
    if (ts >= 20) sn.push('Thực Thương vượng: thế mạnh ở sáng tạo, chuyên môn, biểu đạt; hợp nghề tự do, sáng tác, giảng dạy, công nghệ, tư vấn.');
    if (tai >= 20) sn.push('Tài tinh vượng: nhạy bén kinh doanh, hợp thương mại, tài chính, bán hàng.');
    if (g[4] >= 25) sn.push('Ấn tinh vượng: hợp học thuật, nghiên cứu, giáo dục, y tế, văn hóa, công việc cần chiều sâu.');
    if (P.some(function (p) { return p.thanSat.indexOf('Dịch Mã') >= 0; })) sn.push('Có Dịch Mã: công việc gắn với di chuyển, đối ngoại, xuất nhập khẩu sẽ thuận.');
    sn.push('Ngành nghề hợp hỷ dụng thần: ' + nh.dungThan.map(function (h) { return '<b>' + HANH[h] + '</b> – ' + HANH_UNG_DUNG[h].nghe; }).join('; ') + '.');
    sections.push({ id: 'sunghiep', title: 'Sự nghiệp & công việc', paras: sn });

    // 5. Tài chính
    var tcn = [];
    var taiLo = lo(r, 'Chính Tài').concat(lo(r, 'Thiên Tài')), taiTang = tang(r, 'Chính Tài').concat(tang(r, 'Thiên Tài'));
    var taiHanh = mod(dm.hanh + 2, 5);
    var KHO = [7, 10, 4, 1, 4]; // mộ khố của hành: Mộc-Mùi, Hỏa-Tuất, Thổ-Thìn, Kim-Sửu, Thủy-Thìn
    var coKho = P.some(function (p) { return p.zhi === KHO[taiHanh]; });
    if (!taiLo.length && !taiTang.length) tcn.push('Tài tinh không hiện: tiền bạc đến chủ yếu qua năng lực, chuyên môn; nên tích lũy đều đặn, tránh đầu cơ.');
    else tcn.push('Tài tinh (' + HANH[taiHanh] + ') ' + (taiLo.length ? 'thấu lộ ở trụ ' + uniq(taiLo).join(', ') : 'tàng ẩn ở trụ ' + uniq(taiTang).join(', ')) + ' – chiếm ' + g[2] + '% lực lá số.');
    if (g[2] >= 25 && nh.level === 'Thân nhược') tcn.push('<b>Tài đa thân nhược</b>: cơ hội tiền bạc nhiều nhưng khó giữ; vận Tỷ Kiếp/Ấn sẽ giúp nắm bắt tốt hơn. Nên hợp tác thay vì ôm hết.');
    if (g[2] >= 15 && nh.level === 'Thân vượng') tcn.push('<b>Thân vượng gánh được Tài</b>: có năng lực làm ra và giữ tiền, hợp kinh doanh chủ động.');
    if (g[0] >= 30 && g[2] < 15) tcn.push('<b>Tỷ Kiếp đoạt Tài</b>: dễ hao tiền vì bạn bè, hùn hạp; nên tách bạch tài chính, cẩn trọng cho vay.');
    if (g[1] >= 15 && g[2] >= 10) tcn.push('<b>Thực Thương sinh Tài</b>: kiếm tiền tốt từ tài năng, sản phẩm sáng tạo.');
    if (coKho) tcn.push('Có <b>tài khố</b> (' + CHI[KHO[taiHanh]] + '): có khả năng tích lũy, giữ của.');
    sections.push({ id: 'taichinh', title: 'Tài chính', paras: tcn });

    // 6. Tình cảm & hôn nhân
    var tch = [];
    var day = P[2];
    var cungPT = day.tangCan[0].thapThan;
    tch.push('Cung phu thê (Nhật chi <b>' + CHI[day.zhi] + '</b>) mang khí <b>' + cungPT + '</b>: người bạn đời có xu hướng ' + TT_TINH[cungPT] + '.');
    var sao = male ? ['Chính Tài', 'Thiên Tài'] : ['Chính Quan', 'Thất Sát'];
    var saoLo = lo(r, sao[0]).concat(lo(r, sao[1])), saoTang = tang(r, sao[0]).concat(tang(r, sao[1]));
    var saoTen = male ? 'Thê tinh (Tài)' : 'Phu tinh (Quan Sát)';
    if (!saoLo.length && !saoTang.length) tch.push(saoTen + ' không hiện: duyên đến muộn hoặc cần chủ động hơn; vận gặp ' + saoTen + ' là thời điểm thuận cho hôn nhân.');
    else tch.push(saoTen + ' ' + (saoLo.length ? 'thấu lộ ở trụ ' + uniq(saoLo).join(', ') : 'tàng ẩn ở trụ ' + uniq(saoTang).join(', ')) + (saoLo.indexOf('Giờ') >= 0 && saoLo.length === 1 ? ' – thường kết hôn muộn hơn.' : saoLo.indexOf('Tháng') >= 0 ? ' – dễ gặp duyên sớm, qua môi trường học tập/công việc.' : '.'));
    if (!male && lo(r, 'Chính Quan').length && lo(r, 'Thất Sát').length) tch.push('<b>Quan Sát hỗn tạp</b>: tình cảm dễ phức tạp, nhiều lựa chọn; nên rõ ràng, dứt khoát.');
    if (!male && lo(r, 'Thương Quan').length && (lo(r, 'Chính Quan').length || tang(r, 'Chính Quan').length)) tch.push('<b>Thương Quan kiến Quan</b>: hay bất đồng với bạn đời; cần mềm mỏng trong cách góp ý.');
    if (male && g[0] >= 30) tch.push('<b>Tỷ Kiếp vượng</b>: dễ có cạnh tranh trong tình cảm; nên dành thời gian, sự chú tâm cho người bạn đời.');
    var dayRel = r.quanHe.filter(function (x) { return /Trụ Ngày/.test(x.where) && x.type !== 'hop'; });
    var dayHop = r.quanHe.filter(function (x) { return /Trụ Ngày/.test(x.where) && x.type === 'hop'; });
    if (dayRel.some(function (x) { return /lục xung/.test(x.text); })) tch.push('Nhật chi bị xung: hôn nhân dễ có biến động, xa cách; nên vun đắp giao tiếp.');
    if (dayHop.length) tch.push('Nhật chi có hợp: tình cảm gắn bó, dễ gặp người hợp ý.');
    if (P.some(function (p) { return p.thanSat.indexOf('Đào Hoa') >= 0; })) tch.push('Có Đào Hoa: có sức hút, dễ được yêu mến.');
    if (r.pillars[0].khongVong.indexOf(day.zhi) >= 0) tch.push('Nhật chi rơi vào Không Vong (theo trụ năm): tình cảm đề cao giá trị tinh thần, cần thời gian để ổn định.');
    sections.push({ id: 'tinhcam', title: 'Tình cảm & hôn nhân', paras: tch });

    // 7. Quan hệ xã hội & nội tâm
    var qh = [];
    if (g[0] >= 25) qh.push('Tỷ Kiếp mạnh: nhiều bạn bè, đồng nghiệp; giỏi làm việc nhóm nhưng cần ranh giới rõ ràng.');
    else if (g[0] < 8) qh.push('Tỷ Kiếp yếu: thiên về độc lập, ít dựa vào bạn bè; nên chủ động mở rộng quan hệ.');
    if (P.some(function (p) { return p.thanSat.indexOf('Thiên Ất Quý Nhân') >= 0; })) qh.push('Có Thiên Ất Quý Nhân: gặp khó dễ có người giúp; nên trân trọng các mối quan hệ với người lớn tuổi, cấp trên.');
    if (g[4] >= 25) qh.push('Ấn mạnh: được che chở, có người dìu dắt; nội tâm sâu, coi trọng tri thức.');
    if (g[1] >= 25) qh.push('Thực Thương mạnh: cởi mở, thích chia sẻ; cảm xúc đến nhanh đi nhanh.');
    if (P.some(function (p) { return p.thanSat.indexOf('Hoa Cái') >= 0; })) qh.push('Có Hoa Cái: thích không gian riêng, hứng thú với nghệ thuật, tâm linh, triết lý.');
    if (!qh.length) qh.push('Các mối quan hệ cân bằng, không có yếu tố quá nổi trội.');
    sections.push({ id: 'quanhe', title: 'Quan hệ xã hội & nội tâm', paras: qh });

    // 8. Sức khỏe
    var sk = [];
    var pc = nh.percent;
    pc.forEach(function (p, h) {
      if (p >= 35) sk.push('<b>' + HANH[h] + ' quá vượng</b> (' + p + '%): chú ý ' + HANH_UNG_DUNG[h].tang + ' – ' + HANH_UNG_DUNG[h].benhThua + '.');
      if (p < 6) sk.push('<b>' + HANH[h] + ' rất yếu</b> (' + p + '%): chú ý ' + HANH_UNG_DUNG[h].tang + ' – ' + HANH_UNG_DUNG[h].benhThieu + '.');
    });
    if (!sk.length) sk.push('Ngũ hành tương đối cân bằng, không có hành nào quá lệch.');
    sk.push('Nguyên tắc dưỡng sinh: bổ sung hành hỷ dụng (' + dungTxt + ') qua màu sắc, thực phẩm, môi trường sống.');
    sections.push({ id: 'suckhoe', title: 'Sức khỏe (tham khảo ngũ hành – tạng phủ)', paras: sk });

    // 9. Ứng dụng ngũ hành & Cung phi
    var ud = [];
    nh.dungThan.forEach(function (h) {
      var u = HANH_UNG_DUNG[h];
      ud.push('<b>' + HANH[h] + '</b>: màu ' + u.mau + '; hướng ' + u.huong + '; số ' + u.so + '; mùa thuận ' + u.mua + '.');
    });
    ud.push('Hạn chế dùng nhiều màu/hướng thuộc kỵ thần (' + kyTxt + ').');
    var namAm = mod(r.input.y - 4, 60) === P[0].idx ? r.input.y : r.input.y - 1;
    var k = cungPhi(namAm, male);
    var hg = CUNG_HUONG[k];
    sections.push({ id: 'ungdung', title: 'Ứng dụng ngũ hành & Cung Phi Bát Trạch', paras: ud,
      cungPhi: { so: k, ten: CUNG[k], hanh: CUNG_HANH[k], nhom: [1, 3, 4, 9].indexOf(k) >= 0 ? 'Đông tứ mệnh' : 'Tây tứ mệnh', namTinh: namAm,
        tot: [0, 1, 2, 3].map(function (i) { return { ten: HUONG_TEN[i], huong: hg[i], y: HUONG_Y[i] }; }),
        xau: [4, 5, 6, 7].map(function (i) { return { ten: HUONG_TEN[i], huong: hg[i], y: HUONG_Y[i] }; }) } });

    // 10. Thần sát
    var ts2 = [];
    var seen = {};
    P.forEach(function (p) { p.thanSat.forEach(function (s) { if (!seen[s]) { seen[s] = []; } seen[s].push(p.role); }); });
    Object.keys(seen).forEach(function (s) { ts2.push('<b>' + s + '</b> (trụ ' + seen[s].join(', ') + '): ' + (THAN_SAT_Y[s] || '')); });
    if (!ts2.length) ts2.push('Không có thần sát chính nổi bật.');
    sections.push({ id: 'thansat', title: 'Thần sát', paras: ts2 });

    // 11. Vận trình
    var nowY = new Date().getFullYear();
    var vanList = r.daiVan.list.map(function (v) { return { v: v, cham: chamVan(r, v.gan, v.zhi) }; });
    var cur = vanList.find(function (x) { return nowY >= x.v.fromYear && nowY <= x.v.toYear; });
    var vt = [];
    vanList.forEach(function (x) {
      var v = x.v;
      vt.push({ html: '<b>' + v.fromYear + '–' + v.toYear + ' · ' + v.name + '</b> (' + v.thapThan + ' / ' + v.thapThanChi + ') – <span class="lv ' + x.cham.level + '">' + x.cham.label + '</span>' + (x.cham.notes.length ? ': ' + x.cham.notes.join('; ') : ''), current: x === cur });
    });
    sections.push({ id: 'vantrinh', title: 'Vận trình 100 năm', vanList: vt, paras: ['Đánh giá dựa trên ngũ hành của đại vận so với hỷ/kỵ thần và quan hệ với trụ Ngày. ' + (cur ? 'Hiện đang ở vận <b>' + cur.v.name + '</b> (' + cur.cham.label + ').' : '')] });

    // 12. Dự báo năm
    [nowY, nowY + 1].forEach(function (yy) {
      var li = mod(yy - 4, 60), lg = li % 10, lz = li % 12;
      var c = chamVan(r, lg, lz);
      var tt1 = E.thapThan(dm.gan, lg), tt2 = E.thapThan(dm.gan, [9, 5, 0, 1, 4, 2, 3, 5, 6, 7, 4, 8][lz]);
      var dv = r.daiVan.list.find(function (v) { return yy >= v.fromYear && yy <= v.toYear; });
      var rel = E.quanHeVoiVan(r, dv, { gan: lg, zhi: lz });
      var dbs = [];
      dbs.push('Năm <b>' + yy + ' ' + E.gzName(li) + '</b>: can ' + tt1 + ', chi ' + tt2 + ' – tổng quan <span class="lv ' + c.level + '">' + c.label + '</span>.');
      dbs.push(chuDeNam(tt1, male) + ' ' + hyKy(nh, lg, true) + ' ' + chuDeNam(tt2, male) + ' ' + hyKy(nh, lz, false));
      var tthai = thaiTue(r, lz);
      if (tthai.length) dbs.push('Thái Tuế: ' + tthai.join(', ') + (tthai.some(function (s) { return /Xung|Hình|Hại|Trực/.test(s); }) ? ' – nên thận trọng trong các quyết định lớn, giữ sức khỏe.' : '.'));
      c.notes.forEach(function (n) { dbs.push('Lưu niên ' + n + '.'); });
      var xung = rel.filter(function (x) { return x.type === 'xung'; }).map(function (x) { return x.text + ' (' + x.where + ')'; });
      if (xung.length) dbs.push('Điểm xung: ' + xung.join('; ') + '.');
      if (global.BaziRules) global.BaziRules.ngamVan(r, lg, lz).forEach(function (n) { dbs.push('<b>' + n.ten + '</b>: ' + n.y); });
      if (dv && global.BaziRules) global.BaziRules.ngamVan(r, dv.gan, dv.zhi).forEach(function (n) { dbs.push('<b>Đại vận ' + n.ten + '</b>: ' + n.y); });
      sections.push({ id: 'nam' + yy, title: 'Dự báo năm ' + yy, paras: dbs });
    });

    return { sections: sections, cachCuc: cc, phanBo: pb, dieuHau: dieuHau, vanScores: vanList.map(function (x) { return x.cham; }) };
  }

  function chuDeNam(tt, male) {
    return {
      'Tỷ Kiên': 'Năm tự lập, đồng nghiệp/bạn bè xuất hiện nhiều. Rủi ro: chia tiền, hùn hạp thua lỗ, cạnh tranh trực tiếp về vị trí; nam giới dễ căng thẳng hôn nhân.',
      'Kiếp Tài': 'Năm hao tài rõ rệt: chi tiêu tăng, mất tiền vì người quen, đầu tư liều. Dễ tranh chấp, mất cơ hội vào tay đối thủ; nam giới cẩn thận rạn nứt hôn nhân.',
      'Thực Thần': 'Năm thuận cho chuyên môn, sáng tạo, ăn uống – hưởng thụ, có thể có con hoặc sản phẩm mới. Rủi ro: lười biếng, tăng cân, chi tiêu cho hưởng thụ.',
      'Thương Quan': 'Năm thay đổi, ý tưởng mới, muốn phá khuôn. Rủi ro cao về mâu thuẫn cấp trên, nghỉ việc, thị phi, kiện tụng, giấy tờ pháp lý; nữ giới dễ bất hòa với chồng.',
      'Thiên Tài': 'Năm có tiền ngoài, cơ hội kinh doanh/đầu cơ. ' + (male ? 'Nam giới dễ có quan hệ tình cảm ngoài luồng. ' : '') + 'Rủi ro: tiền đến nhanh đi nhanh, thua lỗ nếu thân nhược.',
      'Chính Tài': 'Năm thu nhập ổn định, tích lũy được. ' + (male ? 'Thuận cho hôn nhân của nam giới. ' : '') + 'Rủi ro: thân nhược thì gánh nặng tài chính gia đình, làm việc quá sức.',
      'Thất Sát': 'Năm áp lực lớn: cạnh tranh gay gắt, cấp trên khắt khe, có thể có bệnh tật, tai nạn, kiện tụng. Nếu thân vượng hoặc có chế hóa thì là năm bứt phá, lên chức nhờ việc khó.',
      'Chính Quan': 'Năm công danh: thăng tiến, trách nhiệm, danh tiếng. ' + (male ? '' : 'Thuận cho hôn nhân của nữ giới. ') + 'Rủi ro: ràng buộc nhiều, áp lực tuân thủ; gặp Thương Quan trong lá số thì dễ va chạm cấp trên.',
      'Thiên Ấn': 'Năm học chuyên sâu, nghiên cứu, tâm linh. Rủi ro: cô độc, đa nghi, mất động lực; Kiêu đoạt Thực – ảnh hưởng ăn uống, tiêu hóa, kế hoạch con cái, nguồn thu từ tài năng.',
      'Chính Ấn': 'Năm có người đỡ đầu, thuận học hành, thi cử, giấy tờ, nhà cửa. Rủi ro: ỷ lại, chậm hành động, bỏ lỡ cơ hội tài chính.'
    }[tt] || '';
  }

  function hyKy(nh, idx, isGan) {
    var h = isGan ? CAN_HANH[idx] : E.CHI_HANH[idx];
    var what = (isGan ? 'Can ' + CAN[idx] : 'Chi ' + CHI[idx]) + ' (' + HANH[h] + ')';
    var v = vaiTro(nh, h);
    var y = { dung: 'là Dụng thần – mặt tích cực phát huy mạnh.', hy: 'là Hỷ thần – có trợ lực.', nhan: 'là Nhàn thần – tác động trung tính, tùy tổ hợp.', nhanKy: 'là Nhàn thần thiên kỵ – bất lợi nhẹ vì trợ thêm cho chỗ lệch của lá số.', cuu: 'là Cừu thần – gián tiếp bất lợi (sinh cho Kỵ thần).', ky: 'là Kỵ thần – mặt tiêu cực dễ nổi lên, nên thận trọng.' }[v];
    return '<i>' + what + ' ' + y + '</i>';
  }

  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }

  global.BaziLuan = { luan: luan, cungPhi: cungPhi, chamVan: chamVan, vaiTro: vaiTro, VAI_TRO_TEN: VAI_TRO_TEN, NHOM: NHOM, TT_ORDER: TT_ORDER };
})(this);
