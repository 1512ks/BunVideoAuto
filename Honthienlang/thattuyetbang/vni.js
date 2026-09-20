/* ══════════════════════════════════════════════════════════════════════
   vni.js — Unicode → VNI-Windows

   VNI-OngdoHL.ttf là font BẢNG MÃ CŨ, không phải Unicode.
   Nó chỉ có 144 ký tự: chữ cái ASCII + 34 glyph DẤU rộng ~18/1000 em
   (đè lên chữ trước) + vài chữ đúc sẵn (đ ơ ư và cả họ chữ i).

   Bảng dưới đây suy ra từ chính file font, không đoán:
     1. Tập codepoint dấu khớp đúng 2 tầng đối xứng
        hoa 0xC0–0xDC / thường 0xE0–0xFC (17 mã mỗi tầng).
     2. Vân tay advance width: sắc = 20, ngã = 14, còn lại = 18
        → ghép cặp hoa/thường chính xác.
     3. So khớp ảnh glyph: tách phần dấu (trừ nền chữ cái) rồi đối chiếu
        IoU với 5 dấu đơn. Kết quả ≥0.87 cho huyền/hỏi/ngã/nặng ở cả ba
        họ (mũ, trăng, chữ i); sắc còn lại theo phép loại trừ.

   Dùng:  el.textContent = toVNI('Huyết Hà')   + CSS font-family: VNIOngdo
   Không bao giờ lưu chuỗi VNI vào dữ liệu — chỉ chuyển ngay lúc hiển thị.
   ══════════════════════════════════════════════════════════════════════ */
