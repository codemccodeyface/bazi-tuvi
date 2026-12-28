/* Bổ sung luận Bát Tự: tóm tắt, ngũ hành chi tiết, tương tác trong lá số, đại vận chi tiết,
   lưu niên 10 năm, định hướng hành động. Gắn thêm vào kết quả của BaziLuan.luan(). */
(function (global) {
  'use strict';
  var E = global.BaziEngine, BL = global.BaziLuan;
  if (!E || !BL) return;
  var CAN = E.CAN, CHI = E.CHI, HANH = E.HANH, CAN_HANH = E.CAN_HANH;
  function mod(a, n) { return ((a % n) + n) % n; }
  var NHOM = BL.NHOM;
  var TT_NHOM = { 'Tỷ Kiên': 0, 'Kiếp Tài': 0, 'Thực Thần': 1, 'Thương Quan': 1, 'Thiên Tài': 2, 'Chính Tài': 2, 'Thất Sát': 3, 'Chính Quan': 3, 'Thiên Ấn': 4, 'Chính Ấn': 4 };

  var HANH_TINH = [
    { thua: 'cố chấp, ôm đồm nhiều kế hoạch cùng lúc, nóng vội muốn phát triển; dễ căng thẳng thần kinh, gan mật', thieu: 'thiếu tầm nhìn dài hạn, dễ bỏ dở giữa chừng, khó mở rộng khi có cơ hội' },
    { thua: 'nóng tính, bốc đồng, nói nhanh hơn nghĩ; dễ mất ngủ, tim mạch – huyết áp', thieu: 'thiếu nhiệt huyết, khó thể hiện bản thân, dễ trầm buồn và thiếu động lực' },
    { thua: 'chậm, bảo thủ, gánh quá nhiều trách nhiệm, dễ trì trệ; tiêu hóa nặng nề', thieu: 'thiếu chỗ dựa, lập trường dễ dao động, khó tích lũy tài sản' },
    { thua: 'cứng nhắc, khắt khe, hay phán xét, dễ va chạm; chú ý phổi, da, hô hấp', thieu: 'thiếu quyết đoán, khó dứt điểm việc, khó nói "không"' },
    { thua: 'nghĩ nhiều, hay thay đổi, khó tập trung, dễ lo âu; chú ý thận, tiết niệu', thieu: 'kém linh hoạt, chậm thích nghi, khó tiếp thu cái mới nhanh' }
  ];
  var VAN_TT = {
    'Tỷ Kiên': 'giai đoạn tự lập và cạnh tranh ngang hàng: bạn bè, đồng nghiệp xuất hiện nhiều; dễ phải chia tiền, góp vốn rủi ro; với nam, hôn nhân dễ căng thẳng',
    'Kiếp Tài': 'giai đoạn hao tài rõ: cạnh tranh gay gắt, dễ mất tiền vì người quen hoặc vì quyết định liều; với nam, quan hệ vợ chồng chịu áp lực',
    'Thực Thần': 'giai đoạn phát huy chuyên môn và sáng tạo, sống thoải mái hơn; có thể có con hoặc sản phẩm riêng; rủi ro là an phận, tiêu tiền cho hưởng thụ',
    'Thương Quan': 'giai đoạn muốn phá khuôn, đổi nghề hoặc đổi môi trường; tài năng bộc lộ nhưng dễ va chạm cấp trên, dính thị phi, giấy tờ pháp lý; với nữ, dễ bất hòa với chồng',
    'Thiên Tài': 'giai đoạn có cơ hội tiền bạc lớn qua kinh doanh, đầu tư; tiền vào nhanh nhưng ra cũng nhanh; với nam, dễ có quan hệ tình cảm phức tạp',
    'Chính Tài': 'giai đoạn thu nhập ổn định, tích lũy, lo toan gia đình; với nam, thuận cho hôn nhân; rủi ro là làm việc quá sức vì tiền',
    'Thất Sát': 'giai đoạn áp lực lớn, cạnh tranh và trách nhiệm nặng; chịu được thì bứt phá, không chịu được thì dễ bệnh, tai nạn, kiện tụng; với nữ, tình cảm mãnh liệt nhưng nhiều sóng gió',
    'Chính Quan': 'giai đoạn công danh: chức vụ, danh tiếng, khuôn phép; với nữ, thuận cho hôn nhân; rủi ro là bị ràng buộc, áp lực phải tuân thủ',
    'Thiên Ấn': 'giai đoạn học chuyên sâu, nghiên cứu, quan tâm tâm linh; dễ cô độc, đa nghi, mất động lực; nguồn thu từ tài năng có thể bị ảnh hưởng',
    'Chính Ấn': 'giai đoạn được nâng đỡ: học hành, bằng cấp, nhà cửa, giấy tờ thuận lợi; rủi ro là ỷ lại, chậm hành động, bỏ lỡ cơ hội tiền bạc'
  };
  var TS_Y = {
    'Trường Sinh': 'khởi đầu mới, có sức bật', 'Mộc Dục': 'chưa ổn định, dễ sa đà, dễ dính chuyện tình cảm', 'Quan Đới': 'trưởng thành, đang chuẩn bị bước lên', 'Lâm Quan': 'sung sức, tự lập được',
    'Đế Vượng': 'đỉnh cao năng lượng, nhưng dễ quá đà', 'Suy': 'bắt đầu chậm lại', 'Bệnh': 'sức yếu, dễ mệt mỏi', 'Tử': 'trì trệ, thiếu động lực',
    'Mộ': 'thu về, tích trữ, sống khép kín hơn', 'Tuyệt': 'đứt gãy, có việc phải làm lại từ đầu', 'Thai': 'manh nha kế hoạch mới', 'Dưỡng': 'nuôi dưỡng lực, chờ thời'
  };
  var TRU_LINH_VUC = { 'Năm': 'gia đình gốc, ông bà, giai đoạn nhỏ', 'Tháng': 'cha mẹ, anh em, môi trường làm việc', 'Ngày': 'bản thân và hôn nhân', 'Giờ': 'con cái, cấp dưới, hậu vận' };
  var DUNG_HV = [
    'tự lực, làm việc nhóm với người ngang hàng, hợp tác có điều khoản rõ ràng',
    'phát triển chuyên môn, sáng tạo, viết – nói – giảng dạy, làm sản phẩm của riêng mình',
    'làm việc gắn với doanh thu và kết quả đo được, quản lý tài chính, kinh doanh thực tế',
    'vào tổ chức có kỷ luật, nhận trách nhiệm, thi cử – chức vụ, xây uy tín lâu dài',
    'học tập, lấy bằng cấp, tìm người hướng dẫn, làm việc chuyên sâu và ổn định'
  ];
  var KY_HV = [
    'hùn hạp, cho vay, đứng ra bảo lãnh, cạnh tranh trực diện về tiền',
    'nói thẳng chống cấp trên, ký kết vội vàng, phô trương; dễ dính thị phi',
    'đầu cơ, mở rộng vượt sức, chạy theo tiền nhanh',
    'đối đầu với người có quyền, môi trường áp lực quá cao, việc có rủi ro pháp lý',
    'ỷ lại, trì hoãn, ôm lý thuyết mà không hành động'
  ];
  var VAI_CAU = {
    dung: 'Đây là Dụng thần nên mặt tích cực trội hơn rõ.', hy: 'Đây là Hỷ thần nên nhìn chung có trợ lực.', nhan: 'Đây là Nhàn thần nên tác động ở mức trung bình.',
    nhanKy: 'Đây là Nhàn thần thiên kỵ nên hơi bất lợi.', cuu: 'Đây là Cừu thần nên mặt rủi ro dễ xảy ra.', ky: 'Đây là Kỵ thần nên mặt rủi ro dễ xảy ra nhất.'
  };
  var DAO_HOA = [9, 6, 3, 0], DICH_MA = [2, 11, 8, 5];

  function vt(r, h) { return BL.vaiTro(r.nguHanh, h); }
  function vtTen(r, h) { return BL.VAI_TRO_TEN[vt(r, h)]; }
  function bangChiTT(r, zhi) {
    for (var i = 0; i < r.daiVan.list.length; i++) {
      var ln = r.daiVan.list[i].luuNien;
      for (var k = 0; k < ln.length; k++) if (ln[k].zhi === zhi) return ln[k].thapThanChi;
    }
    return E.thapThan(r.dayMaster.gan, zhi);
  }
  function linhVuc(where) {
    return where.split(' – ').map(function (w) { var m = w.match(/Trụ (\S+)/); return m ? TRU_LINH_VUC[m[1]] : null; }).filter(Boolean);
  }
  function yQuanHe(x) {
    if (x.type === 'xung') return 'va chạm trực diện, dễ biến động, chia tách';
    if (x.type === 'hinh') return 'tổn thương ngầm, dễ dính kiện tụng hoặc vấn đề sức khỏe';
    if (x.type === 'hai') return /phá/.test(x.text) ? 'rạn nứt nhỏ, việc dễ hỏng giữa chừng' : 'hiềm khích, bị phá ngầm, khó tin nhau';
    return 'gắn kết, hỗ trợ nhau';
  }

  function tomTat(r, L) {
    var nh = r.nguHanh, th = nh.than, dm = r.dayMaster, out = [];
    out.push('Nhật chủ <b>' + dm.name + ' ' + HANH[dm.hanh] + '</b> (' + dm.amDuong + ') – <b>' + nh.level + '</b>, lực trợ thân ' + nh.supportPct + '%.');
    out.push('Cách cục: <b>' + L.cachCuc.name + '</b>' + (nh.dacBiet ? ' – ngoại cách <b>' + nh.dacBiet + '</b>' : '') + '.');
    out.push('Hành có lợi: Dụng <b>' + HANH[th.dung] + '</b>, Hỷ <b>' + HANH[th.hy] + '</b>. Hành bất lợi: Kỵ <b>' + HANH[th.ky] + '</b>, Cừu <b>' + HANH[th.cuu] + '</b>' + (th.nhanKy ? ', Nhàn thiên kỵ <b>' + HANH[th.nhan] + '</b>' : '') + '.');
    var tc = L.sections.filter(function (s) { return s.id === 'tinhcach'; })[0];
    var gon = function (a) { return a.slice(0, 2).map(function (x) { return x.replace(/[.;\s]+$/, ''); }).join('; '); };
    if (tc && tc.manh) out.push('Điểm mạnh nổi bật: ' + gon(tc.manh) + '.');
    if (tc && tc.luuY) out.push('Điểm cần lưu ý: ' + gon(tc.luuY) + '.');
    if (global.BaziRules) {
      var RB = global.BaziRules.check(r);
      var xau = RB.canhBao.concat(RB.cach).filter(function (x) { return x.loai === 'xau'; }).map(function (x) { return x.ten; });
      var tot = RB.cach.filter(function (x) { return x.loai === 'tot'; }).map(function (x) { return x.ten; });
      if (tot.length) out.push('Cấu trúc tốt đặc biệt: ' + tot.join(', ') + '.');
      if (xau.length) out.push('Cảnh báo cấu trúc: ' + xau.join(', ') + '.');
    }
    var nowY = new Date().getFullYear();
    var i = r.daiVan.list.findIndex(function (v) { return nowY >= v.fromYear && nowY <= v.toYear; });
    if (i >= 0) {
      var v = r.daiVan.list[i], c = L.vanScores[i];
      out.push('Hiện tại: đại vận <b>' + v.name + '</b> (' + v.fromYear + '–' + v.toYear + ') – <span class="lv ' + c.level + '">' + c.label + '</span>.');
    }
    var li = mod(nowY - 4, 60), cy = BL.chamVan(r, li % 10, li % 12);
    out.push('Năm ' + nowY + ' ' + E.gzName(li) + ': <span class="lv ' + cy.level + '">' + cy.label + '</span>.');
    return out;
  }

  function nguHanhChiTiet(r) {
    var nh = r.nguHanh, out = [];
    out.push('Mức độ: ≥ 35% quá vượng · 20–35% mạnh · 10–20% vừa · 5–10% yếu · < 5% gần như vắng. Thừa hay thiếu chỉ thành vấn đề khi nó làm lệch thêm lá số (xem vai trò của từng hành).');
    nh.percent.forEach(function (p, h) {
      var muc = p >= 35 ? 'quá vượng' : p >= 20 ? 'mạnh' : p >= 10 ? 'vừa' : p >= 5 ? 'yếu' : 'gần như vắng';
      var v = vt(r, h), tot = v === 'dung' || v === 'hy', xau = v === 'ky' || v === 'cuu' || v === 'nhanKy';
      var s = '<b class="' + ['moc', 'hoa', 'tho', 'kim', 'thuy'][h] + '">' + HANH[h] + '</b> ' + p + '% (' + nh.count[h] + ' chữ hiện) – <b>' + muc + '</b>, vai trò ' + vtTen(r, h) + '. ';
      if (p >= 20) s += 'Biểu hiện khi dư: ' + HANH_TINH[h].thua + '. ' + (xau ? '<b>Hành bất lợi lại dư – đây là một gốc của mất cân bằng</b>, cần tiết chế qua môi trường, thói quen.' : tot ? 'Hành có lợi đang dồi dào – đây là thế mạnh để dựa vào.' : 'Tác động trung tính.');
      else if (p < 10) s += 'Biểu hiện khi thiếu: ' + HANH_TINH[h].thieu + '. ' + (tot ? '<b>Hành có lợi lại thiếu – đây là chỗ cần chủ động bổ sung</b> (màu sắc, môi trường, nghề, người xung quanh).' : xau ? 'Hành bất lợi yếu – đỡ một phần áp lực.' : 'Ảnh hưởng không lớn.');
      else s += tot ? 'Đủ dùng, nên duy trì.' : xau ? 'Chưa đến mức gây hại lớn nhưng không nên tăng thêm.' : 'Cân bằng.';
      out.push(s);
    });
    return out;
  }

  function tuongTac(r) {
    var out = [], P = r.pillars, mz = P[1].zhi;
    if (!r.quanHe.length) return ['Lá số không có xung, hợp, hình, hại đáng kể giữa các trụ – cấu trúc ổn định, ít biến động từ bên trong.'];
    r.quanHe.forEach(function (x) {
      var lv = linhVuc(x.where), s = '<span class="tag ' + x.type + '">' + ({ hop: 'Hợp', xung: 'Xung', hinh: 'Hình', hai: /phá/.test(x.text) ? 'Phá' : 'Hại' })[x.type] + '</span> <b>' + x.text + '</b> (' + x.where + '): ';
      var hoa = x.text.match(/hóa (\S+)\)/), cuc = x.text.match(/\((\S+) (cục|phương)\)/);
      if (hoa) {
        var hh = HANH.indexOf(hoa[1]);
        var thanh = E.CHI_HANH[mz] === hh;
        s += thanh ? 'tháng sinh thuộc ' + hoa[1] + ' nên có điều kiện <b>hóa thành ' + hoa[1] + '</b> – hai can đổi tính chất, hành ' + hoa[1] + ' (' + vtTen(r, hh) + ') được tăng lực.' : 'hợp nhưng <b>không hóa</b> (tháng sinh không thuộc ' + hoa[1] + ') – hai chữ "trói" nhau, cùng giảm tác dụng.';
        if (/Trụ Ngày/.test(x.where)) s += ' Nhật can bị hợp: dễ bị cuốn theo người hoặc việc khác, khó giữ lập trường riêng.';
      } else if (cuc) {
        var hc = HANH.indexOf(cuc[1]);
        s += 'tạo thành ' + cuc[2] + ' ' + cuc[1] + ' – lực ' + cuc[1] + ' tăng mạnh, mà ' + cuc[1] + ' là ' + vtTen(r, hc) + (VAI_CAU[vt(r, hc)] ? ': ' + VAI_CAU[vt(r, hc)].charAt(0).toLowerCase() + VAI_CAU[vt(r, hc)].slice(1) : '.');
      } else {
        s += yQuanHe(x) + (lv.length ? ' trong lĩnh vực ' + lv.join(' ↔ ') : '') + '.';
        if (x.type === 'xung' && /Trụ Ngày/.test(x.where)) s += ' Xung vào trụ Ngày là xung vào bản thân và hôn nhân – nặng hơn xung ở các trụ khác.';
        if (x.type === 'xung' && /Trụ Năm/.test(x.where) && /Trụ Tháng/.test(x.where)) s += ' Năm – Tháng xung: dễ xa quê, gia đình gốc ít hỗ trợ.';
      }
      out.push(s);
    });
    return out;
  }

  function daiVanChiTiet(r, L) {
    var nowY = new Date().getFullYear(), cards = [];
    r.daiVan.list.forEach(function (v, i) {
      var c = L.vanScores[i], p = [];
      var hc = CAN_HANH[v.gan], hz = E.CHI_HANH[v.zhi];
      p.push('<b>Năm năm đầu – can ' + CAN[v.gan] + ' (' + v.thapThan + ', ' + HANH[hc] + ' – ' + vtTen(r, hc) + '):</b> ' + VAN_TT[v.thapThan] + '. ' + VAI_CAU[vt(r, hc)]);
      p.push('<b>Năm năm sau – chi ' + CHI[v.zhi] + ' (' + v.thapThanChi + ', ' + HANH[hz] + ' – ' + vtTen(r, hz) + '):</b> ' + VAN_TT[v.thapThanChi] + '. ' + VAI_CAU[vt(r, hz)]);
      p.push('Nhật chủ ở trạng thái <b>' + v.truongSinh + '</b> trong vận này: ' + (TS_Y[v.truongSinh] || '') + '.');
      var rel = E.quanHeVoiVan(r, v, null);
      if (rel.length) p.push('Tác động lên lá số gốc: ' + rel.map(function (x) { var lv = linhVuc(x.where); return x.text + (lv.length ? ' → ' + lv.join(', ') : '') + ' (' + yQuanHe(x) + ')'; }).join('; ') + '.');
      if (global.BaziRules) global.BaziRules.ngamVan(r, v.gan, v.zhi).forEach(function (n) { p.push('<b>' + n.ten + '</b>: ' + n.y); });
      if (c.notes.length) p.push('Điểm nhấn: ' + c.notes.join('; ') + '.');
      cards.push({ tieuDe: v.fromYear + '–' + v.toYear + ' · ' + v.fromAge + '–' + (v.fromAge + 9) + ' tuổi · ' + v.name, lv: c.level, nhan: c.label, paras: p, hienTai: nowY >= v.fromYear && nowY <= v.toYear });
    });
    return cards;
  }

  function luuNien10(r) {
    var nowY = new Date().getFullYear(), male = r.input.gender !== 'nu', dz = r.pillars[2].zhi, yz = r.pillars[0].zhi, rows = [];
    for (var y = nowY; y < nowY + 10; y++) {
      var li = mod(y - 4, 60), g = li % 10, z = li % 12, c = BL.chamVan(r, g, z);
      var tt1 = E.thapThan(r.dayMaster.gan, g), tt2 = bangChiTT(r, z), ghi = [];
      if (z === yz) ghi.push('trùng Thái Tuế (năm tuổi)');
      if (mod(z - yz, 12) === 6) ghi.push('xung Thái Tuế');
      if (z === DAO_HOA[dz % 4] || z === DAO_HOA[yz % 4]) ghi.push('Đào Hoa – dễ có chuyện tình cảm');
      if (z === DICH_MA[dz % 4] || z === DICH_MA[yz % 4]) ghi.push('Dịch Mã – di chuyển, thay đổi chỗ ở/việc');
      if (male ? /Tài/.test(tt1) : /Quan|Sát/.test(tt1)) ghi.push(male ? 'gặp Thê tinh' : 'gặp Phu tinh');
      rows.push([y + ' ' + E.gzName(li), tt1 + ' / ' + tt2, '<span class="lv ' + c.level + '">' + c.label + '</span>', ghi.concat(c.notes).join('; ') || '—']);
    }
    return { head: ['Năm', 'Thập thần (can / chi)', 'Đánh giá', 'Ghi chú'], rows: rows };
  }

  function huongDi(r, L) {
    var nh = r.nguHanh, th = nh.than, d = r.dayMaster.hanh, out = [];
    var gD = mod(th.dung - d, 5), gH = mod(th.hy - d, 5), gK = mod(th.ky - d, 5), gC = mod(th.cuu - d, 5);
    out.push('<b>Nên dựa vào:</b> ' + DUNG_HV[gD] + ' (Dụng thần ' + HANH[th.dung] + ' = ' + NHOM[gD] + ')' + (gH !== gD ? '; kế đến là ' + DUNG_HV[gH] + ' (Hỷ thần ' + HANH[th.hy] + ' = ' + NHOM[gH] + ')' : '') + '.');
    out.push('<b>Nên hạn chế:</b> ' + KY_HV[gK] + ' (Kỵ thần ' + HANH[th.ky] + ' = ' + NHOM[gK] + ')' + (gC !== gK ? '; và ' + KY_HV[gC] + ' (Cừu thần ' + HANH[th.cuu] + ' = ' + NHOM[gC] + ')' : '') + '.');
    out.push('<b>Người xung quanh:</b> người có hành ' + HANH[th.dung] + ' hoặc ' + HANH[th.hy] + ' mạnh trong lá số thường bổ trợ tốt; người mạnh hành ' + HANH[th.ky] + ' dễ gây áp lực khi làm việc hoặc sống chung lâu dài.');
    var nowY = new Date().getFullYear(), tot = [], xau = [];
    for (var y = nowY; y < nowY + 10; y++) {
      var li = mod(y - 4, 60), c = BL.chamVan(r, li % 10, li % 12);
      if (c.level === 'tot') tot.push(y); if (c.level === 'xau') xau.push(y);
    }
    out.push('<b>Thời điểm (10 năm tới):</b> năm thuận để chủ động mở rộng, thay đổi lớn: ' + (tot.join(', ') || 'không có năm nổi bật') + '. Năm nên phòng thủ, tránh quyết định lớn: ' + (xau.join(', ') || 'không có năm đặc biệt xấu') + '.');
    var next = r.daiVan.list.filter(function (v) { return v.fromYear > nowY; })[0];
    if (next) {
      var idx = r.daiVan.list.indexOf(next), c2 = L.vanScores[idx];
      out.push('<b>Đại vận kế tiếp:</b> ' + next.name + ' từ ' + next.fromYear + ' – <span class="lv ' + c2.level + '">' + c2.label + '</span>. ' + (c2.level === 'xau' ? 'Nên chuẩn bị trước: dự phòng tài chính, sức khỏe, tránh cam kết dài hạn rủi ro trước thời điểm chuyển vận.' : c2.level === 'tot' ? 'Nên chuẩn bị kế hoạch để tận dụng khi vận chuyển sang.' : 'Vận ở mức trung bình – kết quả phụ thuộc nhiều vào lựa chọn cá nhân.'));
    }
    out.push('<span class="muted">Đây là định hướng theo cấu trúc ngũ hành, không thay thế cân nhắc thực tế về năng lực, tài chính và hoàn cảnh.</span>');
    return out;
  }

  function boSung(r, L) {
    var S = L.sections;
    var at = function (id) { for (var i = 0; i < S.length; i++) if (S[i].id === id) return i; return -1; };
    S.unshift({ id: 'tomtat', title: 'Tóm tắt nhanh', bullets: tomTat(r, L) });
    var iTT = at('thapthan');
    S.splice(iTT + 1, 0,
      { id: 'nguhanhct', title: 'Ngũ hành chi tiết – thừa, thiếu và ý nghĩa', bullets: nguHanhChiTiet(r) },
      { id: 'tuongtac', title: 'Tương tác giữa các trụ (hợp, xung, hình, hại)', bullets: tuongTac(r) });
    var iV = at('vantrinh');
    var intro = 'Quy ước: can của đại vận chi phối khoảng 5 năm đầu, chi chi phối 5 năm sau (hai nửa vẫn ảnh hưởng lẫn nhau). Đánh giá dựa trên vai trò ngũ thần của can/chi vận và quan hệ với trụ Ngày.';
    S[iV] = { id: 'vantrinh', title: 'Đại vận chi tiết (từng giai đoạn 10 năm)', paras: [intro], cards: daiVanChiTiet(r, L) };
    S.splice(iV + 1, 0, { id: 'luunien10', title: 'Lưu niên 10 năm tới', bang: luuNien10(r) });
    S.push({ id: 'huongdi', title: 'Định hướng hành động', bullets: huongDi(r, L) });
  }

  var goc = BL.luan;
  BL.luan = function (r) {
    var L = goc(r);
    try { boSung(r, L); } catch (e) { if (global.console) console.error(e); }
    return L;
  };
})(this);
