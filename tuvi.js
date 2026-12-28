/* Lập lá số Tử Vi Đẩu Số (trường phái Việt Nam – theo "Số Tử Vi dưới mắt khoa học", cụ Thiên Lương).
   Quy tắc an sao đối chiếu với dự án mã nguồn mở lasotuvi (MIT, © 2016 doanguyen); mã viết lại bằng JavaScript. */
(function (global) {
  'use strict';
  var CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
  var CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  var CHI_HANH = ['Thủy', 'Thổ', 'Mộc', 'Mộc', 'Thổ', 'Hỏa', 'Hỏa', 'Thổ', 'Kim', 'Kim', 'Thổ', 'Thủy'];
  var CUNG_TEN = ['Mệnh', 'Phụ Mẫu', 'Phúc Đức', 'Điền Trạch', 'Quan Lộc', 'Nô Bộc', 'Thiên Di', 'Tật Ách', 'Tài Bạch', 'Tử Tức', 'Phu Thê', 'Huynh Đệ'];
  var CUC = { 'Thủy': 2, 'Mộc': 3, 'Kim': 4, 'Thổ': 5, 'Hỏa': 6 };
  var CUC_TEN = { 2: 'Thủy Nhị Cục', 3: 'Mộc Tam Cục', 4: 'Kim Tứ Cục', 5: 'Thổ Ngũ Cục', 6: 'Hỏa Lục Cục' };
  var MENH_CHU = ['Tham Lang', 'Cự Môn', 'Lộc Tồn', 'Văn Khúc', 'Liêm Trinh', 'Vũ Khúc', 'Phá Quân', 'Vũ Khúc', 'Liêm Trinh', 'Văn Khúc', 'Lộc Tồn', 'Cự Môn'];
  var THAN_CHU = ['Linh Tinh', 'Thiên Tướng', 'Thiên Lương', 'Thiên Đồng', 'Văn Xương', 'Thiên Cơ', 'Hỏa Tinh', 'Thiên Tướng', 'Thiên Lương', 'Thiên Đồng', 'Văn Xương', 'Thiên Cơ'];

  // Đắc tính theo chi Tý..Hợi (M miếu, V vượng, Đ đắc, B bình, H hãm)
  var DAC = {
    'Tử Vi': 'BĐMBVMMĐMBVB', 'Liêm Trinh': 'VĐVHMHVĐVHMH', 'Thiên Đồng': 'VHMĐHĐHHMHHĐ', 'Vũ Khúc': 'VMVĐMHVMVĐMH',
    'Thái Dương': 'HĐVVVMMĐHHHH', 'Thiên Cơ': 'ĐĐHMMVĐĐVMMH', 'Thiên Phủ': 'MĐMBVĐMĐMBVĐ', 'Thái Âm': 'VĐHHHHHĐVMMM',
    'Tham Lang': 'HMĐHVHHMĐHVH', 'Cự Môn': 'VHVMHHVHĐMHĐ', 'Thiên Tướng': 'VĐMHVĐVĐMHVĐ', 'Thiên Lương': 'VĐVVMHMĐVHMH',
    'Thất Sát': 'MĐMHHVMĐMHHV', 'Phá Quân': 'MVHHĐHMVHHĐH',
    'Đà La': 'HĐHHĐHHĐHHĐH', 'Kình Dương': 'HĐHHĐHHĐHHĐH', 'Linh Tinh': 'HHĐĐĐĐĐHHHHH', 'Hỏa Tinh': 'HHĐĐĐĐĐHHHHH',
    'Văn Xương': 'HĐHĐHĐHĐHHĐĐ', 'Văn Khúc': 'HĐHĐHĐHĐHHĐĐ', 'Địa Không': 'HHĐHHĐHHĐHHĐ', 'Địa Kiếp': 'HHĐHHĐHHĐHHĐ',
    'Hóa Kỵ': '.Đ..Đ..Đ..Đ.', 'Đại Hao': '..ĐĐ....ĐĐ..', 'Tiểu Hao': '..ĐĐ....ĐĐ..', 'Thiên Khốc': 'ĐĐ.Đ..ĐĐ.Đ..',
    'Thiên Hư': 'ĐĐ.Đ..ĐĐ.Đ..', 'Thiên Mã': '..Đ..Đ......', 'Thiên Hình': '..ĐĐ....ĐĐ..', 'Thiên Riêu': '..ĐĐ.....ĐĐ.'
  };
  var DAC_TEN = { M: 'Miếu', V: 'Vượng', 'Đ': 'Đắc', B: 'Bình', H: 'Hãm' };

  var CHINH_TINH = ['Tử Vi', 'Thiên Cơ', 'Thái Dương', 'Vũ Khúc', 'Thiên Đồng', 'Liêm Trinh', 'Thiên Phủ', 'Thái Âm', 'Tham Lang', 'Cự Môn', 'Thiên Tướng', 'Thiên Lương', 'Thất Sát', 'Phá Quân'];
  var HUNG = ['Kình Dương', 'Đà La', 'Địa Không', 'Địa Kiếp', 'Hỏa Tinh', 'Linh Tinh'];
  var CAT = ['Văn Xương', 'Văn Khúc', 'Thiên Khôi', 'Thiên Việt', 'Tả Phù', 'Hữu Bật', 'Lộc Tồn', 'Thiên Mã', 'Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa'];
  var SAO_HANH = {
    'Tử Vi': 'Thổ', 'Thiên Cơ': 'Mộc', 'Thái Dương': 'Hỏa', 'Vũ Khúc': 'Kim', 'Thiên Đồng': 'Thủy', 'Liêm Trinh': 'Hỏa', 'Thiên Phủ': 'Thổ',
    'Thái Âm': 'Thủy', 'Tham Lang': 'Thủy', 'Cự Môn': 'Thủy', 'Thiên Tướng': 'Thủy', 'Thiên Lương': 'Mộc', 'Thất Sát': 'Kim', 'Phá Quân': 'Thủy'
  };
  // Tứ hóa theo can: [Lộc, Quyền, Khoa, Kỵ]
  var TU_HOA = [
    ['Liêm Trinh', 'Phá Quân', 'Vũ Khúc', 'Thái Dương'], ['Thiên Cơ', 'Thiên Lương', 'Tử Vi', 'Thái Âm'],
    ['Thiên Đồng', 'Thiên Cơ', 'Văn Xương', 'Liêm Trinh'], ['Thái Âm', 'Thiên Đồng', 'Thiên Cơ', 'Cự Môn'],
    ['Tham Lang', 'Thái Âm', 'Hữu Bật', 'Thiên Cơ'], ['Vũ Khúc', 'Tham Lang', 'Thiên Lương', 'Văn Khúc'],
    ['Thái Dương', 'Vũ Khúc', 'Thiên Đồng', 'Thái Âm'], ['Cự Môn', 'Thái Dương', 'Văn Khúc', 'Văn Xương'],
    ['Thiên Lương', 'Tử Vi', 'Thiên Phủ', 'Vũ Khúc'], ['Phá Quân', 'Cự Môn', 'Thái Âm', 'Tham Lang']
  ];
  var HOA_TEN = ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'];
  var LOC_TON = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
  // Bài phú: Giáp Mậu Canh ngưu dương, Ất Kỷ thử hầu hương, Bính Đinh trư kê vị, Nhâm Quý thố xà tàng, Lục Tân phùng mã hổ.
  var KHOI = [1, 0, 11, 11, 1, 0, 1, 6, 3, 3];
  var THIEN_QUAN = [7, 4, 5, 2, 3, 9, 11, 9, 10, 6];
  var THIEN_PHUC = [9, 8, 0, 11, 3, 2, 6, 5, 6, 5];
  var LUU_HA = [9, 10, 7, 4, 5, 6, 8, 3, 11, 2];
  var THIEN_TRU = [5, 6, 0, 5, 6, 8, 2, 6, 9, 10];
  var TRIET = [[8, 9], [6, 7], [4, 5], [2, 3], [0, 1]];
  var BAC_SY = ['Bác Sỹ', 'Lực Sĩ', 'Thanh Long', 'Tiểu Hao', 'Tướng Quân', 'Tấu Thư', 'Phi Liêm', 'Hỷ Thần', 'Bệnh Phù', 'Đại Hao', 'Phục Binh', 'Quan Phủ'];
  var THAI_TUE = ['Thái Tuế', 'Thiếu Dương', 'Tang Môn', 'Thiếu Âm', 'Quan Phù', 'Tử Phù', 'Tuế Phá', 'Long Đức', 'Bạch Hổ', 'Phúc Đức', 'Điếu Khách', 'Trực Phù'];
  var TRANG_SINH = ['Tràng Sinh', 'Mộc Dục', 'Quan Đới', 'Lâm Quan', 'Đế Vượng', 'Suy', 'Bệnh', 'Tử', 'Mộ', 'Tuyệt', 'Thai', 'Dưỡng'];
  var NAP_AM_HANH = ['Kim', 'Hỏa', 'Mộc', 'Thổ', 'Kim', 'Hỏa', 'Thủy', 'Thổ', 'Kim', 'Mộc', 'Thủy', 'Thổ', 'Hỏa', 'Mộc', 'Thủy', 'Kim', 'Hỏa', 'Mộc', 'Thổ', 'Kim', 'Hỏa', 'Thủy', 'Thổ', 'Kim', 'Mộc', 'Thủy', 'Thổ', 'Hỏa', 'Mộc', 'Thủy'];

  function mod(a, n) { return ((a % n) + n) % n; }
  function gzIdx(g, z) { return mod(6 * g - 5 * z, 60); }

  /* input: { lunarDay, lunarMonth, lunarYear, leap, hourZhi (0..11), male (bool) } */
  function lapLaSo(input) {
    var nn = input.lunarDay, tt = input.lunarMonth;
    if (input.leap && nn > 15) tt = tt % 12 + 1; // tháng nhuận: nửa sau tính sang tháng sau
    var yg = mod(input.lunarYear - 4, 10), yz = mod(input.lunarYear - 4, 12);
    var hz = input.hourZhi, male = !!input.male;
    var duongNam = yg % 2 === 0;
    var dir = (male ? 1 : -1) * (duongNam ? 1 : -1); // Dương Nam / Âm Nữ thuận

    var cungs = [];
    for (var z = 0; z < 12; z++) cungs.push({ zhi: z, chi: CHI[z], hanh: CHI_HANH[z], sao: [], ten: null, than: false, tuan: false, triet: false });
    var menh = mod(2 + (tt - 1) - hz, 12), than = mod(2 + (tt - 1) + hz, 12);
    for (var i = 0; i < 12; i++) cungs[mod(menh + i, 12)].ten = CUNG_TEN[i];
    cungs[than].than = true;
    var canDan = mod((yg % 5) * 2 + 2, 10);
    cungs.forEach(function (c) { c.gan = mod(canDan + mod(c.zhi - 2, 12), 10); c.can = CAN[c.gan]; });
    var pos = {};
    function an(z, ten, extra) {
      z = mod(z, 12);
      var s = { ten: ten, dac: null };
      if (DAC[ten]) { var d = DAC[ten][z]; if (d !== '.') s.dac = d; }
      if (extra) for (var k in extra) s[k] = extra[k];
      cungs[z].sao.push(s);
      pos[ten] = z;
      return z;
    }
    function cungOf(name) { return cungs.find(function (c) { return c.ten === name; }); }

    // Cục
    var menhGz = gzIdx(cungs[menh].gan, menh);
    var cucHanh = NAP_AM_HANH[Math.floor(menhGz / 2)];
    var cuc = CUC[cucHanh];

    // Tử Vi & 14 chính tinh
    var q = Math.ceil(nn / cuc), k = q * cuc - nn;
    var tv = mod(2 + (q - 1) + (k % 2 ? -k : k), 12);
    an(tv, 'Tử Vi'); an(tv + 4, 'Liêm Trinh'); an(tv + 7, 'Thiên Đồng'); an(tv + 8, 'Vũ Khúc'); an(tv + 9, 'Thái Dương'); an(tv - 1, 'Thiên Cơ');
    var tp = mod(4 - tv, 12);
    an(tp, 'Thiên Phủ'); an(tp + 1, 'Thái Âm'); an(tp + 2, 'Tham Lang'); an(tp + 3, 'Cự Môn'); an(tp + 4, 'Thiên Tướng'); an(tp + 5, 'Thiên Lương'); an(tp + 6, 'Thất Sát'); an(tp + 10, 'Phá Quân');

    // Vòng Lộc Tồn – Bác Sỹ
    var lt = LOC_TON[yg];
    an(lt, 'Lộc Tồn');
    BAC_SY.forEach(function (n, j) { an(lt + j * dir, n); });
    // Vòng Thái Tuế
    THAI_TUE.forEach(function (n, j) { an(yz + j, n); });
    an(yz + 1, 'Thiên Không'); an(yz + 5, 'Nguyệt Đức'); an(yz + 9, 'Thiên Đức');
    // Vòng Tràng Sinh
    var ts = { 6: 2, 4: 5, 2: 8, 5: 8, 3: 11 }[cuc];
    TRANG_SINH.forEach(function (n, j) { an(ts + j * dir, n); });
    // Lục sát
    var kd = an(lt + 1, 'Kình Dương'); an(lt - 1, 'Đà La');
    var kiep = an(11 + hz, 'Địa Kiếp'); an(22 - kiep, 'Địa Không');
    var hl = [[2, 1, 3], [6, 1, 3], [10, 1, 3], [0, 2, 10], [4, 2, 10], [8, 2, 10], [5, 10, 3], [9, 10, 3], [1, 10, 3], [11, 9, 10], [3, 9, 10], [7, 9, 10]];
    var st = hl.find(function (x) { return x[0] === yz; });
    if (dir === 1) { an(st[1] + hz, 'Hỏa Tinh'); an(st[2] - hz, 'Linh Tinh'); } else { an(st[1] - hz, 'Hỏa Tinh'); an(st[2] + hz, 'Linh Tinh'); }
    // Sao đôi
    var longTri = an(4 + yz, 'Long Trì'); an(2 - longTri, 'Phượng Các'); an(2 - longTri, 'Giải Thần');
    var taPhu = an(4 + tt - 1, 'Tả Phù'); an(2 - taPhu, 'Hữu Bật');
    var vk = an(4 + hz, 'Văn Khúc'); var vx = an(2 - vk, 'Văn Xương');
    var tamThai = an(4 + (tt - 1) + (nn - 1), 'Tam Thai'); an(2 - tamThai, 'Bát Tọa');
    var aq = an(vx + nn - 2, 'Ân Quang'); an(2 - aq, 'Thiên Quý');
    var kh = an(KHOI[yg], 'Thiên Khôi'); an(8 - kh, 'Thiên Việt');
    an(6 + yz, 'Thiên Hư'); an(6 - yz, 'Thiên Khốc');
    an(menh + yz, 'Thiên Tài'); an(than + yz, 'Thiên Thọ');
    var hloan = an(3 - yz, 'Hồng Loan'); an(hloan + 6, 'Thiên Hỷ');
    an(THIEN_QUAN[yg], 'Thiên Quan'); an(THIEN_PHUC[yg], 'Thiên Phúc');
    var hinh = an(9 + tt - 1, 'Thiên Hình'); an(hinh + 4, 'Thiên Riêu'); an(hinh + 4, 'Thiên Y');
    var co = [2, 2, 5, 5, 5, 8, 8, 8, 11, 11, 11, 2][yz];
    an(co, 'Cô Thần'); an(co - 4, 'Quả Tú');
    var vt = an(kd + 2, 'Văn Tinh'); var dp = an(vt + 2, 'Đường Phù'); an(dp + 3, 'Quốc Ấn');
    an(vk + 2, 'Thai Phụ'); an(vk - 2, 'Phong Cáo');
    an(8 + 2 * (tt - 1), 'Thiên Giải'); an(taPhu + 3, 'Địa Giải');
    an(4, 'Thiên La'); an(10, 'Địa Võng');
    an(cungOf('Nô Bộc').zhi, 'Thiên Thương'); an(cungOf('Tật Ách').zhi, 'Thiên Sứ');
    var ma = an([2, 11, 8, 5][yz % 4], 'Thiên Mã'); an(ma + 2, 'Hoa Cái'); var ks = an(ma + 3, 'Kiếp Sát'); an(ks + 4, 'Đào Hoa');
    an([9, 1, 5][yz % 3], 'Phá Toái');
    an(yz - (tt - 1) + hz, 'Đẩu Quân');
    TU_HOA[yg].forEach(function (s, j) { an(pos[s], HOA_TEN[j], { hoa: true, cua: s }); });
    an(LUU_HA[yg], 'Lưu Hà'); an(THIEN_TRU[yg], 'Thiên Trù');
    // Tuần (không vong của năm) – Triệt
    var x0 = mod(gzIdx(yg, yz) - gzIdx(yg, yz) % 10, 12);
    [mod(x0 + 10, 12), mod(x0 + 11, 12)].forEach(function (z) { cungs[z].tuan = true; });
    TRIET[yg % 5].forEach(function (z) { cungs[z].triet = true; });

    // Đại hạn
    cungs.forEach(function (c) { var d = mod((c.zhi - menh) * dir, 12); c.daiHan = cuc + d * 10; });
    // Tiểu hạn: khởi theo tam hợp năm sinh, Nam thuận Nữ nghịch
    var khoi = [10, 7, 4, 1][yz % 4]; // Thân Tý Thìn→Tuất, Tỵ Dậu Sửu→Mùi, Dần Ngọ Tuất→Thìn, Hợi Mão Mùi→Sửu
    cungs.forEach(function (c) { var d = mod((c.zhi - khoi) * (male ? 1 : -1), 12); c.tieuHan = mod(yz + d, 12); c.tieuHanChi = CHI[c.tieuHan]; });

    // Bản mệnh (nạp âm năm)
    var yearGz = gzIdx(yg, yz);
    var banMenh = NAP_AM_HANH[Math.floor(yearGz / 2)];

    return {
      input: input, cungs: cungs, pos: pos,
      menh: menh, than: than, cuc: cuc, cucTen: CUC_TEN[cuc], cucHanh: cucHanh,
      namCan: CAN[yg], namChi: CHI[yz], yg: yg, yz: yz, duongNam: duongNam, male: male, dir: dir,
      banMenh: banMenh, banMenhTen: global.BaziEngine ? global.BaziEngine.napAm(yearGz) : banMenh,
      menhChu: MENH_CHU[yz], menhChuCung: MENH_CHU[menh], thanChu: THAN_CHU[yz], gioChi: CHI[hz], thangTinh: tt, ngay: nn,
      amDuongThuan: (duongNam ? 1 : 0) === (menh % 2 === 0 ? 1 : 0)
    };
  }

  // Lưu niên: tứ hóa theo can năm xem, vị trí lưu Thái Tuế, cung tiểu hạn, đại hạn đang chạy
  function luuNien(ls, year) {
    var g = mod(year - 4, 10), z = mod(year - 4, 12);
    var age = year - ls.input.lunarYear + 1;
    var dh = ls.cungs.find(function (c) { return age >= c.daiHan && age < c.daiHan + 10; }) || null;
    var th = ls.cungs.find(function (c) { return c.tieuHan === z; });
    var hoa = TU_HOA[g].map(function (s, j) { return { ten: 'Lưu ' + HOA_TEN[j], sao: s, zhi: ls.pos[s] }; });
    var locTon = LOC_TON[g];
    return { year: year, can: CAN[g], chi: CHI[z], age: age, daiHan: dh, tieuHan: th, thaiTueZhi: z, hoa: hoa,
      luuLocTon: locTon, luuKinh: mod(locTon + 1, 12), luuDa: mod(locTon - 1, 12), luuMa: [2, 11, 8, 5][z % 4] };
  }

  global.TuVi = {
    lapLaSo: lapLaSo, luuNien: luuNien, CHI: CHI, CAN: CAN, CUNG_TEN: CUNG_TEN, CHINH_TINH: CHINH_TINH,
    HUNG: HUNG, CAT: CAT, DAC_TEN: DAC_TEN, SAO_HANH: SAO_HANH, TU_HOA: TU_HOA, HOA_TEN: HOA_TEN, mod: mod
  };
})(this);
