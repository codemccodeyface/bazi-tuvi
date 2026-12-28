/* Hợp hôn Bát Tự: so hai lá số (Nhật trụ, cung phu thê, ngũ thần, con giáp, nạp âm, thời điểm). */
(function (global) {
  'use strict';
  var E = global.BaziEngine, BL = global.BaziLuan;
  var CAN = E.CAN, CHI = E.CHI, HANH = E.HANH, CAN_HANH = E.CAN_HANH;
  function mod(a, n) { return ((a % n) + n) % n; }

  var TT_THE = { 'Chính Tài': 1.5, 'Thiên Tài': 0.5, 'Chính Ấn': 0.5, 'Thực Thần': 0.5, 'Chính Quan': 0, 'Tỷ Kiên': 0, 'Thiên Ấn': -0.5, 'Thương Quan': -0.5, 'Thất Sát': -1, 'Kiếp Tài': -1 };
  var TT_PHU = { 'Chính Quan': 1.5, 'Thất Sát': 0.5, 'Chính Ấn': 0.5, 'Thực Thần': 0.5, 'Chính Tài': 0.5, 'Thiên Tài': 0, 'Tỷ Kiên': 0, 'Thiên Ấn': -0.5, 'Kiếp Tài': -0.5, 'Thương Quan': -1.5 };
  var TT_Y = {
    'Chính Tài': 'đúng Thê tinh chính (Chính Tài) – người này được xem như bạn đời "đúng vị", dễ chăm lo, quản lý gia đình',
    'Thiên Tài': 'Thiên Tài – sức hút mạnh nhưng tính "khách", gắn bó kém bền hơn Chính Tài',
    'Chính Quan': 'đúng Phu tinh chính (Chính Quan) – người này mang lại khuôn phép, chỗ dựa, được tôn trọng',
    'Thất Sát': 'Thất Sát – hấp dẫn, quyết đoán nhưng gây áp lực, dễ áp đặt',
    'Chính Ấn': 'Chính Ấn – bao bọc, chăm sóc kiểu bề trên; dễ thành quan hệ "che chở – dựa dẫm"',
    'Thiên Ấn': 'Thiên Ấn – hiểu ngầm nhưng lạnh, khó chia sẻ cảm xúc',
    'Thực Thần': 'Thực Thần – dễ chịu, hưởng thụ cùng nhau, ít xung đột',
    'Thương Quan': 'Thương Quan – hay chê trách, góp ý gay gắt; dễ tổn thương lòng tự trọng của nhau',
    'Tỷ Kiên': 'Tỷ Kiên – ngang hàng như bạn bè; thiếu sức hút "khác cực", dễ giành quyền quyết định',
    'Kiếp Tài': 'Kiếp Tài – cạnh tranh, dễ hao tiền vì nhau, tranh quyền chi tiêu'
  };

  function hanhNapAm(s) { var w = s.split(' '); return HANH.indexOf(w[w.length - 1]); }
  function quanHeSinhKhac(a, b) {
    if (a === b) return 'dong';
    if (mod(b - a, 5) === 1) return 'sinh';
    if (mod(a - b, 5) === 1) return 'duocSinh';
    if (mod(b - a, 5) === 2) return 'khac';
    return 'biKhac';
  }

  function so(A, B) {
    var a = A.r, b = B.r, out = [], tong = 0;
    var tA = A.ten || 'Người A', tB = B.ten || 'Người B';
    var maleA = a.input.gender !== 'nu', maleB = b.input.gender !== 'nu';
    var khacGioi = maleA !== maleB;
    function add(nhom, diem, text) { tong += diem; out.push({ nhom: nhom, diem: diem, loai: diem > 0.25 ? 'tot' : diem < -0.25 ? 'xau' : 'binh', text: text }); }
    var dA = a.pillars[2], dB = b.pillars[2];

    // 1. Nhật can
    var N1 = 'Nhật can (bản thân hai người)';
    if (mod(dA.gan - dB.gan, 10) === 5) add(N1, 1.5, 'Nhật can ' + CAN[dA.gan] + ' – ' + CAN[dB.gan] + ' <b>ngũ hợp</b>: sức hút tự nhiên, dễ gắn bó. Mặt trái: hợp là "trói" – dễ phụ thuộc, khó tách bạch cá nhân.');
    var lo = Math.min(dA.gan, dB.gan), hi = Math.max(dA.gan, dB.gan);
    if (hi - lo === 6 && lo <= 3) add(N1, -1, 'Nhật can ' + CAN[dA.gan] + ' – ' + CAN[dB.gan] + ' <b>tương xung</b>: quan điểm, cách hành xử đối nghịch; tranh luận dễ leo thang.');
    [[A, B, maleA], [B, A, maleB]].forEach(function (x) {
      var p = x[0], q = x[1], tt = E.thapThan(p.r.dayMaster.gan, q.r.dayMaster.gan);
      var nameP = p.ten || (p === A ? 'Người A' : 'Người B'), nameQ = q.ten || (q === A ? 'Người A' : 'Người B');
      var d = khacGioi ? (x[2] ? TT_THE : TT_PHU)[tt] : 0;
      add(N1, d, 'Với ' + nameP + ', Nhật can của ' + nameQ + ' (' + CAN[q.r.dayMaster.gan] + ') là ' + TT_Y[tt] + '.' + (khacGioi ? '' : ' <span class="muted">(Hai lá số cùng giới – không chấm theo Thê/Phu tinh.)</span>'));
    });

    // 2. Cung phu thê
    var N2 = 'Cung phu thê (Nhật chi)';
    var rel = E.quanHe([{ label: tA, zhi: dA.zhi }, { label: tB, zhi: dB.zhi }]);
    var coXung = rel.some(function (x) { return /lục xung/.test(x.text); });
    rel.forEach(function (x) {
      var d = /lục hợp/.test(x.text) ? 2 : /bán hợp/.test(x.text) ? 1 : /lục xung/.test(x.text) ? -2 : /lục hại/.test(x.text) ? -1.5 : /hình/.test(x.text) ? (coXung ? -0.5 : -1.5) : /phá/.test(x.text) ? -0.5 : 0;
      var y = d >= 2 ? 'gắn kết, dễ hòa nhịp trong sinh hoạt hằng ngày' : d > 0 ? 'có điểm chung, hỗ trợ nhau' : d <= -2 ? 'xung đột trực diện trong đời sống chung, dễ xa cách, ly thân khi vận xấu' : 'va chạm ngầm, tổn thương tích tụ, khó nói ra';
      add(N2, d, 'Nhật chi ' + CHI[dA.zhi] + ' – ' + CHI[dB.zhi] + ': <b>' + x.text + '</b> – ' + y + '.');
    });
    if (dA.zhi === dB.zhi && !rel.length) add(N2, 0, 'Trùng Nhật chi ' + CHI[dA.zhi] + ': nhịp sống giống nhau, ít bổ khuyết.');
    if (!rel.length && dA.zhi !== dB.zhi) add(N2, 0, 'Nhật chi ' + CHI[dA.zhi] + ' – ' + CHI[dB.zhi] + ' không hợp, không xung: trung tính.');
    var loDA = dA.gan === dB.gan && dA.zhi === dB.zhi;
    if (loDA) add(N2, -0.5, 'Trùng cả Nhật trụ (' + dA.name + '): hai người quá giống nhau – hiểu nhau nhưng khuyết điểm bị nhân đôi.');
    if (hi - lo === 6 && lo <= 3 && mod(dA.zhi - dB.zhi, 12) === 6) add(N2, -1, '<b>Thiên khắc địa xung</b> giữa hai Nhật trụ: mức xung khắc nặng nhất trong hợp hôn Tử Bình – cần cân nhắc nghiêm túc.');
    [[A, tA], [B, tB]].forEach(function (x) {
      var r = x[0].r, xung = r.quanHe.filter(function (q) { return /Trụ Ngày/.test(q.where) && q.type === 'xung'; });
      if (xung.length) add(N2, -0.5, 'Trong lá số ' + x[1] + ', cung phu thê đã bị xung (' + xung.map(function (q) { return q.text; }).join(', ') + ') – bản thân lá số có xu hướng biến động hôn nhân, không phụ thuộc người phối ngẫu.');
    });

    // 3. Ngũ thần bổ trợ
    var N3 = 'Ngũ hành bổ trợ (Dụng – Kỵ thần)';
    function manhNhat(r) { var p = r.nguHanh.percent; return p.indexOf(Math.max.apply(null, p)); }
    [[A, B, tA, tB], [B, A, tB, tA]].forEach(function (x) {
      var h = manhNhat(x[1].r), v = BL.vaiTro(x[0].r.nguHanh, h);
      var d = { dung: 1.5, hy: 0.75, nhan: 0, nhanKy: -0.4, cuu: -0.75, ky: -1.5 }[v];
      var y = { dung: 'bổ đúng chỗ thiếu – ở cạnh người này ' + x[2] + ' được trợ lực rõ', hy: 'có trợ lực gián tiếp', nhan: 'không tác động rõ', nhanKy: 'bất lợi nhẹ – làm lá số của ' + x[2] + ' lệch thêm', cuu: 'gián tiếp làm ' + x[2] + ' mệt, mất cân bằng', ky: 'đúng thứ ' + x[2] + ' cần tránh – ở cạnh nhau lâu dễ thấy áp lực, hao tổn' }[v];
      add(N3, d, 'Hành mạnh nhất của ' + x[3] + ' là <b>' + HANH[h] + '</b> – với ' + x[2] + ' là ' + BL.VAI_TRO_TEN[v] + ': ' + y + '.');
    });
    var thA = a.nguHanh.than, thB = b.nguHanh.than;
    if (thA.dung === thB.dung) add(N3, 0.5, 'Cùng Dụng thần ' + HANH[thA.dung] + ': dễ đồng thuận về môi trường sống, hướng nhà, nơi làm việc.');
    if (thA.dung === thB.ky || thB.dung === thA.ky) add(N3, -0.5, 'Dụng thần của người này là Kỵ thần của người kia: nhu cầu ngược nhau về môi trường, nơi ở, nhịp sống – dễ lệch ý khi chọn nơi sống, công việc chung.');

    // 4. Con giáp & nạp âm năm
    var N4 = 'Tuổi (chi năm) & nạp âm – tham khảo dân gian';
    var yA = a.pillars[0], yB = b.pillars[0];
    var relY = E.quanHe([{ label: tA, zhi: yA.zhi }, { label: tB, zhi: yB.zhi }]);
    var tamHop = [[8, 0, 4], [11, 3, 7], [2, 6, 10], [5, 9, 1]].some(function (t) { return t.indexOf(yA.zhi) >= 0 && t.indexOf(yB.zhi) >= 0 && yA.zhi !== yB.zhi; });
    if (tamHop) add(N4, 0.5, 'Tuổi ' + CHI[yA.zhi] + ' – ' + CHI[yB.zhi] + ' <b>tam hợp</b>.');
    relY.forEach(function (x) {
      if (/bán hợp/.test(x.text)) return;
      var d = /lục hợp/.test(x.text) ? 0.5 : /lục xung/.test(x.text) ? -0.5 : /hại|hình/.test(x.text) ? -0.25 : 0;
      add(N4, d, 'Tuổi ' + CHI[yA.zhi] + ' – ' + CHI[yB.zhi] + ': ' + x.text + '.');
    });
    if (!relY.length && !tamHop) add(N4, 0, 'Tuổi ' + CHI[yA.zhi] + ' – ' + CHI[yB.zhi] + ': không hợp không xung.');
    var nA = hanhNapAm(yA.napAm), nB = hanhNapAm(yB.napAm), sk = quanHeSinhKhac(nA, nB);
    var skTxt = { dong: 'bình hòa (cùng hành)', sinh: tA + ' sinh ' + tB, duocSinh: tB + ' sinh ' + tA, khac: tA + ' khắc ' + tB, biKhac: tB + ' khắc ' + tA }[sk];
    add(N4, sk === 'sinh' || sk === 'duocSinh' ? 0.25 : sk === 'dong' ? 0 : -0.25, 'Nạp âm năm: ' + yA.napAm + ' – ' + yB.napAm + ' → ' + skTxt + '. <span class="muted">Trọng số thấp: nạp âm năm không phải căn cứ chính của Tử Bình.</span>');

    // 5. Thời điểm
    var nowY = new Date().getFullYear();
    function vanHienTai(r) { return r.daiVan.list.find(function (v) { return nowY >= v.fromYear && nowY <= v.toYear; }); }
    var thoiDiem = [];
    [[a, tA], [b, tB]].forEach(function (x) {
      var v = vanHienTai(x[0]);
      if (v) { var c = BL.chamVan(x[0], v.gan, v.zhi); thoiDiem.push(x[1] + ': đang ở đại vận <b>' + v.name + '</b> (' + v.fromYear + '–' + v.toYear + ') – <span class="lv ' + c.level + '">' + c.label + '</span>.'); }
    });
    var namList = [];
    for (var yy = nowY; yy < nowY + 6; yy++) {
      var li = mod(yy - 4, 60), g = li % 10, z = li % 12;
      var cA = BL.chamVan(a, g, z), cB = BL.chamVan(b, g, z);
      var xungNgay = mod(z - dA.zhi, 12) === 6 || mod(z - dB.zhi, 12) === 6;
      var hopNgay = mod(z + dA.zhi, 12) === 1 || mod(z + dB.zhi, 12) === 1;
      var dong = [];
      [[a, maleA, tA], [b, maleB, tB]].forEach(function (x) {
        var tt = E.thapThan(x[0].dayMaster.gan, g);
        if (x[1] ? /Tài/.test(tt) : /Quan|Sát/.test(tt)) dong.push(x[2] + ' gặp ' + (x[1] ? 'Thê' : 'Phu') + ' tinh');
      });
      var diem = cA.score + cB.score + (hopNgay ? 1 : 0) - (xungNgay ? 1.5 : 0) + dong.length * 0.5;
      namList.push({ year: yy, name: E.gzName(li), diem: diem, level: xungNgay || cA.level === 'xau' || cB.level === 'xau' ? 'xau' : diem >= 2 ? 'tot' : 'binh',
        ghi: [tA + ' ' + cA.label.toLowerCase(), tB + ' ' + cB.label.toLowerCase()].concat(hopNgay ? ['lưu niên hợp Nhật chi'] : []).concat(xungNgay ? ['lưu niên xung Nhật chi'] : []).concat(dong) });
    }

    var level = tong >= 2 ? 'tot' : tong <= -2.75 ? 'xau' : 'binh';
    return {
      diem: Math.round(tong * 100) / 100, level: level, label: { tot: 'Thuận', binh: 'Hỗn hợp', xau: 'Nghịch' }[level],
      khacGioi: khacGioi, items: out, thoiDiem: thoiDiem, namList: namList,
      nhom: [N1, N2, N3, N4]
    };
  }

  global.BaziHopHon = { so: so };
})(this);
