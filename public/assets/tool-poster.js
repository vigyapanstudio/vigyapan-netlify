/* Festival offer poster maker. Draws the poster in your browser; nothing is uploaded. */
(function () {
  'use strict';
  var d = document, $ = function (s) { return d.querySelector(s); };
  var cv = $('#poster'), ctx = cv.getContext('2d');
  var f = { shop: $('#p-shop'), fest: $('#p-fest'), head: $('#p-head'), offer: $('#p-offer'), detail: $('#p-detail'), contact: $('#p-contact') };
  var sizeBtns = Array.prototype.slice.call(d.querySelectorAll('#p-size button'));
  var dl = $('#p-dl'), shareB = $('#p-share');
  var yr = new Date().getFullYear(), mo = new Date().getMonth() + 1;
  var DISP = '"Bricolage Grotesque","Arial Black",system-ui,sans-serif', BODY = '"DM Sans",system-ui,-apple-system,"Segoe UI",sans-serif';
  var FEST = {
    diwali:       { head: 'Happy Diwali', bg: ['#2B0B4E', '#7A1E6B', '#FF7A1A'], acc: '#FFD25E', ink: '#FFF6E5', panel: '#FFF3D6', pInk: '#4A1240' },
    holi:         { head: 'Happy Holi', bg: ['#26104F', '#B8268A', '#FF8A2B'], acc: '#7CF3C8', ink: '#FFFFFF', panel: '#FFFFFF', pInk: '#3A1060' },
    christmas:    { head: 'Merry Christmas', bg: ['#0F3B2A', '#146B46', '#8F1D2A'], acc: '#FFE08A', ink: '#FFFFFF', panel: '#FFF7EA', pInk: '#7C1222' },
    newyear:      { head: 'Happy New Year', bg: ['#0B1230', '#1D2A66', '#5B3AA8'], acc: '#FFD25E', ink: '#FFFFFF', panel: '#FFF7DC', pInk: '#1B1F52' },
    republic:     { head: 'Happy Republic Day', bg: ['#0B2A6F', '#123C8F', '#1B4FB0'], acc: '#FFB74D', ink: '#FFFFFF', panel: '#FFFFFF', pInk: '#0B2A6F' },
    independence: { head: 'Happy Independence Day', bg: ['#0B2A6F', '#123C8F', '#1B4FB0'], acc: '#FFB74D', ink: '#FFFFFF', panel: '#FFFFFF', pInk: '#0B2A6F' },
    eid:          { head: 'Eid Mubarak', bg: ['#062E2B', '#0E5A4E', '#157A66'], acc: '#FFD25E', ink: '#FFFFFF', panel: '#FFF7DC', pInk: '#06403A' },
    sale:         { head: 'Big Sale', bg: ['#1A0A10', '#A31B4A', '#FF7A3D'], acc: '#FFD25E', ink: '#FFFFFF', panel: '#FFFFFF', pInk: '#7A0F33' }
  };
  var headEdited = false, size = 'square';

  function pickByDate() {
    var md = mo * 100 + new Date().getDate();
    if (md >= 1210 && md <= 1226) return 'christmas';
    if (md >= 1227 || md <= 109) return 'newyear';
    if (md >= 110 && md <= 127) return 'republic';
    if (md >= 801 && md <= 816) return 'independence';
    if (md >= 1015 && md <= 1110) return 'diwali';
    if (md >= 308 && md <= 323) return 'holi';
    return 'sale';
  }
  function rng(seed) { var a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function hash(s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h; }
  function rr(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function star(x, y, r, col, a) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath(); for (var i = 0; i < 8; i++) { var ang = i * Math.PI / 4, rad = i % 2 ? r * .22 : r; ctx.lineTo(x + Math.cos(ang) * rad, y + Math.sin(ang) * rad); } ctx.closePath(); ctx.fill(); ctx.restore(); }
  function glow(x, y, r, col, a) { var g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); }
  function fit(text, maxW, start, min, weight, fam) { var s = start; ctx.font = weight + ' ' + s + 'px ' + fam; while (ctx.measureText(text).width > maxW && s > min) { s -= 2; ctx.font = weight + ' ' + s + 'px ' + fam; } return s; }
  function wrap(text, maxW) { var words = text.split(/\s+/), lines = [], cur = ''; words.forEach(function (w) { var t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }); if (cur) lines.push(cur); return lines; }

  /* ---- little drawings behind the text ---- */
  function diya(x, y, s) {
    glow(x, y - s * .55, s * 1.5, 'rgba(255,200,90,.9)', .55);
    ctx.fillStyle = '#C9702A'; ctx.beginPath(); ctx.moveTo(x - s, y - s * .25); ctx.quadraticCurveTo(x, y + s * 1.1, x + s, y - s * .25); ctx.quadraticCurveTo(x, y - s * .05, x - s, y - s * .25); ctx.fill();
    ctx.fillStyle = '#FFB547'; ctx.beginPath(); ctx.ellipse(x, y - s * .22, s * .98, s * .2, 0, 0, 6.2832); ctx.fill();
    var g = ctx.createLinearGradient(x, y - s * 1.5, x, y - s * .2); g.addColorStop(0, '#FFF3A8'); g.addColorStop(.5, '#FFB22E'); g.addColorStop(1, '#FF6A1A');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y - s * 1.55); ctx.quadraticCurveTo(x + s * .5, y - s * .85, x, y - s * .3); ctx.quadraticCurveTo(x - s * .5, y - s * .85, x, y - s * 1.55); ctx.fill();
  }
  function motif(kind, W, H, R) {
    var i, x, y;
    if (kind === 'diwali') {
      glow(W / 2, H * .38, W * .7, 'rgba(255,170,60,.55)', .6);
      for (i = 0; i < 26; i++) star(R() * W, R() * H * .8, 8 + R() * 18, '#FFE9A0', .25 + R() * .45);
      // garland of marigolds along the top
      for (i = 0; i <= 14; i++) { x = i * W / 14; y = 46 + Math.sin(i / 14 * Math.PI) * 38; ctx.fillStyle = i % 2 ? '#FF9A1F' : '#FFC83D'; ctx.beginPath(); ctx.arc(x, y, 17, 0, 6.2832); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(x - 4, y - 4, 5, 0, 6.2832); ctx.fill(); }
      diya(W * .12, H * .93, W * .055); diya(W * .88, H * .93, W * .055);
    } else if (kind === 'holi') {
      var cols = ['#FF3D81', '#FFD23D', '#33D6FF', '#7CF3C8', '#B06BFF', '#FF8A2B'];
      for (i = 0; i < 18; i++) glow(R() * W, R() * H, W * (.12 + R() * .2), cols[i % cols.length], .55 + R() * .3);
      for (i = 0; i < 70; i++) { ctx.fillStyle = cols[(R() * cols.length) | 0]; ctx.globalAlpha = .4 + R() * .5; ctx.beginPath(); ctx.arc(R() * W, R() * H, 4 + R() * 12, 0, 6.2832); ctx.fill(); }
      ctx.globalAlpha = 1;
    } else if (kind === 'christmas') {
      for (i = 0; i < 70; i++) { ctx.fillStyle = 'rgba(255,255,255,' + (.25 + R() * .6).toFixed(2) + ')'; ctx.beginPath(); ctx.arc(R() * W, R() * H, 2 + R() * 6, 0, 6.2832); ctx.fill(); }
      [W * .1, W * .9].forEach(function (tx, k) { var base = H * .96, sc = W * .13; ctx.fillStyle = '#0B5A36'; for (var j = 0; j < 3; j++) { ctx.beginPath(); ctx.moveTo(tx, base - sc * (1.9 + j * .8)); ctx.lineTo(tx - sc * (.55 + j * .25), base - sc * (.9 + j * .8) + sc * .05); ctx.lineTo(tx + sc * (.55 + j * .25), base - sc * (.9 + j * .8) + sc * .05); ctx.closePath(); ctx.fill(); } ctx.fillStyle = '#6B3A1E'; ctx.fillRect(tx - sc * .1, base - sc * .35, sc * .2, sc * .35); star(tx, base - sc * 4.3, sc * .22, '#FFE08A', 1); });
      for (i = 0; i < 9; i++) { x = (i + .5) * W / 9; var hy = 26 + (i % 3) * 24; ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, hy); ctx.stroke(); ctx.fillStyle = i % 2 ? '#E5383B' : '#FFD25E'; ctx.beginPath(); ctx.arc(x, hy + 18, 19, 0, 6.2832); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.arc(x - 6, hy + 11, 5.5, 0, 6.2832); ctx.fill(); }
    } else if (kind === 'newyear') {
      glow(W / 2, H * .3, W * .6, 'rgba(255,210,94,.55)', .5);
      var cc = ['#FFD25E', '#FF5A8A', '#5ADCFF', '#B58CFF', '#7CF3C8'];
      for (i = 0; i < 90; i++) { ctx.save(); ctx.translate(R() * W, R() * H); ctx.rotate(R() * 6.28); ctx.fillStyle = cc[(R() * cc.length) | 0]; ctx.globalAlpha = .55 + R() * .4; ctx.fillRect(-7, -3, 14 + R() * 10, 6); ctx.restore(); }
      for (i = 0; i < 14; i++) star(R() * W, R() * H * .6, 10 + R() * 22, '#FFF2B8', .4 + R() * .5);
    } else if (kind === 'republic' || kind === 'independence') {
      var bh = Math.max(16, H * .018);
      ctx.fillStyle = '#FF9933'; ctx.fillRect(0, 0, W, bh); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, bh, W, bh); ctx.fillStyle = '#138808'; ctx.fillRect(0, bh * 2, W, bh);
      ctx.fillStyle = '#138808'; ctx.fillRect(0, H - bh, W, bh); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, H - bh * 2, W, bh); ctx.fillStyle = '#FF9933'; ctx.fillRect(0, H - bh * 3, W, bh);
      // a wheel with 24 spokes (watermark)
      var cx = W / 2, cy = H * .36, r = W * .36; ctx.save(); ctx.globalAlpha = .12; ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.2832); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, r * .12, 0, 6.2832); ctx.stroke();
      for (i = 0; i < 24; i++) { var a = i * Math.PI / 12; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r * .12, cy + Math.sin(a) * r * .12); ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); ctx.stroke(); } ctx.restore();
      for (i = 0; i < 20; i++) star(R() * W, R() * H, 8 + R() * 14, '#FFFFFF', .2 + R() * .3);
    } else if (kind === 'eid') {
      glow(W * .88, H * .075, W * .3, 'rgba(255,230,140,.6)', .5);
      var mx = W * .88, my = H * .075, mr = W * .065; ctx.fillStyle = '#FFD25E'; ctx.beginPath(); ctx.arc(mx, my, mr, 0, 6.2832); ctx.arc(mx + mr * .42, my - mr * .08, mr * .82, 0, 6.2832, true); ctx.fill('evenodd');
      for (i = 0; i < 24; i++) star(R() * W, R() * H * .7, 8 + R() * 18, '#FFF2B8', .3 + R() * .5);
      [W * .08, W * .17, W * .26].forEach(function (lx, k) { var ln = 20 + k * 22; ctx.strokeStyle = 'rgba(255,224,140,.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx, ln); ctx.stroke(); glow(lx, ln + 28, 50, 'rgba(255,200,90,.9)', .5); ctx.fillStyle = '#FFC83D'; rr(lx - 14, ln, 28, 46, 10); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.45)'; rr(lx - 7, ln + 8, 14, 30, 7); ctx.fill(); });
    } else { // sale
      ctx.save(); ctx.globalAlpha = .12; ctx.fillStyle = '#fff'; for (i = -4; i < 14; i++) { ctx.beginPath(); ctx.moveTo(i * W / 10, 0); ctx.lineTo(i * W / 10 + W * .12, 0); ctx.lineTo(i * W / 10 - W * .38, H); ctx.lineTo(i * W / 10 - W * .5, H); ctx.closePath(); ctx.fill(); } ctx.restore();
      glow(W / 2, H * .5, W * .7, 'rgba(255,210,94,.6)', .5);
      for (i = 0; i < 16; i++) star(R() * W, R() * H, 10 + R() * 20, '#FFE9A0', .3 + R() * .4);
    }
  }

  function draw() {
    var key = f.fest.value, F = FEST[key], story = size === 'story', W = 1080, H = story ? 1920 : 1080;
    cv.width = W; cv.height = H;
    var g = ctx.createLinearGradient(0, 0, W * .35, H); g.addColorStop(0, F.bg[0]); g.addColorStop(.55, F.bg[1]); g.addColorStop(1, F.bg[2]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    motif(key, W, H, rng(hash(key + size)));
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    var shop = (f.shop.value || '').trim(), head = (f.head.value || '').trim() || F.head;
    var offer = (f.offer.value || '').trim(), detail = (f.detail.value || '').trim(), contact = (f.contact.value || '').trim();
    var top = story ? H * .16 : H * .15;
    if (shop) { ctx.fillStyle = F.acc; fit(shop.toUpperCase(), W - 200, 46, 26, 800, DISP); ctx.fillText(shop.toUpperCase(), W / 2, top); }
    // headline (wraps to 2 lines if long)
    ctx.fillStyle = F.ink; var hs = fit(head, W - 150, story ? 150 : 128, 54, 800, DISP), hy = top + (story ? 170 : 140);
    var hl = [head];
    if (ctx.measureText(head).width > W - 150) { ctx.font = '800 ' + hs + 'px ' + DISP; hl = wrap(head, W - 150); }
    hl.forEach(function (ln, i) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.28)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6; ctx.fillText(ln, W / 2, hy + i * hs * 1.05); ctx.restore(); });
    hy += (hl.length - 1) * hs * 1.05;
    // offer panel
    var ph = story ? 470 : 330, py = hy + (story ? 90 : 60), px = 90, pw = W - 180;
    if (py + ph > H - (story ? 300 : 190)) py = H - (story ? 300 : 190) - ph;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 20; ctx.fillStyle = F.panel; rr(px, py, pw, ph, 54); ctx.fill(); ctx.restore();
    ctx.strokeStyle = F.acc; ctx.lineWidth = 8; rr(px + 16, py + 16, pw - 32, ph - 32, 40); ctx.stroke();
    ctx.fillStyle = F.pInk;
    var oText = offer || 'Special offer', os = fit(oText, pw - 120, story ? 150 : 128, 48, 800, DISP), ol = [oText];
    if (ctx.measureText(oText).width > pw - 120) { ctx.font = '800 ' + os + 'px ' + DISP; ol = wrap(oText, pw - 120); }
    var blockH = ol.length * os * 1.05 + (detail ? 90 : 0), oy = py + (ph - blockH) / 2 + os * .86;
    ol.forEach(function (ln, i) { ctx.fillText(ln, W / 2, oy + i * os * 1.05); });
    if (detail) { ctx.font = '600 40px ' + BODY; ctx.fillStyle = F.pInk; ctx.globalAlpha = .82; var dl2 = wrap(detail, pw - 140).slice(0, 2); dl2.forEach(function (ln, i) { ctx.fillText(ln, W / 2, oy + (ol.length - 1) * os * 1.05 + 70 + i * 48); }); ctx.globalAlpha = 1; }
    // contact line
    if (contact) { ctx.fillStyle = F.ink; var cs = fit(contact, W - 160, 44, 26, 700, BODY); ctx.fillText(contact, W / 2, H - (story ? 170 : 110)); }
    ctx.fillStyle = F.ink; ctx.globalAlpha = .55; ctx.font = '500 26px ' + BODY; ctx.fillText('Free poster maker by Vigyapan Studio · vigyapanstudio.online', W / 2, H - (story ? 90 : 52)); ctx.globalAlpha = 1;
  }

  function setSize(s) { size = s; sizeBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-s') === s ? 'true' : 'false'); }); draw(); }
  var fire = function () { draw(); };
  f.fest.addEventListener('change', function () { if (!headEdited) f.head.value = FEST[f.fest.value].head; if (f.fest.value === 'newyear' && !headEdited) f.head.value = 'Happy New Year ' + (mo === 12 ? yr + 1 : yr); draw(); });
  f.head.addEventListener('input', function () { headEdited = true; draw(); });
  ['shop', 'offer', 'detail', 'contact'].forEach(function (k) { f[k].addEventListener('input', fire); });
  sizeBtns.forEach(function (b) { b.addEventListener('click', function () { setSize(b.getAttribute('data-s')); }); });
  dl.addEventListener('click', function () { cv.toBlob(function (b) { var a = d.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'festival-offer-poster.png'; d.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 800); }); });
  if (navigator.canShare && shareB) {
    cv.toBlob(function (b) { var file = new File([b], 'offer-poster.png', { type: 'image/png' }); if (navigator.canShare({ files: [file] })) shareB.hidden = false; });
    shareB.addEventListener('click', function () { cv.toBlob(function (b) { var file = new File([b], 'offer-poster.png', { type: 'image/png' }); navigator.share({ files: [file], title: 'Offer poster' }).catch(function () {}); }); });
  }
  var start = pickByDate(); f.fest.value = start; f.head.value = FEST[start].head; if (start === 'newyear') f.head.value = 'Happy New Year ' + (mo === 12 ? yr + 1 : yr);
  draw();
  if (document.fonts && document.fonts.load) { Promise.all([document.fonts.load('800 80px "Bricolage Grotesque"'), document.fonts.load('600 40px "DM Sans"')]).then(draw, function () {}); }
})();
