/* WhatsApp link and QR maker. Everything happens in your browser; nothing is sent anywhere. */
(function () {
  'use strict';
  var d = document, $ = function (s) { return d.querySelector(s); };
  var cc = $('#cc'), num = $('#num'), msg = $('#msg'), shop = $('#shop'), err = $('#err'), out = $('#out'), empty = $('#empty');
  var linkIn = $('#link'), qrC = $('#qr'), posterC = $('#poster'), copyB = $('#copy'), testB = $('#test'), dlQr = $('#dl-qr'), dlPoster = $('#dl-poster');
  var current = '';

  function qrModules(text) { var q = window.qrcode(0, 'M'); q.addData(text); q.make(); return q; }
  function drawQR(ctx, q, x, y, size) {
    var n = q.getModuleCount(), cell = size / n;
    ctx.fillStyle = '#fff'; ctx.fillRect(x, y, size, size);
    ctx.fillStyle = '#111';
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (q.isDark(r, c)) ctx.fillRect(x + c * cell, y + r * cell, Math.ceil(cell), Math.ceil(cell));
  }
  function fit(ctx, text, maxW, start, min, weight) {
    var s = start; ctx.font = weight + ' ' + s + 'px "Bricolage Grotesque","Arial Black",system-ui,sans-serif';
    while (ctx.measureText(text).width > maxW && s > min) { s -= 2; ctx.font = weight + ' ' + s + 'px "Bricolage Grotesque","Arial Black",system-ui,sans-serif'; }
    return s;
  }
  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

  function drawPoster(q, name, shown) {
    var c = posterC, ctx = c.getContext('2d'), W = 1080, H = 1528;
    c.width = W; c.height = H;
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
    var g = ctx.createLinearGradient(0, 0, W, 520); g.addColorStop(0, '#1FB866'); g.addColorStop(1, '#0E7A5A');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, 470);
    // soft circles on the green band
    ctx.fillStyle = 'rgba(255,255,255,.10)'; ctx.beginPath(); ctx.arc(W - 120, 90, 190, 0, 6.2832); ctx.fill();
    ctx.beginPath(); ctx.arc(110, 430, 120, 0, 6.2832); ctx.fill();
    // chat bubble icon (a plain speech bubble)
    ctx.fillStyle = '#fff'; rr(ctx, W / 2 - 62, 62, 124, 92, 28); ctx.fill();
    ctx.beginPath(); ctx.moveTo(W / 2 - 22, 150); ctx.lineTo(W / 2 - 46, 188); ctx.lineTo(W / 2 + 10, 152); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1FB866'; [-30, 0, 30].forEach(function (dx) { ctx.beginPath(); ctx.arc(W / 2 + dx, 108, 9, 0, 6.2832); ctx.fill(); });
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = '#fff';
    var title = (name || 'Chat with us').trim();
    fit(ctx, title, W - 160, 96, 44, 800); ctx.fillText(title, W / 2, 300);
    ctx.font = '600 40px "DM Sans",system-ui,sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.92)';
    ctx.fillText('Scan to chat with us on WhatsApp', W / 2, 372);
    // QR in a rounded white frame
    var S = 640, X = (W - S) / 2, Y = 560;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.18)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14; ctx.fillStyle = '#fff'; rr(ctx, X - 36, Y - 36, S + 72, S + 72, 42); ctx.fill(); ctx.restore();
    ctx.strokeStyle = '#DDF3E7'; ctx.lineWidth = 6; rr(ctx, X - 36, Y - 36, S + 72, S + 72, 42); ctx.stroke();
    drawQR(ctx, q, X, Y, S);
    ctx.fillStyle = '#12362A'; ctx.font = '700 46px "DM Sans",system-ui,sans-serif';
    ctx.fillText('Open your phone camera and point it here', W / 2, Y + S + 120);
    ctx.fillStyle = '#0E7A5A'; ctx.font = '800 54px "Bricolage Grotesque","Arial Black",system-ui,sans-serif';
    ctx.fillText(shown, W / 2, Y + S + 200);
    ctx.fillStyle = '#8aa99c'; ctx.font = '500 28px "DM Sans",system-ui,sans-serif';
    ctx.fillText('Free tool by Vigyapan Studio · vigyapanstudio.online', W / 2, H - 46);
  }

  function build() {
    var code = cc.value, digits = (num.value || '').replace(/\D/g, '');
    if (code === '91') { if (digits.length === 12 && digits.indexOf('91') === 0) digits = digits.slice(2); digits = digits.replace(/^0+/, ''); }
    var ok = code === '91' ? /^[6-9]\d{9}$/.test(digits) : digits.length >= 6 && digits.length <= 14;
    if (!digits) { err.textContent = ''; out.hidden = true; empty.hidden = false; return; }
    if (!ok) { err.textContent = code === '91' ? 'An Indian mobile number has 10 digits and starts with 6, 7, 8 or 9.' : 'Please check the number.'; out.hidden = true; empty.hidden = false; return; }
    err.textContent = '';
    var text = (msg.value || '').trim();
    current = 'https://wa.me/' + code + digits + (text ? '?text=' + encodeURIComponent(text) : '');
    linkIn.value = current;
    var q = qrModules(current);
    qrC.width = 460; qrC.height = 460; drawQR(qrC.getContext('2d'), q, 0, 0, 460);
    drawPoster(q, shop.value, '+' + code + ' ' + (code === '91' ? digits.slice(0, 5) + ' ' + digits.slice(5) : digits));
    out.hidden = false; empty.hidden = true;
  }
  function download(canvas, name) { canvas.toBlob(function (b) { var a = d.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; d.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 800); }); }

  [cc, num, msg, shop].forEach(function (el) { el.addEventListener('input', build); el.addEventListener('change', build); });
  copyB.addEventListener('click', function () {
    var done = function () { copyB.textContent = 'Copied ✓'; setTimeout(function () { copyB.textContent = 'Copy link'; }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(current).then(done, function () { linkIn.select(); d.execCommand('copy'); done(); });
    else { linkIn.select(); d.execCommand('copy'); done(); }
  });
  testB.addEventListener('click', function () { if (current) window.open(current, '_blank', 'noopener'); });
  dlQr.addEventListener('click', function () { download(qrC, 'whatsapp-qr.png'); });
  dlPoster.addEventListener('click', function () { download(posterC, 'scan-to-chat-poster.png'); });
  build();
})();
