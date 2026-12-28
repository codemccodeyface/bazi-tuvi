/* Quy tắc đặc biệt Bát Tự: ngoại cách, thần sát mở rộng, cạnh báo tương tác.
   Nguồn chính: Tam Mệnh Thông Hội (三命通會, quyển 3, 5, 6 – zh.wikisource.org), Tử Bình Chân Thuyên, Uyên Hải Tử Bình.
   Ngưỡng định lượng cho Tòng/Chuyên vượng là quy ước cài đặt (sách cổ không cho con số cố định). */
(function (global) {
  'use strict';
  var E = global.BaziEngine;
  var CAN = E.CAN, CHI = E.CHI, HANH = E.HANH, CAN_HANH = E.CAN_HANH, CHI_HANH = E.CHI_HANH;
  var SRC3 = 'https://zh.wikisource.org/wiki/三命通會/卷三', SRC6 = 'https://zh.wikisource.org/wiki/三命通會/卷六';
  function mod(a, n) { return ((a % n) + n) % n; }
  function gz(g, z) { return CAN[g] + ' ' + CHI[z]; }
  function inList(name, arr) { return arr.indexOf(name) >= 0; }

  var THAP_AC = ['Giáp Thìn', 'Ất Tỵ', 'Nhâm Thân', 'Bính Thân', 'Đinh Hợi', 'Canh Thìn', 'Mậu Tuất', 'Quý Hợi', 'Tân Tỵ', 'Ất Sửu'];
  var AM_DUONG_SAI = ['Bính Tý', 'Đinh Sửu', 'Mậu Dần', 'Tân Mão', 'Nhâm Thìn', 'Quý Tỵ', 'Bính Ngọ', 'Đinh Mùi', 'Mậu Thân', 'Tân Dậu', 'Nhâm Tuất', 'Quý Hợi'];
  var CO_LOAN = ['Ất Tỵ', 'Đinh Tỵ', 'Tân Hợi', 'Mậu Thân', 'Giáp Dần', 'Nhâm Tý', 'Bính Ngọ', 'Mậu Ngọ'];
  var KHOI_CUONG = ['Canh Thìn', 'Canh Tuất', 'Nhâm Thìn', 'Mậu Tuất'];
  var NHAT_DUC = ['Giáp Dần', 'Bính Thìn', 'Mậu Thìn', 'Canh Thìn', 'Nhâm Tuất'];
  var NHAT_QUY = ['Đinh Dậu', 'Đinh Hợi', 'Quý Tỵ', 'Quý Mão'];
  var HONG_DIEM = [6, 8, 2, 7, 4, 4, 10, 9, 0, 8]; // Giáp-Ngọ Ất-Thân Bính-Dần Đinh-Mùi Mậu-Thìn Kỷ-Thìn Canh-Tuất Tân-Dậu Nhâm-Tý Quý-Thân
  var LUU_HA = [9, 10, 7, 8, 5, 6, 4, 3, 11, 2];
  var LOC = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
  var THAI_CUC = [[0, 6], [0, 6], [3, 9], [3, 9], [4, 10, 1, 7], [4, 10, 1, 7], [2, 11], [2, 11], [5, 8], [5, 8]];
  // Thiên Đức theo chi tháng: {g: can} hoặc {z: chi}
  var THIEN_DUC = { 2: { g: 3 }, 3: { z: 8 }, 4: { g: 8 }, 5: { g: 7 }, 6: { z: 11 }, 7: { g: 0 }, 8: { g: 9 }, 9: { z: 2 }, 10: { g: 2 }, 11: { g: 1 }, 0: { z: 5 }, 1: { g: 6 } };
  var NGUYET_DUC = [8, 6, 2, 0, 8, 6, 2, 0, 8, 6, 2, 0]; // theo chi tháng: Thân Tý Thìn→Nhâm, Tỵ Dậu Sửu→Canh, Dần Ngọ Tuất→Bính, Hợi Mão Mùi→Giáp
  var TAM_HOP_NHOM = function (z) { return z % 4; }; // 0: Thân Tý Thìn, 1: Tỵ Dậu Sửu, 2: Dần Ngọ Tuất, 3: Hợi Mão Mùi
  var KIEP_SAT = [5, 2, 11, 8], VONG_THAN = [11, 8, 5, 2], TAI_SAT = [6, 3, 0, 9];
  var CHUYEN_VUONG = [
    { ten: 'Khúc Trực cách (Mộc thành thế)', hanh: 0, tamHop: [11, 3, 7], phuong: [2, 3, 4], khac: 3 },
    { ten: 'Viêm Thượng cách (Hỏa bốc cao)', hanh: 1, tamHop: [2, 6, 10], phuong: [5, 6, 7], khac: 4 },
    { ten: 'Giá Sắc cách (Thổ – mùa màng)', hanh: 2, tamHop: null, phuong: null, khac: 0 },
    { ten: 'Tòng Cách – Kim (Kim theo thế)', hanh: 3, tamHop: [5, 9, 1], phuong: [8, 9, 10], khac: 1 },
    { ten: 'Nhuận Hạ cách (Thủy thấm xuống)', hanh: 4, tamHop: [8, 0, 4], phuong: [11, 0, 1], khac: 2 }
  ];

  function check(r) {
    var P = r.pillars, dm = r.dayMaster.gan, dmH = CAN_HANH[dm], nh = r.nguHanh;
    var day = P[2], month = P[1], hour = P[3] || null;
    var dayName = gz(day.gan, day.zhi);
    var zs = P.map(function (p) { return p.zhi; }), gs = P.map(function (p) { return p.gan; });
    var stemsOther = P.filter(function (p) { return p.role !== 'Ngày'; }).map(function (p) { return p.gan; });
    var cach = [], ts = [], cb = [];
    function add(list, ten, loai, y, nguon, tranhCai) { list.push({ ten: ten, loai: loai, y: y, nguon: nguon || '', tranhCai: tranhCai || '' }); }
    function countZhi(z) { return zs.filter(function (x) { return x === z; }).length; }
    function hasZhi(z) { return zs.indexOf(z) >= 0; }
    function hasGanVisible(g) { return stemsOther.indexOf(g) >= 0; }
    function rootCount(h) { var c = 0; P.forEach(function (p) { p.tangCan.forEach(function (t, j) { if (t.hanh === h) c += [1, 0.5, 0.3][j]; }); }); return c; }
    var pct = nh.percent, sup = nh.supportPct;
    var rootSelf = rootCount(dmH), rootAn = rootCount(mod(dmH - 1, 5));

    // ---- Ngoại cách theo trụ ngày/giờ ----
    if (inList(dayName, KHOI_CUONG)) {
      add(cach, 'Khôi Cương (ngày cương mãnh) – ngày ' + dayName, 'honhop', 'Tính cách cứng rắn, thông minh, quyết đoán và có uy; hợp với vị trí nắm quyền, ngành pháp luật, quân đội. Mặt trái: cứng nhắc, dễ xung đột, hôn nhân nhiều va chạm (nhất là với nữ). Bất lợi khi trụ ngày bị xung (Thìn và Tuất xung nhau) hoặc gặp vận xung – khi đó dễ gặp tai họa, kiện tụng.' + (dayName === 'Mậu Tuất' ? ' Riêng ngày Mậu Tuất: sách ghi cần có Tài (tiền bạc) mới tốt.' : ' Đa số sách cho rằng Khôi Cương bất lợi khi Tài hoặc Quan lộ rõ trên thiên can.'), SRC6, 'Tam Mệnh Thông Hội ghi Mậu Tuất cần Tài, trái với quy tắc chung "Khôi Cương kỵ Tài"; nếu cách cục theo tháng đã rõ ràng thì ưu tiên luận theo cách thông thường.');
      if (zs.some(function (z) { return mod(z - day.zhi, 12) === 6; })) add(cb, 'Khôi Cương bị xung', 'xau', 'Trụ ngày Khôi Cương gặp địa chi xung ngay trong lá số gốc – theo sách là cách bị phá (mất tác dụng tốt): tính khí cực đoan, dễ gặp tai nạn, kiện tụng, đổ vỡ.', SRC6);
    }
    if (inList(dayName, NHAT_DUC)) add(cach, 'Nhật Đức (ngày có đức) – ngày ' + dayName, 'tot', 'Tâm tính nhân hậu, gặp nạn thường dễ được giải. Bất lợi khi: trụ ngày bị xung, gặp Khôi Cương, hoặc Tài và Quan lẫn lộn – khi đó phúc giảm mạnh.', SRC6);
    if (inList(dayName, NHAT_QUY)) add(cach, 'Nhật Quý (ngày quý nhân) – ngày ' + dayName, 'tot', 'Có quý nhân (người giúp đỡ) ngay tại trụ ngày: dung mạo và tư cách đoan chính, dễ được nâng đỡ. Bất lợi khi chi ngày bị hình, xung hoặc rơi vào Không Vong. Sách còn phân biệt người sinh ban ngày và ban đêm – ứng dụng chưa áp dụng.', SRC6, 'Phân biệt ngày/đêm theo giờ sinh chưa được cài đặt.');
    if (hour && (dm === 0 || dm === 5) && ['Ất Sửu', 'Kỷ Tỵ', 'Quý Dậu'].indexOf(gz(hour.gan, hour.zhi)) >= 0)
      add(cach, 'Kim Thần (giờ Kim thần)', 'honhop', 'Người ngày Giáp hoặc Kỷ sinh vào giờ Kim Thần: tính cách mạnh mẽ, quyết liệt, có tài lớn nhưng cần gặp vận Hỏa để kiềm chế Kim thì mới phát đạt; gặp vận Kim hoặc Thủy thì dễ gặp tai họa, tính khí nóng nảy, dữ dội.', SRC6);
    if (hour && dm === 7 && hour.gan === 4 && hour.zhi === 0) {
      var strict = countZhi(0) === 1 && !hasZhi(6) && !hasZhi(1) && !hasZhi(5) && gs.indexOf(2) < 0 && gs.indexOf(3) < 0;
      add(cach, 'Lục Âm Triều Dương (Tân gặp giờ Mậu Tý)' + (strict ? '' : ' – không thuần'), strict ? 'tot' : 'honhop', strict ? 'Ngày Tân sinh giờ Mậu Tý, chỉ có một chi Tý, không gặp Ngọ/Sửu/Bính/Đinh/Tỵ: đây là cách quý – thông minh, được trọng dụng.' : 'Có giờ Mậu Tý nhưng gặp yếu tố làm hỏng cách (Ngọ, Sửu, Bính, Đinh, Tỵ hoặc Tý xuất hiện nhiều lần) – cách không thành, chỉ luận như lá số bình thường.', SRC6);
    }
    if (hour && dm === 0 && hour.zhi === 11) {
      var pha = hasZhi(5);
      add(cach, 'Lục Giáp Xu Càn (Giáp gặp giờ Hợi)' + (pha ? ' – bị phá' : ''), pha ? 'xau' : 'honhop', pha ? 'Ngày Giáp sinh giờ Hợi nhưng có Tỵ xung Hợi – cách bị phá, mất tác dụng tốt.' : 'Ngày Giáp sinh giờ Hợi: theo sách cổ là cách quý, bất lợi khi gặp Tỵ xung. Các sách không thống nhất việc gặp Tài là tốt hay xấu.', SRC6, 'Các thuyết bất đồng về Tài.');
    }
    if (dayName === 'Nhâm Thìn' && (countZhi(4) >= 2 || hasZhi(2))) {
      var phaNK = hasGanVisible(3) || hasGanVisible(5) || hasZhi(6) || hasZhi(10);
      add(cach, 'Nhâm Kỵ Long Bối (Nhâm cưỡi lưng rồng)', phaNK ? 'honhop' : 'tot', 'Ngày Nhâm Thìn gặp nhiều chi Thìn hoặc có Dần: theo sách cổ là cách giàu sang.' + (phaNK ? ' Tuy nhiên lá số có Đinh/Kỷ/Ngọ/Tuất – sách coi là cách bị phá, hiệu lực giảm.' : ''), SRC6, 'Có dị bản; nếu cách Tài/Quan theo tháng đã rõ thì ưu tiên.');
    }
    if (gs.length === 4 && gs.every(function (g) { return g === gs[0]; })) add(cach, 'Thiên Nguyên Nhất Khí (bốn can giống nhau)', 'honhop', 'Bốn thiên can giống nhau: khí thuần một hành, tính cách dễ cực đoan theo hành của can đó; thành hay bại hoàn toàn phụ thuộc vào độ mạnh yếu – không mặc nhiên là tốt.', SRC6);
    if (zs.length === 4 && zs.every(function (z) { return z === zs[0]; })) add(cach, 'Địa Chi Nhất Khí (bốn chi giống nhau)', 'honhop', 'Bốn địa chi giống nhau: khí lệch hẳn về một phía; nếu là Thìn/Ngọ/Dậu/Hợi thì còn tự hình (tự gây tổn hại); sách cảnh báo không phải lúc nào cũng tốt.', SRC6);
    if (gs.length === 4) {
      var uniqG = gs.filter(function (g, i) { return gs.indexOf(g) === i; });
      if (uniqG.length === 2 && ((gs[0] === gs[2] && gs[1] === gs[3]) || (gs[0] === gs[1] && gs[2] === gs[3]))) add(cach, 'Lưỡng Can Bất Tạp (hai can không lẫn)', 'tot', 'Thiên can chỉ có hai chữ xen kẽ đều nhau: khí trong, chí hướng rõ ràng; hiệu lực còn tùy hai can sinh nhau hay khắc nhau.', SRC6);
    }

    // ---- Chuyên vượng / Tòng (quy ước cài đặt) ----
    var quanSatH = mod(dmH + 3, 5);
    var chuyen = null;
    CHUYEN_VUONG.forEach(function (c) {
      if (c.hanh !== dmH) return;
      var ok;
      if (c.tamHop) ok = (c.tamHop.every(hasZhi) || c.phuong.every(hasZhi)) && pct[c.hanh] >= 45;
      else ok = [1, 4, 7, 10].indexOf(month.zhi) >= 0 && zs.filter(function (z) { return CHI_HANH[z] === 2; }).length >= 3 && pct[2] >= 50;
      var khacManh = rootCount(c.khac) >= 1 || stemsOther.some(function (g) { return CAN_HANH[g] === c.khac; });
      if (ok) chuyen = c, add(cach, c.ten + (khacManh ? ' – có hành khắc chế (giả cách, không thuần)' : ''), khacManh ? 'honhop' : 'tot',
        'Nhật chủ (bản thân, hành ' + HANH[dmH] + ') chiếm thế áp đảo, các địa chi hợp lại thành cục cùng hành. ' + (khacManh ? 'Có hành khắc chế (' + HANH[c.khac] + ') có gốc ở địa chi hoặc lộ trên thiên can – cách không thuần, khi vào vận của hành khắc chế dễ thất bại lớn.' : 'Nên thuận theo thế mạnh: có lợi là hành của chính mình, hành Ấn (sinh cho mình) và Thực Thương (giúp tài năng bộc lộ); rất bất lợi khi vào vận ' + HANH[c.khac] + ' (hành khắc chế) – lúc đó dễ đổ vỡ đột ngột.'),
        SRC6, 'Sách chỉ định nghĩa theo cục chi; ngưỡng % là quy ước của ứng dụng.');
    });
    var tong = null;
    var grp = [dmH, mod(dmH + 1, 5), mod(dmH + 2, 5), mod(dmH + 3, 5), mod(dmH - 1, 5)];
    var gP = grp.map(function (h) { return pct[h]; });
    if (!chuyen && sup <= 20 && rootSelf < 0.5 && rootAn < 0.5) {
      var maxI = [1, 2, 3].reduce(function (a, b) { return gP[b] > gP[a] ? b : a; }, 1);
      var names = { 1: 'Tòng Nhi (theo Thực Thương)', 2: 'Tòng Tài (theo Tài)', 3: 'Tòng Sát (theo Thất Sát)' };
      var balanced = [1, 2, 3].filter(function (i) { return gP[i] >= 25; }).length >= 2;
      tong = balanced ? 'the' : maxI;
      add(cach, balanced ? 'Tòng Thế (theo thế chung)' : names[maxI], 'honhop',
        'Nhật chủ cực yếu và không có gốc (không có Tỷ Kiếp hay Ấn bám rễ ở địa chi) – phải bỏ mình mà đi theo thế mạnh. Có lợi khi thuận theo hành ' + (balanced ? 'Thực Thương – Tài – Quan' : HANH[grp[maxI]]) + '; RẤT BẤT LỢI khi vào vận Tỷ Kiếp và Ấn: lúc đó dễ phá sản, bệnh nặng, gặp tai họa vì "đi ngược thế".',
        SRC6, 'Sách cổ không đưa ra ngưỡng số; ứng dụng dùng mức lực hỗ trợ bản thân ≤ 20% và không có gốc. Nếu thực tế có gốc nhẹ thì là "giả tòng" – khi vận gặp gốc sẽ có biến động.');
    }
    if (!chuyen && !tong && sup >= 85 && rootCount(quanSatH) < 0.3) add(cach, 'Tòng Cường / Tòng Vượng (theo thế vượng)', 'honhop', 'Tỷ Kiếp và Ấn chiếm gần trọn lá số, không có Quan Sát kiềm chế: thuận theo thế mạnh là tốt; vận Tài hoặc Quan Sát mạnh dễ gây tai họa, kiện tụng, mất tiền lớn.', SRC6, 'Ngưỡng 85% là quy ước của ứng dụng.');

    // Hóa khí cách
    var HOA = ['Thổ', 'Kim', 'Thủy', 'Mộc', 'Hỏa'];
    [month, hour].forEach(function (p) {
      if (!p) return;
      if (mod(p.gan - dm, 10) !== 5) return;
      var hoaH = HANH.indexOf(HOA[Math.min(p.gan, dm) % 5]);
      var lenh = CHI_HANH[month.zhi] === hoaH || (hoaH === 2 && [1, 4, 7, 10].indexOf(month.zhi) >= 0);
      var tranh = stemsOther.filter(function (g) { return mod(g - dm, 10) === 5; }).length >= 2;
      var khacHoa = stemsOther.some(function (g) { return CAN_HANH[g] === mod(hoaH + 3, 5) && g !== p.gan; });
      var chan = lenh && !tranh && !khacHoa && rootSelf < 1;
      add(cach, 'Hợp hóa ' + CAN[dm] + '–' + CAN[p.gan] + ' (hóa ' + HANH[hoaH] + ')' + (chan ? ' – Hóa khí cách' : ' – hợp mà không hóa'), chan ? 'tot' : 'honhop',
        chan ? 'Nhật can (bản thân) hợp với can trụ ' + p.role.toLowerCase() + ', tháng sinh hỗ trợ hành hóa, không bị can khác tranh hợp hay phá: Nhật chủ "đổi hành" thành ' + HANH[hoaH] + '; dụng thần (hành có ích nhất) lấy theo hành hóa – vận sinh hoặc trợ ' + HANH[hoaH] + ' là tốt, vận khắc hành hóa (' + HANH[mod(hoaH + 3, 5)] + ') thì cách bị phá.'
          : 'Nhật can bị can trụ ' + p.role.toLowerCase() + ' hợp kéo nhưng ' + (!lenh ? 'tháng sinh không hỗ trợ hành hóa' : tranh ? 'có hai can cùng tranh hợp' : khacHoa ? 'có can khắc hành hóa' : 'Nhật chủ vẫn còn gốc') + ' → hợp mà không hóa: Nhật chủ bị "trói", thiếu chủ động, dễ bị chi phối bởi ' + (p.role === 'Tháng' ? 'môi trường công việc/cha mẹ' : 'con cái/cấp dưới') + '.',
        SRC6, 'Điều kiện hóa chân giữa các trường phái không đồng nhất.');
    });
    var tranhHop = stemsOther.filter(function (g) { return mod(g - dm, 10) === 5; }).length;
    if (tranhHop >= 2) add(cb, 'Tranh hợp / Đố hợp', 'xau',     'Hai can cùng hợp với Nhật chủ: dễ rơi vào quan hệ tình cảm hoặc hợp tác tay ba, bị kéo về nhiều phía, mâu thuẫn quyền lợi; với nữ, nếu là Quan tinh (sao chồng) tranh hợp thì hôn nhân phức tạp.', SRC6);

    // ---- Thần sát mở rộng ----
        if (inList(dayName, THAP_AC)) add(ts, 'Thập Ác Đại Bại (ngày ' + dayName + ')', 'xau', 'Lộc của ngày rơi vào Không Vong (ô trống): dễ hao tán tài sản, khó giữ được của cha ông để lại, làm nhiều hưởng ít. Sách cũng lưu ý không phải mọi lá số sinh ngày này đều xấu – cần xét toàn bộ lá số.', SRC3, 'Một trường phái chỉ xét khi kèm điều kiện năm sinh.');
        if (inList(dayName, AM_DUONG_SAI)) add(ts, 'Âm Dương Sai Thác (ngày ' + dayName + ')', 'xau', 'Hôn nhân dễ trắc trở: kết hôn muộn, vợ chồng bất hòa, quan hệ với gia đình bên vợ/chồng kém; trường hợp nặng thì ly thân.', SRC3);
        if (inList(dayName, CO_LOAN)) add(ts, 'Cô Loan Sát (ngày ' + dayName + ')', 'xau', 'Hôn nhân dễ cô đơn: vợ chồng xa cách, lạnh nhạt hoặc đổ vỡ; với nữ thì nặng hơn.', SRC3);
    var yz = P[0].zhi, yG = TAM_HOP_NHOM(yz), dG = TAM_HOP_NHOM(day.zhi);
    P.forEach(function (p) {
      var where = 'trụ ' + p.role;
      if (p.role !== 'Năm' && p.zhi === KIEP_SAT[yG] || p.role !== 'Ngày' && p.zhi === KIEP_SAT[dG]) add(ts, 'Kiếp Sát (' + where + ')', 'xau',       'Dễ gặp mất mát đột ngột: trộm cướp, tai nạn, bị tranh giành; nếu sao này lại là hành có lợi cho lá số thì thể hiện thành mưu lược, quyết đoán.', SRC3);
            if (p.role !== 'Năm' && p.zhi === VONG_THAN[yG] || p.role !== 'Ngày' && p.zhi === VONG_THAN[dG]) add(ts, 'Vong Thần (' + where + ')', 'xau', 'Hay tính toán, giữ bí mật; mặt xấu là dễ dính thị phi, rắc rối pháp lý, quan hệ mờ ám.', SRC3);
            if (p.role !== 'Năm' && p.zhi === TAI_SAT[yG]) add(ts, 'Tai Sát (' + where + ')', 'xau', 'Nguy cơ tai nạn, thương tích, bệnh cấp tính; sách ghi có thể được hóa giải nếu gặp quý nhân hoặc Ấn.', SRC3);
    });
    var coQua = [[2, 10], [2, 10], [5, 1], [5, 1], [5, 1], [8, 4], [8, 4], [8, 4], [11, 7], [11, 7], [11, 7], [2, 10]][yz];
    P.forEach(function (p) {
      if (p.role === 'Năm') return;
      if (p.zhi === coQua[0]) add(ts, 'Cô Thần (trụ ' + p.role + ')', 'xau',       'Tính cô độc, ít gần gũi người thân; ' + (r.input.gender !== 'nu' ? 'với nam thì ảnh hưởng hôn nhân, dễ sống xa vợ.' : 'ít ảnh hưởng với nữ.'), SRC3);
            if (p.zhi === coQua[1]) add(ts, 'Quả Tú (trụ ' + p.role + ')', 'xau', 'Tình cảm lạnh, khó gắn bó; ' + (r.input.gender === 'nu' ? 'với nữ thì dễ lấy chồng muộn hoặc sống xa chồng.' : 'ít ảnh hưởng với nam.'), SRC3);
    });
    var duongNam = (P[0].gan % 2 === 0) === (r.input.gender !== 'nu');
    var cau = mod(yz + (duongNam ? 3 : -3), 12), giao = mod(yz + (duongNam ? -3 : 3), 12);
    P.forEach(function (p) { if (p.role !== 'Năm' && (p.zhi === cau || p.zhi === giao)) add(ts, 'Câu Giảo (trụ ' + p.role + ')', 'xau', 'Dễ vướng thị phi, tranh chấp, kiện tụng, bị liên lụy.', SRC3); });
    if (r.input.gender !== 'nu' ? (hasZhi(10) && hasZhi(11)) : (hasZhi(4) && hasZhi(5))) add(ts, r.input.gender !== 'nu' ? 'Thiên La (Tuất + Hợi)' : 'Địa Võng (Thìn + Tỵ)', 'xau',     'Cảm giác bị trói buộc, gặp nhiều trở ngại, dễ vướng chuyện pháp lý hoặc bệnh kéo dài; gặp vận xấu thì nặng hơn.', SRC3, 'Một trường phái còn yêu cầu điều kiện nạp âm – chưa áp dụng.');
    var kimDu = mod(LOC[dm] + 2, 12);
        if (hasZhi(kimDu)) add(ts, 'Kim Dư (' + CHI[kimDu] + ')', 'tot', 'Sao "xe vàng": đời sống tiện nghi, dễ được giúp đỡ; với nam thì vợ hiền hoặc vợ giàu.', SRC3, 'Sách dùng can năm làm ví dụ; ứng dụng tính theo Nhật can.');
        if (hasZhi(HONG_DIEM[dm])) add(ts, 'Hồng Diễm Sát', 'honhop', 'Sức hút giới tính mạnh, đa tình; dễ vướng quan hệ ngoài luồng, lùm xùm tình cảm nếu gặp thêm Đào Hoa/Hàm Trì.', SRC3);
        if (hasZhi(LUU_HA[dm])) add(ts, 'Lưu Hà', 'xau', 'Nguy cơ chảy máu, sinh nở khó (với nữ), tai nạn liên quan sông nước hoặc xe cộ; với nam dễ hao tổn vì rượu chè, sắc dục.', SRC3);
        if (THAI_CUC[dm].some(hasZhi)) add(ts, 'Thái Cực Quý Nhân', 'tot', 'Thiên hướng triết học, tâm linh, tư duy sâu; gặp khó khăn thường có người giúp gỡ.', SRC3);
    var td = THIEN_DUC[month.zhi];
        if (td && (td.g != null ? gs.indexOf(td.g) >= 0 : hasZhi(td.z))) add(ts, 'Thiên Đức Quý Nhân', 'tot', 'Có phúc đức che chở: chuyện nguy hiểm được giảm nhẹ, ít gặp tai họa lớn.', SRC3);
        if (gs.indexOf(NGUYET_DUC[month.zhi]) >= 0) add(ts, 'Nguyệt Đức Quý Nhân', 'tot', 'Tính hiền hòa, hay được giúp đỡ; tai ương được giảm nhẹ.', SRC3);

    // ---- Cảnh báo tương tác & vượng suy ----
    P.forEach(function (p, i) {
          if (i !== 1 && mod(p.zhi - month.zhi, 12) === 6) add(cb, 'Xung Đề Cương (trụ ' + p.role + ' xung tháng)', 'xau', 'Chi tháng sinh là gốc của cách cục – khi bị xung thì cách cục lung lay: sự nghiệp, chỗ ở, quan hệ với cha mẹ/anh em hay thay đổi; dễ đổi nghề, di chuyển nhiều.', SRC6);
    });
    var hinhBo = [[2, 5, 8], [1, 10, 7]];
        hinhBo.forEach(function (b) { if (b.every(hasZhi)) add(cb, 'Tam Hình đủ bộ (' + b.map(function (z) { return CHI[z]; }).join(' – ') + ')', 'xau', b[0] === 2 ? 'Vô ân chi hình (hình phạt vì vô ơn): dễ bị phản bội, vướng kiện tụng, phải phẫu thuật hoặc gặp tai nạn; quan hệ ân nghĩa đổ vỡ.' : 'Trì thế chi hình (hình phạt vì cậy thế): cậy thế, cố chấp nên gây họa; dễ tranh chấp tài sản, mắc bệnh tiêu hóa/xương khớp.', SRC3); });
        if ([4, 10].every(hasZhi) || [1, 7].every(hasZhi)) add(cb, 'Xung mộ khố (' + ([4, 10].every(hasZhi) ? 'Thìn – Tuất' : 'Sửu – Mùi') + ')', 'honhop', 'Kho bị xung mở: tài sản hoặc cảm xúc tích tụ bị bung ra – có thể phát tài đột ngột nếu trong kho chứa hành có lợi, ngược lại thì hao tán, gia đình biến động.', SRC6);
        if (rootSelf < 0.3 && rootAn < 0.3 && !tong) add(cb, 'Nhật chủ hư phù (không gốc)', 'xau', 'Nhật can (bản thân) không có gốc ở bất kỳ địa chi nào: sức chịu đựng thấp, dễ dao động, phụ thuộc người khác; gặp vận Tài/Quan nặng sẽ bị quá tải.', SRC6);
    var sat = pct[quanSatH];
        if (sat >= 30 && sup < 40 && !tong) add(cb, 'Sát trọng thân khinh', 'xau', 'Quan Sát (' + sat + '%) áp đảo Nhật chủ (sức ép lớn hơn sức mình): áp lực lớn từ cấp trên/pháp luật, nguy cơ bệnh tật, tai nạn, bị chèn ép. Cần có Ấn để chuyển hóa Sát hoặc Thực Thần để kiềm chế Sát' + (pct[mod(dmH - 1, 5)] >= 15 ? ' – lá số có Ấn nên mức độ giảm.' : ' – lá số thiếu cả hai, rủi ro cao.'), SRC6);
    var thucTT = P.some(function (p) { return p.role !== 'Ngày' && p.thapThanCan === 'Thực Thần'; }), kieu = P.some(function (p) { return p.role !== 'Ngày' && p.thapThanCan === 'Thiên Ấn'; });
    var taiLo = P.some(function (p) { return p.role !== 'Ngày' && /Tài/.test(p.thapThanCan); });
    if (thucTT && kieu && !taiLo) add(cb, 'Kiêu Thần đoạt Thực', 'xau',     'Thiên Ấn khắc Thực Thần mà không có Tài cứu: nguồn thu từ tài năng bị chặn, kế hoạch đổ vỡ giữa chừng, ăn uống/tiêu hóa kém; với nữ thì bất lợi chuyện con cái.', SRC6);
    var anPct = pct[mod(dmH - 1, 5)];
        if (anPct >= 40 && sup >= 60) add(cb, 'Ấn quá vượng (mẫu từ diệt tử – mẹ thương quá hóa hại con)', 'xau', 'Ấn tinh chiếm ' + anPct + '% làm Nhật chủ thụ động, ỷ lại, thiếu khả năng tự kiếm tiền; Thực Thương (con cái, sản phẩm, đầu ra) bị khắc chế.', SRC6, 'Sách phân biệt theo từng hành, không có ngưỡng chung.');
    var tqLo = P.some(function (p) { return p.role !== 'Ngày' && p.thapThanCan === 'Thương Quan'; }), cqLo = P.some(function (p) { return p.role !== 'Ngày' && p.thapThanCan === 'Chính Quan'; });
    if (tqLo && cqLo) {
      var coAn = P.some(function (p) { return p.role !== 'Ngày' && /Ấn/.test(p.thapThanCan); });
      var kimThuy = dmH === 3 && [11, 0, 1].indexOf(month.zhi) >= 0;
      add(cb, 'Thương Quan kiến Quan', coAn || kimThuy ? 'honhop' : 'xau',       coAn ? 'Thương Quan gặp Chính Quan nhưng có Ấn bảo vệ Quan – họa được giảm, nhưng vẫn cần thận trọng với cấp trên và chuyện pháp lý.' : kimThuy ? 'Người hành Kim có Thương Quan Thủy, sinh mùa đông – sách cho rằng trường hợp này "lại thích gặp Quan" (cần Hỏa sưởi ấm lá số), không luận xấu.' : 'Thương Quan và Chính Quan cùng lộ, không có Ấn che chắn: mâu thuẫn quyền lực, mất việc, kiện tụng; với nữ thì hôn nhân bất ổn.', SRC6);
    }
    var nThan = P.filter(function (p) { return p.role !== 'Ngày' && p.thapThanCan === 'Thất Sát'; }).length + P.filter(function (p) { return p.role !== 'Ngày' && p.thapThanCan === 'Chính Quan'; }).length;
    if (P.some(function (p) { return p.thapThanCan === 'Thất Sát'; }) && P.some(function (p) { return p.thapThanCan === 'Chính Quan'; }) && nThan >= 2)
      add(cb, 'Quan Sát hỗn tạp', 'xau', 'Chính Quan và Thất Sát cùng lộ: định hướng sự nghiệp không nhất quán, bị nhiều cấp quản lý chồng chéo; với nữ thì tình cảm phức tạp, dễ có nhiều mối.', SRC6);
    return { cach: cach, thanSat: ts, canhBao: cb, tong: tong, chuyen: chuyen };
  }

  // Phục ngâm / phản ngâm giữa vận/năm và nguyên cục
  function ngamVan(r, gan, zhi) {
    var out = [];
    r.pillars.forEach(function (p) {
      if (p.gan === gan && p.zhi === zhi) out.push({ ten: 'Phục ngâm trụ ' + p.role, y: p.role === 'Ngày' ? 'Trùng y hệt trụ Ngày: chuyện cũ lặp lại, buồn phiền, hôn nhân hoặc sức khỏe bản thân dễ gặp sự cố; sách gọi là "phục ngâm thì khóc rên".' : 'Trùng với trụ ' + p.role + ': việc liên quan đến trụ này trì trệ, lặp lại, gây phiền muộn.' });
      var lo = Math.min(gan, p.gan), hi = Math.max(gan, p.gan);
      if (hi - lo === 6 && lo <= 3 && mod(zhi - p.zhi, 12) === 6) out.push({ ten: 'Phản ngâm (can khắc, chi xung) trụ ' + p.role, y: p.role === 'Ngày' ? 'Xung thẳng vào trụ Ngày: biến động lớn về bản thân, hôn nhân, chỗ ở; nguy cơ tai nạn, phẫu thuật, ly hôn.' : 'Xung thẳng vào trụ ' + p.role + ': biến động mạnh, đảo lộn trong lĩnh vực mà trụ này đại diện.' });
    });
    return out;
  }

  global.BaziRules = { check: check, ngamVan: ngamVan };
})(this);
