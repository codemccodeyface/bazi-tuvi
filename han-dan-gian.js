/* Hạn năm: (1) hạn dân gian – Tam Tai, Thái Tuế (trực/xung/hình/hại/phá), sao chiếu mệnh (Cửu Diệu), vận hạn 8 hạn,
   Kim Lâu, Hoang Ốc; (2) luật lưu niên Tử Vi bổ sung – Thái Tuế/Tuế Phá nhập tiểu hạn, Lưu Khốc–Hư, La Võng.
   Bảng sao hạn & vận hạn đối chiếu: tuvisonlong.com, download.vn, ngaydep.com (qua mã nguồn mở nam-app). */
(function (global) {
  'use strict';
  var CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  function mod(a, n) { return ((a % n) + n) % n; }

  var SAO_NAM = ['La Hầu', 'Thổ Tú', 'Thủy Diệu', 'Thái Bạch', 'Thái Dương', 'Vân Hớn', 'Kế Đô', 'Thái Âm', 'Mộc Đức'];
  var SAO_NU = ['Kế Đô', 'Vân Hớn', 'Mộc Đức', 'Thái Âm', 'Thổ Tú', 'La Hầu', 'Thái Dương', 'Thái Bạch', 'Thủy Diệu'];
  var SAO_Y = {
    'La Hầu': { nam: 'xau', nu: 'xau', y: 'hung tinh: khẩu thiệt, thị phi, kiện tụng, tai nạn, bệnh về mắt và máu; nam giới chịu nặng nhất' },
    'Kế Đô': { nam: 'xau', nu: 'xau', y: 'hung tinh: buồn phiền, tai tiếng, hao tài, gia đạo bất an; nữ giới chịu nặng nhất' },
    'Thái Bạch': { nam: 'xau', nu: 'xau', y: 'hao tài lớn ("Thái Bạch quét sạch cửa nhà"), dễ kiện tụng, bệnh tật; nên giữ tiền, tránh đầu tư mạo hiểm' },
    'Thổ Tú': { nam: 'xau', nu: 'xau', y: 'tiểu nhân quấy phá, gia đạo không yên, đi xa và làm ăn với người lạ dễ bất lợi' },
    'Vân Hớn': { nam: 'xau', nu: 'xau', y: 'hung nhẹ: dễ cãi vã, kiện tụng, tai nạn nhỏ, sức khỏe về tim – huyết áp; nữ cẩn thận khi sinh nở' },
    'Thủy Diệu': { nam: 'tot', nu: 'binh', y: 'phúc lộc tinh: có tài lộc, tin vui; tránh sông nước; với nữ dễ có chuyện thị phi, không tốt bằng nam' },
    'Thái Dương': { nam: 'tot', nu: 'binh', y: 'tốt cho nam: thăng tiến, tài lộc, được quý nhân; với nữ chỉ ở mức trung bình' },
    'Thái Âm': { nam: 'binh', nu: 'tot', y: 'tốt cho nữ: tài lộc, hôn nhân, danh tiếng; với nam ở mức trung bình' },
    'Mộc Đức': { nam: 'tot', nu: 'tot', y: 'cát tinh: hôn nhân, tài lộc, mọi việc hanh thông; chú ý bệnh vặt về mắt, máu' }
  };
  var VAN_HAN_NAM = {
    'Huỳnh Tuyền': [18, 27, 36, 45, 54, 63, 72, 81, 89, 90, 98], 'Tam Kheo': [11, 19, 20, 28, 37, 46, 55, 64, 73, 82, 91],
    'Ngũ Mộ': [12, 21, 29, 30, 38, 47, 56, 65, 74, 83, 92], 'Thiên Tinh': [13, 22, 31, 39, 40, 48, 57, 66, 75, 84, 93],
    'Toán Tận': [14, 23, 32, 41, 49, 50, 58, 67, 76, 85, 94], 'Thiên La': [15, 24, 33, 42, 51, 59, 60, 68, 77, 86, 95],
    'Địa Võng': [16, 25, 34, 43, 52, 61, 69, 70, 78, 87, 96], 'Diêm Vương': [17, 26, 35, 44, 53, 62, 71, 79, 80, 88, 97]
  };
  var VAN_HAN_NU = {
    'Huỳnh Tuyền': [14, 23, 32, 41, 49, 50, 58, 67, 76, 85, 94], 'Tam Kheo': [13, 22, 31, 39, 40, 48, 57, 66, 75, 84, 93],
    'Ngũ Mộ': [12, 21, 29, 30, 38, 47, 56, 65, 74, 83, 92], 'Thiên Tinh': [11, 19, 20, 28, 37, 46, 55, 64, 73, 82, 91],
    'Toán Tận': [18, 27, 36, 45, 54, 63, 72, 81, 89, 90, 98], 'Thiên La': [17, 26, 35, 44, 53, 62, 71, 79, 80, 88, 97],
    'Địa Võng': [16, 25, 34, 43, 52, 61, 69, 70, 78, 87, 96], 'Diêm Vương': [15, 24, 33, 42, 51, 59, 60, 68, 77, 86, 95]
  };
  var HAN_Y = {
    'Huỳnh Tuyền': 'hạn nặng về sức khỏe: bệnh nặng, sức suy giảm', 'Tam Kheo': 'tay chân đau nhức, dễ chấn thương chân tay',
    'Ngũ Mộ': 'hao tiền tốn của, mất mát tài sản', 'Thiên Tinh': 'thị phi, bị kiện cáo, tranh chấp',
    'Toán Tận': 'tài lộc hao hụt, dễ mất tiền hoặc bị lừa', 'Thiên La': 'rối ren, bị phá ngầm, tinh thần bất ổn',
    'Địa Võng': 'tai tiếng, dễ vướng pháp lý', 'Diêm Vương': 'hạn nặng: người thân dễ ốm đau, tang chế; bản thân chú ý sức khỏe'
  };
  function vanHan(age, male) { var t = male ? VAN_HAN_NAM : VAN_HAN_NU; for (var k in t) if (t[k].indexOf(age) >= 0) return k; return null; }

  var TAM_TAI = [[[8, 0, 4], [2, 3, 4]], [[2, 6, 10], [8, 9, 10]], [[11, 3, 7], [5, 6, 7]], [[5, 9, 1], [11, 0, 1]]];
  function tamTai(yzSinh, yzNam) { for (var i = 0; i < 4; i++) if (TAM_TAI[i][0].indexOf(yzSinh) >= 0) return TAM_TAI[i][1].indexOf(yzNam) + 1; return 0; }
  function tamTaiNam(yzSinh) { for (var i = 0; i < 4; i++) if (TAM_TAI[i][0].indexOf(yzSinh) >= 0) return TAM_TAI[i][1]; return []; }

  var HINH = [[2, 5], [5, 8], [2, 8], [1, 10], [10, 7], [1, 7], [0, 3]], TU_HINH = [4, 6, 9, 11];
  var PHA = [[0, 9], [1, 4], [2, 11], [3, 6], [5, 8], [7, 10]];
  function pairIn(list, a, b) { return list.some(function (p) { return (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a); }); }
  function thaiTue(a, b) {
    var out = [];
    if (a === b) out.push({ ten: 'Trực Thái Tuế (năm tuổi)', nang: 2 });
    if (mod(a - b, 12) === 6) out.push({ ten: 'Xung Thái Tuế', nang: 2 });
    if (pairIn(HINH, a, b) || (a === b && TU_HINH.indexOf(a) >= 0)) out.push({ ten: a === b ? 'Tự hình Thái Tuế' : 'Hình Thái Tuế', nang: 1 });
    if (mod(a + b, 12) === 1 + 6) out.push({ ten: 'Hại Thái Tuế', nang: 1 });
    if (pairIn(PHA, a, b)) out.push({ ten: 'Phá Thái Tuế', nang: 0.5 });
    return out;
  }
  var KIM_LAU = { 1: 'Kim Lâu Thân (hại bản thân)', 3: 'Kim Lâu Thê (hại vợ/chồng)', 6: 'Kim Lâu Tử (hại con cái)', 8: 'Kim Lâu Lục Súc (hại tài sản, vật nuôi)' };
  var HOANG_OC = ['Nhất Cát', 'Nhì Nghi', 'Tam Địa Sát', 'Tứ Tấn Tài', 'Ngũ Thọ Tử', 'Lục Hoang Ốc'], HO_XAU = [2, 4, 5];

  function tinh(namSinhAm, yzSinh, year, male) {
    var age = year - namSinhAm + 1, yz = mod(year - 4, 12);
    var sao = (male ? SAO_NAM : SAO_NU)[mod(age - 10, 9)], sy = SAO_Y[sao];
    var vh = vanHan(age, male), tt = tamTai(yzSinh, yz), tue = thaiTue(yzSinh, yz);
    var kl = KIM_LAU[age % 9] || null, hoi = age >= 10 ? mod(Math.floor(age / 10) - 1 + (age % 10), 6) : null;
    var diem = (sy[male ? 'nam' : 'nu'] === 'xau' ? (/La Hầu|Kế Đô|Thái Bạch/.test(sao) ? 1.5 : 0.75) : sy[male ? 'nam' : 'nu'] === 'tot' ? -0.5 : 0) +
      (vh ? (/Huỳnh Tuyền|Diêm Vương/.test(vh) ? 1 : 0.5) : 0) + (tt ? 1 : 0) + tue.reduce(function (a, x) { return a + x.nang; }, 0);
    return {
      nam: year, tuoi: age, chiNam: CHI[yz], sao: sao, saoLoai: sy[male ? 'nam' : 'nu'], saoY: sy.y, vanHan: vh, vanHanY: vh ? HAN_Y[vh] : null,
      tamTai: tt, tamTaiNam: tamTaiNam(yzSinh).map(function (z) { return CHI[z]; }), thaiTue: tue, kimLau: kl,
      hoangOc: hoi == null ? null : HOANG_OC[hoi], hoangOcXau: hoi != null && HO_XAU.indexOf(hoi) >= 0,
      muc: diem >= 3 ? 'xau' : diem >= 1.5 ? 'binh' : 'tot', diem: diem
    };
  }

  function moTa(h, male) {
    var p = [];
    p.push('<b>Sao chiếu mệnh: ' + h.sao + '</b> (' + { tot: 'tốt', binh: 'trung bình', xau: 'xấu' }[h.saoLoai] + ' với ' + (male ? 'nam' : 'nữ') + ') – ' + h.saoY + '.');
    if (h.vanHan) p.push('<b>Vận hạn: ' + h.vanHan + '</b> – ' + h.vanHanY + '.');
    p.push(h.tamTai ? '<b>Tam Tai năm thứ ' + h.tamTai + '/3</b> (tuổi này gặp Tam Tai các năm ' + h.tamTaiNam.join(', ') + '): ba năm liên tiếp dễ gặp trắc trở, hao tổn; dân gian khuyên tránh khởi sự lớn (cưới hỏi, làm nhà, mở kinh doanh) nếu không bắt buộc.' : 'Không phạm Tam Tai (tuổi này gặp Tam Tai các năm ' + h.tamTaiNam.join(', ') + ').');
    p.push(h.thaiTue.length ? '<b>' + h.thaiTue.map(function (x) { return x.ten; }).join(', ') + '</b>: năm xung đột với tuổi – ' + (h.thaiTue.some(function (x) { return x.nang >= 2; }) ? 'mức nặng, nhiều biến động về công việc, sức khỏe, quan hệ; nên thận trọng mọi quyết định lớn.' : 'mức nhẹ đến vừa, dễ có va chạm, trục trặc nhỏ.') : 'Không phạm Thái Tuế (không trực, xung, hình, hại, phá với tuổi).');
    var kh = [];
    if (h.kimLau) kh.push('<b>' + h.kimLau + '</b> – dân gian kiêng cưới hỏi (thường xét tuổi nữ) và làm nhà (tuổi gia chủ)');
    if (h.hoangOc) kh.push('Hoang Ốc: <b>' + h.hoangOc + '</b>' + (h.hoangOcXau ? ' – xấu, kiêng làm nhà' : ' – được làm nhà'));
    if (kh.length) p.push(kh.join('; ') + '.');
    return p;
  }

  function trongCung(c, ten) { return c.sao.some(function (s) { return s.ten === ten; }); }
  function tuviLuuNien(ls, ln) {
    var th = ln.tieuHan, p = [];
    if (th.zhi === ln.thaiTueZhi) p.push('<b>Lưu Thái Tuế nhập tiểu hạn</b>: năm nhiều thị phi, dễ bị chú ý, soi xét; việc gì cũng dễ bị đưa ra bàn luận.');
    if (th.zhi === mod(ln.thaiTueZhi + 6, 12)) p.push('<b>Tiểu hạn ở vị trí Tuế Phá</b> (xung Lưu Thái Tuế): năm hay đổ vỡ, phá kế hoạch, hao tài.');
    var khoc = mod(6 - ln.thaiTueZhi, 12), hu = mod(6 + ln.thaiTueZhi, 12);
    if (th.zhi === khoc || th.zhi === hu) p.push('<b>Lưu ' + (th.zhi === khoc ? 'Thiên Khốc' : 'Thiên Hư') + ' vào tiểu hạn</b>: buồn phiền, nước mắt, dễ có tang chế hoặc chuyện thương tâm.');
    if ((th.zhi === 4 || th.zhi === 10) && ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp'].some(function (s) { return trongCung(th, s); })) p.push('<b>Tiểu hạn ở Thìn/Tuất (La Võng) gặp sát tinh</b>: bị vây hãm, bế tắc, dễ vướng pháp lý hoặc tai nạn.');
    return p;
  }

  global.HanDanGian = { tinh: tinh, moTa: moTa };

  var TVL = global.TuViLuan, TV = global.TuVi;
  if (!TVL || !TV) return;
  var goc = TVL.luan;
  TVL.luan = function (ls, bazi) {
    var R = goc(ls, bazi);
    try {
      var namSinh = ls.input.lunarYear, yz = ls.yz, male = ls.male;
      R.sections.forEach(function (s) {
        var m = s.id.match(/^tv-nam(\d{4})$/);
        if (!m) return;
        var yy = +m[1], h = tinh(namSinh, yz, yy, male), ln = TV.luuNien(ls, yy);
        var tv = tuviLuuNien(ls, ln);
        s.han = h; s.hanTuVi = tv.length;
        if (tv.length) s.paras = s.paras.concat(['<b>Luật lưu niên bổ sung:</b>']).concat(tv);
        s.paras = s.paras.concat(['<b>Hạn năm theo dân gian</b> <span class="muted sm">(Tam Tai, Thái Tuế, sao chiếu mệnh, vận hạn, Kim Lâu, Hoang Ốc – tục lệ phổ biến, không thuộc hệ thống an sao Tử Vi):</span>']).concat(moTa(h, male));
      });
      var nowY = new Date().getFullYear(), rows = [];
      for (var y = nowY; y < nowY + 10; y++) {
        var h = tinh(namSinh, yz, y, male);
        rows.push([y + ' ' + h.chiNam, h.tuoi, h.sao + ' <span class="lv ' + h.saoLoai + '">' + { tot: 'tốt', binh: 'TB', xau: 'xấu' }[h.saoLoai] + '</span>', h.vanHan || '—', h.tamTai ? 'năm ' + h.tamTai + '/3' : '—',
          h.thaiTue.map(function (x) { return x.ten.replace(' Thái Tuế', '').replace(' (năm tuổi)', ''); }).join(', ') || '—',
          [h.kimLau ? h.kimLau.split(' (')[0] : '', h.hoangOcXau ? h.hoangOc : ''].filter(Boolean).join(', ') || '—', '<span class="lv ' + h.muc + '">' + { tot: 'Nhẹ', binh: 'Vừa', xau: 'Nặng' }[h.muc] + '</span>']);
      }
      var sec = { id: 'tv-han', title: 'Hạn năm theo dân gian – 10 năm tới', paras: ['Tổng hợp các loại hạn năm phổ biến ở Việt Nam, tính theo tuổi mụ và chi năm sinh âm lịch (' + ls.namCan + ' ' + ls.namChi + '). Đây là tục lệ dân gian, không thuộc hệ thống an sao Tử Vi; dùng để tham khảo khi chọn năm làm việc lớn. Cột "Mức hạn" cộng dồn: sao xấu, vận hạn nặng, Tam Tai và phạm Thái Tuế.'], bang: { head: ['Năm', 'Tuổi mụ', 'Sao chiếu mệnh', 'Vận hạn', 'Tam Tai', 'Thái Tuế', 'Kiêng làm nhà/cưới', 'Mức hạn'], rows: rows } };
      var i = R.sections.findIndex(function (s) { return s.id === 'tv-tonghop'; });
      if (i < 0) R.sections.push(sec); else R.sections.splice(i, 0, sec);
    } catch (e) { if (global.console) console.error(e); }
    return R;
  };
})(this);
