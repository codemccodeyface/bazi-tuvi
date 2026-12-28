/* Từ điển thuật ngữ: gạch chân chấm các thuật ngữ khó trong phần luận, rê chuột/chạm để xem giải thích. */
(function (global) {
  'use strict';
  var TN = {
    // Bát Tự
    'Nhật chủ': 'Can của trụ Ngày – đại diện cho chính bạn trong lá số.',
    'Nhật can': 'Can của trụ Ngày – đại diện cho chính bạn.',
    'Nhật chi': 'Chi của trụ Ngày – còn gọi là cung phu thê (vợ/chồng, đời sống hôn nhân).',
    'Cung phu thê': 'Chi của trụ Ngày, đại diện cho vợ/chồng và đời sống hôn nhân.',
    'Thân vượng': 'Bản thân (Nhật chủ) mạnh: được nhiều hành cùng loại và hành sinh cho mình hỗ trợ.',
    'Thân nhược': 'Bản thân (Nhật chủ) yếu: bị các hành tiêu hao, khắc chế nhiều hơn được hỗ trợ.',
    'Trung hòa': 'Bản thân không quá mạnh, không quá yếu.',
    'Lực trợ thân': 'Tỷ lệ phần trăm sức mạnh đang hỗ trợ Nhật chủ (Tỷ Kiếp + Ấn).',
    'Dụng thần': 'Hành quan trọng nhất giúp lá số cân bằng – gặp hành này thường thuận lợi.',
    'Hỷ thần': 'Hành hỗ trợ (sinh ra) Dụng thần – cũng có lợi.',
    'Kỵ thần': 'Hành khắc Dụng thần – gặp nhiều thường bất lợi nhất.',
    'Cừu thần': 'Hành sinh ra Kỵ thần – gián tiếp bất lợi.',
    'Nhàn thần': 'Hành còn lại, tác động trung tính; "thiên kỵ" là trung tính nhưng hơi bất lợi.',
    'Ngũ thần': 'Năm vai trò của năm hành với lá số: Dụng, Hỷ, Kỵ, Cừu, Nhàn.',
    'Thập thần': 'Mười mối quan hệ giữa Nhật chủ với các can chi khác (Tài, Quan, Ấn, Thực, Tỷ…), dùng để luận tính cách và lục thân.',
    'Tỷ Kiên': 'Cùng hành, cùng âm dương với Nhật chủ – anh em, bạn bè, đối thủ ngang hàng.',
    'Kiếp Tài': 'Cùng hành, khác âm dương với Nhật chủ – cạnh tranh, giành tiền, hao tài.',
    'Thực Thần': 'Hành do Nhật chủ sinh ra, cùng âm dương – tài năng, hưởng thụ, con cái (với nữ).',
    'Thương Quan': 'Hành do Nhật chủ sinh ra, khác âm dương – tài hoa, phá cách, hay chống đối khuôn phép.',
    'Thiên Tài': 'Hành do Nhật chủ khắc, cùng âm dương – tiền bất ngờ, kinh doanh, cha; với nam còn là người tình.',
    'Chính Tài': 'Hành do Nhật chủ khắc, khác âm dương – thu nhập ổn định; với nam là vợ.',
    'Thất Sát': 'Hành khắc Nhật chủ, cùng âm dương – áp lực, đối thủ, quyền uy cứng rắn; với nữ là người tình/chồng.',
    'Chính Quan': 'Hành khắc Nhật chủ, khác âm dương – chức vụ, kỷ luật, danh dự; với nữ là chồng.',
    'Thiên Ấn': 'Hành sinh Nhật chủ, cùng âm dương (còn gọi Kiêu) – học thuật lạ, trực giác, cô độc.',
    'Chính Ấn': 'Hành sinh Nhật chủ, khác âm dương – mẹ, học vấn, sự che chở, bằng cấp.',
    'Tỷ Kiếp': 'Nhóm Tỷ Kiên + Kiếp Tài – người ngang hàng, cạnh tranh.',
    'Thực Thương': 'Nhóm Thực Thần + Thương Quan – tài năng, biểu đạt.',
    'Quan Sát': 'Nhóm Chính Quan + Thất Sát – áp lực, kỷ luật, quyền lực.',
    'Tài tinh': 'Nhóm Chính Tài + Thiên Tài – tiền bạc; với nam là vợ.',
    'Ấn tinh': 'Nhóm Chính Ấn + Thiên Ấn – che chở, học vấn.',
    'Thê tinh': 'Sao chỉ vợ trong lá số nam (Tài).',
    'Phu tinh': 'Sao chỉ chồng trong lá số nữ (Quan Sát).',
    'Lệnh tháng': 'Chi của trụ Tháng – quyết định mùa sinh và hành nào đang mạnh nhất.',
    'đắc lệnh': 'Nhật chủ sinh đúng mùa của hành mình hoặc hành sinh cho mình – có lợi thế.',
    'thất lệnh': 'Nhật chủ sinh không đúng mùa thuận – kém lợi thế.',
    'Cách cục': 'Khung cấu trúc chính của lá số, thường xác định theo tháng sinh.',
    'Ngoại cách': 'Cách đặc biệt khi lá số lệch hẳn về một phía (Tòng, Chuyên vượng…) – luận ngược với thông thường.',
    'Điều hậu': 'Điều chỉnh khí hậu của lá số: sinh mùa lạnh cần Hỏa, sinh mùa nóng cần Thủy.',
    'Phù ức': 'Nguyên tắc nâng đỡ bên yếu, kìm bớt bên mạnh để lá số cân bằng.',
    'Tàng can': 'Các can ẩn bên trong mỗi địa chi.',
    'Đại vận': 'Giai đoạn 10 năm của đời người, mỗi vận mang một cặp can chi riêng.',
    'Lưu niên': 'Can chi của từng năm cụ thể và tác động của nó lên lá số.',
    'Thái Tuế': 'Chi của năm đang xét; trùng, xung, hình, hại với tuổi thì năm đó dễ biến động.',
    'Không Vong': 'Hai chi "trống" theo trụ Ngày – điều chúng đại diện dễ hư, khó trông cậy.',
    'Trường sinh': 'Vòng 12 trạng thái sức mạnh của Nhật chủ (Trường Sinh, Đế Vượng, Mộ, Tuyệt…).',
    'lục xung': 'Hai chi đối nhau (Tý–Ngọ, Sửu–Mùi…) – va chạm, biến động.',
    'lục hợp': 'Hai chi kết hợp (Tý–Sửu, Dần–Hợi…) – gắn kết.',
    'lục hại': 'Hai chi làm hại nhau – hiềm khích, bị phá ngầm.',
    'tương phá': 'Hai chi phá nhau – rạn nứt nhỏ, hỏng việc giữa chừng.',
    'Tam hợp': 'Ba chi hợp thành một cục hành (ví dụ Thân–Tý–Thìn thành Thủy).',
    'Tam hội': 'Ba chi cùng phương hội thành một hành rất mạnh.',
    'bán hợp': 'Hai trong ba chi của tam hợp – hợp một phần.',
    'Phục ngâm': 'Vận/năm trùng y can chi với một trụ – việc cũ lặp lại, phiền muộn.',
    'Phản ngâm': 'Vận/năm xung cả can lẫn chi với một trụ – đảo lộn mạnh.',
    'Thiên khắc địa xung': 'Can khắc nhau và chi xung nhau cùng lúc – biến động lớn.',
    'Nạp âm': 'Hành "âm thanh" của cặp can chi (ví dụ Lư Trung Hỏa) – dùng tham khảo.',
    'Đào Hoa': 'Thần sát về sức hút, tình cảm, giao tiếp.',
    'Dịch Mã': 'Thần sát về di chuyển, thay đổi chỗ ở, công việc.',
    'Hoa Cái': 'Thần sát về sự cô độc, nghệ thuật, tâm linh.',
    'Thiên Ất Quý Nhân': 'Thần sát quý nhân – gặp khó dễ có người giúp.',
    'Dương Nhận': 'Thần sát cương mạnh, dễ va chạm, phẫu thuật; dùng đúng thì có uy quyền.',
    'Khôi Cương': 'Bốn ngày Canh Thìn, Canh Tuất, Nhâm Thìn, Mậu Tuất – tính cương quyết, cực đoan.',
    'Thai nguyên': 'Can chi tháng thụ thai (tính ngược 10 tháng) – dùng tham khảo.',
    'Mệnh cung': 'Cung mệnh trong Tử Bình, tính từ tháng và giờ sinh – dùng tham khảo.',
    'Cung Phi': 'Quẻ Bát Trạch theo năm sinh và giới tính, dùng chọn hướng nhà, hướng làm việc.',
    // Tử Vi
    'Chính tinh': '14 sao chính quyết định tính chất của cung (Tử Vi, Thiên Phủ, Thái Dương…).',
    'chính tinh': '14 sao chính quyết định tính chất của cung (Tử Vi, Thiên Phủ, Thái Dương…).',
    'Vô chính diệu': 'Cung không có chính tinh – phải mượn sao cung đối diện, tính chất kém ổn định.',
    'vô chính diệu': 'Cung không có chính tinh – phải mượn sao cung đối diện, tính chất kém ổn định.',
    'tam phương tứ chính': 'Cung đang xét cùng cung đối diện và hai cung tam hợp – các cung chiếu vào nhau.',
    'Tam phương tứ chính': 'Cung đang xét cùng cung đối diện và hai cung tam hợp – các cung chiếu vào nhau.',
    'Tứ Hóa': 'Bốn sao biến hóa theo can năm: Hóa Lộc, Hóa Quyền, Hóa Khoa, Hóa Kỵ.',
    'Hóa Lộc': 'Biến hóa tốt về tiền, cơ hội, sự thuận lợi.',
    'Hóa Quyền': 'Biến hóa về quyền lực, sự chủ động, kiểm soát.',
    'Hóa Khoa': 'Biến hóa về danh tiếng, học vấn, được giúp đỡ.',
    'Hóa Kỵ': 'Biến hóa xấu: vướng mắc, thị phi, mất mát, ám ảnh.',
    'Tuần': 'Tuần Không – vùng bị "ngăn", làm chậm và giảm tác dụng của sao trong cung.',
    'Triệt': 'Triệt Lộ – vùng bị "cắt", làm đứt đoạn tác dụng của sao trong cung, nhất là giai đoạn đầu đời.',
    'Đại hạn': 'Giai đoạn 10 năm trong Tử Vi, đi qua từng cung.',
    'Tiểu hạn': 'Hạn từng năm trong Tử Vi.',
    'giáp cung': 'Cung bị kẹp giữa hai sao ở hai cung bên cạnh.',
    'Sát tinh': 'Nhóm sao dữ: Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp.',
    'sát tinh': 'Nhóm sao dữ: Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp.',
    'cát tinh': 'Nhóm sao tốt: Tả Phù, Hữu Bật, Văn Xương, Văn Khúc, Thiên Khôi, Thiên Việt…',
    'Miếu': 'Sao ở vị trí tốt nhất, phát huy mạnh.',
    'Thân cư': 'Cung Thân nằm ở cung nào – lĩnh vực đời sống được chú trọng từ trung niên.',
    'Cục': 'Ngũ hành cục (Thủy nhị, Mộc tam…) – dùng an sao Tử Vi và tính tuổi bắt đầu đại hạn.'
  };
  var keys = Object.keys(TN).sort(function (a, b) { return b.length - a.length; });
  var esc = function (s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); };
  var RE = new RegExp('(?<![\\p{L}\\p{M}])(' + keys.map(esc).join('|') + ')(?![\\p{L}\\p{M}])', 'gu');

  function apDung(root) {
    if (!root) return;
    root.querySelectorAll('.luan-sec .luan-body').forEach(function (sec) {
      var seen = {};
      var walker = document.createTreeWalker(sec, NodeFilter.SHOW_TEXT, {
        acceptNode: function (n) { return n.parentNode.closest('abbr, a, .lv, .tag, summary, table') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
      });
      var nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (node) {
        var text = node.nodeValue, last = 0, frag = null, m;
        RE.lastIndex = 0;
        while ((m = RE.exec(text))) {
          var k = m[1], kk = k.toLowerCase();
          if (seen[kk] || seen._n >= 6) continue;
          seen[kk] = 1; seen._n = (seen._n || 0) + 1;
          frag = frag || document.createDocumentFragment();
          frag.appendChild(document.createTextNode(text.slice(last, m.index)));
          var ab = document.createElement('abbr');
          ab.className = 'tn'; ab.tabIndex = 0; ab.textContent = k; ab.setAttribute('data-tip', TN[k]); ab.title = TN[k];
          frag.appendChild(ab);
          last = m.index + k.length;
        }
        if (frag) { frag.appendChild(document.createTextNode(text.slice(last))); node.parentNode.replaceChild(frag, node); }
      });
    });
  }

  function bangThuatNgu() {
    var seen = {}, h = '<dl class="gloss">';
    Object.keys(TN).forEach(function (k) { var kk = k.toLowerCase(); if (seen[kk]) return; seen[kk] = 1; h += '<dt>' + k + '</dt><dd>' + TN[k] + '</dd>'; });
    return h + '</dl>';
  }

  global.ThuatNgu = { TN: TN, apDung: apDung, bang: bangThuatNgu };
})(this);
