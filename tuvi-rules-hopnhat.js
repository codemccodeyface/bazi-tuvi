/* Hợp nhất luật trùng lặp từ nhiều nguồn (chạy sau khi nạp mọi tuvi-rules-*.js / tuvi-vn-*.js).
   1) Trùng điều kiện tuyệt đối → gộp làm một: giữ văn bản chính, nối thêm diễn đạt khác biệt, gộp nguồn.
   2) Gần trùng (cùng bộ sao + cùng cung, văn bản tương đồng ≥ 30%) → gộp vào luật có điều kiện chặt hơn. */
(function (global) {
  'use strict';
  var R = global.TuViRules || [];
  function norm(a) { return (a || []).slice().sort().join('|'); }
  function sig(r) {
    return JSON.stringify([norm((r.sao || []).concat(r.dongCung || [])), r.cung || 'any', norm(r.chi), norm(r.canNam), norm(r.chiNam), r.gioiTinh || null, r.amDuong || null,
      r.tuanTriet == null ? null : r.tuanTriet, norm(r.tamPhuong), norm(r.khongCo), norm(r.coMotTrong),
      r.dac ? JSON.stringify(Object.keys(r.dac).sort().map(function (k) { return [k, norm(r.dac[k])]; })) : null, norm(r.giap), !!r.voChinhDieu]);
  }
  function core(r) { return norm((r.sao || []).concat(r.dongCung || [], r.tamPhuong || [])) + '#' + (r.cung || 'any'); }
  function toks(s) { return new Set((s || '').toLowerCase().replace(/[^\p{L}\s]/gu, ' ').split(/\s+/).filter(function (w) { return w.length > 2; })); }
  function jac(a, b) { var A = toks(a), B = toks(b), i = 0; A.forEach(function (w) { if (B.has(w)) i++; }); return i / ((A.size + B.size - i) || 1); }
  function soDieuKien(r) {
    var n = 0;
    ['chi', 'canNam', 'chiNam', 'dongCung', 'tamPhuong', 'khongCo', 'coMotTrong', 'giap'].forEach(function (k) { if (r[k] && r[k].length) n++; });
    ['gioiTinh', 'amDuong', 'dac'].forEach(function (k) { if (r[k]) n++; });
    if (r.tuanTriet != null) n++; if (r.cung && r.cung !== 'any') n++;
    return n;
  }
  function gop(chinh, phu) {
    chinh.nguonGop = (chinh.nguonGop || (chinh.nguon ? [chinh.nguon] : []));
    if (phu.nguon && chinh.nguonGop.indexOf(phu.nguon) < 0) chinh.nguonGop.push(phu.nguon);
    if (jac(chinh.y, phu.y) < 0.6) chinh.y = chinh.y.replace(/[.\s]+$/, '') + '. <i>Nguồn khác:</i> ' + phu.y;
    chinh.gopTu = (chinh.gopTu || []).concat([phu.id], phu.gopTu || []);
  }
  var stats = { truoc: R.length, trungTuyetDoi: 0, ganTrung: 0 };
  // 1) Trùng tuyệt đối
  var bySig = {}, out = [];
  R.forEach(function (r) {
    var s = sig(r);
    if (bySig[s]) { gop(bySig[s], r); stats.trungTuyetDoi++; return; }
    var c = Object.assign({}, r); bySig[s] = c; out.push(c);
  });
  // 2) Gần trùng
  var byCore = {};
  out.forEach(function (r) { (byCore[core(r)] = byCore[core(r)] || []).push(r); });
  var removed = {};
  Object.keys(byCore).forEach(function (k) {
    var g = byCore[k];
    for (var i = 0; i < g.length; i++) for (var j = i + 1; j < g.length; j++) {
      var a = g[i], b = g[j];
      if (removed[a.id] || removed[b.id] || a.loai !== b.loai) continue;
      if (jac(a.y, b.y) < 0.3) continue;
      var keep = soDieuKien(a) >= soDieuKien(b) ? a : b, drop = keep === a ? b : a;
      gop(keep, drop); removed[drop.id] = 1; stats.ganTrung++;
    }
  });
  out = out.filter(function (r) { return !removed[r.id]; });
  out.forEach(function (r) { if (r.nguonGop && r.nguonGop.length > 1) r.nguon = r.nguonGop[0]; });
  stats.sau = out.length;
  global.TuViRulesGoc = R;
  global.TuViRules = out;
  global.TuViRulesHopNhat = stats;
})(this);
