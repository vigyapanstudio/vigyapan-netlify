/* Vigyapan Studio - Christmas theme (snow, lights, greeting). Loaded only 18-25 Dec 2026 (IST). */
(function () {
  'use strict';
  var W = window, d = document, root = d.documentElement;
  if (W.__xmas) return; W.__xmas = 1;
  var reduce = W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function go() {
    root.classList.add('xm-on', 'xmas');
    var body = d.body;

    /* string lights */
    var L = d.createElement('div'); L.className = 'xm-lights'; L.setAttribute('aria-hidden', 'true');
    var cols = ['#FF4D4D', '#FFC83D', '#3FE08C', '#58B8FF'], n = Math.ceil(W.innerWidth / 80);
    for (var i = 0; i < n; i++) {
      var b = d.createElement('i'); b.style.left = (i * 80 + 40) + 'px';
      b.style.setProperty('--c', cols[i % cols.length]); b.style.setProperty('--d', ((i % 5) * 0.36) + 's'); L.appendChild(b);
    }
    body.appendChild(L);
    W.addEventListener('resize', function () {
      var want = Math.ceil(W.innerWidth / 80);
      while (L.children.length < want) { var k = L.children.length, e = d.createElement('i'); e.style.left = (k * 80 + 40) + 'px'; e.style.setProperty('--c', cols[k % cols.length]); e.style.setProperty('--d', ((k % 5) * 0.36) + 's'); L.appendChild(e); }
    });

    /* greeting card */
    var closed = false; try { closed = W.sessionStorage.getItem('xmHello') === '1'; } catch (e) {}
    if (!closed) {
      var h = d.createElement('div'); h.className = 'xm-hello'; h.setAttribute('role', 'note');
      h.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.4 5.6L20 9l-4 3.8L17 19l-5-3-5 3 1-6.2L4 9l5.6-1.4z" fill="#FFB72B"/></svg><div><b>Merry Christmas!</b><span>From all of us at Vigyapan Studio</span></div><button type="button" aria-label="Close greeting">\u00d7</button>';
      h.querySelector('button').addEventListener('click', function () { h.remove(); try { W.sessionStorage.setItem('xmHello', '1'); } catch (e) {} });
      body.appendChild(h);
      setTimeout(function () { h.style.transition = 'opacity .6s, transform .6s'; h.style.opacity = '0'; h.style.transform = 'translateY(12px)'; setTimeout(function () { h.remove(); }, 700); }, 10000);
    }

    /* snow */
    if (reduce) return;
    var cv = d.createElement('canvas'); cv.className = 'xm-snow'; cv.setAttribute('aria-hidden', 'true'); body.appendChild(cv);
    var cx = cv.getContext('2d'), w = 0, hgt = 0, flakes = [], dpr = Math.min(W.devicePixelRatio || 1, W.innerWidth < 700 ? 1.5 : 2), run = true, lastT = 0;
    function size() { w = W.innerWidth; hgt = W.innerHeight; cv.width = w * dpr; cv.height = hgt * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); W.addEventListener('resize', size);
    var count = W.innerWidth < 700 ? 28 : 64;
    for (var j = 0; j < count; j++) flakes.push({ x: Math.random() * w, y: Math.random() * hgt, r: 1 + Math.random() * 2.6, v: .35 + Math.random() * .9, s: Math.random() * 6.28, a: .35 + Math.random() * .5 });
    function tick(t) {
      if (!run) return;
      /* speed is measured in time, not in frames, so it looks the same on 60, 120 and 144 Hz screens */
      var dt = lastT ? Math.min(3, (t - lastT) / 16.667) : 1; lastT = t;
      cx.clearRect(0, 0, w, hgt);
      for (var k = 0; k < flakes.length; k++) {
        var f = flakes[k]; f.y += f.v * dt; f.s += .012 * dt; f.x += Math.sin(f.s) * .35 * dt;
        if (f.y > hgt + 6) { f.y = -6; f.x = Math.random() * w; }
        cx.globalAlpha = f.a; cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.2832); cx.fillStyle = '#fff'; cx.fill();
      }
      W.requestAnimationFrame(tick);
    }
    d.addEventListener('visibilitychange', function () { var was = run; run = !d.hidden; if (run && !was) { lastT = 0; W.requestAnimationFrame(tick); } });
    W.requestAnimationFrame(tick);
  }
  if (d.body) go(); else d.addEventListener('DOMContentLoaded', go);
})();
