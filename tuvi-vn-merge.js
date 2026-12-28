/* Gộp các file bổ sung tuvi-vn-*.js: giữ mục đã có (bài chuyên sâu nạp trước), chỉ bổ sung trường/cung còn thiếu. */
(function (global) {
  'use strict';
  var acc = global.__TuViTextPlusAcc = global.__TuViTextPlusAcc || {};
  function gop() {
    var cur = global.TuViTextPlus || {};
    Object.keys(cur).forEach(function (k) {
      var a = acc[k], b = cur[k];
      if (!a) { acc[k] = b; return; }
      Object.keys(b).forEach(function (f) {
        if (f === 'cung') {
          a.cung = a.cung || {};
          Object.keys(b.cung || {}).forEach(function (c) { if (!a.cung[c]) a.cung[c] = b.cung[c]; });
        } else if (!a[f]) a[f] = b[f];
      });
    });
    global.TuViTextPlus = {};
  }
  global.TuViTextPlusGop = function (final) { gop(); if (final) global.TuViTextPlus = acc; };
})(this);
