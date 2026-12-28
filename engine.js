/* Bát Tự engine — tính toán độc lập. Dùng lunar-javascript (MIT) chỉ để lấy thời điểm tiết khí. */
(function (global) {
  'use strict';

  var CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
  var CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  var HANH = ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy'];
  var CAN_HANH = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4];
  var CHI_HANH = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];
  var CHI_CONGIAP = ['Chuột', 'Trâu', 'Hổ', 'Mèo', 'Rồng', 'Rắn', 'Ngựa', 'Dê', 'Khỉ', 'Gà', 'Chó', 'Lợn'];
  // Tàng can: [bản khí, trung khí, dư khí]
  var TANG_CAN = [[9], [5, 9, 7], [0, 2, 4], [1], [4, 1, 9], [2, 6, 4], [3, 5], [5, 3, 1], [6, 8, 4], [7], [4, 7, 3], [8, 0]];
  var TANG_W = [1, 0.5, 0.3];
  var THAP_THAN = [['Tỷ Kiên', 'Kiếp Tài'], ['Thực Thần', 'Thương Quan'], ['Thiên Tài', 'Chính Tài'], ['Thất Sát', 'Chính Quan'], ['Thiên Ấn', 'Chính Ấn']];
  var THAP_THAN_SHORT = { 'Tỷ Kiên': 'Tỷ', 'Kiếp Tài': 'Kiếp', 'Thực Thần': 'Thực', 'Thương Quan': 'Thương', 'Thiên Tài': 'T.Tài', 'Chính Tài': 'C.Tài', 'Thất Sát': 'Sát', 'Chính Quan': 'Quan', 'Thiên Ấn': 'Kiêu', 'Chính Ấn': 'Ấn' };
  var TRUONG_SINH = ['Trường Sinh', 'Mộc Dục', 'Quan Đới', 'Lâm Quan', 'Đế Vượng', 'Suy', 'Bệnh', 'Tử', 'Mộ', 'Tuyệt', 'Thai', 'Dưỡng'];
  var TS_START = [11, 6, 2, 9, 2, 9, 5, 0, 8, 3];
  var NAP_AM = ['Hải Trung Kim', 'Lô Trung Hỏa', 'Đại Lâm Mộc', 'Lộ Bàng Thổ', 'Kiếm Phong Kim', 'Sơn Đầu Hỏa',
    'Giản Hạ Thủy', 'Thành Đầu Thổ', 'Bạch Lạp Kim', 'Dương Liễu Mộc', 'Tuyền Trung Thủy', 'Ốc Thượng Thổ',
    'Tích Lịch Hỏa', 'Tùng Bách Mộc', 'Trường Lưu Thủy', 'Sa Trung Kim', 'Sơn Hạ Hỏa', 'Bình Địa Mộc',
    'Bích Thượng Thổ', 'Kim Bạch Kim', 'Phú Đăng Hỏa', 'Thiên Hà Thủy', 'Đại Dịch Thổ', 'Thoa Xuyến Kim',
    'Tang Đố Mộc', 'Đại Khê Thủy', 'Sa Trung Thổ', 'Thiên Thượng Hỏa', 'Thạch Lựu Mộc', 'Đại Hải Thủy'];
  // Tiết (Tiết lệnh) mở đầu tháng theo địa chi tháng
  var TIET_THANG = ['Đại Tuyết', 'Tiểu Hàn', 'Lập Xuân', 'Kinh Trập', 'Thanh Minh', 'Lập Hạ', 'Mang Chủng', 'Tiểu Thử', 'Lập Thu', 'Bạch Lộ', 'Hàn Lộ', 'Lập Đông'];
  var PILLAR_NAMES = ['Năm', 'Tháng', 'Ngày', 'Giờ'];

  function mod(a, n) { return ((a % n) + n) % n; }
  function gzIndex(g, z) { return mod(6 * g - 5 * z, 60); }
  function gzName(i) { return CAN[i % 10] + ' ' + CHI[i % 12]; }
  function napAm(i) { return NAP_AM[Math.floor(i / 2)]; }
  function khongVong(i) { var z0 = mod(i - (i % 10), 12); return [mod(z0 + 10, 12), mod(z0 + 11, 12)]; }

  function thapThan(dm, g) {
    var rel = mod(CAN_HANH[g] - CAN_HANH[dm], 5);
    return THAP_THAN[rel][(dm % 2 === g % 2) ? 0 : 1];
  }
  function truongSinh(dm, z) {
    var start = TS_START[dm];
    var step = dm % 2 === 0 ? mod(z - start, 12) : mod(start - z, 12);
    return TRUONG_SINH[step];
  }

  // ---- Thời gian ----
  var MIN = 60000, DAY = 86400000;
  function clockMs(y, m, d, h, mi) { return Date.UTC(y, m - 1, d, h, mi); }
  function fields(ms) {
    var t = new Date(ms);
    return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), h: t.getUTCHours(), mi: t.getUTCMinutes(), s: t.getUTCSeconds() };
  }
  function dayOfYear(ms) { var f = fields(ms); return Math.floor((ms - Date.UTC(f.y, 0, 1)) / DAY) + 1; }
  // Phương trình thời gian (phút), xấp xỉ sai số < 1 phút
  function equationOfTime(ms) {
    // NOAA (Spencer) – sai số < ~0,5 phút
    var f = fields(ms);
    var g = 2 * Math.PI / 365 * (dayOfYear(ms) - 1 + (f.h - 12) / 24);
    return 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  }

  function solarFromMs(ms) { var f = fields(ms); return Solar.fromYmdHms(f.y, f.m, f.d, f.h, f.mi, f.s); }
  function msFromSolar(s) { return Date.UTC(s.getYear(), s.getMonth() - 1, s.getDay(), s.getHour(), s.getMinute(), s.getSecond()); }

  function pillar(g, z, dm, role) {
    var i = gzIndex(g, z);
    return {
      role: role, gan: g, zhi: z, idx: i,
      canName: CAN[g], chiName: CHI[z], name: gzName(i),
      canHanh: CAN_HANH[g], chiHanh: CHI_HANH[z],
      thapThanCan: role === 'Ngày' ? 'Nhật Chủ' : thapThan(dm, g),
      tangCan: TANG_CAN[z].map(function (h) { return { gan: h, name: CAN[h], hanh: CAN_HANH[h], thapThan: thapThan(dm, h) }; }),
      truongSinh: truongSinh(dm, z),
      tuTo: truongSinh(g, z),
      napAm: napAm(i),
      khongVong: khongVong(i)
    };
  }

  // ---- Thần sát ----
  var QUY_NHAN = [[1, 7], [0, 8], [11, 9], [11, 9], [1, 7], [0, 8], [1, 7], [6, 2], [3, 5], [3, 5]];
  var VAN_XUONG = [5, 6, 8, 9, 8, 9, 11, 0, 2, 3];
  var LOC = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
  var DUONG_NHAN = [3, null, 6, null, 6, null, 9, null, 0, null];
  var DAO_HOA = [9, 6, 3, 0], DICH_MA = [2, 11, 8, 5], HOA_CAI = [4, 1, 10, 7];

  function thanSat(pillars) {
    var dm = pillars[2].gan, yg = pillars[0].gan;
    var refZhi = [pillars[0].zhi, pillars[2].zhi];
    return pillars.map(function (p) {
      var out = [];
      if (QUY_NHAN[dm].indexOf(p.zhi) >= 0 || QUY_NHAN[yg].indexOf(p.zhi) >= 0) out.push('Thiên Ất Quý Nhân');
      if (VAN_XUONG[dm] === p.zhi) out.push('Văn Xương');
      if (LOC[dm] === p.zhi) out.push('Lộc Thần');
      if (DUONG_NHAN[dm] === p.zhi) out.push('Dương Nhận');
      refZhi.forEach(function (rz, k) {
        if (p === pillars[k === 0 ? 0 : 2]) return;
        var g = rz % 4;
        if (DAO_HOA[g] === p.zhi && out.indexOf('Đào Hoa') < 0) out.push('Đào Hoa');
        if (DICH_MA[g] === p.zhi && out.indexOf('Dịch Mã') < 0) out.push('Dịch Mã');
        if (HOA_CAI[g] === p.zhi && out.indexOf('Hoa Cái') < 0) out.push('Hoa Cái');
      });
      var kv = pillars[2].khongVong;
      if (p.role !== 'Ngày' && kv.indexOf(p.zhi) >= 0) out.push('Không Vong');
      return out;
    });
  }

  // ---- Hợp xung hình hại ----
  var CAN_HOP_HANH = ['Thổ', 'Kim', 'Thủy', 'Mộc', 'Hỏa'];
  var LUC_HOP_HANH = { '0-1': 'Thổ', '2-11': 'Mộc', '3-10': 'Hỏa', '4-9': 'Kim', '5-8': 'Thủy', '6-7': 'Hỏa' };
  var TAM_HOP = [{ z: [8, 0, 4], h: 'Thủy' }, { z: [11, 3, 7], h: 'Mộc' }, { z: [2, 6, 10], h: 'Hỏa' }, { z: [5, 9, 1], h: 'Kim' }];
  var TAM_HOI = [{ z: [2, 3, 4], h: 'Mộc' }, { z: [5, 6, 7], h: 'Hỏa' }, { z: [8, 9, 10], h: 'Kim' }, { z: [11, 0, 1], h: 'Thủy' }];
  var PHA = ['0-9', '1-4', '2-11', '3-6', '5-8', '7-10'];

  function quanHe(items) {
    // items: [{label, gan, zhi}]
    var res = [];
    function lbl(a, b) { return items[a].label + ' – ' + items[b].label; }
    for (var a = 0; a < items.length; a++) {
      for (var b = a + 1; b < items.length; b++) {
        var g1 = items[a].gan, g2 = items[b].gan, z1 = items[a].zhi, z2 = items[b].zhi;
        if (g1 != null && g2 != null) {
          if (mod(g1 - g2, 10) === 5) res.push({ type: 'hop', text: CAN[g1] + ' hợp ' + CAN[g2] + ' (hóa ' + CAN_HOP_HANH[Math.min(g1, g2) % 5] + ')', where: lbl(a, b) });
          var lo = Math.min(g1, g2), hi = Math.max(g1, g2);
          if (hi - lo === 6 && lo <= 3) res.push({ type: 'xung', text: CAN[g1] + ' xung ' + CAN[g2], where: lbl(a, b) });
        }
        if (z1 == null || z2 == null) continue;
        var key = Math.min(z1, z2) + '-' + Math.max(z1, z2);
        if (mod(z1 + z2, 12) === 1) res.push({ type: 'hop', text: CHI[z1] + ' – ' + CHI[z2] + ' lục hợp (' + LUC_HOP_HANH[key] + ')', where: lbl(a, b) });
        if (mod(z1 - z2, 12) === 6) res.push({ type: 'xung', text: CHI[z1] + ' – ' + CHI[z2] + ' lục xung', where: lbl(a, b) });
        if (mod(z1 + z2, 12) === 7) res.push({ type: 'hai', text: CHI[z1] + ' – ' + CHI[z2] + ' lục hại', where: lbl(a, b) });
        if (PHA.indexOf(key) >= 0) res.push({ type: 'hai', text: CHI[z1] + ' – ' + CHI[z2] + ' tương phá', where: lbl(a, b) });
        if (z1 === z2 && [4, 6, 9, 11].indexOf(z1) >= 0) res.push({ type: 'hinh', text: CHI[z1] + ' tự hình', where: lbl(a, b) });
        if (key === '0-3') res.push({ type: 'hinh', text: 'Tý – Mão hình (vô lễ)', where: lbl(a, b) });
        if (['2-5', '5-8', '2-8'].indexOf(key) >= 0) res.push({ type: 'hinh', text: CHI[z1] + ' – ' + CHI[z2] + ' hình (vô ân)', where: lbl(a, b) });
        if (['1-10', '7-10', '1-7'].indexOf(key) >= 0) res.push({ type: 'hinh', text: CHI[z1] + ' – ' + CHI[z2] + ' hình (trì thế)', where: lbl(a, b) });
        TAM_HOP.forEach(function (t) {
          if (z1 !== z2 && t.z.indexOf(z1) >= 0 && t.z.indexOf(z2) >= 0 && (z1 === t.z[1] || z2 === t.z[1])) {
            res.push({ type: 'hop', text: CHI[z1] + ' – ' + CHI[z2] + ' bán hợp ' + t.h + ' cục', where: lbl(a, b) });
          }
        });
      }
    }
    var zs = items.map(function (it) { return it.zhi; });
    TAM_HOP.forEach(function (t) {
      if (t.z.every(function (z) { return zs.indexOf(z) >= 0; })) res.push({ type: 'hop', text: 'Tam hợp ' + t.z.map(function (z) { return CHI[z]; }).join(' – ') + ' (' + t.h + ' cục)', where: 'Toàn cục' });
    });
    TAM_HOI.forEach(function (t) {
      if (t.z.every(function (z) { return zs.indexOf(z) >= 0; })) res.push({ type: 'hop', text: 'Tam hội ' + t.z.map(function (z) { return CHI[z]; }).join(' – ') + ' (' + t.h + ' phương)', where: 'Toàn cục' });
    });
    return res;
  }

  // ---- Ngũ hành & vượng suy ----
  function nguHanh(pillars) {
    var score = [0, 0, 0, 0, 0], count = [0, 0, 0, 0, 0];
    pillars.forEach(function (p, k) {
      var mw = k === 1 ? 2 : 1;
      score[p.canHanh] += 1; count[p.canHanh]++;
      count[p.chiHanh]++;
      TANG_CAN[p.zhi].forEach(function (h, j) { score[CAN_HANH[h]] += TANG_W[j] * mw; });
    });
    var total = score.reduce(function (a, b) { return a + b; }, 0);
    var dmH = pillars[2].canHanh;
    var anH = mod(dmH - 1, 5);
    var support = score[dmH] + score[anH];
    var pct = support / total * 100;
    var monthTs = TRUONG_SINH.indexOf(pillars[2].truongSinh);
    var dacLenh = CHI_HANH[pillars[1].zhi] === dmH || CHI_HANH[pillars[1].zhi] === anH;
    var level, dung;
    if (pct >= 55) level = 'Thân vượng';
    else if (pct >= 45) level = 'Trung hòa';
    else level = 'Thân nhược';
    if (pct >= 50) dung = [mod(dmH + 1, 5), mod(dmH + 2, 5), mod(dmH + 3, 5)];
    else dung = [anH, dmH];
    var ky = [0, 1, 2, 3, 4].filter(function (h) { return dung.indexOf(h) < 0; });
    return {
      score: score.map(function (s) { return Math.round(s * 100) / 100; }),
      percent: score.map(function (s) { return Math.round(s / total * 1000) / 10; }),
      count: count, supportPct: Math.round(pct * 10) / 10, level: level, dacLenh: dacLenh,
      dmHanh: dmH, dungThan: dung, kyThan: ky, monthStage: TRUONG_SINH[monthTs]
    };
  }

  // ---- Tính lá số ----
  /*
   input: { y, m, d, h, mi, unknownHour, gender: 'nam'|'nu', tz: 7, lon: 105.85,
            trueSolar: true, ziSwitch23: true }
  */
  function compute(input) {
    var tz = input.tz == null ? 7 : +input.tz;
    var hasHour = !input.unknownHour;
    var h = hasHour ? input.h : 12, mi = hasHour ? input.mi : 0;
    var localMs = clockMs(input.y, input.m, input.d, h, mi);
    var utcMs = localMs - tz * 60 * MIN;
    var beijingMs = utcMs + 8 * 60 * MIN;

    var lonCorr = 0, eot = 0;
    if (hasHour && input.trueSolar && input.lon != null && !isNaN(input.lon)) {
      lonCorr = (input.lon - 15 * tz) * 4;
      eot = equationOfTime(localMs);
    }
    var solarMs = localMs + Math.round((lonCorr + eot) * MIN);

    // Năm & tháng: theo thời điểm tuyệt đối so với tiết khí (lunar-javascript tính theo giờ Bắc Kinh)
    var bjLunar = solarFromMs(beijingMs).getLunar();
    var yg = bjLunar.getYearGanIndexExact(), yz = bjLunar.getYearZhiIndexExact();
    var mg = bjLunar.getMonthGanIndexExact(), mz = bjLunar.getMonthZhiIndexExact();

    // Ngày & giờ: theo giờ địa phương (giờ Mặt Trời thực nếu bật)
    var sf = fields(solarMs);
    var dayNum = Math.floor(Date.UTC(sf.y, sf.m - 1, sf.d) / DAY);
    var lateZi = hasHour && sf.h === 23;
    var dayIdx = mod(dayNum + 17 + (lateZi && input.ziSwitch23 ? 1 : 0), 60);
    var dg = dayIdx % 10, dz = dayIdx % 12;

    var pillars = [pillar(yg, yz, dg, 'Năm'), pillar(mg, mz, dg, 'Tháng'), pillar(dg, dz, dg, 'Ngày')];
    if (hasHour) {
      var hz = Math.floor((sf.h + 1) / 2) % 12;
      var baseDayGan = lateZi ? mod(dayNum + 18, 60) % 10 : dg;
      var hg = mod((baseDayGan % 5) * 2 + hz, 10);
      pillars.push(pillar(hg, hz, dg, 'Giờ'));
    }
    var ts = thanSat(pillars);
    pillars.forEach(function (p, i) { p.thanSat = ts[i]; });

    // Đại vận
    var male = input.gender !== 'nu';
    var forward = (yg % 2 === 0) === male;
    var prevJie = msFromSolar(bjLunar.getPrevJie(false).getSolar());
    var nextJie = msFromSolar(bjLunar.getNextJie(false).getSolar());
    var diffMin = Math.max(0, Math.round((forward ? nextJie - beijingMs : beijingMs - prevJie) / MIN));
    var sy = Math.floor(diffMin / 4320), rem = diffMin - sy * 4320;
    var sm = Math.floor(rem / 360); rem -= sm * 360;
    var sd = Math.floor(rem / 12);
    var startDate = new Date(Date.UTC(input.y + sy, input.m - 1 + sm, input.d + sd));
    var startYear = startDate.getUTCFullYear();
    var monthIdx = gzIndex(mg, mz);
    var daiVan = [];
    for (var k = 1; k <= 10; k++) {
      var idx = mod(monthIdx + (forward ? k : -k), 60);
      var g = idx % 10, z = idx % 12;
      var fromYear = startYear + (k - 1) * 10;
      var luuNien = [];
      for (var yy = fromYear; yy < fromYear + 10; yy++) {
        var li = mod(yy - 4, 60);
        luuNien.push({ year: yy, age: yy - input.y + 1, idx: li, name: gzName(li), gan: li % 10, zhi: li % 12, thapThan: thapThan(dg, li % 10), thapThanChi: thapThan(dg, TANG_CAN[li % 12][0]) });
      }
      daiVan.push({
        idx: idx, name: gzName(idx), gan: g, zhi: z, fromYear: fromYear, toYear: fromYear + 9,
        fromAge: fromYear - input.y + 1, thapThan: thapThan(dg, g), thapThanChi: thapThan(dg, TANG_CAN[z][0]),
        truongSinh: truongSinh(dg, z), napAm: napAm(idx), luuNien: luuNien
      });
    }

    var rel = quanHe(pillars.map(function (p) { return { label: 'Trụ ' + p.role, gan: p.gan, zhi: p.zhi }; }));

    return {
      input: input,
      pillars: pillars,
      dayMaster: { gan: dg, name: CAN[dg], hanh: CAN_HANH[dg], amDuong: dg % 2 === 0 ? 'Dương' : 'Âm' },
      time: {
        local: fields(localMs), solar: hasHour ? fields(solarMs) : null,
        lonCorrMin: Math.round(lonCorr * 10) / 10, eotMin: Math.round(eot * 10) / 10, lateZi: lateZi,
        tietHienTai: { name: TIET_THANG[mz], at: fields(prevJie - 8 * 60 * MIN + tz * 60 * MIN) },
        tietKe: { name: TIET_THANG[(mz + 1) % 12], at: fields(nextJie - 8 * 60 * MIN + tz * 60 * MIN) }
      },
      conGiap: CHI_CONGIAP[yz],
      nguHanh: nguHanh(pillars),
      quanHe: rel,
      daiVan: { forward: forward, startAge: { y: sy, m: sm, d: sd }, startDate: fields(startDate.getTime()), list: daiVan },
      thaiNguyen: gzName(gzIndex(mod(mg + 1, 10), mod(mz + 3, 12))),
      menhCung: menhCung(yg, mz, hasHour ? pillars[3].zhi : null)
    };
  }

  // Mệnh cung (Tử Bình): n = 14 - (số tháng + số giờ), cả hai đếm Dần=1; kết quả đếm từ Dần=1
  function menhCung(yg, mz, hz) {
    if (hz == null) return null;
    var mNum = mod(mz - 2, 12) + 1;
    var hNum = mod(hz - 2, 12) + 1;
    var n = mod(14 - mNum - hNum, 12); if (n === 0) n = 12;
    var z = mod(n + 1, 12);
    var g = mod((yg % 5) * 2 + 2 + mod(z - 2, 12), 10);
    return gzName(gzIndex(g, z));
  }

  function quanHeVoiVan(result, dv, ln) {
    var items = result.pillars.map(function (p) { return { label: 'Trụ ' + p.role, gan: p.gan, zhi: p.zhi }; });
    var extra = [];
    if (dv) extra.push({ label: 'Đại vận', gan: dv.gan, zhi: dv.zhi });
    if (ln) extra.push({ label: 'Lưu niên', gan: ln.gan, zhi: ln.zhi });
    var all = quanHe(items.concat(extra));
    return all.filter(function (r) { return /Đại vận|Lưu niên/.test(r.where); });
  }

  global.BaziEngine = {
    CAN: CAN, CHI: CHI, HANH: HANH, CAN_HANH: CAN_HANH, CHI_HANH: CHI_HANH, THAP_THAN_SHORT: THAP_THAN_SHORT,
    compute: compute, gzName: gzName, gzIndex: gzIndex, thapThan: thapThan, quanHe: quanHe, quanHeVoiVan: quanHeVoiVan, napAm: napAm
  };
})(this);