(function (root) {
  'use strict';

  var c = function (n) { return String.fromCharCode(n); };

  /* Thứ tự thanh điệu dùng chung: ngang · sắc · huyền · hỏi · ngã · nặng */
  var MARK = {
    lo: {                                                   /* chữ thường */
      plain: ['', c(0xF9), c(0xF8), c(0xFB), c(0xF5), c(0xEF)],
      hat:   [c(0xE2), c(0xE1), c(0xE0), c(0xE5), c(0xE3), c(0xE4)],
      breve: [c(0xEA), c(0xE9), c(0xE8), c(0xFA), c(0xFC), c(0xEB)]
    },
    up: {                                                      /* chữ hoa */
      plain: ['', c(0xD9), c(0xD8), c(0xDB), c(0xD5), c(0xCF)],
      hat:   [c(0xC2), c(0xC1), c(0xC0), c(0xC5), c(0xC3), c(0xC4)],
      breve: [c(0xCA), c(0xC9), c(0xC8), c(0xDA), c(0xDC), c(0xCB)]
    }
  };

  /* Họ chữ i đúc sẵn — dấu không chồng được lên nét chấm của i */
  var I_LO = ['i', c(0xED), c(0xEC), c(0xE6), c(0xF3), c(0xF2)];
  var I_UP = ['I', c(0xCD), c(0xCC), c(0xC6), c(0xD3), c(0xD2)];

  /* Chữ đúc sẵn không dấu */
  var SOLO = { 'đ': c(0xF1), 'Đ': c(0xD1), 'ơ': c(0xF4), 'Ơ': c(0xD4), 'ư': c(0xF6), 'Ư': c(0xD6) };

  /* Nguyên âm Unicode theo đúng thứ tự thanh điệu ở trên */
  var ROWS = [
    ['aáàảãạ', 'a', 'plain'], ['ăắằẳẵặ', 'a', 'breve'], ['âấầẩẫậ', 'a', 'hat'],
    ['eéèẻẽẹ', 'e', 'plain'], ['êếềểễệ', 'e', 'hat'],
    ['oóòỏõọ', 'o', 'plain'], ['ôốồổỗộ', 'o', 'hat'], ['ơớờởỡợ', SOLO['ơ'], 'plain'],
    ['uúùủũụ', 'u', 'plain'], ['ưứừửữự', SOLO['ư'], 'plain'],
    ['yýỳỷỹỵ', 'y', 'plain'],
    ['AÁÀẢÃẠ', 'A', 'plain'], ['ĂẮẰẲẴẶ', 'A', 'breve'], ['ÂẤẦẨẪẬ', 'A', 'hat'],
    ['EÉÈẺẼẸ', 'E', 'plain'], ['ÊẾỀỂỄỆ', 'E', 'hat'],
    ['OÓÒỎÕỌ', 'O', 'plain'], ['ÔỐỒỔỖỘ', 'O', 'hat'], ['ƠỚỜỞỠỢ', SOLO['Ơ'], 'plain'],
    ['UÚÙỦŨỤ', 'U', 'plain'], ['ƯỨỪỬỮỰ', SOLO['Ư'], 'plain'],
    ['YÝỲỶỸỴ', 'Y', 'plain']
  ];

  var TABLE = Object.create(null);

  ROWS.forEach(function (row) {
    var uni = Array.from(row[0]), base = row[1], fam = row[2];
    var set = MARK[uni[0] === uni[0].toLowerCase() ? 'lo' : 'up'][fam];
    uni.forEach(function (ch, t) { TABLE[ch] = base + set[t]; });
  });

  Array.from('iíìỉĩị').forEach(function (ch, t) { TABLE[ch] = I_LO[t]; });
  Array.from('IÍÌỈĨỊ').forEach(function (ch, t) { TABLE[ch] = I_UP[t]; });
  Object.keys(SOLO).forEach(function (ch) { TABLE[ch] = SOLO[ch]; });

  /**
   * Chuyển chuỗi Unicode tiếng Việt sang VNI-Windows.
   * Ký tự ngoài bảng (số, dấu câu, chữ Latin không dấu) giữ nguyên.
   */
  function toVNI(s) {
    if (s == null) return '';
    var out = '', str = String(s).normalize('NFC');
    for (var i = 0; i < str.length; i++) {
      var ch = str[i];
      out += (ch in TABLE) ? TABLE[ch] : ch;
    }
    return out;
  }

  /* ────────────────────────────────────────────────────────────────
     rich() — tên thành viên lấy từ API Discord, hệ chữ nào cũng có thể gặp:
     thuần Việt, thuần Hán, hoặc lẫn lộn trong cùng một tên.

     KHÔNG được để hai hệ chữ chung một phần tử. Khi chuỗi có chữ Hán,
     trình duyệt bỏ VNI-Ongdo cho CẢ dòng, mà font thay thế đọc 0xF9 là
     chữ "ù" thường chứ không phải dấu sắc → "Sát" phơi ra thành "Saùt".

     Vì vậy: cắt chuỗi thành từng đoạn cùng hệ chữ, mỗi đoạn một <span>
     với đúng font của nó. Chỉ đoạn Việt mới đi qua toVNI().
     ──────────────────────────────────────────────────────────────── */

  /** Hán · Nhật kana · dấu câu CJK · dạng toàn rộng */
  function isCJK(cp) {
    return (cp >= 0x3000 && cp <= 0x303F) || (cp >= 0x3040 && cp <= 0x30FF) ||
           (cp >= 0x3400 && cp <= 0x4DBF) || (cp >= 0x4E00 && cp <= 0x9FFF) ||
           (cp >= 0xF900 && cp <= 0xFAFF) || (cp >= 0xFF00 && cp <= 0xFF60) ||
           (cp >= 0x20000 && cp <= 0x323AF);
  }

  /** 'v' = Việt/Latin (dùng VNI-Ongdo) · 'h' = CJK · 'u' = còn lại */
  function kind(ch) {
    if (ch in TABLE) return 'v';
    var cp = ch.codePointAt(0);
    if (isCJK(cp)) return 'h';
    if (cp >= 0x20 && cp <= 0x7E) return 'v';        /* ASCII in được */
    return 'u';                                       /* emoji, Hàn, Kirin… */
  }

  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (m) { return ESC[m]; }); };

  /**
   * Trả về HTML: mỗi đoạn một <span class="fs-v|fs-h|fs-u">.
   * Đã escape sẵn, gán thẳng vào innerHTML được.
   */
  function rich(s) {
    if (s == null) return '';
    var str = String(s).normalize('NFC');
    var runs = [], cur = null;

    for (var ch of str) {
      /* khoảng trắng bám theo đoạn trước, khỏi cắt vụn */
      var k = /\s/.test(ch) && cur ? cur.k : kind(ch);
      if (cur && cur.k === k) cur.t += ch;
      else runs.push(cur = { k: k, t: ch });
    }

    return runs.map(function (r) {
      var t = r.k === 'v' ? toVNI(r.t) : r.t;
      return '<span class="fs-' + r.k + '">' + esc(t) + '</span>';
    }).join('');
  }

  /** Ký tự Unicode font này KHÔNG thể hiện được (để tự kiểm). */
  function unsupported(s) {
    var bad = [], str = String(s || '').normalize('NFC');
    for (var i = 0; i < str.length; i++) {
      var ch = str[i], cp = ch.codePointAt(0);
      if (cp < 0x20 || ch in TABLE) continue;
      if (cp > 0x7E) bad.push(ch);
    }
    return bad;
  }

  root.VNI = { to: toVNI, rich: rich, kind: kind, table: TABLE, unsupported: unsupported };
})(typeof window !== 'undefined' ? window : globalThis);
