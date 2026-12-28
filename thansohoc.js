/* Thần số học (Pythagoras – trường phái phổ biến ở Việt Nam theo D. A. Phillips).
   Tính từ ngày sinh dương lịch và họ tên khai sinh. Chỉ mang tính tham khảo, không có cơ sở khoa học. */
(function (global) {
  'use strict';
  function sumD(n) { return String(n).split('').reduce(function (a, c) { return a + (+c || 0); }, 0); }
  function rut(n, giuMaster) { while (n > 9 && !(giuMaster && (n === 11 || n === 22 || n === 33))) n = sumD(n); return n; }
  function don(n) { return n === 11 ? 2 : n === 22 ? 4 : n === 33 ? 6 : n; }

  var SO_CD = {
    2: { ten: 'Người hòa giải', tom: 'nhạy cảm, tinh tế, giỏi lắng nghe và kết nối người khác', manh: 'trực giác tốt, khéo hợp tác, biết đặt mình vào vị trí người khác', yeu: 'dễ tổn thương, thiếu quyết đoán, hay lo người khác nghĩ gì về mình; dễ bị lợi dụng vì ngại từ chối', nghe: 'tư vấn, nhân sự, ngoại giao, chăm sóc, nghệ thuật cần cảm xúc' },
    3: { ten: 'Người truyền cảm hứng', tom: 'nhanh nhạy, giàu ý tưởng, thích biểu đạt bằng lời nói và trí tuệ', manh: 'trí nhớ tốt, hài hước, giao tiếp và thuyết phục giỏi', yeu: 'dễ phán xét, nói nhiều hơn làm, nhanh chán; hay chỉ trích người chậm hơn mình', nghe: 'truyền thông, giảng dạy, viết, bán hàng, phân tích' },
    4: { ten: 'Người thực tế', tom: 'thực tế, ngăn nắp, thích làm việc bằng tay và theo hệ thống', manh: 'kiên trì, đáng tin cậy, tổ chức tốt, làm đến nơi đến chốn', yeu: 'cứng nhắc, bảo thủ, khó thích nghi khi kế hoạch thay đổi; dễ coi trọng vật chất quá mức', nghe: 'kỹ thuật, xây dựng, kế toán, vận hành, quản lý quy trình' },
    5: { ten: 'Người tự do', tom: 'yêu tự do, cảm xúc mạnh, học qua trải nghiệm và thích thay đổi', manh: 'linh hoạt, thích nghi nhanh, giàu năng lượng, giao tiếp rộng', yeu: 'thiếu kiên nhẫn, dễ bốc đồng, khó cam kết lâu dài; cảm xúc lên xuống thất thường', nghe: 'kinh doanh, du lịch, truyền thông, bán hàng, công việc đa dạng' },
    6: { ten: 'Người chăm sóc', tom: 'giàu trách nhiệm, sáng tạo, hướng về gia đình và cộng đồng', manh: 'tận tâm, biết chăm sóc, có óc thẩm mỹ và sáng tạo', yeu: 'lo lắng quá mức, ôm việc của người khác, dễ kiểm soát hoặc hy sinh rồi trách móc', nghe: 'giáo dục, y tế, thiết kế, nghệ thuật, dịch vụ cộng đồng' },
    7: { ten: 'Người học hỏi', tom: 'học qua trải nghiệm thực tế – thường là trải nghiệm mất mát, đau đớn – rồi chiêm nghiệm', manh: 'sâu sắc, độc lập, phân tích tốt, có chiều sâu tâm linh', yeu: 'khép kín, khó chia sẻ, dễ hoài nghi; đời thường có những bài học mất mát lặp lại', nghe: 'nghiên cứu, khoa học, triết học, công nghệ, công việc chuyên sâu' },
    8: { ten: 'Người độc lập', tom: 'độc lập, có năng lực quản lý tiền và nguồn lực, coi trọng thành tựu', manh: 'quyết đoán, tham vọng, giỏi điều hành, có khả năng làm ra tiền', yeu: 'khó bày tỏ cảm xúc, dễ bị cho là lạnh lùng, áp đặt; quá chú trọng tiền và vị thế', nghe: 'kinh doanh, tài chính, quản lý, đầu tư, pháp lý' },
    9: { ten: 'Người lý tưởng', tom: 'giàu lý tưởng, trách nhiệm với cộng đồng, nhìn vấn đề ở tầm rộng', manh: 'nhân ái, có tầm nhìn, có năng lực lãnh đạo bằng giá trị', yeu: 'dễ vỡ mộng khi thực tế không như lý tưởng, khó buông bỏ, đôi khi xa rời đời sống thường ngày', nghe: 'giáo dục, hoạt động xã hội, nghệ thuật, lãnh đạo tổ chức' },
    10: { ten: 'Người thích nghi', tom: 'linh hoạt, thích nghi nhanh với mọi hoàn cảnh, kết hợp nét độc lập của số 1', manh: 'mềm dẻo, hòa nhập tốt, ứng biến nhanh, có sức hút', yeu: 'dễ "hòa tan", thiếu lập trường riêng, khó tập trung vào một hướng dài hạn', nghe: 'công việc đòi hỏi ứng biến: kinh doanh, dịch vụ, truyền thông, sự kiện' },
    11: { ten: 'Số Master 11 – trực giác', tom: 'trực giác và cảm nhận tinh thần rất mạnh, có khả năng truyền cảm hứng', manh: 'nhạy bén, sâu sắc, giàu cảm hứng, có sức ảnh hưởng tinh thần', yeu: 'áp lực nội tâm lớn, dễ căng thẳng thần kinh, cực đoan; nếu không định hướng được thì sống như số 2 nhạy cảm và bất an', nghe: 'giảng dạy, tư vấn, nghệ thuật, công việc truyền cảm hứng' },
    22: { ten: 'Số Master 22 – người kiến tạo', tom: 'khả năng biến tầm nhìn lớn thành hệ thống thực tế', manh: 'tầm nhìn xa, thực tế, tổ chức ở quy mô lớn', yeu: 'áp lực kỳ vọng rất lớn, dễ quá sức, cứng nhắc; nếu không phát huy thì sống như số 4 bảo thủ', nghe: 'quản lý dự án lớn, kiến trúc, xây dựng tổ chức, chính sách' },
    33: { ten: 'Số Master 33 – người thầy', tom: 'tình thương, sự hy sinh và khả năng nâng đỡ người khác ở mức cao', manh: 'bao dung, sáng tạo, có sức chữa lành', yeu: 'dễ hy sinh quá mức, ôm gánh nặng của người khác, kiệt sức; nếu không phát huy thì sống như số 6 lo âu', nghe: 'giáo dục, chữa lành, nghệ thuật, công tác xã hội' }
  };
  SO_CD[1] = { ten: 'Người tiên phong', tom: 'độc lập, chủ động, muốn tự mình dẫn đường', manh: 'quyết đoán, dám làm, có năng lực khởi xướng', yeu: 'cái tôi lớn, khó lắng nghe, dễ cô lập', nghe: 'khởi nghiệp, lãnh đạo, công việc tự chủ' };
  var SO_KW = { 1: 'cái tôi, độc lập, khởi xướng', 2: 'trực giác, hợp tác, nhạy cảm', 3: 'trí tuệ, ghi nhớ, biểu đạt', 4: 'thực tế, trật tự, làm bằng tay', 5: 'tự do, cảm xúc, yêu thương', 6: 'sáng tạo, trách nhiệm, gia đình', 7: 'trải nghiệm, bài học, chiêm nghiệm', 8: 'độc lập, quản lý, tiền bạc', 9: 'lý tưởng, trách nhiệm, hoài bão', 10: 'thích nghi, linh hoạt', 11: 'trực giác mạnh, truyền cảm hứng', 22: 'kiến tạo ở quy mô lớn', 33: 'yêu thương, nâng đỡ, chữa lành' };
  var NAM_CN = {
    1: 'Năm khởi đầu chu kỳ 9 năm mới: gieo hạt, bắt đầu dự án, thay đổi hướng đi. Hành động chủ động; tránh ngồi chờ.',
    2: 'Năm chậm lại, kiên nhẫn và hợp tác: kết quả của năm 1 bắt đầu nảy mầm. Hợp cho quan hệ, ký kết hợp tác; dễ nhạy cảm, mệt mỏi.',
    3: 'Năm sáng tạo và mở rộng giao tiếp: học hỏi, kết nối, thể hiện bản thân. Rủi ro: phân tán, tiêu tiền cho vui.',
    4: 'Năm làm việc chăm chỉ, xây nền móng: kỷ luật, sắp xếp lại tài chính, sức khỏe. Áp lực nhiều, ít "phần thưởng" ngay.',
    5: 'Năm thay đổi và tự do: di chuyển, cơ hội mới, biến động. Dễ quyết định bốc đồng – cân nhắc trước các thay đổi lớn.',
    6: 'Năm của trách nhiệm, gia đình và các mối quan hệ: kết hôn, nhà cửa, chăm sóc người thân. Dễ ôm việc quá sức.',
    7: 'Năm nhìn lại và học hỏi: nghiên cứu, nâng cao chuyên môn, sống chậm. Dễ cô đơn, có thể có bài học mất mát; không hợp mở rộng mạo hiểm.',
    8: 'Năm gặt hái về tiền bạc, địa vị nếu đã gieo đúng: thăng tiến, kinh doanh. Áp lực quản lý và rủi ro tài chính nếu nóng vội.',
    9: 'Năm kết thúc chu kỳ: buông bỏ cái cũ, hoàn tất việc dang dở, dọn đường cho chu kỳ mới. Không hợp khởi sự lớn.'
  };
  var GRID = [[3, 6, 9], [2, 5, 8], [1, 4, 7]];
  var MUI_TEN = [
    { so: [1, 2, 3], ten: 'Kế hoạch', du: 'giỏi lập kế hoạch, làm việc có trình tự', thieu: 'Thiếu kế hoạch: dễ làm theo cảm hứng, thiếu lộ trình' },
    { so: [4, 5, 6], ten: 'Ý chí', du: 'ý chí mạnh, quyết tâm theo đuổi mục tiêu', thieu: 'Uất giận/thất vọng: dễ hụt hẫng khi kỳ vọng không thành, cần học cách chấp nhận' },
    { so: [7, 8, 9], ten: 'Hoạt động', du: 'năng động, thích hành động hơn ngồi nghĩ', thieu: 'Thụ động: thiếu động lực hành động, dễ trì trệ' },
    { so: [3, 6, 9], ten: 'Trí tuệ', du: 'trí nhớ tốt, tư duy sắc bén', thieu: 'Trí nhớ ngắn hạn kém: cần ghi chép, ôn lại thường xuyên' },
    { so: [2, 5, 8], ten: 'Cân bằng cảm xúc', du: 'cảm xúc ổn định, biết thấu hiểu', thieu: 'Quá nhạy cảm: dễ tổn thương, khó bày tỏ cảm xúc' },
    { so: [1, 4, 7], ten: 'Thực tế', du: 'thực tế, khéo tay, giỏi việc cụ thể', thieu: 'Thiếu thực tế/trật tự: dễ mơ mộng, đời sống thiếu ngăn nắp' },
    { so: [1, 5, 9], ten: 'Quyết tâm', du: 'kiên định, theo đuổi đến cùng', thieu: 'Trì hoãn: hay để việc đến phút cuối, khó bắt đầu' },
    { so: [3, 5, 7], ten: 'Nhạy bén tâm linh', du: 'trực giác tốt, tin vào cảm nhận', thieu: 'Hoài nghi: khó tin vào điều không thấy được, cần bằng chứng' }
  ];
  var SO_THIEU = { 1: 'khó bày tỏ bản thân, thiếu tự tin khi nói về mình', 2: 'trực giác kém, khó đọc cảm xúc người khác', 3: 'trí nhớ và khả năng diễn đạt cần rèn thêm', 4: 'thiếu ngăn nắp, kém kiên nhẫn với việc tỉ mỉ', 5: 'khó thể hiện tình cảm, cảm xúc bị kìm nén', 6: 'cần học cách chịu trách nhiệm với gia đình, sáng tạo bị hạn chế', 7: 'bài học cuộc đời thường đến qua người khác hơn là bản thân', 8: 'ít chú ý tiểu tiết, quản lý tiền chưa chặt', 9: 'thiếu hoài bão, dễ hài lòng sớm' };
  var SO_NHIEU = { 1: 'cái tôi rất lớn, dễ khó gần hoặc khó hiểu', 2: 'cực kỳ nhạy cảm, dễ tổn thương', 3: 'nghĩ nhiều, dễ sống trong đầu, hay phán xét', 4: 'quá chú trọng vật chất và trật tự, cứng nhắc', 5: 'cảm xúc mãnh liệt, dễ bốc đồng, khó kiểm soát', 6: 'lo âu quá mức về gia đình, dễ kiểm soát người thân', 7: 'nhiều bài học mất mát về tiền, sức khỏe hoặc tình cảm', 8: 'quá cầu toàn, khó hài lòng', 9: 'lý tưởng hóa, dễ xa rời thực tế' };

  var CHU = { a: 1, j: 1, s: 1, b: 2, k: 2, t: 2, c: 3, l: 3, u: 3, d: 4, m: 4, v: 4, e: 5, n: 5, w: 5, f: 6, o: 6, x: 6, g: 7, p: 7, y: 7, h: 8, q: 8, z: 8, i: 9, r: 9 };
  function boDau(s) { return String(s || '').replace(/đ/g, 'd').replace(/Đ/g, 'D').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
  function laNguyenAm(w, i) {
    var c = w[i];
    if ('aeiou'.indexOf(c) >= 0) return true;
    if (c !== 'y') return false;
    // Y là nguyên âm khi không đứng cạnh nguyên âm khác (vd: "Ly", "My"); đứng cạnh nguyên âm (Uyên, Duy...) tính là phụ âm.
    var isV = function (ch) { return !!ch && 'aeiou'.indexOf(ch) >= 0; };
    return !(isV(w[i - 1]) || isV(w[i + 1]));
  }
  function tinhTen(ten) {
    var parts = boDau(ten).split(/[^a-z]+/).filter(Boolean);
    if (!parts.length) return null;
    var all = 0, nguyen = 0, phu = 0;
    parts.forEach(function (w) {
      var a = 0, n = 0, p = 0;
      for (var i = 0; i < w.length; i++) { var v = CHU[w[i]] || 0; a += v; if (laNguyenAm(w, i)) n += v; else p += v; }
      all += rut(a, true); nguyen += rut(n, true); phu += rut(p, true);
    });
    var chuCai = parts.join('').split('');
    var dem = {}; chuCai.forEach(function (c) { var v = CHU[c]; if (v) dem[v] = (dem[v] || 0) + 1; });
    return { su: rut(all, true), linhHon: rut(nguyen, true), nhanCach: rut(phu, true), dem: dem, ten: parts.join(' ') };
  }

  function tinh(d, m, y, ten, namXem) {
    var digits = (String(d) + String(m) + String(y)).split('').map(Number);
    var tong = digits.reduce(function (a, b) { return a + b; }, 0);
    var cd = tong; while (cd > 11 && cd !== 22 && cd !== 33) cd = sumD(cd);
    var ngay = rut(d, true), thaiDo = rut(d + m, true);
    var rd = rut(d, false), rm = rut(m, false), ry = rut(sumD(y), false);
    var dem = {}; for (var k = 1; k <= 9; k++) dem[k] = 0; digits.forEach(function (x) { if (x) dem[x]++; });
    var muiTen = MUI_TEN.map(function (a) { var co = a.so.filter(function (x) { return dem[x] > 0; }).length; return { ten: a.ten, so: a.so, du: co === 3, trong: co === 0, y: co === 3 ? a.du : co === 0 ? a.thieu : null }; });
    var p1 = rut(rm + rd, true), p2 = rut(rd + ry, true), p3 = rut(don(p1) + don(p2), true), p4 = rut(rm + ry, true);
    var c1 = Math.abs(rm - rd), c2 = Math.abs(rd - ry), c3 = Math.abs(c1 - c2), c4 = Math.abs(rm - ry);
    var tuoi1 = 36 - don(cd === 10 ? 1 : cd);
    var dinh = [{ so: p1, tu: 0, den: tuoi1 }, { so: p2, tu: tuoi1, den: tuoi1 + 9 }, { so: p3, tu: tuoi1 + 9, den: tuoi1 + 18 }, { so: p4, tu: tuoi1 + 18, den: null }];
    var thach = [c1, c2, c3, c4];
    namXem = namXem || new Date().getFullYear();
    var namCN = []; for (var i = 0; i < 9; i++) { var yy = namXem + i; namCN.push({ nam: yy, so: rut(rd + rm + sumD(yy), false) }); }
    var T = ten ? tinhTen(ten) : null;
    var truongThanh = T ? rut(don(cd === 10 ? 1 : cd) + don(T.su), true) : null;
    return { tong: tong, chuDao: cd, ngay: ngay, thaiDo: thaiDo, dem: dem, muiTen: muiTen, dinh: dinh, thach: thach, namCN: namCN, ten: T, truongThanh: truongThanh };
  }

  function o(n) { return '<span class="tsh-so">' + n + '</span>'; }
  function render(inp, ten) {
    var d = inp.d, m = inp.m, y = inp.y, R = tinh(d, m, y, ten), cd = SO_CD[R.chuDao] || SO_CD[don(R.chuDao)];
    var nowY = new Date().getFullYear(), tuoi = nowY - y;
    var nCN = R.namCN[0].so;
    var dinhNay = R.dinh.filter(function (x) { return tuoi >= x.tu && (x.den == null || tuoi < x.den); })[0];
    var thieu = []; for (var k = 1; k <= 9; k++) if (!R.dem[k]) thieu.push(k);
    var nhieu = []; for (k = 1; k <= 9; k++) if (R.dem[k] >= 3) nhieu.push(k);
    var h = '<div class="card luan"><h2>Thần số học <small>Pythagoras – theo ngày sinh dương lịch ' + d + '/' + m + '/' + y + '</small></h2>';
    h += '<p class="muted sm">Thần số học là hệ thống biểu tượng phổ biến, không có cơ sở khoa học; dùng như một góc nhìn tham khảo về tính cách và chu kỳ. Trường phái tính số chủ đạo: cộng mọi chữ số ngày tháng năm, rút gọn đến 2–11, giữ 22 và 33 (theo D. A. Phillips – phổ biến ở Việt Nam).</p>';
    h += '<div class="y-chinh"><div class="y-chinh-t">Ý chính</div><p>Số chủ đạo của bạn là <b>' + R.chuDao + '</b> – ' + cd.ten.toLowerCase() + ': ' + cd.tom + '. Thế mạnh: ' + cd.manh + '. Điểm yếu cần kiểm soát: ' + cd.yeu + '. ' +
      'Biểu đồ ngày sinh ' + (thieu.length ? 'thiếu số ' + thieu.join(', ') : 'đủ các số') + (R.muiTen.some(function (a) { return a.trong; }) ? ', có mũi tên trống ' + R.muiTen.filter(function (a) { return a.trong; }).map(function (a) { return a.ten; }).join(', ') : '') + '. ' +
      'Năm ' + nowY + ' là năm cá nhân số <b>' + nCN + '</b>: ' + NAM_CN[nCN].split(':')[0].toLowerCase() + '.' + (dinhNay ? ' Hiện bạn đang ở đỉnh cao số ' + dinhNay.so + ' (' + SO_KW[dinhNay.so] + ').' : '') + '</p></div>';

    h += '<div class="tsh-grid-top">';
    var the = function (lbl, so, ghi) { return '<div class="tsh-card"><div class="sm muted">' + lbl + '</div><div class="tsh-big">' + so + '</div><div class="sm">' + ghi + '</div></div>'; };
    h += the('Số chủ đạo', R.chuDao, cd.ten) + the('Số ngày sinh', R.ngay, SO_KW[R.ngay]) + the('Số thái độ', R.thaiDo, SO_KW[R.thaiDo]) + the('Năm cá nhân ' + nowY, nCN, NAM_CN[nCN].split(':')[0]);
    if (R.ten) h += the('Số sứ mệnh (tên)', R.ten.su, SO_KW[R.ten.su]) + the('Số linh hồn', R.ten.linhHon, SO_KW[R.ten.linhHon]) + the('Số nhân cách', R.ten.nhanCach, SO_KW[R.ten.nhanCach]) + the('Số trưởng thành', R.truongThanh, SO_KW[R.truongThanh]);
    h += '</div>';
    if (!R.ten) h += '<p class="muted">Nhập họ tên khai sinh (đầy đủ, có dấu) ở ô bên dưới để tính thêm số sứ mệnh, linh hồn, nhân cách và trưởng thành.</p>';
    h += '<div class="tsh-ten"><label>Họ tên khai sinh <input id="tshTen" value="' + String(ten || '').replace(/"/g, '&quot;') + '" placeholder="Ví dụ: Nguyễn Văn An"></label><button id="tshTinh" class="primary">Tính theo tên</button></div>';

    var sec = function (id, title, inner, open) { return '<details class="luan-sec" id="tsh-' + id + '"' + (open ? ' open' : '') + '><summary>' + title + '</summary><div class="luan-body">' + inner + '</div></details>'; };
    h += sec('chudao', 'Số chủ đạo ' + R.chuDao + ' – ' + cd.ten,
      '<p>Tổng các chữ số ngày sinh là ' + R.tong + ' → số chủ đạo <b>' + R.chuDao + '</b>. Đây là con số quan trọng nhất, mô tả bài học và hướng đi chính của đời bạn.</p>' +
      '<ul class="bullets"><li><b>Bản chất:</b> ' + cd.tom + '.</li><li><b>Thế mạnh:</b> ' + cd.manh + '.</li><li><b>Điểm yếu:</b> ' + cd.yeu + '.</li><li><b>Nghề nghiệp hợp:</b> ' + cd.nghe + '.</li></ul>' +
      (R.chuDao === 11 || R.chuDao === 22 || R.chuDao === 33 ? '<p>Số Master mang tiềm năng lớn nhưng áp lực cũng lớn; phần lớn người mang số này sống ở mức số rút gọn (' + don(R.chuDao) + ') cho đến khi trưởng thành về tinh thần.</p>' : ''), true);

    var gridH = '<div class="tsh-bieu">' + GRID.map(function (row) { return row.map(function (n) { return '<div class="tsh-o' + (R.dem[n] ? '' : ' trong') + '">' + (R.dem[n] ? new Array(R.dem[n] + 1).join(String(n)) : '') + '</div>'; }).join(''); }).join('') + '</div>';
    var mt = R.muiTen.filter(function (a) { return a.y; });
    h += sec('bieudo', 'Biểu đồ ngày sinh & mũi tên',
      '<div class="y-chinh"><div class="y-chinh-t">Ý chính</div><p>Biểu đồ đặt các chữ số của ngày sinh vào lưới 3×3. Số xuất hiện cho biết năng lực sẵn có; số vắng là phần phải học thêm; hàng/cột/đường chéo đủ ba số tạo "mũi tên sức mạnh", trống cả ba tạo "mũi tên trống" – điểm yếu cần chú ý. ' + (mt.length ? 'Biểu đồ của bạn có ' + mt.filter(function (a) { return a.du; }).length + ' mũi tên sức mạnh và ' + mt.filter(function (a) { return a.trong; }).length + ' mũi tên trống.' : 'Biểu đồ của bạn không có mũi tên nào – năng lực phân bố rải rác, không cực đoan.') + '</p></div>' +
      '<div class="tsh-bieu-wrap">' + gridH + '<div class="sm muted">Hàng trên: 3-6-9 (trí tuệ) · giữa: 2-5-8 (cảm xúc) · dưới: 1-4-7 (thể chất, thực tế)</div></div>' +
      (mt.length ? '<ul class="bullets">' + mt.map(function (a) { return '<li><b>Mũi tên ' + (a.du ? 'sức mạnh ' : 'trống ') + a.so.join('-') + ' – ' + a.ten + ':</b> ' + a.y + '.</li>'; }).join('') + '</ul>' : '') +
      (thieu.length ? '<p><b>Số vắng mặt:</b> ' + thieu.map(function (n) { return n + ' (' + SO_THIEU[n] + ')'; }).join('; ') + '.</p>' : '') +
      (nhieu.length ? '<p><b>Số lặp nhiều (≥3 lần):</b> ' + nhieu.map(function (n) { return n + ' (' + SO_NHIEU[n] + ')'; }).join('; ') + '.</p>' : ''));

    h += sec('dinhcao', '4 đỉnh cao & 4 thử thách',
      '<div class="y-chinh"><div class="y-chinh-t">Ý chính</div><p>Đời người chia thành 4 giai đoạn "đỉnh cao", mỗi giai đoạn mang một con số chủ đề và một con số "thử thách". ' + (dinhNay ? 'Bạn ' + tuoi + ' tuổi, đang ở đỉnh ' + (R.dinh.indexOf(dinhNay) + 1) + ' (số ' + dinhNay.so + ': ' + SO_KW[dinhNay.so] + ') với thử thách số ' + R.thach[R.dinh.indexOf(dinhNay)] + '. ' : '') + 'Đỉnh cao cho biết cơ hội nổi bật của giai đoạn; thử thách cho biết điều dễ vấp phải nhất.</p></div>' +
      '<div class="table-wrap"><table class="bang"><thead><tr><th>Giai đoạn</th><th>Độ tuổi</th><th>Đỉnh cao</th><th>Thử thách</th></tr></thead><tbody>' +
      R.dinh.map(function (x, i) { return '<tr' + (x === dinhNay ? ' class="cur-row"' : '') + '><td>Đỉnh ' + (i + 1) + '</td><td>' + (x.tu ? x.tu : 'sinh') + ' – ' + (x.den != null ? x.den + ' tuổi' : 'cuối đời') + ' (' + (y + x.tu) + (x.den != null ? '–' + (y + x.den) : '+') + ')</td><td>' + o(x.so) + ' ' + SO_KW[x.so] + '</td><td>' + o(R.thach[i]) + ' ' + (R.thach[i] === 0 ? 'thử thách lựa chọn – phải tự chọn hướng' : SO_KW[R.thach[i]]) + '</td></tr>'; }).join('') + '</tbody></table></div>');

    h += sec('namcanhan', 'Năm cá nhân – chu kỳ 9 năm',
      '<div class="y-chinh"><div class="y-chinh-t">Ý chính</div><p>Mỗi năm mang một con số từ 1 đến 9, tạo thành chu kỳ 9 năm: năm 1 gieo hạt, năm 4 xây nền, năm 8 gặt hái, năm 9 kết thúc. Năm ' + nowY + ' bạn ở năm số ' + nCN + '. ' + (function () { var a = R.namCN.filter(function (x) { return x.so === 1; })[0], b = R.namCN.filter(function (x) { return x.so === 8; })[0]; return (a ? 'Năm khởi đầu chu kỳ mới: ' + a.nam + '. ' : '') + (b ? 'Năm gặt hái gần nhất: ' + b.nam + '.' : ''); })() + '</p></div>' +
      '<ul class="bullets">' + R.namCN.map(function (x) { return '<li' + (x.nam === nowY ? ' class="cur"' : '') + '><b>' + x.nam + ' – năm ' + x.so + ':</b> ' + NAM_CN[x.so] + '</li>'; }).join('') + '</ul>');

    if (R.ten) {
      h += sec('ten', 'Các con số từ họ tên',
        '<div class="y-chinh"><div class="y-chinh-t">Ý chính</div><p>Tên "' + R.ten.ten + '" cho số sứ mệnh ' + R.ten.su + ' (điều bạn hướng tới thể hiện ra bên ngoài), số linh hồn ' + R.ten.linhHon + ' (mong muốn sâu bên trong) và số nhân cách ' + R.ten.nhanCach + ' (ấn tượng người khác có về bạn). ' + (R.ten.linhHon !== R.ten.nhanCach ? 'Linh hồn và nhân cách khác nhau: người khác dễ hiểu sai con người thật của bạn.' : 'Linh hồn và nhân cách trùng nhau: bên trong và bên ngoài khá nhất quán.') + '</p></div>' +
        '<ul class="bullets"><li><b>Số sứ mệnh ' + R.ten.su + ':</b> ' + SO_KW[R.ten.su] + '.</li><li><b>Số linh hồn ' + R.ten.linhHon + ' (nguyên âm):</b> ' + SO_KW[R.ten.linhHon] + '.</li><li><b>Số nhân cách ' + R.ten.nhanCach + ' (phụ âm):</b> ' + SO_KW[R.ten.nhanCach] + '.</li><li><b>Số trưởng thành ' + R.truongThanh + '</b> (chủ đạo + sứ mệnh) – xu hướng nổi lên sau khoảng 35–40 tuổi: ' + SO_KW[R.truongThanh] + '.</li></ul>' +
        '<p class="muted sm">Tên được bỏ dấu (Đ → D). Chữ Y tính là nguyên âm khi không đứng cạnh nguyên âm khác. Các trường phái khác nhau có thể xử lý chữ Y và tên tiếng Việt khác nhau.</p>');
    }
    return h + '</div>';
  }

  global.ThanSoHoc = { tinh: tinh, tinhTen: tinhTen, render: render };
})(this);
