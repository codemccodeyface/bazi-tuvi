/* Chế độ luận chặt (theo hướng Tử Vi Chân Thuyên – tuvi.vn "Tự học Tử Vi"):
   - Không áp công thức "Tuần/Triệt đảo ngược": loại luật chỉ dựa vào Tuần/Triệt để biến xấu thành tốt.
   - Không đếm cát/sát tinh chung chung: loại luật chỉ có 1 sao + "gặp bất kỳ ≥4 sao".
   - Siết điều kiện cách cục: Hỏa/Linh Tham, Quân thần khánh hội. */
(function (global) {
  'use strict';
  var R = global.TuViRules || [];
  var loai = { daoChieu: [], chungChung: [], siet: [] };
  function soDieuKienCuThe(r) {
    var n = 0;
    ['chi', 'canNam', 'chiNam', 'tamPhuong', 'giap', 'khongCo'].forEach(function (k) { if (r[k] && r[k].length) n++; });
    if (r.dac) n++; if (r.gioiTinh) n++; if (r.amDuong) n++; if (r.tuanTriet != null) n++; if (r.cung && r.cung !== 'any') n++;
    return n;
  }
  var out = R.filter(function (r) {
    var stars = (r.sao || []).concat(r.dongCung || []);
    if (r.tuanTriet === true && r.loai === 'tot') { loai.daoChieu.push(r.id); return false; }
    if (stars.length <= 1 && (r.coMotTrong || []).length >= 4 && soDieuKienCuThe(r) === 0) { loai.chungChung.push(r.id); return false; }
    return true;
  }).map(function (r) {
    var stars = (r.sao || []).concat(r.dongCung || [], r.tamPhuong || [], r.coMotTrong || []);
    var c = r;
    if (r.loai === 'tot' && stars.indexOf('Tham Lang') >= 0 && (stars.indexOf('Hỏa Tinh') >= 0 || stars.indexOf('Linh Tinh') >= 0)) {
      c = Object.assign({}, r);
      c.dac = Object.assign({}, r.dac || {}); if (!c.dac['Tham Lang']) c.dac['Tham Lang'] = ['M', 'V'];
      c.khongCo = (r.khongCo || []).concat(['Địa Không', 'Địa Kiếp', 'Hóa Kỵ']).filter(function (x, i, a) { return a.indexOf(x) === i; });
      c.tuanTriet = false;
      c.y = r.y + ' <i>(Điều kiện chặt: Tham Lang miếu/vượng, không Tuần/Triệt, không Không Kiếp/Hóa Kỵ hội chiếu.)</i>';
      loai.siet.push(r.id);
    }
    if (/quân thần/i.test(r.ten || '')) {
      c = Object.assign({}, c);
      c.tamPhuong = (c.tamPhuong || []).concat(['Tả Phù', 'Hữu Bật']).filter(function (x, i, a) { return a.indexOf(x) === i; });
      c.khongCo = (c.khongCo || []).concat(['Địa Không', 'Địa Kiếp']).filter(function (x, i, a) { return a.indexOf(x) === i; });
      loai.siet.push(r.id);
    }
    return c;
  });
  global.TuViRulesCheDoChat = { truoc: R.length, sau: out.length, loaiDaoChieu: loai.daoChieu.length, loaiChungChung: loai.chungChung.length, siet: loai.siet.length, chiTiet: loai };
  global.TuViRules = out;
})(this);
