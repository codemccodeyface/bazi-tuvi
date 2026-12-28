/* Luận giải lá số Tử Vi – tổng hợp theo quy tắc: đắc tính chính tinh, tam phương tứ chính, cát/hung tinh, Tuần/Triệt, Tứ Hóa, cách cục. */
(function (global) {
  'use strict';
  var TV = global.TuVi;
  var mod = TV.mod;
  var HANH = ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy'];
  var SAT = ['Kình Dương', 'Đà La', 'Địa Không', 'Địa Kiếp', 'Hỏa Tinh', 'Linh Tinh'];
  var HUNG_PHU = ['Hóa Kỵ', 'Thiên Hình', 'Kiếp Sát', 'Thiên Không', 'Đại Hao', 'Tiểu Hao', 'Tang Môn', 'Bạch Hổ', 'Thiên Khốc', 'Thiên Hư', 'Cô Thần', 'Quả Tú', 'Phá Toái', 'Lưu Hà', 'Thiên Riêu'];
  var CAT_CHINH = ['Văn Xương', 'Văn Khúc', 'Thiên Khôi', 'Thiên Việt', 'Tả Phù', 'Hữu Bật', 'Lộc Tồn', 'Thiên Mã', 'Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa'];
  var CAT_PHU = ['Long Trì', 'Phượng Các', 'Tam Thai', 'Bát Tọa', 'Ân Quang', 'Thiên Quý', 'Thiên Quan', 'Thiên Phúc', 'Thiên Đức', 'Nguyệt Đức', 'Long Đức', 'Phúc Đức', 'Giải Thần', 'Thiên Giải', 'Địa Giải', 'Quốc Ấn', 'Đường Phù', 'Thai Phụ', 'Phong Cáo', 'Thiên Thọ', 'Thiên Tài', 'Hồng Loan', 'Thiên Hỷ', 'Thanh Long', 'Hỷ Thần', 'Tấu Thư', 'Tướng Quân', 'Bác Sỹ', 'Thiên Y', 'Thiên Trù'];

  function T() { return global.TuViText || { cung: {}, chinhTinh: {}, phuTinh: {}, cachCuc: {}, tuHoa: {}, cucMenh: {}, amDuong: {}, thanCu: {} }; }
  function has(c, ten) { return c.sao.some(function (s) { return s.ten === ten; }); }
  function chinh(c) { return c.sao.filter(function (s) { return TV.CHINH_TINH.indexOf(s.ten) >= 0; }); }
  function tamPhuong(ls, z) { return [z, mod(z + 4, 12), mod(z + 8, 12), mod(z + 6, 12)].map(function (x) { return ls.cungs[x]; }); }
  function cungTen(ls, ten) { return ls.cungs.find(function (c) { return c.ten === ten; }); }
  function dacTxt(s) { return s.dac ? ' (' + TV.DAC_TEN[s.dac] + ')' : ''; }
  function sinhKhac(a, b) { // quan hệ hành a với b
    var ia = HANH.indexOf(a), ib = HANH.indexOf(b);
    if (ia === ib) return 'binhHoa';
    if (mod(ia + 1, 5) === ib) return 'aSinhB';
    if (mod(ib + 1, 5) === ia) return 'bSinhA';
    if (mod(ia + 2, 5) === ib) return 'aKhacB';
    return 'bKhacA';
  }

  var CAP_CAT = [['Tả Phù', 'Hữu Bật'], ['Văn Xương', 'Văn Khúc'], ['Thiên Khôi', 'Thiên Việt']];
  // Đánh giá cấu trúc cung theo điều kiện (không cộng điểm): chính tinh đắc/hãm, bộ trợ lực đủ cặp, yếu tố phá cách, Tuần/Triệt, giáp cung, bộ sao/cách cục hiếm.
  function danhGiaCung(ls, z, hitsZ) {
    var c = ls.cungs[z], ct = chinh(c), lyDo = [], cat = [], hung = [];
    var tt = c.tuan || c.triet;
    c.sao.forEach(function (x) {
      if (CAT_CHINH.indexOf(x.ten) >= 0 || CAT_PHU.indexOf(x.ten) >= 0) cat.push(x.ten);
      else if (SAT.indexOf(x.ten) >= 0 || HUNG_PHU.indexOf(x.ten) >= 0) hung.push(x.ten);
    });
    var sang = ct.length && ct.every(function (s) { return ['M', 'V', 'Đ'].indexOf(s.dac) >= 0; });
    var ham = ct.some(function (s) { return s.dac === 'H'; });
    var vcd = !ct.length;
    if (vcd) lyDo.push('vô chính diệu – tính chất phụ thuộc phụ tinh và cung xung chiếu');
    else lyDo.push('chính tinh ' + ct.map(function (s) { return s.ten + dacTxt(s); }).join(', '));
    // Phạm vi hội chiếu: Tuần/Triệt hạn chế liên hệ tam phương → chỉ xét bản cung
    var pham = tt ? [c] : tamPhuong(ls, z);
    if (tt) lyDo.push((c.triet ? 'Triệt' : 'Tuần') + ' án ngữ – hạn chế liên hệ với tam phương, chỉ xét bản cung');
    var names = []; pham.forEach(function (x) { x.sao.forEach(function (s) { names.push(s.ten); }); });
    var capDu = CAP_CAT.filter(function (p) { return names.indexOf(p[0]) >= 0 && names.indexOf(p[1]) >= 0; });
    var hoaCat = ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa'].filter(function (n) { return c.sao.some(function (s) { return s.ten === n; }); });
    var locTon = c.sao.some(function (s) { return s.ten === 'Lộc Tồn'; });
    var troLuc = capDu.length + hoaCat.length + (locTon ? 1 : 0);
    capDu.forEach(function (p) { lyDo.push('đủ bộ ' + p[0] + ' – ' + p[1]); });
    hoaCat.concat(locTon ? ['Lộc Tồn'] : []).forEach(function (n) { lyDo.push(n + ' tại bản cung'); });
    // Phá cách tại bản cung: sát tinh không đắc địa, Hóa Kỵ không đắc địa, Không–Kiếp đồng cung; giáp Kình–Đà / Không–Kiếp
    var pha = [];
    c.sao.forEach(function (s) {
      if (SAT.indexOf(s.ten) >= 0 && s.dac !== 'Đ') pha.push(s.ten + ' hãm');
      if (s.ten === 'Hóa Kỵ' && s.dac !== 'Đ') pha.push('Hóa Kỵ');
    });
    if (has(c, 'Địa Không') && has(c, 'Địa Kiếp')) pha.push('Không – Kiếp đồng cung');
    var trai = ls.cungs[mod(z - 1, 12)], phai = ls.cungs[mod(z + 1, 12)];
    [['Kình Dương', 'Đà La'], ['Địa Không', 'Địa Kiếp'], ['Hỏa Tinh', 'Linh Tinh']].forEach(function (p) {
      if ((has(trai, p[0]) && has(phai, p[1])) || (has(trai, p[1]) && has(phai, p[0]))) pha.push('giáp ' + p[0] + ' – ' + p[1]);
    });
    pha = pha.filter(function (x, i, a) { return a.indexOf(x) === i; });
    pha.forEach(function (x) { lyDo.push('phá cách: ' + x); });
    // Bằng chứng bộ sao/cách cục hiếm (tần suất nền < 25%)
    var hiem = (hitsZ || []).filter(function (ru) { return phanLoai(ru) === 'hiem'; });
    var catHiem = hiem.filter(function (ru) { return ru.loai === 'tot'; }).length, xauHiem = hiem.filter(function (ru) { return ru.loai === 'xau'; }).length;
    if (catHiem) lyDo.push(catHiem + ' bộ sao/cách tốt đặc thù');
    if (xauHiem) lyDo.push(xauHiem + ' bộ sao/cách xấu đặc thù');
    // Cây quyết định
    var lv;
    if ((sang || vcd) && troLuc >= 1 && !pha.length) lv = 'thuan';
    else if ((ham || vcd) && pha.length && troLuc === 0) lv = 'nghich';
    else if (ham && pha.length >= 2) lv = 'nghich';
    else lv = 'honhop';
    if (xauHiem && !catHiem) { if (lv === 'thuan') lv = 'honhop'; else if (lv === 'honhop' && (ham || pha.length)) lv = 'nghich'; }
    if (catHiem && !xauHiem) { if (lv === 'nghich') lv = 'honhop'; else if (lv === 'honhop' && !ham && !pha.length) lv = 'thuan'; }
    var level = { thuan: 'tot', honhop: 'binh', nghich: 'xau' }[lv];
    var label = { thuan: 'Cấu trúc thuận', honhop: 'Cấu trúc hỗn hợp', nghich: 'Cấu trúc nghịch' }[lv];
    return { level: level, label: label, lyDo: lyDo, cat: cat, hung: hung, vcd: vcd, pha: pha, troLuc: troLuc };
  }
  function chamCung(ls, z) { return danhGiaCung(ls, z, null); }
  function bo(label, text) {
    if (!text) return '';
    var i = text.indexOf(':');
    if (i > 0 && i < 45) {
      var head = text.slice(0, i).toLowerCase().trim(), lb = label.toLowerCase();
      if (lb.indexOf(head) >= 0 || head.indexOf(lb) >= 0) return text.slice(i + 1).trim();
    }
    return text;
  }
  function noDot(s) { return (s || '').replace(/[.\s]+$/, ''); }

  function cachCuc(ls) {
    var out = [], m = ls.cungs[ls.menh], tp = tamPhuong(ls, ls.menh);
    var names = function (cs) { var a = []; cs.forEach(function (c) { c.sao.forEach(function (s) { a.push(s.ten); }); }); return a; };
    var tpNames = names(tp), mNames = names([m]);
    var giap = [ls.cungs[mod(ls.menh - 1, 12)], ls.cungs[mod(ls.menh + 1, 12)]];
    var giapCo = function (a, b) { return (has(giap[0], a) && has(giap[1], b)) || (has(giap[0], b) && has(giap[1], a)); };
    var inTp = function (n) { return tpNames.indexOf(n) >= 0; };
    var chinhTp = tpNames.filter(function (n) { return TV.CHINH_TINH.indexOf(n) >= 0; });
    var count = function (arr) { return arr.filter(function (n) { return chinhTp.indexOf(n) >= 0; }).length; };
    if (count(['Tử Vi', 'Thiên Phủ', 'Vũ Khúc', 'Thiên Tướng']) >= 3) out.push('tuPhuVuTuong');
    if (count(['Thất Sát', 'Phá Quân', 'Tham Lang']) >= 3) out.push('satPhaTham');
    if (count(['Thiên Cơ', 'Thái Âm', 'Thiên Đồng', 'Thiên Lương']) >= 3) out.push('coNguyetDongLuong');
    if (inTp('Cự Môn') && inTp('Thái Dương')) out.push('cuNhat');
    var td = ls.cungs[ls.pos['Thái Dương']].sao.find(function (s) { return s.ten === 'Thái Dương'; });
    var ta = ls.cungs[ls.pos['Thái Âm']].sao.find(function (s) { return s.ten === 'Thái Âm'; });
    var sang = function (s) { return ['M', 'V', 'Đ'].indexOf(s.dac) >= 0; };
    var nnTp = inTp('Thái Dương') || inTp('Thái Âm');
    if (nnTp && sang(td) && sang(ta)) out.push('nhatNguyetTinhMinh');
    if (nnTp && td.dac === 'H' && ta.dac === 'H') out.push('nhatNguyetPhanBoi');
    if (!chinh(m).length) out.push('menhVoChinhDieu');
    if (giapCo('Tả Phù', 'Hữu Bật')) out.push('taHuuGiap');
    if (giapCo('Văn Xương', 'Văn Khúc')) out.push('xuongKhucGiap');
    if (giapCo('Thiên Khôi', 'Thiên Việt') || (inTp('Thiên Khôi') && inTp('Thiên Việt'))) out.push('khoiVietGiap');
    if ((inTp('Lộc Tồn') || inTp('Hóa Lộc')) && inTp('Thiên Mã')) out.push('locMaGiaoTri');
    if (inTp('Lộc Tồn') && inTp('Hóa Lộc')) out.push('songLoc');
    if (inTp('Hóa Lộc') && inTp('Hóa Quyền') && inTp('Hóa Khoa')) out.push('tamHoaLienChau');
    if (giapCo('Địa Không', 'Địa Kiếp')) out.push('khongKiepGiap');
    if (giapCo('Kình Dương', 'Đà La')) out.push('kinhDaGiap');
    if (m.tuan || m.triet) out.push('tuanTrietMenh');
    if (mNames.indexOf('Hóa Kỵ') >= 0) out.push('hoaKyMenh');
    if (['Đào Hoa', 'Hồng Loan', 'Thiên Hỷ'].filter(inTp).length >= 2 && ['Đào Hoa', 'Hồng Loan'].some(function (n) { return mNames.indexOf(n) >= 0; })) out.push('daoHongHy');
    var ql = cungTen(ls, 'Quan Lộc'), qlNames = names(tamPhuong(ls, ql.zhi));
    if (['Văn Xương', 'Văn Khúc', 'Hóa Khoa', 'Hóa Quyền', 'Thiên Khôi', 'Thiên Việt'].filter(function (n) { return qlNames.indexOf(n) >= 0; }).length >= 4) out.push('quanPhucChieu');
    var tb = cungTen(ls, 'Tài Bạch'), tbNames = names([tb]);
    if (['Lộc Tồn', 'Hóa Lộc', 'Vũ Khúc', 'Thiên Phủ'].filter(function (n) { return tbNames.indexOf(n) >= 0; }).length >= 2) out.push('taiLocDoi');
    if (mNames.indexOf('Tử Vi') >= 0 && ((inTp('Tả Phù') && inTp('Hữu Bật')) || giapCo('Tả Phù', 'Hữu Bật')) && !(mNames.indexOf('Địa Không') >= 0 && mNames.indexOf('Địa Kiếp') >= 0)) out.push('tuViTaiMenhGapTaHuu');
    return out;
  }

  function moTaCung(ls, c, ch) {
    var t = T(), paras = [];
    var ct = chinh(c);
    if (ct.length) {
      ct.forEach(function (s) {
        var d = t.chinhTinh[s.ten] || {};
        var xauDia = s.dac === 'H' || (ch.pha.length > 0 && ch.troLuc === 0);
        if (c.ten === 'Mệnh') {
          paras.push('<b>' + s.ten + dacTxt(s) + '</b> thủ Mệnh. ' + (d.tinhChat || ''));
          paras.push(xauDia ? (d.xau || '') : (d.tot || ''));
          if (d.nghe) paras.push('<b>Nghề phù hợp:</b> ' + d.nghe);
          if (d.benh) paras.push('<b>Sức khỏe cần theo dõi:</b> ' + d.benh);
        } else {
          var txt = xauDia && d.cungHam && d.cungHam[c.ten] ? d.cungHam[c.ten] : ((d.cung && d.cung[c.ten]) || d.tinhChat || '');
          paras.push('<b>' + s.ten + dacTxt(s) + '</b>' + (xauDia ? ' <i>(hãm/gặp sát)</i>' : '') + ': ' + txt);
          if (c.ten === 'Tật Ách' && d.benh) paras.push('<b>Bệnh lý liên quan ' + s.ten + ':</b> ' + d.benh);
        }
      });
      if (ct.length === 2) {
        var d0 = t.chinhTinh[ct[0].ten] || {}, d1 = t.chinhTinh[ct[1].ten] || {};
        var pair = (d0.dongCung && d0.dongCung[ct[1].ten]) || (d1.dongCung && d1.dongCung[ct[0].ten]);
        if (pair) paras.push('<b>' + ct[0].ten + ' – ' + ct[1].ten + ' đồng cung:</b> ' + pair);
      }
    } else {
      var doi = chinh(ls.cungs[mod(c.zhi + 6, 12)]);
      paras.push('Cung <b>vô chính diệu</b>. Chính tinh ở cung xung chiếu (' + ls.cungs[mod(c.zhi + 6, 12)].ten + '): ' + (doi.length ? doi.map(function (s) { return s.ten + dacTxt(s); }).join(', ') : 'không có') + ' – chỉ dùng để tham khảo tính chất, không chép nguyên ý nghĩa sang bản cung; vô chính diệu không mặc định là xấu. Biểu hiện của cung chủ yếu do phụ tinh tại bản cung, các cung tam hợp và Tuần/Triệt quyết định.');
    }
    // Sinh khắc hành sao – hành cung (thông tin tham khảo, không tự quyết định cát hung)
    ct.forEach(function (s) {
      var hs = TV.SAO_HANH[s.ten], rel = sinhKhac(c.hanh, hs);
      var txt = { aSinhB: 'cung sinh sao – sao được nuôi dưỡng', bSinhA: 'sao sinh cung – sao hao lực', binhHoa: 'đồng hành – hòa hợp', aKhacB: 'cung khắc sao – sao bị kìm hãm', bKhacA: 'sao khắc cung – sao phải chế ngự môi trường' }[rel];
      paras.push('<span class="muted sm">Ngũ hành ' + s.ten + ' (' + hs + ') – cung ' + c.chi + ' (' + c.hanh + '): ' + txt + '. Chỉ là một lớp thông tin, cần xét cùng toàn cục.</span>');
    });
    if (c.ten === 'Tật Ách') paras.push('<span class="muted sm">Theo hệ Chân Thuyên, Tật Ách còn phản ánh nội tâm và bản chất bẩm sinh; cách luận truyền thống chủ yếu xét thể chất, bệnh tật. Nội dung sức khỏe chỉ mang tính tham khảo, không phải chẩn đoán.</span>');
    // Giáp cung & nhị hợp
    var trai = ls.cungs[mod(c.zhi - 1, 12)], phai = ls.cungs[mod(c.zhi + 1, 12)];
    var giapList = [];
    [['Tả Phù', 'Hữu Bật', 'cát'], ['Văn Xương', 'Văn Khúc', 'cát'], ['Thiên Khôi', 'Thiên Việt', 'cát'], ['Ân Quang', 'Thiên Quý', 'cát'], ['Thái Dương', 'Thái Âm', 'cát'], ['Kình Dương', 'Đà La', 'hung'], ['Địa Không', 'Địa Kiếp', 'hung'], ['Hỏa Tinh', 'Linh Tinh', 'hung']].forEach(function (p) {
      if ((has(trai, p[0]) && has(phai, p[1])) || (has(trai, p[1]) && has(phai, p[0]))) giapList.push(p[0] + ' – ' + p[1] + ' (' + p[2] + ')');
    });
    if (giapList.length) paras.push('<b>Giáp cung:</b> ' + giapList.join('; ') + '. Thế giáp tác động như bối cảnh hai bên – hỗ trợ hoặc kẹp ép tùy tổ hợp.');
    var NHI_HOP = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2];
    var nh = ls.cungs[NHI_HOP[c.zhi]];
    paras.push('<span class="muted sm">Nhị hợp với cung ' + nh.ten + ' (' + nh.chi + '): ' + (chinh(nh).map(function (s) { return s.ten + dacTxt(s); }).join(', ') || 'vô chính diệu') + ' – lớp liên hệ bổ sung.</span>');
    var hoa = c.sao.filter(function (s) { return s.hoa; });
    hoa.forEach(function (s) { paras.push('<b>' + s.ten + '</b> (theo ' + s.cua + '): ' + (t.tuHoa[s.ten] || '')); });
    var catList = ch.cat.filter(function (n) { return !/^Hóa/.test(n); }), hungList = ch.hung.filter(function (n) { return n !== 'Hóa Kỵ'; });
    if (catList.length) paras.push('Cát tinh: ' + catList.map(function (n) { var p = t.phuTinh[n]; return '<b>' + n + '</b>' + (p ? ' – ' + noDot(bo(n, p.y)) : ''); }).join('; ') + '.');
    if (hungList.length) paras.push('Hung tinh: ' + hungList.map(function (n) { var p = t.phuTinh[n]; var s = c.sao.find(function (x) { return x.ten === n; }); var txt = p ? ((s && s.dac === 'H' && p.ham) ? p.ham : p.y) : ''; return '<b>' + n + (s ? dacTxt(s) : '') + '</b>' + (txt ? ' – ' + noDot(bo(n, txt)) : ''); }).join('; ') + '.');
    if (c.tuan) paras.push('<b>Tuần</b> án ngữ: ' + ((t.phuTinh['Tuần'] || {}).y || 'giảm lực cả cát lẫn hung, ứng nghiệm muộn.'));
    if (c.triet) paras.push('<b>Triệt</b> án ngữ: ' + ((t.phuTinh['Triệt'] || {}).y || 'chặn đứng, ảnh hưởng mạnh thời trẻ.'));
    var PL = global.TuViTextPlus || {};
    var ds = c.sao.map(function (s) { return s; }).concat(c.tuan ? [{ ten: 'Tuần' }] : [], c.triet ? [{ ten: 'Triệt' }] : []).filter(function (s) { return PL[s.ten] && PL[s.ten].cung && PL[s.ten].cung[c.ten] && !/không (nêu|đề cập|nói)/i.test(PL[s.ten].cung[c.ten]); });
    if (ds.length) paras.push('<b>Chi tiết từng sao tại cung ' + c.ten + ':</b><ul class="sao-list">' + ds.map(function (s) {
      var p = PL[s.ten];
      var extra = (s.dac === 'H' && p.xau) ? ' <i>Khi hãm:</i> ' + p.xau : '';
      return '<li><b>' + s.ten + dacTxt(s) + '</b>: ' + p.cung[c.ten] + extra + (p.nguon ? ' <a class="src" href="' + p.nguon + '" target="_blank" rel="noopener">nguồn</a>' : '') + '</li>';
    }).join('') + '</ul>');
    return paras;
  }

  // Đánh giá luật từ tuvi-rules-*.js (window.TuViRules)
  function apLuat(ls) {
    var rules = global.TuViRules || [], hits = {};
    var yearCan = ls.namCan, yearChi = ls.namChi;
    function namesAt(z) { return ls.cungs[mod(z, 12)].sao.map(function (s) { return s.ten; }); }
    function inTp(z, n) { return [0, 4, 8, 6].some(function (d) { return namesAt(z + d).indexOf(n) >= 0; }); }
    rules.forEach(function (ru) {
      if (!ru || !ru.cung) return;
      if (ru.canNam && ru.canNam.indexOf(yearCan) < 0) return;
      if (ru.chiNam && ru.chiNam.indexOf(yearChi) < 0) return;
      if (ru.gioiTinh && (ru.gioiTinh === 'nam') !== ls.male) return;
      if (ru.amDuong && (ru.amDuong === 'duong') !== ls.duongNam) return;
      ls.cungs.forEach(function (c) {
        if (ru.cung !== 'any' && c.ten !== ru.cung && !(ru.cung === 'Thân' && c.than)) return;
        if (ru.chi && ru.chi.length && ru.chi.indexOf(c.chi) < 0) return;
        var here = namesAt(c.zhi);
        var sao = ru.sao || [];
        if (ru.voChinhDieu && c.sao.some(function (s) { return TV.CHINH_TINH.indexOf(s.ten) >= 0; })) return;
        if (!ru.voChinhDieu && !sao.length && ru.cung === 'any') return;
        if (!sao.every(function (n) { return here.indexOf(n) >= 0; })) return;
        if (ru.dongCung && !ru.dongCung.every(function (n) { return here.indexOf(n) >= 0; })) return;
        if (ru.tamPhuong && !ru.tamPhuong.every(function (n) { return inTp(c.zhi, n); })) return;
        if (ru.khongCo && ru.khongCo.some(function (n) { return inTp(c.zhi, n); })) return;
        if (ru.coMotTrong && ru.coMotTrong.length && !ru.coMotTrong.some(function (n) { return inTp(c.zhi, n); })) return;
        if (ru.giap && ru.giap.length === 2) {
          var a = namesAt(c.zhi - 1), b = namesAt(c.zhi + 1);
          if (!((a.indexOf(ru.giap[0]) >= 0 && b.indexOf(ru.giap[1]) >= 0) || (a.indexOf(ru.giap[1]) >= 0 && b.indexOf(ru.giap[0]) >= 0))) return;
        }
        if (ru.tuanTriet === true && !(c.tuan || c.triet)) return;
        if (ru.tuanTriet === false && (c.tuan || c.triet)) return;
        if (ru.dac) {
          var okDac = Object.keys(ru.dac).every(function (n) {
            var s = c.sao.find(function (x) { return x.ten === n; });
            if (!s) { var z2 = ls.pos[n]; s = z2 != null ? ls.cungs[z2].sao.find(function (x) { return x.ten === n; }) : null; }
            return s && s.dac && ru.dac[n].indexOf(s.dac) >= 0;
          });
          if (!okDac) return;
        }
        var sig = JSON.stringify([(sao.concat(ru.dongCung || [])).slice().sort(), ru.cung, ru.chi || null, ru.canNam || null, ru.chiNam || null, ru.gioiTinh || null, ru.amDuong || null, ru.tuanTriet == null ? null : ru.tuanTriet, (ru.tamPhuong || []).slice().sort(), (ru.khongCo || []).slice().sort(), (ru.coMotTrong || []).slice().sort(), ru.dac || null, ru.giap || null, !!ru.voChinhDieu]);
        var list = (hits[c.zhi] = hits[c.zhi] || []);
        var nameKey = (ru.ten || '').toLowerCase().split(/[:(]/)[0].trim();
        if (list.some(function (x) { return x._sig === sig || x._nk === nameKey; })) return;
        list.push(Object.assign({ _sig: sig, _nk: nameKey }, ru));
      });
    });
    return hits;
  }
  function fmtLuat(ru) {
    var lb = { tot: ['tot', 'Tốt'], xau: ['xau', 'Xấu'], honhop: ['binh', 'Hỗn hợp'] }[ru.loai] || ['binh', ''];
    var links = (ru.nguonGop && ru.nguonGop.length ? ru.nguonGop : (ru.nguon ? [ru.nguon] : [])).map(function (u, i) { return ' <a class="src" href="' + u + '" target="_blank" rel="noopener">nguồn' + (i ? ' ' + (i + 1) : '') + '</a>'; }).join('');
    return '<span class="lv ' + lb[0] + '">' + lb[1] + '</span> <b>' + ru.ten + '</b>: ' + ru.y + links;
  }

  // Tần suất nền của từng luật (đo trên mẫu lá số ngẫu nhiên, lưu cache) – để loại luật hiển nhiên và xếp hạng theo độ hiếm
  var RATES = null;
  function tanSuatNen() {
    if (RATES) return RATES;
    var R = global.TuViRules || [];
    var sig = R.length + ':' + R.reduce(function (a, r) { return a + r.id.length + (r.y || '').length; }, 0);
    try { var c = JSON.parse(localStorage.getItem('tuvi.rates.v2') || 'null'); if (c && c.sig === sig) return (RATES = c.r); } catch (e) { /* bỏ qua */ }
    var cnt = {}, N = 800, seed = 2024;
    function rnd(a, b) { seed = (seed * 16807) % 2147483647; return a + seed % (b - a + 1); }
    for (var j = 0; j < N; j++) {
      var ls = TV.lapLaSo({ lunarDay: rnd(1, 30), lunarMonth: rnd(1, 12), lunarYear: rnd(1920, 2040), leap: false, hourZhi: rnd(0, 11), male: !!rnd(0, 1) });
      var h = apLuat(ls), seen = {};
      Object.keys(h).forEach(function (z) { h[z].forEach(function (ru) { if (!seen[ru.id]) { seen[ru.id] = 1; cnt[ru.id] = (cnt[ru.id] || 0) + 1; } }); });
    }
    RATES = {}; R.forEach(function (r) { RATES[r.id] = (cnt[r.id] || 0) / N; });
    try { localStorage.setItem('tuvi.rates.v2', JSON.stringify({ sig: sig, r: RATES })); } catch (e) { /* bỏ qua */ }
    return RATES;
  }
  // Phân loại: 'bo' (≥60% lá số – hiển nhiên), 'thuong' (25–60%), 'hiem' (<25%)
  function phanLoai(ru) { var r = tanSuatNen()[ru.id]; if (r == null) return 'hiem'; return r >= 0.6 ? 'bo' : r >= 0.25 ? 'thuong' : 'hiem'; }
  function sapXep(list) { var R = tanSuatNen(); return list.slice().sort(function (a, b) { return (R[a.id] || 0) - (R[b.id] || 0); }); }
  function hienLuat(list, nhan) {
    var hiem = sapXep(list.filter(function (ru) { return phanLoai(ru) === 'hiem'; })), thuong = sapXep(list.filter(function (ru) { return phanLoai(ru) === 'thuong'; }));
    var out = hiem.map(fmtLuat);
    if (thuong.length) out.push('<details class="common-rules"><summary>Tổ hợp thường gặp' + (nhan ? ' – ' + nhan : '') + ' (' + thuong.length + ', xuất hiện ở 25–60% lá số – ý nghĩa phân biệt thấp)</summary><ul class="sao-list">' + thuong.map(function (ru) { return '<li>' + fmtLuat(ru) + '</li>'; }).join('') + '</ul></details>');
    return out;
  }

  function luan(ls, bazi) {
    var t = T(), sections = [];
    var m = ls.cungs[ls.menh], thanC = ls.cungs[ls.than];
    var hits = apLuat(ls);
    var cham = ls.cungs.map(function (c) { return danhGiaCung(ls, c.zhi, hits[c.zhi]); });

    // 1. Tổng quan
    var tq = [];
    tq.push((ls.duongNam ? 'Dương' : 'Âm') + ' ' + (ls.male ? 'Nam' : 'Nữ') + ', năm <b>' + ls.namCan + ' ' + ls.namChi + '</b>, bản mệnh <b>' + ls.banMenhTen + '</b>; <b>' + ls.cucTen + '</b>. Mệnh an tại <b>' + m.chi + '</b>, Thân cư <b>' + thanC.ten + '</b> (' + thanC.chi + ').');
    var rel = sinhKhac(ls.cucHanh, ls.banMenh);
    var relKey = { binhHoa: 'binhHoa', aSinhB: 'cucSinhMenh', bSinhA: 'menhSinhCuc', aKhacB: 'cucKhacMenh', bKhacA: 'menhKhacCuc' }[rel];
    var relTxt = { binhHoa: 'Cục và Mệnh bình hòa', cucSinhMenh: 'Cục sinh Mệnh', menhSinhCuc: 'Mệnh sinh Cục', cucKhacMenh: 'Cục khắc Mệnh', menhKhacCuc: 'Mệnh khắc Cục' }[relKey];
    tq.push('<b>' + relTxt + '</b> (' + ls.cucHanh + ' – ' + ls.banMenh + '): ' + bo(relTxt + ' bình hòa cục sinh mệnh mệnh sinh cục cục khắc mệnh mệnh khắc cục', t.cucMenh[relKey]));
    tq.push('<b>Âm Dương ' + (ls.amDuongThuan ? 'thuận lý' : 'nghịch lý') + '</b>: ' + bo('Âm Dương ' + (ls.amDuongThuan ? 'thuận lý' : 'nghịch lý'), t.amDuong[ls.amDuongThuan ? 'thuanLy' : 'nghichLy']));
    var phuc = cungTen(ls, 'Phúc Đức'), phucCt = chinh(phuc);
    tq.push('Khung nền – <b>Phúc Đức</b> (' + phuc.chi + '): ' + (phucCt.length ? phucCt.map(function (s) { return s.ten + dacTxt(s); }).join(', ') : 'vô chính diệu') + ' – ' + cham[phuc.zhi].label.toLowerCase() + '. Phúc Đức được đọc cùng Mệnh, Thân và Cục như phần nền của toàn lá số.');
    tq.push('Mệnh chủ: <b>' + ls.menhChu + '</b>' + (ls.menhChuCung !== ls.menhChu ? ' (an theo chi năm như sách Việt/lasotuvi; sách Trung Quốc an theo chi cung Mệnh → <b>' + ls.menhChuCung + '</b>)' : '') + '; Thân chủ: <b>' + ls.thanChu + '</b>.');
    if (t.thanCu[thanC.ten]) tq.push('<b>Thân cư ' + thanC.ten + '</b>: ' + bo('Thân cư ' + thanC.ten, t.thanCu[thanC.ten]));
    var tot = [], xau = [];
    ls.cungs.forEach(function (c, i) { if (cham[i].level === 'rat-tot' || cham[i].level === 'tot') tot.push(c.ten); if (cham[i].level === 'kem' || cham[i].level === 'xau') xau.push(c.ten); });
    tq.push('Cung cấu trúc thuận: ' + (tot.join(', ') || '—') + '. Cung cấu trúc nghịch: ' + (xau.join(', ') || '—') + '. <span class="muted sm">(Đánh giá theo điều kiện cấu trúc – chính tinh đắc/hãm, bộ trợ lực đủ cặp, yếu tố phá cách, Tuần/Triệt, bộ sao đặc thù – không cộng trừ điểm sao.)</span>');
    sections.push({ id: 'tv-tongquan', title: 'Tổng quan lá số Tử Vi', paras: tq });

    // 2. Cách cục
    var cc = cachCuc(ls);
    var ccParas = cc.map(function (k) { var x = t.cachCuc[k] || { ten: k, y: '' }; return '<b>' + x.ten + '</b>: ' + x.y; });
    ccParas = ccParas.concat(hienLuat(hits[ls.menh] || [], 'Mệnh'));
    if (ls.than !== ls.menh) hienLuat((hits[ls.than] || []).filter(function (ru) { return ru.cung === 'Thân' || ru.cung === 'any'; }), 'Thân').forEach(function (s) { ccParas.push('<i>(Thân)</i> ' + s); });
    sections.push({ id: 'tv-cachcuc', title: 'Cách cục & quy tắc đặc biệt tại Mệnh/Thân', paras: ccParas.length ? ccParas : ['Không có cách cục đặc biệt nổi bật; luận theo từng cung.'] });

    // 3. 12 cung (bắt đầu từ Mệnh)
    TV.CUNG_TEN.forEach(function (ten) {
      var c = cungTen(ls, ten), ch = cham[c.zhi];
      var p = ['<span class="lv ' + ({ 'rat-tot': 'tot', tot: 'tot', binh: 'binh', kem: 'xau', xau: 'xau' })[ch.level] + '">' + ch.label + '</span> ' + (t.cung[ten] || '') + ' <span class="muted sm">(Cung ' + c.can + ' ' + c.chi + ', hành ' + c.hanh + (c.than ? ', Thân cư' : '') + '; đại hạn ' + c.daiHan + '–' + (c.daiHan + 9) + ')</span>'];
      var mo = [' <span class="muted sm"><b>Căn cứ đánh giá:</b> ' + ch.lyDo.join('; ') + '.</span>'].concat(moTaCung(ls, c, ch));
      if (ten !== 'Mệnh') mo = mo.concat(hienLuat(hits[c.zhi] || [], ten));
      if (ten === 'Mệnh') {
        var tp = tamPhuong(ls, c.zhi).slice(1);
        mo.push('Tam phương tứ chính: ' + tp.map(function (x) { return x.ten + ' (' + (chinh(x).map(function (s) { return s.ten + dacTxt(s); }).join(', ') || 'vô chính diệu') + ')'; }).join('; ') + '.');
      }
      sections.push({ id: 'tv-cung-' + c.zhi, title: 'Cung ' + ten, paras: p.concat(mo), level: ch.level });
    });

    // 4. Đại hạn
    var nowY = new Date().getFullYear();
    var age = nowY - ls.input.lunarYear + 1;
    var dhs = ls.cungs.slice().sort(function (a, b) { return a.daiHan - b.daiHan; });
    var dhList = dhs.map(function (c) {
      var ch = cham[c.zhi];
      return { html: '<b>' + c.daiHan + '–' + (c.daiHan + 9) + ' tuổi</b> · cung ' + c.ten + ' (' + c.chi + '): ' + (chinh(c).map(function (s) { return s.ten + dacTxt(s); }).join(', ') || 'vô chính diệu') + ' – <span class="lv ' + ({ 'rat-tot': 'tot', tot: 'tot', binh: 'binh', kem: 'xau', xau: 'xau' })[ch.level] + '">' + ch.label + '</span>', current: age >= c.daiHan && age < c.daiHan + 10 };
    });
    var curDh = dhs.find(function (c) { return age >= c.daiHan && age < c.daiHan + 10; });
    var dhParas = ['Đại hạn đi ' + (ls.dir === 1 ? 'thuận' : 'nghịch') + ' (' + (ls.duongNam ? 'Dương' : 'Âm') + ' ' + (ls.male ? 'Nam' : 'Nữ') + '), khởi từ cung Mệnh ở ' + ls.cuc + ' tuổi.'];
    if (curDh) {
      dhParas.push('Hiện (' + age + ' tuổi mụ) đang ở đại hạn <b>' + curDh.daiHan + '–' + (curDh.daiHan + 9) + '</b> tại cung <b>' + curDh.ten + '</b> (' + curDh.chi + ') – ' + cham[curDh.zhi].label.toLowerCase() + '. Chủ đề 10 năm này xoay quanh: ' + (t.cung[curDh.ten] || curDh.ten) + '.');
      var dhHoa = TV.TU_HOA[curDh.gan].map(function (s, j) { return { ten: 'ĐH ' + TV.HOA_TEN[j], sao: s, zhi: ls.pos[s] }; });
      dhParas.push('<b>Tứ Hóa đại hạn</b> (theo can cung đại hạn ' + curDh.can + '): ' + dhHoa.map(function (h) { return h.ten + ' (' + h.sao + ') → cung ' + ls.cungs[h.zhi].ten; }).join('; ') + '. Đây là lớp hóa riêng của 10 năm, phân biệt với Tứ Hóa năm sinh và Tứ Hóa lưu niên.');
      if (dhHoa[3].zhi === ls.pos['Hóa Kỵ']) dhParas.push('ĐH Hóa Kỵ chồng Hóa Kỵ năm sinh tại cung ' + ls.cungs[dhHoa[3].zhi].ten + ': trở ngại của lĩnh vực này kéo dài suốt đại hạn, cần xét cùng tổ hợp sao tại cung.');
      if (dhHoa[0].zhi === ls.pos['Hóa Lộc'] || dhHoa[0].zhi === ls.pos['Lộc Tồn']) dhParas.push('ĐH Hóa Lộc chồng Lộc năm sinh tại cung ' + ls.cungs[dhHoa[0].zhi].ten + ': nguồn lợi của lĩnh vực này được tăng cường trong đại hạn.');
      dhParas = dhParas.concat(moTaCung(ls, curDh, cham[curDh.zhi]));
    }
    sections.push({ id: 'tv-daihan', title: 'Đại hạn (vận 10 năm)', paras: dhParas, vanList: dhList });

    // 5. Lưu niên
    [nowY, nowY + 1].forEach(function (yy) {
      var ln = TV.luuNien(ls, yy), p = [];
      var th = ln.tieuHan;
      p.push('Năm <b>' + ln.can + ' ' + ln.chi + ' (' + yy + ')</b>, ' + ln.age + ' tuổi mụ. Tiểu hạn tại cung <b>' + th.ten + '</b> (' + th.chi + ') – ' + cham[th.zhi].label + '; Lưu Thái Tuế tại cung <b>' + ls.cungs[ln.thaiTueZhi].ten + '</b>.');
      if (ln.daiHan) p.push('Nằm trong đại hạn cung ' + ln.daiHan.ten + ' (' + cham[ln.daiHan.zhi].label + ').');
      ln.hoa.forEach(function (h) { if (h.zhi != null) p.push('<b>' + h.ten + '</b> (' + h.sao + ') nhập cung <b>' + ls.cungs[h.zhi].ten + '</b>' + (h.ten === 'Lưu Hóa Kỵ' ? ' – cẩn trọng việc liên quan cung này.' : h.ten === 'Lưu Hóa Lộc' ? ' – cơ hội tài lộc, thuận lợi.' : h.ten === 'Lưu Hóa Quyền' ? ' – tăng quyền lực, chủ động.' : ' – danh tiếng, học hành, giấy tờ thuận.')); });
      p.push('Lưu Lộc Tồn tại ' + ls.cungs[ln.luuLocTon].ten + ', Lưu Kình Dương tại ' + ls.cungs[ln.luuKinh].ten + ', Lưu Đà La tại ' + ls.cungs[ln.luuDa].ten + ', Lưu Thiên Mã tại ' + ls.cungs[ln.luuMa].ten + '.');
      if (ln.luuKinh === th.zhi || ln.luuDa === th.zhi) p.push('Lưu Kình/Đà nhập tiểu hạn: đề phòng va chạm, tranh chấp, sức khỏe.');
      var kyGoc = ls.pos['Hóa Kỵ'], locGoc = ls.pos['Hóa Lộc'];
      var luuKy = ln.hoa[3].zhi, luuLoc = ln.hoa[0].zhi;
      if (luuKy === kyGoc) p.push('<b>Song Kỵ</b> (Lưu Hóa Kỵ chồng Hóa Kỵ gốc tại cung ' + ls.cungs[kyGoc].ten + '): năm trắc trở rõ rệt ở lĩnh vực cung này – thị phi, mất mát, bệnh tật hoặc đổ vỡ; không nên đầu tư/thay đổi lớn liên quan.');
      if (luuLoc === locGoc || luuLoc === ls.pos['Lộc Tồn']) p.push('<b>Lộc chồng Lộc</b> tại cung ' + ls.cungs[luuLoc].ten + ': cơ hội tài lộc rõ ràng trong lĩnh vực này' + (ls.cungs[luuLoc].tuan || ls.cungs[luuLoc].triet ? '; cung có Tuần/Triệt nên lộc thường đến chậm hoặc đổi hình thức.' : '.'));
      if (ln.daiHan && th.zhi === ln.daiHan.zhi) p.push('Tiểu hạn trùng cung đại hạn: cát hung của cung ' + th.ten + ' tác động nhân đôi trong năm.');
      if ([mod(ln.thaiTueZhi + 2, 12), mod(ln.thaiTueZhi + 8, 12)].indexOf(th.zhi) >= 0) p.push('Lưu Tang Môn/Bạch Hổ chiếu tiểu hạn: nguy cơ tang chế, tai nạn, phẫu thuật, kiện tụng.');
      if ([mod(th.zhi - 1, 12), mod(th.zhi + 1, 12)].every(function (z) { return z === ln.luuKinh || z === ln.luuDa; })) p.push('Lưu Kình – Đà giáp tiểu hạn: bị kẹp, áp lực hai phía, dễ tai nạn/tranh chấp.');
      if (th.tuan || th.triet) p.push('Tiểu hạn gặp ' + (th.triet ? 'Triệt' : 'Tuần') + ': liên hệ của cung tiểu hạn với tam phương bị hạn chế, sự việc thường chậm, gián đoạn hoặc đổi cách thức – không mặc định xấu hóa tốt hay tốt hóa xấu.');
      if (ln.daiHan) {
        var dh2 = TV.TU_HOA[ln.daiHan.gan].map(function (s) { return ls.pos[s]; });
        if (dh2[3] === luuKy) p.push('<b>Kỵ trùng phùng</b> (ĐH Hóa Kỵ và Lưu Hóa Kỵ cùng nhập cung ' + ls.cungs[luuKy].ten + '): trở ngại tập trung rõ nhất trong năm ở lĩnh vực này.');
        if (dh2[3] === th.zhi) p.push('ĐH Hóa Kỵ nằm tại cung tiểu hạn: năm chịu trực tiếp lực cản của đại hạn.');
        if (dh2[0] === luuLoc) p.push('ĐH Hóa Lộc và Lưu Hóa Lộc cùng nhập cung ' + ls.cungs[luuLoc].ten + ': cơ hội tài lộc trong năm tập trung ở lĩnh vực này.');
      }
      var PLh = global.TuViTextPlus || {};
      var hanSao = th.sao.filter(function (s) { return PLh[s.ten] && PLh[s.ten].han && !/không (nêu|đề cập|nói)/i.test(PLh[s.ten].han); });
      if (hanSao.length) p.push('<b>Sao tại cung tiểu hạn khi vào hạn:</b><ul class="sao-list">' + hanSao.map(function (s) { return '<li><b>' + s.ten + dacTxt(s) + '</b>: ' + PLh[s.ten].han + '</li>'; }).join('') + '</ul>');
      if (mod(ln.thaiTueZhi - ls.yz, 12) === 6) p.push('Năm xung Thái Tuế bản mệnh: nhiều biến động, nên thận trọng.');
      if (ln.thaiTueZhi === ls.yz) p.push('Năm tuổi (Thái Tuế trùng chi năm sinh): giữ gìn, tránh quyết định vội vàng.');
      sections.push({ id: 'tv-nam' + yy, title: 'Lưu niên ' + yy, paras: p });
    });

    // 6. Tổng hợp Tử Vi + Bát Tự
    if (bazi && bazi.nguHanh) {
      var nh = bazi.nguHanh, dung = nh.dungThan.map(function (h) { return HANH[h]; });
      var p2 = [];
      p2.push('Bát Tự: Nhật chủ ' + bazi.dayMaster.name + ' ' + HANH[bazi.dayMaster.hanh] + ', ' + nh.level + '; hỷ dụng ' + dung.join(', ') + '.');
      var menhHanhChinh = chinh(m).map(function (s) { return TV.SAO_HANH[s.ten]; });
      var hop = menhHanhChinh.filter(function (h) { return dung.indexOf(h) >= 0; });
      p2.push('Tử Vi: Mệnh ' + (chinh(m).map(function (s) { return s.ten + ' (' + TV.SAO_HANH[s.ten] + ')'; }).join(', ') || 'vô chính diệu') + ', ' + ls.cucTen + '. ' + (hop.length ? 'Ngũ hành chính tinh thủ Mệnh trùng hỷ dụng thần Bát Tự (' + hop.join(', ') + ') – hai hệ thống bổ trợ nhau.' : 'Ngũ hành chính tinh thủ Mệnh không trùng hỷ dụng Bát Tự – nên ưu tiên bổ sung hành ' + dung.join(', ') + ' trong đời sống.'));
      var ql = cham[cungTen(ls, 'Quan Lộc').zhi], tb = cham[cungTen(ls, 'Tài Bạch').zhi], pt = cham[cungTen(ls, 'Phu Thê').zhi], ta = cham[cungTen(ls, 'Tật Ách').zhi];
      p2.push('Sự nghiệp (Quan Lộc): ' + ql.label + '; Tài chính (Tài Bạch): ' + tb.label + '; Tình cảm (Phu Thê): ' + pt.label + '; Sức khỏe (Tật Ách): ' + ta.label + '. Đối chiếu với phần luận Bát Tự để thấy điểm đồng thuận – các nhận định trùng nhau ở cả hai hệ thống có độ tin cậy cao hơn.');
      if (curDh) {
        var dv = bazi.daiVan.list.find(function (v) { return nowY >= v.fromYear && nowY <= v.toYear; });
        var bz = dv && global.BaziLuan ? global.BaziLuan.chamVan(bazi, dv.gan, dv.zhi) : null;
        var triTv = { 'rat-tot': 1, tot: 1, binh: 0, kem: -1, xau: -1 }[cham[curDh.zhi].level], triBz = bz ? { tot: 1, binh: 0, xau: -1 }[bz.level] : null;
        p2.push('Giai đoạn hiện tại: Tử Vi đại hạn cung ' + curDh.ten + ' (' + cham[curDh.zhi].label + ')' + (bz ? '; Bát Tự đại vận ' + dv.name + ' (' + bz.label + ')' : '') + '.' +
          (triBz == null ? '' : triTv === triBz ? ' Hai hệ thống cùng chiều – nhận định có độ tin cậy cao.' : Math.abs(triTv - triBz) === 1 ? ' Hai hệ thống lệch nhẹ – giai đoạn có cả thuận lợi lẫn thử thách.' : ' Hai hệ thống cho tín hiệu trái ngược – nên thận trọng, cân nhắc kỹ trước quyết định lớn.'));
      }
      sections.push({ id: 'tv-tonghop', title: 'Tổng hợp Tử Vi & Bát Tự', paras: p2 });
    }
    return { sections: sections, cham: cham, cachCuc: cc };
  }

  global.TuViLuan = { luan: luan, chamCung: chamCung, apLuat: apLuat };
})(this);
