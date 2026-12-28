/* "Ý chính" – đoạn tóm tắt khoảng 100 từ đặt đầu mỗi mục luận Bát Tự và Tử Vi.
   Sinh từ dữ liệu lá số (không phải văn mẫu cố định), gắn vào section.yChinh. */
(function (global) {
  'use strict';
  var E = global.BaziEngine, BL = global.BaziLuan, TV = global.TuVi, TVL = global.TuViLuan;
  if (!E || !BL) return;
  var HANH = E.HANH, CHI = E.CHI;
  function mod(a, n) { return ((a % n) + n) % n; }
  function uniq(a) { return a.filter(function (x, i) { return x && a.indexOf(x) === i; }); }
  function strip(s) { return String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
  function list(a, n) { a = uniq(a).slice(0, n || 3); return a.length <= 1 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' và ' + a[a.length - 1]; }
  function boldFlags(sec, n) {
    var out = [];
    (sec.paras || []).concat(sec.bullets || []).forEach(function (p) {
      var re = /<b>([^<]{4,60})<\/b>/g, m;
      while ((m = re.exec(p))) { var t = m[1].trim(); if (!/^\d|^(Năm|Trụ|Can|Chi) /.test(t) && !/^[A-ZĐ][a-zà-ỹ]+ [A-ZĐ][a-zà-ỹ]+$/.test(t)) out.push(t); }
    });
    return uniq(out).slice(0, n || 4);
  }
  var VAI = { dung: 2, hy: 1, nhan: 0, nhanKy: -0.5, cuu: -1, ky: -2 };
  var LV_TXT = { tot: 'thuận lợi', binh: 'trung bình (có cả thuận và nghịch)', xau: 'nhiều thử thách' };

  // ================= BÁT TỰ =================
  var NHOM_Y = ['cạnh tranh, tự lập, bạn bè – anh em', 'tài năng, biểu đạt, sáng tạo', 'tiền bạc, thực tế, kinh doanh', 'áp lực, kỷ luật, địa vị', 'học vấn, chỗ dựa, sự che chở'];
  var TT_KW = {
    'Tỷ Kiên': 'tự lập, cạnh tranh ngang hàng, dễ chia tiền', 'Kiếp Tài': 'hao tài, cạnh tranh gắt, rủi ro vì người quen',
    'Thực Thần': 'chuyên môn, sáng tạo, hưởng thụ', 'Thương Quan': 'đổi mới, va chạm cấp trên, thị phi – pháp lý',
    'Thiên Tài': 'cơ hội tiền lớn nhưng thất thường', 'Chính Tài': 'thu nhập ổn định, tích lũy, lo gia đình',
    'Thất Sát': 'áp lực, cạnh tranh, rủi ro sức khỏe – kiện tụng', 'Chính Quan': 'công danh, trách nhiệm, khuôn phép',
    'Thiên Ấn': 'học sâu, cô độc, dễ mất động lực', 'Chính Ấn': 'được nâng đỡ, giấy tờ – nhà cửa thuận'
  };
  var HANH_TANG = ['gan, mật, gân cơ, thần kinh', 'tim, mạch máu, mắt, huyết áp', 'dạ dày, lá lách, tiêu hóa', 'phổi, da, đường hô hấp', 'thận, bàng quang, tiết niệu'];
  var TS_TOT = ['Quý Nhân', 'Văn Xương', 'Lộc', 'Thiên Đức', 'Nguyệt Đức', 'Thái Cực', 'Học Đường', 'Kim Dư', 'Tướng Tinh'];
  var TS_XAU = ['Dương Nhận', 'Kiếp Sát', 'Vong Thần', 'Không Vong', 'Cô Thần', 'Quả Tú', 'Tai Sát', 'Bạch Hổ', 'Thiên La', 'Địa Võng', 'Âm Sai'];

  function vt(r, h) { return BL.vaiTro(r.nguHanh, h); }
  function vtTen(r, h) { return BL.VAI_TRO_TEN[vt(r, h)]; }
  function nowY() { return new Date().getFullYear(); }
  function vanHT(r) { var y = nowY(); return r.daiVan.list.findIndex(function (v) { return y >= v.fromYear && y <= v.toYear; }); }
  function mucThan(nh) { return nh.level === 'Thân vượng' ? 'bản thân mạnh – thường tự quyết, chịu được áp lực nhưng dễ cứng đầu' : nh.level === 'Thân nhược' ? 'bản thân yếu lực – cần môi trường, người hỗ trợ; dễ bị hoàn cảnh chi phối' : 'bản thân cân bằng – linh hoạt, không quá lệch về phía nào'; }

  function baziYChinh(r, L) {
    var nh = r.nguHanh, th = nh.than, dm = r.dayMaster, P = r.pillars, pb = L.phanBo, g = pb.group;
    var dungTxt = HANH[th.dung] + ' và ' + HANH[th.hy], kyTxt = HANH[th.ky] + ', ' + HANH[th.cuu];
    var iv = vanHT(r), v = iv >= 0 ? r.daiVan.list[iv] : null, vc = iv >= 0 ? L.vanScores[iv] : null;
    var maxG = g.indexOf(Math.max.apply(null, g)), minG = g.indexOf(Math.min.apply(null, g));
    var RB = global.BaziRules ? global.BaziRules.check(r) : { cach: [], canhBao: [], thanSat: [] };
    var get = function (id) { return L.sections.filter(function (s) { return s.id === id; })[0] || {}; };
    var tc = get('tinhcach');
    var gen = {};

    gen.tomtat = function () {
      return 'Bạn là Nhật chủ ' + dm.name + ' ' + HANH[dm.hanh] + ', ' + nh.level.toLowerCase() + ' (' + nh.supportPct + '%) – ' + mucThan(nh) + '. Lá số thuộc ' + L.cachCuc.name + (nh.dacBiet ? ', ngoại cách ' + nh.dacBiet : '') + '. Muốn cân bằng, lá số cần hành ' + dungTxt + '; gặp nhiều ' + kyTxt + ' thì bất lợi. ' +
        (tc.manh ? 'Điểm mạnh lớn nhất: ' + strip(tc.manh[0]).replace(/\.$/, '').toLowerCase() + '. ' : '') + (tc.luuY ? 'Điểm yếu cần kiểm soát: ' + strip(tc.luuY[0]).replace(/\.$/, '').toLowerCase() + '. ' : '') +
        (v ? 'Giai đoạn hiện tại (' + v.name + ', ' + v.fromYear + '–' + v.toYear + ') ' + LV_TXT[vc.level] + '.' : '');
    };
    gen.tongquan = function () {
      return 'Phần này cho biết "bộ khung" của lá số. Nhật chủ ' + dm.name + ' sinh tháng ' + CHI[P[1].zhi] + ', ' + (nh.dacLenh ? 'được mùa sinh hỗ trợ' : 'không được mùa sinh hỗ trợ') + ', tổng lực hỗ trợ ' + nh.supportPct + '% nên ' + nh.level.toLowerCase() + ': ' + mucThan(nh) + '. Cấu trúc chính là ' + L.cachCuc.name + '. Hành cần nhất (Dụng thần) là ' + HANH[th.dung] + ', chọn theo ' + th.phuongPhap + '; hành nên tránh nhất (Kỵ thần) là ' + HANH[th.ky] + '. ' +
        (L.dieuHau ? 'Về khí hậu, lá số ưu tiên ' + L.dieuHau.map(function (d) { return d.name; }).join(', ') + (L.dieuHau.some(function (d) { return d.lo; }) ? ' (đã có trên can)' : ' (chưa lộ trên can – thiếu điều hòa)') + '. ' : '') +
        'Mọi phần luận phía sau đều dựa trên các kết luận này.';
    };
    gen.dacbiet = function () {
      var tot = RB.cach.filter(function (x) { return x.loai === 'tot'; }).map(function (x) { return x.ten; });
      var xau = RB.cach.concat(RB.canhBao).filter(function (x) { return x.loai === 'xau'; }).map(function (x) { return x.ten; });
      var hh = RB.cach.concat(RB.canhBao).filter(function (x) { return x.loai === 'honhop'; }).map(function (x) { return x.ten; });
      if (!RB.cach.length && !RB.canhBao.length && !RB.thanSat.length) return 'Phần này dò các cấu trúc đặc biệt có thể làm kết luận thông thường đổi chiều – ví dụ ngoại cách (lá số lệch hẳn về một hành), các ngày đặc biệt như Khôi Cương, hay các thế xung phá nặng. Lá số của bạn không có cấu trúc nào như vậy. Điều này có nghĩa là luận theo cách thông thường (vượng nhược, Dụng thần, cách cục tháng) là đủ tin cậy, không có yếu tố "bất thường" làm thay đổi kết luận ở các phần sau. Rủi ro cấu trúc: thấp.';
      return 'Phần này liệt kê các cấu trúc đặc biệt có thể làm kết luận thông thường thay đổi. ' + (tot.length ? 'Yếu tố tốt: ' + list(tot, 3) + '. ' : '') + (hh.length ? 'Yếu tố hai mặt: ' + list(hh, 3) + '. ' : '') + (xau.length ? 'Yếu tố bất lợi: ' + list(xau, 3) + '. ' : '') +
        'Mức rủi ro cấu trúc: ' + (xau.length >= 2 ? 'cao – cần đọc kỹ các cảnh báo, chúng thường thể hiện thành sự kiện cụ thể khi vận xấu kích hoạt' : xau.length === 1 ? 'trung bình – có một điểm yếu rõ, cần phòng ngừa đúng lĩnh vực' : 'thấp') + '. ' + (RB.thanSat.length ? 'Có thêm ' + RB.thanSat.length + ' thần sát bổ sung, tác dụng phụ trợ.' : '');
    };
    gen.cungvi = function () {
      var ten = ['tuổi nhỏ và gia đình gốc (1–16)', 'thanh niên, cha mẹ – anh em (17–32)', 'trung niên, bản thân – hôn nhân (33–48)', 'hậu vận, con cái (49+)'];
      var sc = P.map(function (p, i) { return 1.5 * VAI[vt(r, E.CHI_HANH[p.zhi])] + (i === 2 ? 0 : VAI[vt(r, p.canHanh)]); });
      var best = sc.indexOf(Math.max.apply(null, sc)), worst = sc.indexOf(Math.min.apply(null, sc));
      var xungNgay = r.quanHe.some(function (x) { return /Trụ Ngày/.test(x.where) && x.type !== 'hop'; });
      return 'Phần này chia đời người theo bốn trụ để xem giai đoạn nào thuận, giai đoạn nào khó. Giai đoạn thuận nhất là ' + ten[best] + ': các chữ ở trụ này phần lớn là hành có lợi. ' + (worst !== best && sc[worst] < 0 ? 'Giai đoạn khó nhất là ' + ten[worst] + ': trụ này mang nhiều hành bất lợi, dễ thiếu hỗ trợ hoặc gặp biến cố. ' : 'Không có giai đoạn nào bất lợi rõ rệt. ') +
        'Cung phu thê (chi trụ Ngày) ' + CHI[P[2].zhi] + ' là ' + vtTen(r, E.CHI_HANH[P[2].zhi]) + (xungNgay ? ', lại bị xung/hình – hôn nhân và bản thân trung niên có biến động' : '') + '. ' + (P.length < 4 ? 'Không có giờ sinh nên không xét hậu vận.' : '');
    };
    gen.tinhcach = function () {
      var top = BL.TT_ORDER.slice().sort(function (a, b) { return pb.weight[b] - pb.weight[a]; }).slice(0, 2);
      return 'Tính cách được đọc từ Nhật chủ ' + dm.name + ' ' + HANH[dm.hanh] + ' và hai thập thần nổi bật nhất là ' + top[0] + ' (' + pb.pct[top[0]] + '%) và ' + top[1] + ' (' + pb.pct[top[1]] + '%). ' +
        (tc.manh ? 'Thế mạnh: ' + list(tc.manh.map(function (x) { return strip(x).replace(/\.$/, '').toLowerCase(); }), 2) + '. ' : '') + (tc.luuY ? 'Nhược điểm dễ gây hại: ' + list(tc.luuY.map(function (x) { return strip(x).replace(/\.$/, '').toLowerCase(); }), 2) + '. ' : '') +
        'Vì ' + nh.level.toLowerCase() + ', ' + (nh.level === 'Thân vượng' ? 'bạn có xu hướng áp đặt nhiều hơn là lắng nghe.' : nh.level === 'Thân nhược' ? 'bạn dễ bị hoàn cảnh và người khác chi phối.' : 'bạn tương đối cân bằng giữa chủ động và hợp tác.');
    };
    gen.thapthan = function () {
      var vang = BL.NHOM.filter(function (n, i) { return g[i] < 5; });
      return 'Thập thần cho biết năng lượng của lá số dồn vào đâu. Nhóm mạnh nhất là ' + BL.NHOM[maxG] + ' (' + g[maxG] + '%) – đời sống xoay quanh ' + NHOM_Y[maxG] + '. Nhóm yếu nhất là ' + BL.NHOM[minG] + ' (' + g[minG] + '%) – mảng ' + NHOM_Y[minG] + ' là chỗ hụt, thường phải bù bằng nỗ lực hoặc người khác. ' +
        (vang.length ? 'Gần như vắng: ' + vang.join(', ') + ' – lĩnh vực tương ứng dễ thiếu hụt hoặc đến muộn. ' : '') + 'Một nhóm quá trội (>35%) thường kéo theo cả mặt mạnh lẫn mặt hại của nhóm đó; nhóm lệch càng nhiều thì tính cách và sự kiện càng cực đoan.';
    };
    gen.nguhanhct = function () {
      var pc = nh.percent, hi = pc.indexOf(Math.max.apply(null, pc)), lo = pc.indexOf(Math.min.apply(null, pc));
      var vHi = vt(r, hi), vLo = vt(r, lo);
      return 'Hành mạnh nhất là ' + HANH[hi] + ' (' + pc[hi] + '%), đóng vai ' + BL.VAI_TRO_TEN[vHi] + ' – ' + (VAI[vHi] < 0 ? 'đây là nguồn chính gây mất cân bằng, nên tiết chế' : VAI[vHi] > 0 ? 'đây là thế mạnh tự nhiên để dựa vào' : 'tác động trung tính') + '. Hành yếu nhất là ' + HANH[lo] + ' (' + pc[lo] + '%), vai ' + BL.VAI_TRO_TEN[vLo] + ' – ' + (VAI[vLo] > 0 ? 'đúng thứ lá số cần, nên chủ động bổ sung qua môi trường, nghề nghiệp, thói quen' : VAI[vLo] < 0 ? 'hành bất lợi đang yếu, đỡ được một phần áp lực' : 'ít ảnh hưởng') + '. ' +
        'Tóm lại: tăng ' + dungTxt + ', giảm ' + kyTxt + '. Thừa hay thiếu chỉ là vấn đề khi nó làm lá số lệch thêm, không phải hành nào thiếu cũng cần bù.';
    };
    gen.tuongtac = function () {
      var c = { xung: 0, hinh: 0, hai: 0, hop: 0 }, tru = {};
      r.quanHe.forEach(function (x) { c[x.type]++; if (x.type !== 'hop') (x.where.match(/Trụ \S+/g) || []).forEach(function (t) { tru[t] = (tru[t] || 0) + 1; }); });
      var bad = c.xung + c.hinh + c.hai, nhieu = Object.keys(tru).sort(function (a, b) { return tru[b] - tru[a]; })[0];
      var LVV = { 'Trụ Năm': 'gia đình gốc', 'Trụ Tháng': 'cha mẹ, anh em, công việc', 'Trụ Ngày': 'bản thân và hôn nhân', 'Trụ Giờ': 'con cái, hậu vận' };
      return 'Phần này xem các chữ trong lá số "va" hay "hút" nhau. Có ' + c.xung + ' xung, ' + c.hinh + ' hình, ' + c.hai + ' hại/phá và ' + c.hop + ' hợp. ' +
        (bad === 0 ? 'Không có va chạm nội tại – cấu trúc ổn định, ít tự gây biến động. ' : 'Va chạm tập trung nhiều nhất ở ' + nhieu + ' (' + LVV[nhieu] + '): đây là mảng đời sống dễ biến động, chia tách hoặc tổn thương ngầm nhất. ') +
        (c.hop ? 'Các cặp hợp tạo gắn kết, nhưng hợp không hóa thì hai chữ "trói" nhau, giảm tác dụng. ' : '') + 'Mức độ ổn định nội tại: ' + (bad >= 3 ? 'thấp' : bad >= 1 ? 'trung bình' : 'cao') + '.';
    };
    gen.sunghiep = function () {
      var gD = mod(th.dung - dm.hanh, 5);
      return 'Hướng nghề phù hợp nhất đi theo Dụng thần ' + HANH[th.dung] + ' (nhóm ' + BL.NHOM[gD] + '): ' + ['làm việc tự lực, hợp tác ngang hàng', 'chuyên môn, sáng tạo, biểu đạt', 'kinh doanh, tài chính, việc gắn doanh thu', 'tổ chức có kỷ luật, quản lý, chức vụ', 'học thuật, nghiên cứu, giáo dục, chuyên sâu'][gD] + '. Cách cục ' + L.cachCuc.name + ' cho thấy khung sự nghiệp chính. Quan Sát chiếm ' + g[3] + '% và ' + (nh.level === 'Thân nhược' && g[3] >= 20 ? 'thân nhược nên áp lực công việc dễ vượt sức – cần môi trường có người dìu dắt. ' : g[3] >= 20 ? 'thân đủ sức nên có khả năng gánh trách nhiệm, thăng tiến. ' : 'không nổi bật nên thăng tiến theo chức vụ không phải con đường chính. ') +
        (boldFlags(get('sunghiep'), 2).length ? 'Điểm nhấn: ' + list(boldFlags(get('sunghiep'), 2)) + '. ' : '') +
        (g[1] >= 20 ? 'Thực Thương mạnh (' + g[1] + '%) cho thấy lợi thế ở chuyên môn và sáng tạo hơn là leo thang chức vụ. ' : '') + (g[2] >= 20 ? 'Tài mạnh (' + g[2] + '%) hợp các việc gắn trực tiếp với tiền và kết quả. ' : '') +
        'Ngành nghề thuộc hành ' + HANH[th.ky] + ' (Kỵ thần) thường vất vả mà ít kết quả. ' + (v ? 'Giai đoạn ' + v.fromYear + '–' + v.toYear + ' về tổng thể ' + LV_TXT[vc.level] + '.' : '');
    };
    gen.taichinh = function () {
      var f = boldFlags(get('taichinh'), 3);
      return 'Khả năng kiếm và giữ tiền phụ thuộc vào Tài tinh (' + g[2] + '% lá số) và sức của bản thân. ' + (g[2] < 8 ? 'Tài tinh yếu: tiền chủ yếu đến từ chuyên môn, lương, tích lũy đều; đầu cơ thường không hợp. ' : nh.level === 'Thân nhược' && g[2] >= 20 ? 'Tài nhiều mà thân yếu: thấy nhiều cơ hội nhưng khó giữ, dễ ôm việc vượt sức – nên hợp tác, không ôm hết. ' : 'Tài và thân tương đối cân xứng: có khả năng làm ra và giữ tiền nếu kỷ luật. ') +
        (g[0] >= 30 ? 'Tỷ Kiếp mạnh (' + g[0] + '%) là rủi ro lớn: hao tiền vì bạn bè, hùn hạp, cho vay. ' : '') + (f.length ? 'Điểm nhấn: ' + list(f) + '. ' : '') + 'Nguyên tắc chung: tiền dễ vào qua lĩnh vực thuộc hành ' + dungTxt + '; tiền dễ ra qua lĩnh vực thuộc hành ' + HANH[th.ky] + '. ' + (function () {
          var ys = []; for (var y = nowY(); y < nowY() + 10; y++) { var li = mod(y - 4, 60), tt = E.thapThan(dm.gan, li % 10); if (/Tài/.test(tt) && BL.chamVan(r, li % 10, li % 12).level !== 'xau') ys.push(y); }
          return ys.length ? 'Năm thuận về tiền bạc trong 10 năm tới: ' + ys.slice(0, 4).join(', ') + '.' : 'Trong 10 năm tới không có năm Tài thật sự thuận – nên ưu tiên tích lũy đều thay vì chờ "cú lớn".';
        })();
    };
    gen.tinhcam = function () {
      var male = r.input.gender !== 'nu', sao = male ? 'Thê tinh (Tài)' : 'Phu tinh (Quan Sát)', pct = male ? g[2] : g[3];
      var dz = P[2].zhi, xung = r.quanHe.some(function (x) { return /Trụ Ngày/.test(x.where) && x.type === 'xung'; });
      var yrs = []; for (var y = nowY(); y < nowY() + 10; y++) { var li = mod(y - 4, 60), tt = E.thapThan(dm.gan, li % 10), c = BL.chamVan(r, li % 10, li % 12); if ((male ? /Tài/.test(tt) : /Quan|Sát/.test(tt)) && c.level !== 'xau') yrs.push(y); }
      return 'Hôn nhân được xem qua cung phu thê (chi trụ Ngày: ' + CHI[dz] + ', khí ' + P[2].tangCan[0].thapThan + ') và ' + sao + ' chiếm ' + pct + '% lá số. ' + (pct < 5 ? sao + ' gần như vắng – duyên thường đến muộn hoặc phải chủ động. ' : pct > 30 ? sao + ' quá nhiều – dễ nhiều mối quan hệ, khó ổn định. ' : sao + ' ở mức vừa phải. ') +
        (xung ? 'Cung phu thê bị xung – hôn nhân dễ biến động, xa cách; cần chủ động vun đắp. ' : 'Cung phu thê không bị xung – nền tảng hôn nhân tương đối ổn. ') + 'Cung phu thê là ' + vtTen(r, E.CHI_HANH[dz]) + ' nên bạn đời ' + (VAI[vt(r, E.CHI_HANH[dz])] > 0 ? 'có xu hướng trợ lực' : VAI[vt(r, E.CHI_HANH[dz])] < 0 ? 'dễ là nguồn áp lực hơn là hỗ trợ' : 'không trợ lực cũng không cản trở rõ') + '. ' +
        (yrs.length ? 'Năm thuận cho chuyện tình duyên, hôn sự trong 10 năm tới: ' + yrs.slice(0, 4).join(', ') + '.' : 'Trong 10 năm tới không có năm Thê/Phu tinh nào thật sự thuận.');
    };
    gen.quanhe = function () {
      var qn = P.some(function (p) { return p.thanSat.indexOf('Thiên Ất Quý Nhân') >= 0; });
      return 'Phần này nói về cách bạn kết nối với người khác. Tỷ Kiếp (người ngang hàng) chiếm ' + g[0] + '%: ' + (g[0] >= 25 ? 'nhiều bạn bè, đồng nghiệp nhưng cũng nhiều cạnh tranh; cần ranh giới rõ, đặc biệt về tiền. ' : g[0] < 8 ? 'ít dựa vào bạn bè, thiên về độc lập; dễ thiếu người hỗ trợ khi cần. ' : 'mức vừa phải. ') + 'Ấn (người che chở, cấp trên tốt) chiếm ' + g[4] + '%: ' + (g[4] >= 25 ? 'dễ có người nâng đỡ, nhưng cũng dễ ỷ lại. ' : g[4] < 8 ? 'ít được nâng đỡ, phải tự xoay xở. ' : 'có hỗ trợ ở mức vừa. ') +
        (qn ? 'Có Thiên Ất Quý Nhân: gặp khó thường có người giúp đúng lúc. ' : 'Không có Quý Nhân chính – đừng trông chờ người giúp, nên tự xây mạng lưới. ') + 'Người mạnh hành ' + HANH[th.dung] + ' thường là người bổ trợ tốt nhất cho bạn.';
    };
    gen.suckhoe = function () {
      var pc = nh.percent, du = [], thieu = [];
      pc.forEach(function (p, h) { if (p >= 35) du.push(HANH[h] + ' (' + HANH_TANG[h] + ')'); if (p < 6) thieu.push(HANH[h] + ' (' + HANH_TANG[h] + ')'); });
      return 'Theo ngũ hành – tạng phủ (chỉ tham khảo, không thay chẩn đoán y khoa), điểm yếu sức khỏe nằm ở hành quá dư hoặc quá thiếu. ' + (du.length ? 'Quá dư: ' + du.join('; ') + '. ' : '') + (thieu.length ? 'Quá thiếu: ' + thieu.join('; ') + '. ' : '') + (!du.length && !thieu.length ? 'Ngũ hành không lệch cực đoan nên không có vùng nào đặc biệt đáng lo theo phương pháp này. ' : '') +
        'Hành Kỵ thần ' + HANH[th.ky] + ' liên quan ' + HANH_TANG[th.ky] + ' – trong vận/năm Kỵ thần, vùng này dễ có vấn đề hơn. Nên duy trì khám định kỳ và lối sống cân bằng, bổ sung hành ' + dungTxt + '.';
    };
    gen.ungdung = function () {
      var cp = get('ungdung').cungPhi;
      return 'Phần ứng dụng chuyển kết quả lá số thành lựa chọn hằng ngày. Ưu tiên hành ' + dungTxt + ' trong màu sắc, hướng ngồi, nghề nghiệp, môi trường sống; hạn chế hành ' + kyTxt + '. ' + (cp ? 'Cung Phi Bát Trạch: ' + cp.ten + ' (' + cp.nhom + ') – hướng tốt nhất là ' + cp.tot[0].huong + ' (' + cp.tot[0].ten + '), hướng nên tránh nhất là ' + cp.xau[0].huong + ' (' + cp.xau[0].ten + '). ' : '') +
        'Đây là các điều chỉnh nhỏ, có tác dụng hỗ trợ; quyết định lớn vẫn phải dựa trên điều kiện thực tế.';
    };
    gen.thansat = function () {
      var all = []; P.forEach(function (p) { p.thanSat.forEach(function (s) { all.push(s); }); }); all = uniq(all);
      var tot = all.filter(function (s) { return TS_TOT.some(function (k) { return s.indexOf(k) >= 0; }); }), xau = all.filter(function (s) { return TS_XAU.some(function (k) { return s.indexOf(k) >= 0; }); });
      var tg = all.filter(function (s) { return tot.indexOf(s) < 0 && xau.indexOf(s) < 0; });
      if (!all.length) return 'Thần sát là các "dấu hiệu phụ" như Quý Nhân, Đào Hoa, Dịch Mã, Dương Nhận – chúng tô thêm màu sắc cho lá số nhưng không quyết định tốt xấu tổng thể. Lá số của bạn không có thần sát chính nổi bật nào trong bốn trụ. Điều đó không phải tín hiệu xấu: nó chỉ có nghĩa là các kết luận chính (vượng nhược, Dụng thần, cách cục) không bị các yếu tố phụ kéo lệch. Khi đại vận hoặc lưu niên mang thần sát đến, tác động của chúng sẽ được ghi ở phần vận năm.';
      return 'Thần sát là các "dấu hiệu phụ" bổ sung màu sắc cho lá số, không quyết định tốt xấu tổng thể. ' + (tot.length ? 'Dấu hiệu tốt: ' + list(tot, 3) + ' – trợ giúp, quý nhân, học vấn. ' : '') + (xau.length ? 'Dấu hiệu cần đề phòng: ' + list(xau, 3) + ' – va chạm, cô độc hoặc hao tổn. ' : '') + (tg.length ? 'Dấu hiệu trung tính: ' + list(tg, 3) + ' – tốt hay xấu tùy tổ hợp. ' : '') + 'Thần sát rơi vào hành có lợi thì phát huy mặt tốt, rơi vào hành bất lợi thì mặt xấu rõ hơn.';
    };
    gen.vantrinh = function () {
      var sc = L.vanScores, best = [], worst = [];
      r.daiVan.list.forEach(function (x, i) { if (sc[i].level === 'tot') best.push(x.fromYear + '–' + x.toYear); if (sc[i].level === 'xau') worst.push(x.fromYear + '–' + x.toYear); });
      var nx = iv >= 0 && iv + 1 < r.daiVan.list.length ? r.daiVan.list[iv + 1] : null;
      return 'Đời người chia thành các đại vận 10 năm. Trong 10 vận: ' + best.length + ' vận thuận, ' + worst.length + ' vận thử thách, còn lại trung bình. ' + (best.length ? 'Giai đoạn thuận: ' + list(best, 3) + '. ' : '') + (worst.length ? 'Giai đoạn khó: ' + list(worst, 3) + ' – nên giữ an toàn tài chính, sức khỏe, tránh rủi ro lớn. ' : '') +
        (v ? 'Hiện tại là vận ' + v.name + ' – ' + LV_TXT[vc.level] + '. ' : '') + (nx ? 'Vận kế tiếp ' + nx.name + ' từ ' + nx.fromYear + ' – ' + LV_TXT[L.vanScores[iv + 1].level] + '.' : '');
    };
    gen.luunien10 = function () {
      var tot = [], xau = [];
      for (var y = nowY(); y < nowY() + 10; y++) { var li = mod(y - 4, 60), c = BL.chamVan(r, li % 10, li % 12); if (c.level === 'tot') tot.push(y); if (c.level === 'xau') xau.push(y); }
      return 'Bảng này cho cái nhìn nhanh về từng năm trong 10 năm tới. Năm thuận (nên chủ động mở rộng, thay đổi): ' + (tot.join(', ') || 'không có năm nổi bật') + '. Năm thử thách (nên phòng thủ, tránh quyết định lớn): ' + (xau.join(', ') || 'không có năm đặc biệt xấu') + '. Các năm còn lại ở mức trung bình. Chú ý thêm cột Ghi chú: năm xung Thái Tuế hoặc xung Nhật chi thường có biến động; năm Đào Hoa, Thê/Phu tinh dễ có chuyện tình cảm; năm Dịch Mã dễ thay đổi chỗ ở, công việc.';
    };
    gen.huongdi = function () {
      var gD = mod(th.dung - dm.hanh, 5), gK = mod(th.ky - dm.hanh, 5);
      return 'Đây là phần rút ra hành động cụ thể. Nên dựa vào nhóm ' + BL.NHOM[gD] + ' (hành ' + HANH[th.dung] + '): ' + ['tự lực, hợp tác ngang hàng có điều khoản rõ', 'phát triển chuyên môn, sản phẩm riêng', 'công việc gắn doanh thu, quản lý tiền chặt', 'môi trường kỷ luật, nhận trách nhiệm, xây uy tín', 'học tập, bằng cấp, tìm người hướng dẫn'][gD] + '. Nên hạn chế nhóm ' + BL.NHOM[gK] + ' (hành ' + HANH[th.ky] + '): ' + ['hùn hạp, cho vay, bảo lãnh', 'nói thẳng chống cấp trên, ký vội', 'đầu cơ, mở rộng vượt sức', 'đối đầu quyền lực, môi trường áp lực quá cao', 'ỷ lại, trì hoãn'][gK] + '. Về con người: người mạnh hành ' + HANH[th.dung] + ' hoặc ' + HANH[th.hy] + ' thường bổ trợ bạn; người mạnh hành ' + HANH[th.ky] + ' dễ gây áp lực khi gắn bó lâu. Về thời điểm: dồn sức vào năm và vận thuận, giữ an toàn tài chính và sức khỏe trong năm và vận khó. Những gợi ý này chỉ là định hướng theo cấu trúc lá số, cần kết hợp với năng lực và hoàn cảnh thực tế.';
    };
    var namGen = function (yy) {
      return function () {
        var li = mod(yy - 4, 60), gg = li % 10, zz = li % 12, c = BL.chamVan(r, gg, zz), tt1 = E.thapThan(dm.gan, gg);
        var tt2 = E.thapThan(dm.gan, [9, 5, 0, 1, 4, 2, 3, 5, 6, 7, 4, 8][zz]);
        var f = boldFlags(get('nam' + yy), 3).filter(function (x) { return !/\d{4}/.test(x); });
        return 'Năm ' + yy + ' (' + E.gzName(li) + ') tổng thể ' + LV_TXT[c.level] + '. Nửa đầu năm chịu ảnh hưởng can ' + E.CAN[gg] + ' – ' + tt1 + ' (' + TT_KW[tt1] + '), là ' + vtTen(r, E.CAN_HANH[gg]) + '; nửa sau chịu ảnh hưởng chi ' + CHI[zz] + ' – ' + tt2 + ' (' + TT_KW[tt2] + '), là ' + vtTen(r, E.CHI_HANH[zz]) + '. ' +
          (c.notes.length ? 'Điểm đáng chú ý: ' + c.notes.slice(0, 2).join('; ') + '. ' : '') + (f.length ? 'Yếu tố đặc biệt: ' + list(f) + '. ' : '') + (c.level === 'xau' ? 'Nên phòng thủ: giữ tiền, giữ sức khỏe, tránh cam kết lớn.' : c.level === 'tot' ? 'Nên tận dụng để mở rộng, thay đổi có kế hoạch.' : 'Kết quả phụ thuộc nhiều vào cách xử lý của bạn.');
      };
    };
    L.sections.forEach(function (s) {
      var f = gen[s.id] || (/^nam\d{4}$/.test(s.id) ? namGen(+s.id.slice(3)) : null);
      if (f) { try { s.yChinh = f(); } catch (e) { if (global.console) console.error('yChinh', s.id, e); } }
    });
  }

  if (BL.luan) {
    var gocBZ = BL.luan;
    BL.luan = function (r) { var L = gocBZ(r); try { baziYChinh(r, L); } catch (e) { if (global.console) console.error(e); } return L; };
  }

  // ================= TỬ VI =================
  var CUNG_Y = {
    'Mệnh': 'tính cách, năng lực và hướng đi chung của cả đời', 'Phụ Mẫu': 'cha mẹ, cấp trên và giấy tờ', 'Phúc Đức': 'phúc phần, đời sống tinh thần và dòng họ',
    'Điền Trạch': 'nhà cửa, đất đai, tài sản cố định', 'Quan Lộc': 'sự nghiệp, công việc và địa vị', 'Nô Bộc': 'bạn bè, đồng nghiệp, cấp dưới',
    'Thiên Di': 'ra ngoài xã hội, đi xa, cơ hội bên ngoài', 'Tật Ách': 'sức khỏe, bệnh tật, tai nạn', 'Tài Bạch': 'tiền bạc – cách kiếm và giữ tiền',
    'Tử Tức': 'con cái và người nhỏ tuổi dưới quyền', 'Phu Thê': 'vợ/chồng và hôn nhân', 'Huynh Đệ': 'anh chị em và người ngang hàng thân cận'
  };
  var CUNG_HQ = {
    'Mệnh': ['bản lĩnh và hướng đi rõ, dễ tạo dựng vị thế', 'có năng lực nhưng thành công phụ thuộc nhiều vào giai đoạn và nỗ lực', 'nhiều trở ngại nội tại; cần kỷ luật, chọn môi trường đúng để không tự làm khó mình'],
    'Phụ Mẫu': ['được cha mẹ, cấp trên hỗ trợ; giấy tờ thuận', 'quan hệ với cha mẹ, cấp trên có lúc thuận lúc nghịch', 'ít được cha mẹ, cấp trên nâng đỡ; dễ bất đồng hoặc cha mẹ vất vả'],
    'Phúc Đức': ['nền phúc tốt, tinh thần vững, gặp nạn dễ qua', 'phúc phần trung bình, cần tự tu dưỡng', 'tinh thần dễ bất an, phúc mỏng – phải tự gây dựng chỗ dựa tinh thần'],
    'Điền Trạch': ['dễ có nhà đất, tài sản tích lũy được', 'nhà đất có nhưng không nhiều hoặc thay đổi', 'khó giữ nhà đất, dễ thay đổi chỗ ở hoặc hao tài sản'],
    'Quan Lộc': ['sự nghiệp thuận, dễ thăng tiến hoặc có chỗ đứng', 'sự nghiệp có lên có xuống, cần chọn đúng ngành', 'sự nghiệp nhiều trắc trở, dễ đổi việc, áp lực lớn'],
    'Nô Bộc': ['bạn bè, cấp dưới giúp được việc', 'quan hệ xã giao lẫn lộn, cần chọn lọc', 'dễ bị bạn bè, cấp dưới làm hại hoặc phản bội'],
    'Thiên Di': ['ra ngoài gặp thuận lợi, được người ngoài giúp', 'ra ngoài có cơ hội nhưng cũng có rủi ro', 'ra ngoài dễ gặp rắc rối, tai nạn hoặc thị phi'],
    'Tật Ách': ['sức khỏe tương đối tốt, gặp bệnh dễ chữa', 'sức khỏe trung bình, cần chú ý một số điểm yếu', 'dễ có bệnh dai dẳng hoặc tai nạn; cần phòng ngừa chủ động'],
    'Tài Bạch': ['kiếm và giữ tiền tương đối thuận', 'tiền bạc lúc dư lúc thiếu', 'tiền khó giữ, dễ hao tán hoặc rủi ro tài chính'],
    'Tử Tức': ['con cái ngoan, có hiếu hoặc thành đạt', 'con cái có điều vui điều lo', 'con cái muộn, ít, hoặc nhiều lo lắng về con'],
    'Phu Thê': ['hôn nhân tương đối thuận, bạn đời trợ lực', 'hôn nhân có hòa hợp nhưng cũng có va chạm', 'hôn nhân dễ trắc trở, xung khắc hoặc chia ly'],
    'Huynh Đệ': ['anh em hòa thuận, giúp đỡ nhau', 'anh em bình thường, có lúc bất hòa', 'anh em ít nhờ được, dễ bất hòa hoặc xa cách']
  };
  var SAO_KW = {
    'Tử Vi': 'uy quyền, tự trọng', 'Thiên Cơ': 'mưu trí, linh hoạt, hay lo', 'Thái Dương': 'nhiệt tình, danh tiếng, cho đi', 'Vũ Khúc': 'tài chính, cứng rắn',
    'Thiên Đồng': 'hiền hòa, hưởng thụ', 'Liêm Trinh': 'nguyên tắc, tham vọng, dễ dính pháp lý', 'Thiên Phủ': 'ổn định, giữ của', 'Thái Âm': 'tinh tế, tích lũy, cảm xúc',
    'Tham Lang': 'ham muốn, giao tế, đa tài', 'Cự Môn': 'ăn nói, thị phi, tranh luận', 'Thiên Tướng': 'chính trực, hỗ trợ người khác', 'Thiên Lương': 'che chở, giải nạn, đạo lý',
    'Thất Sát': 'quyết liệt, mạo hiểm', 'Phá Quân': 'phá cũ xây mới, biến động'
  };
  var LV3 = { tot: 0, 'rat-tot': 0, binh: 1, kem: 2, xau: 2 };
  var CHINH14 = Object.keys(SAO_KW);
  function chinhTinh(c) { return c.sao.filter(function (s) { return CHINH14.indexOf(s.ten) >= 0; }); }
  function dac(s) { return { M: 'rất sáng', V: 'sáng', 'Đ': 'đắc', B: 'bình', H: 'hãm' }[s.dac] || ''; }

  function tvYChinh(ls, bazi, R) {
    var cham = R.cham, hits = TVL && TVL.apLuat ? TVL.apLuat(ls) : {};
    var byTen = {}; ls.cungs.forEach(function (c) { byTen[c.ten] = c; });
    var nowYY = nowY(), age = nowYY - ls.input.lunarYear + 1;
    function cungTom(c) {
      var ch = cham[c.zhi], ct = chinhTinh(c), lv = LV3[ch.level];
      var rs = hits[c.zhi] || [], tot = rs.filter(function (x) { return x.loai === 'tot'; }), xau = rs.filter(function (x) { return x.loai === 'xau'; });
      var s = 'Cung ' + c.ten + ' nói về ' + CUNG_Y[c.ten] + '. Kết luận: <b>' + ch.label.toLowerCase() + '</b> – ' + CUNG_HQ[c.ten][lv] + '. ';
      s += ct.length ? 'Sao chính: ' + ct.map(function (x) { return x.ten + (dac(x) ? ' (' + dac(x) + ')' : '') + ' – ' + SAO_KW[x.ten]; }).join('; ') + '. ' : 'Cung không có sao chính nên phải mượn cung đối diện, tính chất kém ổn định. ';
      if (ch.cat.length) s += 'Sao hỗ trợ: ' + list(ch.cat, 3) + '. ';
      if (ch.pha.length) s += 'Điểm làm hỏng thế tốt: ' + list(ch.pha, 2) + '. ';
      else if (ch.hung.length) s += 'Sao xấu có mặt: ' + list(ch.hung, 3) + '. ';
      if (c.tuan || c.triet) s += (c.triet ? 'Triệt' : 'Tuần') + ' đóng tại cung: việc thuộc cung này thường chậm hoặc đứt đoạn. ';
      if (rs.length) s += 'Các bộ sao liên quan cho ' + tot.length + ' dấu hiệu tốt và ' + xau.length + ' dấu hiệu xấu' + (xau.length > tot.length * 1.5 ? ' – nghiêng hẳn về bất lợi' : tot.length > xau.length * 1.5 ? ' – nghiêng về thuận' : '') + '.';
      return s;
    }
    var gen = {};
    gen['tv-tongquan'] = function () {
      var m = ls.cungs[ls.menh], t = ls.cungs[ls.than], tot = [], xau = [];
      ls.cungs.forEach(function (c) { if (LV3[cham[c.zhi].level] === 0) tot.push(c.ten); if (LV3[cham[c.zhi].level] === 2) xau.push(c.ten); });
      var ct = chinhTinh(m), rel = strip(((R.sections[0] || {}).paras || [])[1] || '').split(':')[0];
      return 'Lá số ' + (ls.male ? 'nam' : 'nữ') + ' tuổi ' + ls.namCan + ' ' + ls.namChi + ', ' + ls.cucTen + '. Cung Mệnh ở ' + m.chi + ' ' + (ct.length ? 'có ' + ct.map(function (x) { return x.ten + ' (' + SAO_KW[x.ten] + ')'; }).join(', ') : 'không có sao chính') + ', ' + cham[m.zhi].label.toLowerCase() + '. Cung Thân ở ' + t.ten + ' – từ trung niên, ' + CUNG_Y[t.ten] + ' trở thành trọng tâm. ' + (rel ? rel + '. ' : '') +
        'Trong 12 cung có ' + tot.length + ' cung thuận (' + (list(tot, 4) || '—') + ') và ' + xau.length + ' cung nghịch (' + (list(xau, 4) || '—') + '). Lĩnh vực thuận là chỗ dựa; lĩnh vực nghịch là nơi dễ gặp rắc rối nhất.';
    };
    gen['tv-cachcuc'] = function () {
      var T = global.TuViText || {}, names = (R.cachCuc || []).map(function (k) { return (T.cachCuc && T.cachCuc[k] && T.cachCuc[k].ten) || k; });
      var rs = hits[ls.menh] || [], tot = rs.filter(function (x) { return x.loai === 'tot'; }).length, xau = rs.filter(function (x) { return x.loai === 'xau'; }).length;
      return 'Cách cục là các bộ sao kinh điển quyết định "chất" của cung Mệnh. ' + (names.length ? 'Lá số có: ' + list(names, 3) + '. ' : 'Lá số không có cách cục kinh điển nổi bật, nên tính chất Mệnh dựa chủ yếu vào sao chính và phụ tinh. ') +
        'Tại Mệnh có ' + tot + ' tổ hợp tốt và ' + xau + ' tổ hợp xấu được ghi nhận – ' + (xau > tot ? 'nghiêng về thử thách: năng lực có nhưng dễ bị cản trở, cần chọn đúng môi trường.' : tot > xau ? 'nghiêng về thuận: có nền tảng để phát triển nếu biết tận dụng.' : 'tốt xấu cân nhau: kết quả tùy giai đoạn vận hạn.') + ' Các tổ hợp hiếm gặp có trọng lượng lớn hơn tổ hợp phổ biến.';
    };
    gen['tv-daihan'] = function () {
      var dhs = ls.cungs.slice().sort(function (a, b) { return a.daiHan - b.daiHan; });
      var cur = dhs.filter(function (c) { return age >= c.daiHan && age < c.daiHan + 10; })[0];
      var sau = dhs.filter(function (c) { return c.daiHan > age; });
      var tot = sau.filter(function (c) { return LV3[cham[c.zhi].level] === 0; }).map(function (c) { return c.daiHan + '–' + (c.daiHan + 9) + ' tuổi'; });
      var xau = sau.filter(function (c) { return LV3[cham[c.zhi].level] === 2; }).map(function (c) { return c.daiHan + '–' + (c.daiHan + 9) + ' tuổi'; });
      return 'Đại hạn là các giai đoạn 10 năm, mỗi giai đoạn "đi qua" một cung và mang chủ đề của cung đó. ' + (cur ? 'Hiện tại (' + age + ' tuổi) bạn đang ở đại hạn cung ' + cur.ten + ' – chủ đề ' + CUNG_Y[cur.ten] + ', cấu trúc ' + cham[cur.zhi].label.toLowerCase().replace('cấu trúc ', '') + '. ' : '') +
        'Các giai đoạn sắp tới thuận: ' + (list(tot, 3) || 'không có') + '; khó: ' + (list(xau, 3) || 'không có') + '. Trong mỗi đại hạn cần xem thêm Tứ Hóa đại hạn: Hóa Kỵ rơi vào đâu thì lĩnh vực đó vướng suốt 10 năm.';
    };
    gen['tv-han'] = function () {
      if (!global.HanDanGian) return '';
      var ys = [], nang = [], tt = null, tue = [];
      for (var y = nowYY; y < nowYY + 10; y++) { var h = global.HanDanGian.tinh(ls.input.lunarYear, ls.yz, y, ls.male); ys.push(h); if (h.muc === 'xau') nang.push(y); if (h.tamTai) tt = h.tamTaiNam; if (h.thaiTue.some(function (x) { return x.nang >= 2; })) tue.push(y); }
      var h0 = ys[0], nhe = ys.filter(function (h) { return h.muc === 'tot'; }).map(function (h) { return h.nam; });
      return 'Đây là các loại hạn năm theo tục lệ dân gian (không thuộc Tử Vi chính thống) mà nhiều người vẫn xem khi chọn năm làm việc lớn. Năm ' + nowYY + ' (' + h0.tuoi + ' tuổi mụ): sao ' + h0.sao + ', ' + (h0.vanHan ? 'hạn ' + h0.vanHan + ', ' : '') + (h0.tamTai ? 'Tam Tai năm thứ ' + h0.tamTai + ', ' : 'không Tam Tai, ') + (h0.thaiTue.length ? h0.thaiTue.map(function (x) { return x.ten; }).join(', ') : 'không phạm Thái Tuế') + '. ' +
        'Tuổi này gặp Tam Tai vào các năm ' + h0.tamTaiNam.join(', ') + '. Trong 10 năm tới, năm hạn nặng: ' + (nang.join(', ') || 'không có') + '; năm trực/xung Thái Tuế: ' + (tue.join(', ') || 'không có') + '; năm hạn nhẹ, thuận để làm việc lớn: ' + (nhe.join(', ') || 'không có') + '. Nên đối chiếu với phần Tử Vi lưu niên và Bát Tự trước khi quyết định.';
    };
    gen['tv-tonghop'] = function () {
      if (!bazi) return '';
      var nh = bazi.nguHanh, ql = cham[byTen['Quan Lộc'].zhi], tb = cham[byTen['Tài Bạch'].zhi], pt = cham[byTen['Phu Thê'].zhi], ta = cham[byTen['Tật Ách'].zhi];
      var lab = function (x) { return x.label.replace('Cấu trúc ', ''); };
      return 'Phần này đặt Tử Vi cạnh Bát Tự để tìm điểm trùng. Bát Tự: Nhật chủ ' + bazi.dayMaster.name + ', ' + nh.level.toLowerCase() + ', cần hành ' + HANH[nh.than.dung] + '. Tử Vi: sự nghiệp ' + lab(ql) + ', tiền bạc ' + lab(tb) + ', hôn nhân ' + lab(pt) + ', sức khỏe ' + lab(ta) + '. Nhận định nào cả hai hệ thống cùng chỉ ra (cùng tốt hoặc cùng xấu) thì đáng tin cậy hơn; chỗ hai hệ thống mâu thuẫn nên xem là "chưa chắc", cần thêm dữ kiện thực tế để kiểm chứng.';
    };
    R.sections.forEach(function (s) {
      try {
        var m = s.id.match(/^tv-cung-(\d+)$/), ny = s.id.match(/^tv-nam(\d{4})$/);
        if (m) s.yChinh = cungTom(ls.cungs[+m[1]]);
        else if (ny) {
          var ln = TV.luuNien(ls, +ny[1]), th = ln.tieuHan, ky = ln.hoa[3], loc = ln.hoa[0];
          var f = boldFlags(s, 4).filter(function (x) { return /Kỵ|Lộc|Song|trùng/.test(x); });
          s.yChinh = 'Năm ' + ny[1] + ' (' + ln.can + ' ' + ln.chi + '), ' + ln.age + ' tuổi. Vận riêng của năm (tiểu hạn) rơi vào cung ' + th.ten + ' – chủ đề ' + CUNG_Y[th.ten] + ', ' + cham[th.zhi].label.toLowerCase() + '. ' +
            (loc.zhi != null ? 'Lộc của năm vào cung ' + ls.cungs[loc.zhi].ten + ' – cơ hội nằm ở ' + CUNG_Y[ls.cungs[loc.zhi].ten] + '. ' : '') + (ky.zhi != null ? 'Kỵ của năm vào cung ' + ls.cungs[ky.zhi].ten + ' – trở ngại nằm ở ' + CUNG_Y[ls.cungs[ky.zhi].ten] + '. ' : '') +
            (f.length ? 'Tín hiệu đặc biệt: ' + list(f) + '. ' : '') + (mod(ln.thaiTueZhi - ls.yz, 12) === 6 ? 'Năm xung tuổi – nhiều biến động. ' : ln.thaiTueZhi === ls.yz ? 'Năm tuổi – nên giữ gìn. ' : '') +
            (s.han ? 'Theo hạn dân gian: sao ' + s.han.sao + ' (' + { tot: 'tốt', binh: 'trung bình', xau: 'xấu' }[s.han.saoLoai] + ')' + (s.han.vanHan ? ', hạn ' + s.han.vanHan : '') + (s.han.tamTai ? ', Tam Tai năm ' + s.han.tamTai : '') + (s.han.thaiTue.length ? ', ' + s.han.thaiTue.map(function (x) { return x.ten; }).join(', ') : '') + ' – mức hạn ' + { tot: 'nhẹ', binh: 'vừa', xau: 'nặng' }[s.han.muc] + '. ' : '') +
            'Hãy dồn sức vào lĩnh vực có Lộc và phòng thủ ở lĩnh vực có Kỵ.';
        } else if (gen[s.id]) s.yChinh = gen[s.id]();
      } catch (e) { if (global.console) console.error('yChinh', s.id, e); }
    });
  }

  if (TVL && TVL.luan) {
    var gocTV = TVL.luan;
    TVL.luan = function (ls, bazi) { var R = gocTV(ls, bazi); try { tvYChinh(ls, bazi, R); } catch (e) { if (global.console) console.error(e); } return R; };
  }
})(this);
