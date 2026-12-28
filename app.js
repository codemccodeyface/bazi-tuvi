(function () {
  'use strict';
  var E = window.BaziEngine;
  var HANH_CLASS = ['moc', 'hoa', 'tho', 'kim', 'thuy'];
  var STORE_KEY = 'bazi.saved.v1';

  // [tên, kinh độ, thuộc miền Nam trước 1975]
  var PLACES = [
    ['Hà Nội', 105.85, 0], ['TP. Hồ Chí Minh (Sài Gòn)', 106.70, 1], ['Hải Phòng', 106.68, 0], ['Đà Nẵng', 108.22, 1], ['Cần Thơ', 105.78, 1],
    ['An Giang', 105.43, 1], ['Bà Rịa – Vũng Tàu', 107.08, 1], ['Bắc Giang', 106.20, 0], ['Bắc Kạn', 105.83, 0], ['Bạc Liêu', 105.72, 1],
    ['Bắc Ninh', 106.07, 0], ['Bến Tre', 106.38, 1], ['Bình Định', 109.22, 1], ['Bình Dương', 106.65, 1], ['Bình Phước', 106.90, 1],
    ['Bình Thuận', 108.10, 1], ['Cà Mau', 105.15, 1], ['Cao Bằng', 106.25, 0], ['Đắk Lắk', 108.05, 1], ['Đắk Nông', 107.68, 1],
    ['Điện Biên', 103.02, 0], ['Đồng Nai', 106.82, 1], ['Đồng Tháp', 105.63, 1], ['Gia Lai', 108.00, 1], ['Hà Giang', 104.98, 0],
    ['Hà Nam', 105.92, 0], ['Hà Tĩnh', 105.90, 0], ['Hải Dương', 106.33, 0], ['Hậu Giang', 105.47, 1], ['Hòa Bình', 105.33, 0],
    ['Hưng Yên', 106.05, 0], ['Khánh Hòa', 109.19, 1], ['Kiên Giang', 105.08, 1], ['Kon Tum', 108.00, 1], ['Lai Châu', 103.45, 0],
    ['Lâm Đồng', 108.44, 1], ['Lạng Sơn', 106.76, 0], ['Lào Cai', 103.97, 0], ['Long An', 106.41, 1], ['Nam Định', 106.17, 0],
    ['Nghệ An', 105.68, 0], ['Ninh Bình', 105.97, 0], ['Ninh Thuận', 108.99, 1], ['Phú Thọ', 105.40, 0], ['Phú Yên', 109.32, 1],
    ['Quảng Bình', 106.60, 0], ['Quảng Nam', 108.48, 1], ['Quảng Ngãi', 108.80, 1], ['Quảng Ninh', 107.08, 0], ['Quảng Trị', 107.10, 1],
    ['Sóc Trăng', 105.97, 1], ['Sơn La', 103.90, 0], ['Tây Ninh', 106.10, 1], ['Thái Bình', 106.34, 0], ['Thái Nguyên', 105.84, 0],
    ['Thanh Hóa', 105.78, 0], ['Thừa Thiên Huế', 107.59, 1], ['Tiền Giang', 106.36, 1], ['Trà Vinh', 106.34, 1], ['Tuyên Quang', 105.22, 0],
    ['Vĩnh Long', 105.97, 1], ['Vĩnh Phúc', 105.60, 0], ['Yên Bái', 104.87, 0]
  ];

  var NHAT_CHU = [
    'Cây đại thụ: ngay thẳng, có chí tiến thủ, thích dẫn dắt và vươn lên. Ưa Thủy nuôi dưỡng, Kim cắt tỉa, Hỏa tỏa sáng.',
    'Hoa cỏ, dây leo: mềm dẻo, khéo thích nghi, tinh tế; giỏi mượn thế, bền bỉ âm thầm.',
    'Mặt Trời: nhiệt tình, hào phóng, thẳng thắn, lan tỏa năng lượng và thích được ghi nhận.',
    'Ngọn đèn, ngọn nến: ấm áp, chu đáo, sâu sắc; sáng nhất khi có môi trường phù hợp.',
    'Núi lớn, đất dày: vững vàng, đáng tin, bao dung; đôi khi chậm đổi thay, cố chấp.',
    'Đất ruộng vườn: khiêm nhường, thực tế, biết nuôi dưỡng và thu xếp mọi việc.',
    'Kim cứng, đao kiếm: quyết đoán, trọng nghĩa, cương trực; cần Hỏa rèn luyện mới thành khí.',
    'Châu ngọc, trang sức: tinh tế, trọng thể diện, nhạy cảm, có óc thẩm mỹ.',
    'Sông lớn, biển cả: thông minh, phóng khoáng, năng động, ưa tự do.',
    'Mưa, sương: nhạy bén, giàu trực giác và tưởng tượng, kín đáo, mềm mỏng.'
  ];
  var THAP_THAN_Y = {
    'Tỷ Kiên': 'Bạn bè, anh em; tính độc lập, tự chủ.',
    'Kiếp Tài': 'Cạnh tranh, dám liều; tài lộc dễ bị chia sẻ.',
    'Thực Thần': 'Tài năng, sáng tạo ôn hòa, hưởng thụ; với nữ là con cái.',
    'Thương Quan': 'Tài hoa, phá cách, biểu đạt mạnh, hay phản biện.',
    'Thiên Tài': 'Tiền bạc linh hoạt, kinh doanh, cơ hội bất ngờ; với nam là cha.',
    'Chính Tài': 'Thu nhập ổn định, tính tiết kiệm; với nam là vợ.',
    'Thất Sát': 'Áp lực, quyền uy, dũng cảm, thử thách.',
    'Chính Quan': 'Danh dự, kỷ luật, chức vụ; với nữ là chồng.',
    'Thiên Ấn': 'Tư duy độc đáo, nghiên cứu, huyền học.',
    'Chính Ấn': 'Học vấn, sự che chở, mẹ, quý nhân.'
  };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var form = $('#birthForm');
  var current = null;

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function fmtDate(f) { return pad(f.d) + '/' + pad(f.m) + '/' + f.y; }
  function fmtDT(f) { return pad(f.h) + ':' + pad(f.mi) + ' ' + fmtDate(f); }
  function hc(h) { return HANH_CLASS[h]; }

  // ---------- Form ----------
  var placeSel = $('#placeSelect');
  PLACES.forEach(function (p, i) { placeSel.add(new Option(p[0], String(i))); });
  placeSel.add(new Option('Khác (nhập kinh độ)…', 'custom'));
  function syncPlace() {
    var custom = placeSel.value === 'custom';
    $('.custom-lon').hidden = !custom;
    if (!custom) form.lon.value = PLACES[+placeSel.value][1];
  }
  placeSel.addEventListener('change', syncPlace);
  function syncCalendar() { $('.lunar-only').hidden = form.calendar.value !== 'am'; }
  form.calendar.addEventListener('change', syncCalendar);
  function syncHour() { form.h.disabled = form.mi.disabled = form.unknownHour.checked; }
  form.unknownHour.addEventListener('change', syncHour);

  function autoTz(y, m, d, placeIdx) {
    if (placeIdx === 'custom' || !PLACES[+placeIdx] || !PLACES[+placeIdx][2]) return 7;
    var v = y * 10000 + m * 100 + d;
    return v >= 19600101 && v < 19750613 ? 8 : 7;
  }

  function readForm() {
    var f = form;
    var data = {
      name: f.name.value.trim(), gender: f.gender.value, calendar: f.calendar.value, leap: f.leap.checked,
      d: +f.d.value, m: +f.m.value, y: +f.y.value, h: +f.h.value || 0, mi: +f.mi.value || 0,
      unknownHour: f.unknownHour.checked, place: f.place.value, lon: parseFloat(f.lon.value),
      tzMode: f.tz.value, trueSolar: f.trueSolar.checked, ziSwitch23: f.ziSwitch23.checked
    };
    return data;
  }
  function writeForm(data) {
    var f = form;
    f.name.value = data.name || ''; f.gender.value = data.gender; f.calendar.value = data.calendar || 'duong';
    f.leap.checked = !!data.leap; f.d.value = data.d; f.m.value = data.m; f.y.value = data.y;
    f.h.value = data.h; f.mi.value = data.mi; f.unknownHour.checked = !!data.unknownHour;
    f.place.value = data.place; f.lon.value = data.lon; f.tz.value = data.tzMode || 'auto';
    f.trueSolar.checked = data.trueSolar !== false; f.ziSwitch23.checked = data.ziSwitch23 !== false;
    syncCalendar(); syncHour(); $('.custom-lon').hidden = f.place.value !== 'custom';
  }

  function toEngineInput(data) {
    if (data.y < 1900 || data.y > 2100) throw new Error('Năm sinh cần trong khoảng 1900–2100.');
    if (data.h < 0 || data.h > 23 || data.mi < 0 || data.mi > 59) throw new Error('Giờ/phút không hợp lệ.');
    var tz = data.tzMode === 'auto' ? null : +data.tzMode;
    var y = data.y, m = data.m, d = data.d, lunarInfo = null;
    if (data.calendar === 'am') {
      var s = AmLich.lunarToSolar(d, m, y, data.leap, tz == null ? 7 : tz);
      if (s && tz == null && autoTz(s.year, s.month, s.day, data.place) !== 7) {
        s = AmLich.lunarToSolar(d, m, y, data.leap, autoTz(s.year, s.month, s.day, data.place)) || s;
      }
      if (!s) throw new Error(data.leap ? 'Năm ' + y + ' không có tháng ' + m + ' nhuận.' : 'Ngày âm lịch không hợp lệ.');
      lunarInfo = { d: d, m: m, y: y, leap: data.leap };
      y = s.year; m = s.month; d = s.day;
    } else {
      var dt = new Date(Date.UTC(y, m - 1, d));
      if (dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) throw new Error('Ngày dương lịch không hợp lệ.');
    }
    if (tz == null) tz = autoTz(y, m, d, data.place);
    if (data.place === 'custom' && (isNaN(data.lon) || data.lon < -180 || data.lon > 180)) throw new Error('Kinh độ không hợp lệ.');
    var lon = data.place === 'custom' ? data.lon : PLACES[+data.place][1];
    return {
      y: y, m: m, d: d, h: data.h, mi: data.mi, unknownHour: data.unknownHour, gender: data.gender,
      tz: tz, lon: lon, trueSolar: data.trueSolar, ziSwitch23: data.ziSwitch23,
      placeName: data.place === 'custom' ? 'Kinh độ ' + lon + '°' : PLACES[+data.place][0], lunarInput: lunarInfo
    };
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    run(readForm(), true);
  });
  $('#btnNow').addEventListener('click', function () {
    var n = new Date();
    form.calendar.value = 'duong'; syncCalendar();
    form.d.value = n.getDate(); form.m.value = n.getMonth() + 1; form.y.value = n.getFullYear();
    form.h.value = n.getHours(); form.mi.value = n.getMinutes(); form.unknownHour.checked = false; syncHour();
  });

  function run(data, scroll) {
    var err = $('#formError');
    err.hidden = true;
    try {
      var input = toEngineInput(data);
      var r = E.compute(input);
      current = { data: data, result: r };
      render(r, data);
      if (scroll) $('#result').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (e) {
      err.textContent = e.message || String(e);
      err.hidden = false;
      console.error(e);
    }
  }

  // ---------- Render ----------
  function canCell(g) { return '<span class="glyph ' + hc(E.CAN_HANH[g]) + '">' + E.CAN[g] + '</span>'; }
  function chiCell(z) { return '<span class="glyph ' + hc(E.CHI_HANH[z]) + '">' + E.CHI[z] + '</span>'; }

  function render(r, data) {
    var el = $('#result');
    var inp = r.input, t = r.time;
    var lunar = AmLich.solarToLunar(inp.d, inp.m, inp.y, inp.tz);
    var lunarTxt = lunar.day + '/' + lunar.month + (lunar.leap ? ' (nhuận)' : '') + '/' + lunar.year + ' (' + E.gzName(((lunar.year - 4) % 60 + 60) % 60) + ')';
    var title = data.name ? esc(data.name) : 'Lá số';
    var L = window.BaziLuan ? BaziLuan.luan(r) : null;
    current.luan = L;
    var html = '';

    html += '<div class="card"><div class="res-head"><div><h2>' + title + ' <small>' + (inp.gender === 'nu' ? 'Khôn tạo (Nữ)' : 'Càn tạo (Nam)') + ' · tuổi ' + r.conGiap + '</small></h2>';
    html += '<ul class="meta">';
    html += '<li><b>Dương lịch:</b> ' + (inp.unknownHour ? fmtDate({ d: inp.d, m: inp.m, y: inp.y }) + ' (không rõ giờ)' : fmtDT(t.local)) + ' · UTC+' + inp.tz + '</li>';
    html += '<li><b>Âm lịch (Việt Nam):</b> ' + lunarTxt + '</li>';
    html += '<li><b>Nơi sinh:</b> ' + esc(inp.placeName) + ' (' + inp.lon + '°Đ)</li>';
    if (t.solar) {
      html += '<li><b>Giờ Mặt Trời thực:</b> ' + (inp.trueSolar ? fmtDT(t.solar) + ' <span class="muted">(kinh độ ' + signed(t.lonCorrMin) + ' phút, phương trình thời gian ' + signed(t.eotMin) + ' phút)</span>' : 'không áp dụng') + '</li>';
      if (t.lateZi) html += '<li class="muted">Sinh giờ Tý muộn (23h–24h): ' + (inp.ziSwitch23 ? 'trụ ngày tính sang ngày hôm sau.' : 'trụ ngày giữ ngày hiện tại.') + '</li>';
    }
    html += '<li><b>Tiết khí:</b> sau ' + t.tietHienTai.name + ' (' + fmtDT(t.tietHienTai.at) + '), trước ' + t.tietKe.name + ' (' + fmtDT(t.tietKe.at) + ')</li>';
    html += '<li><b>Thai nguyên:</b> ' + r.thaiNguyen + (r.menhCung ? ' · <b>Mệnh cung:</b> ' + r.menhCung : '') + '</li>';
    html += '</ul></div><div class="res-actions"><button id="btnSave" class="primary">Lưu lá số</button><button id="btnPrint">In</button></div></div></div>';
    html += '<div class="tabs" role="tablist"><button class="tab active" data-tab="tabBazi" role="tab">☯ Bát Tự</button><button class="tab" data-tab="tabTuvi" role="tab">✦ Tử Vi</button><button class="tab" data-tab="tabHop" role="tab">♥ Hợp hôn</button><button class="tab" data-tab="tabTsh" role="tab">🔢 Thần số học</button></div>';
    html += '<div id="tabBazi" class="tabpane">';

    // Tứ trụ
    var P = r.pillars;
    html += '<div class="card"><h2>Tứ Trụ</h2><div class="table-wrap"><table class="pillars"><thead><tr><th></th>';
    P.forEach(function (p) { html += '<th>Trụ ' + p.role + '</th>'; });
    html += '</tr></thead><tbody>';
    html += row('Thập thần', P.map(function (p) { return '<span class="tt">' + p.thapThanCan + '</span>'; }));
    html += row('Thiên can', P.map(function (p) { return canCell(p.gan) + '<div class="sm">' + (p.gan % 2 ? 'Âm ' : 'Dương ') + E.HANH[p.canHanh] + '</div>'; }), 'big');
    html += row('Địa chi', P.map(function (p) { return chiCell(p.zhi) + '<div class="sm">' + E.HANH[p.chiHanh] + '</div>'; }), 'big');
    html += row('Tàng can', P.map(function (p) {
      return p.tangCan.map(function (h, i) { return '<div class="hide' + (i ? ' minor' : '') + '"><span class="' + hc(h.hanh) + '">' + h.name + '</span> <span class="tt sm">' + h.thapThan + '</span></div>'; }).join('');
    }));
    html += row('Trường sinh', P.map(function (p) { return p.truongSinh; }));
    html += row('Tự tọa', P.map(function (p) { return '<span class="muted">' + p.tuTo + '</span>'; }));
    html += row('Nạp âm', P.map(function (p) { return p.napAm; }));
    html += row('Không vong', P.map(function (p) { return p.khongVong.map(function (z) { return E.CHI[z]; }).join(' '); }));
    html += row('Thần sát', P.map(function (p) { return p.thanSat.length ? p.thanSat.map(function (s) { return '<span class="chip">' + s + '</span>'; }).join('') : '<span class="muted">—</span>'; }));
    html += '</tbody></table></div></div>';

    // Nhật chủ & ngũ hành
    var nh = r.nguHanh, dm = r.dayMaster;
    html += '<div class="grid2"><div class="card"><h2>Nhật Chủ: <span class="' + hc(dm.hanh) + '">' + dm.name + ' ' + E.HANH[dm.hanh] + '</span></h2>';
    html += '<p>' + dm.amDuong + ' ' + E.HANH[dm.hanh] + ' — ' + NHAT_CHU[dm.gan] + '</p>';
    html += '<p><b>Sinh tháng ' + E.CHI[P[1].zhi] + '</b> (' + E.HANH[E.CHI_HANH[P[1].zhi]] + '), Nhật chủ ở trạng thái <b>' + nh.monthStage + '</b> — ' + (nh.dacLenh ? 'đắc lệnh.' : 'không đắc lệnh.') + '</p>';
    html += '<p>Lực trợ thân (Tỷ Kiếp + Ấn): <b>' + nh.supportPct + '%</b> → <b class="lvl">' + nh.level + '</b>.</p>';
    var th = nh.than;
    if (th) {
      var chipT = function (lbl, h, ghost) { return '<span class="than-item"><span class="sm muted">' + lbl + '</span><span class="chip ' + (ghost ? 'ghost' : hc(h) + '-bg') + '">' + E.HANH[h] + '</span></span>'; };
      html += '<p>' + (nh.dacBiet ? 'Ngoại cách <b>' + nh.dacBiet + '</b> · ' : '') + 'Phương pháp: <b>' + th.phuongPhap + '</b></p>';
      html += '<div class="than-row">' + chipT('Dụng thần', th.dung) + chipT('Hỷ thần', th.hy) + chipT(th.nhanKy ? 'Nhàn (thiên kỵ)' : 'Nhàn thần', th.nhan, true) + chipT('Cừu thần', th.cuu, true) + chipT('Kỵ thần', th.ky, true) + '</div>';
      html += '<p class="muted sm">Dụng: hành cân bằng lá số · Hỷ: sinh/trợ Dụng · Kỵ: khắc Dụng · Cừu: sinh Kỵ · Nhàn: trung tính. ' + th.lyDo[0] + '</p></div>';
    } else {
      html += '<p>Gợi ý hỷ dụng thần: ' + nh.dungThan.map(function (h) { return '<span class="chip ' + hc(h) + '-bg">' + E.HANH[h] + '</span>'; }).join('') +
        ' · Kỵ: ' + nh.kyThan.map(function (h) { return '<span class="chip ghost">' + E.HANH[h] + '</span>'; }).join('') + '</p></div>';
    }

    html += '<div class="card"><h2>Ngũ Hành</h2><div class="bars">';
    nh.percent.forEach(function (p, h) {
      html += '<div class="bar-row"><span class="bar-label ' + hc(h) + '">' + E.HANH[h] + '</span><div class="bar"><div class="fill ' + hc(h) + '-bg" style="width:' + p + '%"></div></div><span class="bar-val">' + p + '%</span><span class="muted sm">(' + nh.count[h] + ' chữ)</span></div>';
    });
    html += '</div><p class="muted sm">Tỷ lệ theo lực (có tàng can); số chữ đếm can + chi hiển lộ.</p></div></div>';

    // Quan hệ
    html += '<div class="card"><h2>Hợp – Xung – Hình – Hại</h2>' + relList(r.quanHe) + '</div>';

    if (L) html += renderLuan(L);

    // Thập thần glossary present
    var present = {};
    P.forEach(function (p) { if (p.role !== 'Ngày') present[p.thapThanCan] = 1; p.tangCan.forEach(function (h) { present[h.thapThan] = 1; }); });
    html += '<div class="card"><h2>Thập Thần trong lá số</h2><dl class="gloss">';
    Object.keys(THAP_THAN_Y).forEach(function (k) { if (present[k]) html += '<dt>' + k + '</dt><dd>' + THAP_THAN_Y[k] + '</dd>'; });
    html += '</dl></div>';
    if (window.ThuatNgu) html += '<details class="card gloss-card"><summary><h2>Giải thích thuật ngữ</h2></summary>' + ThuatNgu.bang() + '</details>';

    // Đại vận
    var dv = r.daiVan, sa = dv.startAge;
    html += '<div class="card"><h2>Đại Vận <small>' + (dv.forward ? 'thuận' : 'nghịch') + ' hành</small></h2>';
    html += '<p>Khởi vận sau <b>' + sa.y + ' năm ' + sa.m + ' tháng ' + sa.d + ' ngày</b> (khoảng ' + fmtDate(dv.startDate) + ').</p>';
    html += '<div class="dv-list">';
    var nowY = new Date().getFullYear(), activeIdx = 0;
    dv.list.forEach(function (v, i) { if (nowY >= v.fromYear && nowY <= v.toYear) activeIdx = i; });
    dv.list.forEach(function (v, i) {
      html += '<button class="dv' + (i === activeIdx ? ' active' : '') + '" data-i="' + i + '">' +
        '<span class="sm">' + v.fromYear + '–' + v.toYear + '</span><span class="sm muted">' + v.fromAge + ' tuổi</span>' +
        '<span class="tt sm">' + E.THAP_THAN_SHORT[v.thapThan] + '</span>' + canCell(v.gan) + chiCell(v.zhi) +
        '<span class="tt sm">' + E.THAP_THAN_SHORT[v.thapThanChi] + '</span><span class="sm muted">' + v.truongSinh + '</span>' +
        (L ? '<span class="lv ' + L.vanScores[i].level + '">' + L.vanScores[i].label + '</span>' : '') + '</button>';
    });
    html += '</div><div id="lnBox"></div><p class="muted sm">Tuổi tính theo tuổi mụ (âm). Lưu niên đổi năm tại Lập Xuân.</p></div>';
    html += '</div><div id="tabTuvi" class="tabpane" hidden>' + renderTuVi(r) + '</div>';
    html += '<div id="tabHop" class="tabpane" hidden>' + hopFormHtml(r) + '</div>';
    if (window.ThanSoHoc) html += '<div id="tabTsh" class="tabpane" hidden>' + ThanSoHoc.render(r.input, data.name) + '</div>';

    el.innerHTML = html;
    el.hidden = false;
    if (window.ThuatNgu) ThuatNgu.apDung(el);
    bindHopHon();
    bindTsh(r.input);
    el.querySelectorAll('.tab').forEach(function (b) {
      b.addEventListener('click', function () {
        el.querySelectorAll('.tab').forEach(function (x) { x.classList.toggle('active', x === b); });
        el.querySelectorAll('.tabpane').forEach(function (p) { p.hidden = p.id !== b.dataset.tab; });
      });
    });
    renderLuuNien(activeIdx, nowY);
    el.querySelectorAll('.dv').forEach(function (b) {
      b.addEventListener('click', function () {
        el.querySelectorAll('.dv').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        renderLuuNien(+b.dataset.i, nowY);
      });
    });
    $('#btnSave').addEventListener('click', saveCurrent);
    $('#btnPrint').addEventListener('click', function () { window.print(); });
  }

  function renderLuuNien(i, nowY) {
    var r = current.result, v = r.daiVan.list[i];
    var html = '<h3>Lưu niên trong vận ' + v.name + ' (' + v.napAm + ')</h3><div class="ln-list">';
    v.luuNien.forEach(function (ln, k) {
      html += '<button class="ln' + (ln.year === nowY ? ' now' : '') + '" data-k="' + k + '"><span class="sm">' + ln.year + '</span><span class="sm muted">' + ln.age + ' t</span>' +
        '<span class="tt sm">' + E.THAP_THAN_SHORT[ln.thapThan] + '</span>' + canCell(ln.gan) + chiCell(ln.zhi) + '<span class="tt sm">' + E.THAP_THAN_SHORT[ln.thapThanChi] + '</span></button>';
    });
    html += '</div><div id="lnRel"></div>';
    var box = $('#lnBox');
    box.innerHTML = html;
    var pick = function (k) {
      box.querySelectorAll('.ln').forEach(function (x, j) { x.classList.toggle('active', j === k); });
      var ln = v.luuNien[k];
      $('#lnRel').innerHTML = '<h4>Tác động với nguyên cục — vận ' + v.name + ', năm ' + ln.year + ' ' + ln.name + '</h4>' + relList(E.quanHeVoiVan(r, v, ln));
    };
    box.querySelectorAll('.ln').forEach(function (b) { b.addEventListener('click', function () { pick(+b.dataset.k); }); });
    var nowK = v.luuNien.findIndex(function (ln) { return ln.year === nowY; });
    pick(nowK >= 0 ? nowK : 0);
  }

  // Tách đoạn dài thành các đoạn ngắn tại ranh giới câu (không cắt giữa thẻ HTML).
  var VOID_TAG = /^(br|img|hr|input|wbr)$/i;
  function doSau(s) {
    var d = 0, re = /<(\/?)(\w+)[^>]*?(\/?)>/g, m;
    while ((m = re.exec(s))) { if (VOID_TAG.test(m[2]) || m[3]) continue; d += m[1] ? -1 : 1; }
    return d;
  }
  function doan(p) {
    if (!p) return '';
    var plain = p.replace(/<[^>]+>/g, '');
    if (plain.length < 320) return '<p>' + p + '</p>';
    var parts = p.split(/(?<=[.!?])\s+(?=[A-ZÀ-ỸĐ<"(])/u), out = [], cur = '';
    parts.forEach(function (s) {
      cur = cur ? cur + ' ' + s : s;
      if (cur.replace(/<[^>]+>/g, '').length >= 180 && doSau(cur) === 0) { out.push(cur); cur = ''; }
    });
    if (cur) { if (out.length && cur.replace(/<[^>]+>/g, '').length < 60 && doSau(out[out.length - 1] + cur) === 0) out[out.length - 1] += ' ' + cur; else out.push(cur); }
    return out.map(function (x) { return '<p>' + x + '</p>'; }).join('');
  }

  function yChinh(s) {
    if (!s.yChinh) return '';
    return '<div class="y-chinh"><div class="y-chinh-t">Ý chính</div><p>' + s.yChinh + '</p></div>' + (s.yChinh ? '<div class="y-chinh-sep">Chi tiết</div>' : '');
  }

  function renderLuan(L) {
    var h = '<div class="card luan"><h2>Luận giải lá số</h2>';
    h += '<p class="muted sm">Luận giải tự động theo nguyên lý Tử Bình (cách cục, vượng suy, điều hậu, thập thần). Chỉ mang tính tham khảo, không thay thế tư vấn chuyên môn. Từ có gạch chân chấm: rê chuột hoặc chạm để xem giải thích.</p>';
    h += '<nav class="toc">' + L.sections.map(function (s) { return '<a href="#luan-' + s.id + '">' + esc(s.title) + '</a>'; }).join('') + '</nav>';
    L.sections.forEach(function (s, i) {
      h += '<details class="luan-sec" id="luan-' + s.id + '"' + (i < 3 || /^nam/.test(s.id) ? ' open' : '') + '><summary>' + esc(s.title) + '</summary><div class="luan-body">';
      h += yChinh(s);
      (s.paras || []).forEach(function (p) { h += doan(p); });
      if (s.bullets) h += '<ul class="bullets">' + s.bullets.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
      if (s.cards) h += '<div class="van-cards">' + s.cards.map(function (c) {
        return '<div class="van-card' + (c.hienTai ? ' cur' : '') + '"><div class="van-head"><b>' + c.tieuDe + '</b> <span class="lv ' + c.lv + '">' + c.nhan + '</span>' + (c.hienTai ? ' <span class="chip">hiện tại</span>' : '') + '</div>' +
          c.paras.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div>';
      }).join('') + '</div>';
      if (s.bang) h += '<div class="table-wrap"><table class="bang"><thead><tr>' + s.bang.head.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr></thead><tbody>' +
        s.bang.rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
      if (s.manh || s.luuY) {
        h += '<div class="two">';
        if (s.manh) h += '<div class="box good"><h4>Điểm mạnh</h4><ul>' + s.manh.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>';
        if (s.luuY) h += '<div class="box warn"><h4>Cần lưu ý</h4><ul>' + s.luuY.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>';
        h += '</div>';
      }
      if (s.giaiPhap) h += '<p class="tip"><b>Gợi ý:</b> ' + s.giaiPhap + '</p>';
      if (s.chart) {
        h += '<div class="bars tt-bars">';
        BaziLuan.TT_ORDER.forEach(function (k) {
          var p = s.chart.pct[k];
          h += '<div class="bar-row"><span class="bar-label tt">' + k + '</span><div class="bar"><div class="fill gold-bg" style="width:' + Math.min(100, p * 2) + '%"></div></div><span class="bar-val">' + p + '%</span><span></span></div>';
        });
        h += '</div>';
      }
      if (s.cungPhi) {
        var c = s.cungPhi;
        h += '<p>Cung Phi: <b>' + c.ten + '</b> (số ' + c.so + ', hành ' + c.hanh + ') – <b>' + c.nhom + '</b>. <span class="muted sm">Tính theo năm ' + c.namTinh + ' (đổi năm tại Lập Xuân).</span></p>';
        h += '<div class="two"><div class="box good"><h4>Hướng tốt</h4><ul>' + c.tot.map(function (x) { return '<li><b>' + x.huong + '</b> – ' + x.ten + ' (' + x.y + ')</li>'; }).join('') + '</ul></div>';
        h += '<div class="box warn"><h4>Hướng xấu</h4><ul>' + c.xau.map(function (x) { return '<li><b>' + x.huong + '</b> – ' + x.ten + ' (' + x.y + ')</li>'; }).join('') + '</ul></div></div>';
      }
      if (s.vanList) h += '<ul class="van-list">' + s.vanList.map(function (v) { return '<li' + (v.current ? ' class="cur"' : '') + '>' + v.html + '</li>'; }).join('') + '</ul>';
      h += '</div></details>';
    });
    return h + '</div>';
  }

  // ---------- Thần số học ----------
  function bindTsh(inp) {
    var btn = $('#tshTinh');
    if (!btn) return;
    var go = function () { var ten = $('#tshTen').value.trim(); $('#tabTsh').innerHTML = ThanSoHoc.render(inp, ten); bindTsh(inp); };
    btn.addEventListener('click', go);
    $('#tshTen').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } });
  }

  // ---------- Hợp hôn ----------
  function hopFormHtml(r) {
    var lib = loadLib();
    var opp = r.input.gender === 'nu' ? 'nam' : 'nu';
    var h = '<div class="card"><h2>Hợp hôn Bát Tự</h2>';
    h += '<p class="muted sm">So lá số hiện tại với người thứ hai: Nhật can (bản thân, Thê/Phu tinh), Nhật chi (cung phu thê), ngũ thần bổ trợ, tuổi & nạp âm năm, thời điểm thuận. Dùng cùng tùy chọn giờ Mặt Trời thực/đổi ngày 23h với lá số chính.</p>';
    h += '<form id="hopForm" class="hop-form" autocomplete="off">';
    if (lib.length) h += '<label>Chọn từ lá số đã lưu <select name="saved"><option value="">— Nhập tay bên dưới —</option>' + lib.map(function (it) { return '<option value="' + it.id + '">' + esc(it.data.name || 'Không tên') + ' · ' + pad(it.data.d) + '/' + pad(it.data.m) + '/' + it.data.y + '</option>'; }).join('') + '</select></label>';
    h += '<div class="manual"><div class="row"><label>Họ tên <input name="name" placeholder="Người thứ hai"></label>';
    h += '<label>Giới tính <select name="gender"><option value="nam"' + (opp === 'nam' ? ' selected' : '') + '>Nam (Càn tạo)</option><option value="nu"' + (opp === 'nu' ? ' selected' : '') + '>Nữ (Khôn tạo)</option></select></label>';
    h += '<label>Loại lịch <select name="calendar"><option value="duong">Dương lịch</option><option value="am">Âm lịch</option></select></label></div>';
    h += '<div class="row"><label>Ngày <input name="d" type="number" min="1" max="31" value="1"></label><label>Tháng <input name="m" type="number" min="1" max="12" value="1"></label><label>Năm <input name="y" type="number" min="1900" max="2100" value="1990"></label><label class="check"><input type="checkbox" name="leap"> Tháng nhuận</label></div>';
    h += '<div class="row"><label>Giờ <input name="h" type="number" min="0" max="23" value="12"></label><label>Phút <input name="mi" type="number" min="0" max="59" value="0"></label><label class="check"><input type="checkbox" name="unknownHour"> Không rõ giờ</label></div>';
    h += '<label>Nơi sinh <select name="place">' + PLACES.map(function (p, i) { return '<option value="' + i + '">' + esc(p[0]) + '</option>'; }).join('') + '</select></label></div>';
    h += '<div class="actions"><button type="submit" class="primary">So hợp hôn</button></div><p class="error" id="hopErr" hidden></p></form>';
    return h + '<div id="hopKQ"></div></div>';
  }

  function bindHopHon() {
    var f = $('#hopForm');
    if (!f) return;
    if (f.saved) f.saved.addEventListener('change', function () { f.querySelector('.manual').hidden = !!f.saved.value; });
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var err = $('#hopErr'); err.hidden = true;
      try {
        var dataB;
        if (f.saved && f.saved.value) {
          dataB = loadLib().find(function (x) { return x.id === f.saved.value; }).data;
        } else {
          dataB = { name: f.name.value.trim(), gender: f.gender.value, calendar: f.calendar.value, leap: f.leap.checked,
            d: +f.d.value, m: +f.m.value, y: +f.y.value, h: +f.h.value || 0, mi: +f.mi.value || 0, unknownHour: f.unknownHour.checked,
            place: f.place.value, lon: NaN, tzMode: 'auto', trueSolar: current.data.trueSolar, ziSwitch23: current.data.ziSwitch23 };
        }
        var rB = E.compute(toEngineInput(dataB));
        BaziLuan.luan(rB);
        var tA = current.data.name || 'Người A', tB = dataB.name || 'Người B';
        if (tA === tB) { tA += ' (1)'; tB += ' (2)'; }
        var res = BaziHopHon.so({ r: current.result, ten: tA }, { r: rB, ten: tB });
        $('#hopKQ').innerHTML = renderHopHon(res, current.result, rB, tA, tB);
      } catch (e) { err.textContent = e.message || String(e); err.hidden = false; console.error(e); }
    });
  }

  function renderHopHon(res, rA, rB, tA, tB) {
    var LV = { tot: 'Thuận', binh: 'Hỗn hợp', xau: 'Nghịch' };
    var tomTat = function (r, t) {
      var th = r.nguHanh.than;
      return '<tr><th>' + esc(t) + '<div class="sm muted">' + (r.input.gender === 'nu' ? 'Khôn tạo' : 'Càn tạo') + '</div></th><td>' + r.pillars.map(function (p) { return p.name; }).join(' · ') +
        '</td><td>' + r.dayMaster.name + ' ' + E.HANH[r.dayMaster.hanh] + ' – ' + r.nguHanh.level + '</td><td>Dụng ' + E.HANH[th.dung] + ', Hỷ ' + E.HANH[th.hy] + ' / Kỵ ' + E.HANH[th.ky] + ', Cừu ' + E.HANH[th.cuu] + '</td></tr>';
    };
    var h = '<h3>Kết quả: <span class="lv ' + res.level + '">' + res.label + '</span> <small class="muted">(tổng điểm ' + res.diem + '; ≥ 2 Thuận, ≤ −2,75 Nghịch – ngưỡng hiệu chỉnh trên 1.500 cặp ngẫu nhiên: ~17% Thuận, ~20% Nghịch)</small></h3>';
    h += '<div class="table-wrap"><table class="hop-tbl"><thead><tr><th></th><th>Tứ trụ</th><th>Nhật chủ</th><th>Ngũ thần</th></tr></thead><tbody>' + tomTat(rA, tA) + tomTat(rB, tB) + '</tbody></table></div>';
    if (!res.khacGioi) h += '<p class="muted">Hai lá số cùng giới: phần Thê/Phu tinh không chấm điểm, các phần khác vẫn áp dụng.</p>';
    res.nhom.forEach(function (n) {
      var its = res.items.filter(function (x) { return x.nhom === n; });
      if (!its.length) return;
      h += '<h4>' + n + '</h4><ul class="hop-list">' + its.map(function (x) {
        return '<li><span class="lv ' + x.loai + '">' + LV[x.loai] + '</span> ' + x.text + ' <span class="muted sm">(' + (x.diem > 0 ? '+' : '') + x.diem + ')</span></li>';
      }).join('') + '</ul>';
    });
    h += '<h4>Thời điểm</h4><ul class="hop-list">' + res.thoiDiem.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
    h += '<div class="table-wrap"><table class="hop-tbl"><thead><tr><th>Năm</th><th>Đánh giá chung</th><th>Ghi chú</th></tr></thead><tbody>' + res.namList.map(function (y) {
      return '<tr><td>' + y.year + ' ' + y.name + '</td><td><span class="lv ' + y.level + '">' + LV[y.level] + '</span></td><td class="sm">' + y.ghi.join('; ') + '</td></tr>';
    }).join('') + '</tbody></table></div>';
    h += '<p class="muted sm">Năm "Nghịch" khi lưu niên xung Nhật chi của một trong hai người hoặc là năm thử thách của một bên. "Gặp Thê/Phu tinh" = can năm là Tài (nam) / Quan Sát (nữ) – năm dễ động chuyện tình duyên, hôn sự.</p>';
    h += '<p class="muted sm">Hợp hôn Bát Tự chỉ đánh giá xu hướng tương tác năng lượng giữa hai lá số; mức độ bền vững thực tế phụ thuộc giá trị sống, giao tiếp và hoàn cảnh. Điểm Nghịch không có nghĩa là không thể sống chung – nó chỉ ra các điểm ma sát cần chủ động xử lý.</p>';
    return h;
  }

  // ---------- Tử Vi ----------
  var BOARD_POS = { 5: [1, 1], 6: [1, 2], 7: [1, 3], 8: [1, 4], 4: [2, 1], 9: [2, 4], 3: [3, 1], 10: [3, 4], 2: [4, 1], 1: [4, 2], 0: [4, 3], 11: [4, 4] };
  var SAO_HANH_CLASS = { 'Kim': 'kim', 'Mộc': 'moc', 'Thủy': 'thuy', 'Hỏa': 'hoa', 'Thổ': 'tho' };

  function tuViInput(r) {
    if (r.input.unknownHour || !r.pillars[3]) return null;
    var f = r.time.solar;
    var d = new Date(Date.UTC(f.y, f.m - 1, f.d + (r.time.lateZi && r.input.ziSwitch23 ? 1 : 0)));
    var l = AmLich.solarToLunar(d.getUTCDate(), d.getUTCMonth() + 1, d.getUTCFullYear(), r.input.tz);
    return { lunarDay: l.day, lunarMonth: l.month, lunarYear: l.year, leap: l.leap, hourZhi: r.pillars[3].zhi, male: r.input.gender !== 'nu' };
  }

  function renderTuVi(r) {
    if (!window.TuVi) return '<div class="card"><p>Không tải được bộ an sao Tử Vi.</p></div>';
    var ti = tuViInput(r);
    if (!ti) return '<div class="card"><h2>Lá số Tử Vi</h2><p>Tử Vi cần giờ sinh để an cung Mệnh. Vui lòng nhập giờ sinh.</p></div>';
    var ls = TuVi.lapLaSo(ti);
    var L = TuViLuan.luan(ls, r);
    current.tuvi = ls;
    var h = '<div class="card"><h2>Lá số Tử Vi</h2><div class="tv-board">';
    ls.cungs.forEach(function (c) {
      var p = BOARD_POS[c.zhi], ch = L.cham[c.zhi];
      var chinh = c.sao.filter(function (s) { return TuVi.CHINH_TINH.indexOf(s.ten) >= 0; });
      var phu = c.sao.filter(function (s) { return TuVi.CHINH_TINH.indexOf(s.ten) < 0 && !/^(Tràng Sinh|Mộc Dục|Quan Đới|Lâm Quan|Đế Vượng|Suy|Bệnh|Tử|Mộ|Tuyệt|Thai|Dưỡng)$/.test(s.ten); });
      var ts = c.sao.find(function (s) { return /^(Tràng Sinh|Mộc Dục|Quan Đới|Lâm Quan|Đế Vượng|Suy|Bệnh|Tử|Mộ|Tuyệt|Thai|Dưỡng)$/.test(s.ten); });
      var catS = phu.filter(function (s) { return TuVi.CAT.indexOf(s.ten) >= 0 || (window.TuViText && TuViText.phuTinh[s.ten] && TuViText.phuTinh[s.ten].loai === 'cat'); });
      var hungS = phu.filter(function (s) { return catS.indexOf(s) < 0; });
      h += '<div class="tv-cell lv-' + ch.level + (c.zhi === ls.menh ? ' is-menh' : '') + '" style="grid-row:' + p[0] + ';grid-column:' + p[1] + '">';
      h += '<div class="tv-head"><span>' + c.can + ' ' + c.chi + '</span><b>' + c.ten.toUpperCase() + (c.than ? ' <i class="than">THÂN</i>' : '') + '</b><span>' + c.daiHan + '</span></div>';
      h += '<div class="tv-chinh">' + (chinh.length ? chinh.map(function (s) { return '<span class="' + SAO_HANH_CLASS[TuVi.SAO_HANH[s.ten]] + '">' + s.ten + (s.dac ? ' <small>(' + s.dac + ')</small>' : '') + '</span>'; }).join('') : '<span class="muted">Vô chính diệu</span>') + '</div>';
      h += '<div class="tv-phu"><div>' + catS.map(function (s) { return '<span class="good">' + s.ten + (s.dac ? '<small>(' + s.dac + ')</small>' : '') + '</span>'; }).join('') + '</div><div>' + hungS.map(function (s) { return '<span class="' + (/^(Kình Dương|Đà La|Địa Không|Địa Kiếp|Hỏa Tinh|Linh Tinh|Hóa Kỵ)$/.test(s.ten) ? 'bad' : '') + '">' + s.ten + (s.dac ? '<small>(' + s.dac + ')</small>' : '') + '</span>'; }).join('') + '</div></div>';
      h += '<div class="tv-foot"><span>' + (ts ? ts.ten : '') + '</span>' + (c.tuan ? '<em class="tt-badge">Tuần</em>' : '') + (c.triet ? '<em class="tt-badge">Triệt</em>' : '') + '<span>' + c.tieuHanChi + '</span></div></div>';
    });
    var inp = r.input;
    h += '<div class="tv-center"><h3>' + esc(current.data.name || 'Lá số Tử Vi') + '</h3><ul>';
    h += '<li><b>Âm lịch:</b> ' + ti.lunarDay + '/' + ti.lunarMonth + (ti.leap ? ' (nhuận)' : '') + '/' + ti.lunarYear + ' – ' + ls.namCan + ' ' + ls.namChi + '</li>';
    h += '<li><b>Giờ:</b> ' + ls.gioChi + ' · <b>Giới tính:</b> ' + (ls.duongNam ? 'Dương ' : 'Âm ') + (ls.male ? 'Nam' : 'Nữ') + '</li>';
    h += '<li><b>Bản mệnh:</b> ' + ls.banMenhTen + '</li><li><b>Cục:</b> ' + ls.cucTen + '</li>';
    h += '<li><b>Mệnh chủ:</b> ' + ls.menhChu + (ls.menhChuCung !== ls.menhChu ? ' <span class="muted">(theo chi năm; theo cung Mệnh: ' + ls.menhChuCung + ')</span>' : '') + ' · <b>Thân chủ:</b> ' + ls.thanChu + '</li>';
    h += '<li><b>Âm dương:</b> ' + (ls.amDuongThuan ? 'thuận lý' : 'nghịch lý') + '</li></ul>';
    h += '<p class="muted sm">(M) Miếu · (V) Vượng · (Đ) Đắc · (B) Bình · (H) Hãm. Số góc phải: tuổi khởi đại hạn; góc dưới phải: tiểu hạn.</p></div>';
    h += '</div><p class="muted sm">An sao theo trường phái Việt Nam (Thiên Lương). Tháng nhuận: từ ngày 16 tính sang tháng sau.</p></div>';

    h += '<div class="card luan"><h2>Luận giải Tử Vi</h2><p class="muted sm">Chế độ luận chặt (theo hướng Tử Vi Chân Thuyên / tuvi.vn "Tự học Tử Vi"): mỗi cung được đánh giá theo điều kiện cấu trúc – chính tinh đắc/hãm, bộ trợ lực đủ cặp, yếu tố phá cách, giáp cung, Tuần/Triệt (hạn chế liên hệ tam phương, không đảo chiều tự động) và bộ sao đặc thù – không cộng trừ điểm sao. Tứ Hóa tách 3 lớp: năm sinh, đại hạn, lưu niên. Nội dung là xu hướng theo truyền thống, không phải kết luận chắc chắn.' + (window.TuViRulesCheDoChat ? ' Bộ luật: ' + TuViRulesCheDoChat.sau + ' luật (đã loại ' + TuViRulesCheDoChat.loaiDaoChieu + ' luật "Tuần/Triệt đảo chiều", ' + TuViRulesCheDoChat.loaiChungChung + ' luật đếm sao chung chung; siết điều kiện ' + TuViRulesCheDoChat.siet + ' luật).' : '') + '</p>';
    h += '<nav class="toc">' + L.sections.map(function (s) { return '<a href="#' + s.id + '">' + esc(s.title) + '</a>'; }).join('') + '</nav>';
    L.sections.forEach(function (s, i) {
      h += '<details class="luan-sec" id="' + s.id + '"' + (i < 3 || s.id === 'tv-tonghop' ? ' open' : '') + '><summary>' + esc(s.title) + '</summary><div class="luan-body">';
      h += yChinh(s);
      s.paras.forEach(function (p) { if (p) h += doan(p); });
      if (s.bang) h += '<div class="table-wrap"><table class="bang"><thead><tr>' + s.bang.head.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr></thead><tbody>' +
        s.bang.rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
      if (s.vanList) h += '<ul class="van-list">' + s.vanList.map(function (v) { return '<li' + (v.current ? ' class="cur"' : '') + '>' + v.html + '</li>'; }).join('') + '</ul>';
      h += '</div></details>';
    });
    return h + '</div>';
  }

  function relList(list) {
    if (!list.length) return '<p class="muted">Không có quan hệ đáng chú ý.</p>';
    var names = { hop: 'Hợp', xung: 'Xung', hinh: 'Hình', hai: 'Hại/Phá' };
    return '<ul class="rel">' + list.map(function (x) {
      return '<li><span class="tag ' + x.type + '">' + names[x.type] + '</span> ' + x.text + ' <span class="muted sm">· ' + x.where + '</span></li>';
    }).join('') + '</ul>';
  }
  function row(label, cells, cls) {
    return '<tr class="' + (cls || '') + '"><th>' + label + '</th>' + cells.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>';
  }
  function signed(n) { return (n >= 0 ? '+' : '') + n; }

  // ---------- Thư viện ----------
  function loadLib() { try { return JSON.parse(localStorage.getItem(STORE_KEY)) || []; } catch (e) { return []; } }
  function storeLib(list) { localStorage.setItem(STORE_KEY, JSON.stringify(list)); renderLib(); }
  function saveCurrent() {
    if (!current) return;
    var list = loadLib();
    var p = current.result.pillars.map(function (x) { return x.name; }).join(' · ');
    list.unshift({ id: Date.now().toString(36), savedAt: new Date().toISOString(), summary: p, data: current.data });
    storeLib(list);
    $('#btnSave').textContent = 'Đã lưu ✓';
  }
  function renderLib() {
    var list = loadLib(), ul = $('#libList');
    $('#libCount').textContent = list.length;
    if (!list.length) { ul.innerHTML = '<li class="muted">Chưa có lá số nào.</li>'; return; }
    ul.innerHTML = list.map(function (it) {
      var d = it.data;
      return '<li><button class="open" data-id="' + it.id + '"><b>' + esc(d.name || 'Không tên') + '</b><span class="sm muted">' +
        pad(d.d) + '/' + pad(d.m) + '/' + d.y + (d.calendar === 'am' ? ' (ÂL)' : '') + (d.unknownHour ? '' : ' ' + pad(d.h) + ':' + pad(d.mi)) +
        ' · ' + (d.gender === 'nu' ? 'Khôn tạo' : 'Càn tạo') + '</span><span class="sm">' + esc(it.summary) + '</span></button>' +
        '<button class="del" title="Xóa" data-id="' + it.id + '">✕</button></li>';
    }).join('');
    ul.querySelectorAll('.open').forEach(function (b) {
      b.addEventListener('click', function () {
        var it = loadLib().find(function (x) { return x.id === b.dataset.id; });
        if (it) { writeForm(it.data); run(it.data, true); }
      });
    });
    ul.querySelectorAll('.del').forEach(function (b) {
      b.addEventListener('click', function () {
        if (confirm('Xóa lá số này?')) storeLib(loadLib().filter(function (x) { return x.id !== b.dataset.id; }));
      });
    });
  }
  $('#btnExport').addEventListener('click', function () {
    var blob = new Blob([JSON.stringify(loadLib(), null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'la-so-bat-tu.json'; a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });
  $('#fileImport').addEventListener('change', function (ev) {
    var file = ev.target.files[0];
    if (!file) return;
    file.text().then(function (txt) {
      var incoming = JSON.parse(txt);
      if (!Array.isArray(incoming)) throw new Error('Tệp không đúng định dạng.');
      var list = loadLib(), ids = {};
      list.forEach(function (x) { ids[x.id] = 1; });
      incoming.forEach(function (x) { if (x && x.id && x.data && !ids[x.id]) list.push(x); });
      storeLib(list);
    }).catch(function (e) { alert('Không nhập được: ' + e.message); });
    ev.target.value = '';
  });

  window.addEventListener('beforeprint', function () { document.querySelectorAll('.luan-sec').forEach(function (d) { d.open = true; }); });
  syncPlace(); syncCalendar(); syncHour(); renderLib();
})();
