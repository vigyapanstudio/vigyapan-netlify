/* Vigyapan Studio - New Year 2027 theme. Loaded only 26 Dec 2026 - 4 Jan 2027 (IST). See ny.css. */
(function () {
  'use strict';
  var W = window, d = document, root = d.documentElement;
  if (W.__ny) return; W.__ny = 1;
  var reduce = W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var small = W.innerWidth < 700;
  function rnd(a, b) { return a + Math.random() * (b - a); }

  function go() {
    root.classList.add('ny-on', 'ny');
    var body = d.body;

    /* gold party lights along the top */
    var L = d.createElement('div'); L.className = 'ny-lights'; L.setAttribute('aria-hidden', 'true');
    var cols = ['#FFD36B', '#FF5CA8', '#5AD1FF', '#B79CFF', '#FFFFFF'];
    function bulb(k) { var b = d.createElement('i'); b.style.left = (k * 80 + 40) + 'px'; b.style.setProperty('--c', cols[k % cols.length]); b.style.setProperty('--d', ((k % 6) * 0.3) + 's'); L.appendChild(b); }
    for (var i = 0, n = Math.ceil(W.innerWidth / 80); i < n; i++) bulb(i);
    body.appendChild(L);
    W.addEventListener('resize', function () { var want = Math.ceil(W.innerWidth / 80); while (L.children.length < want) bulb(L.children.length); });

    /* twinkling stars */
    var S = d.createElement('div'); S.className = 'ny-stars'; S.setAttribute('aria-hidden', 'true');
    for (var s = 0, ns = small ? 9 : 16; s < ns; s++) {
      var st = d.createElement('i'), left = s % 2 === 0;
      st.style.setProperty('--x', (left ? rnd(1, 22) : rnd(76, 97)) + '%'); st.style.setProperty('--y', rnd(8, 90) + '%');
      st.style.setProperty('--s', rnd(7, 13) + 'px'); st.style.setProperty('--d', rnd(0, 3.4) + 's'); S.appendChild(st);
    }
    body.appendChild(S);

    /* greeting card with a WhatsApp link */
    var closed = false; try { closed = W.sessionStorage.getItem('nyHello') === '1'; } catch (e) {}
    if (!closed) {
      var num = (W.VS_CONFIG || {}).WHATSAPP || '917009884880';
      var url = 'https://wa.me/' + num + '?text=' + encodeURIComponent('Hi Vigyapan Studio! I want a new website for 2027.');
      var h = d.createElement('div'); h.className = 'ny-hello'; h.setAttribute('role', 'note');
      h.innerHTML = '<div class="yr">2027</div><div><b>Happy New Year!</b><span>New year, new website. Tell us what you want to build.</span><a href="' + url + '" target="_blank" rel="noopener">Message us on WhatsApp \u2192</a></div><button type="button" aria-label="Close greeting">\u00d7</button>';
      h.querySelector('button').addEventListener('click', function () { h.remove(); try { W.sessionStorage.setItem('nyHello', '1'); } catch (e) {} });
      body.appendChild(h);
      setTimeout(function () { h.style.transition = 'opacity .6s, transform .6s'; h.style.opacity = '0'; h.style.transform = 'translateY(12px)'; setTimeout(function () { h.remove(); }, 700); }, 14000);
    }

    if (reduce) return;

    /* ---------- fireworks + confetti on one canvas ---------- */
    var cv = d.createElement('canvas'); cv.className = 'ny-fx'; cv.setAttribute('aria-hidden', 'true'); body.appendChild(cv);
    var cx = cv.getContext('2d'), w = 0, hgt = 0, dpr = Math.min(W.devicePixelRatio || 1, small ? 1.5 : 2);
    function size() { w = W.innerWidth; hgt = W.innerHeight; cv.width = w * dpr; cv.height = hgt * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); W.addEventListener('resize', size);

    var PAL = ['#FFD36B', '#FF5CA8', '#5AD1FF', '#B79CFF', '#FFFFFF', '#FF9F43', '#7CFFB2'];
    var MAXP = small ? 170 : 380, P = [];            // sparks
    var R = [];                                       // rockets
    var C = [], nc = small ? 16 : 34;                 // confetti
    function mkConf(first) { return { x: rnd(0, w), y: first ? rnd(-hgt, hgt) : rnd(-40, -8), v: rnd(.5, 1.3), s: rnd(0, 6.28), ws: rnd(.04, .09), sz: rnd(5, 9), c: PAL[(Math.random() * PAL.length) | 0], a: rnd(.55, .9), dr: rnd(-.25, .25) }; }
    for (var q = 0; q < nc; q++) C.push(mkConf(true));

    function burst(x, y, kind) {
      var col = PAL[(Math.random() * PAL.length) | 0], col2 = PAL[(Math.random() * PAL.length) | 0];
      var cnt = small ? 38 : 66, sp = rnd(2.2, 3.6) * (small ? .85 : 1), willow = kind === 'willow';
      if (P.length > MAXP) return;
      for (var i = 0; i < cnt; i++) {
        var ang = kind === 'ring' ? i / cnt * 6.2832 : Math.random() * 6.2832;
        var v = kind === 'ring' ? sp : sp * (0.35 + Math.random() * .65);
        P.push({ x: x, y: y, vx: Math.cos(ang) * v, vy: Math.sin(ang) * v, l: 0, m: willow ? rnd(75, 110) : rnd(45, 75), c: i % 3 === 0 ? col2 : col, s: willow ? 2.4 : rnd(2.4, 3.8), g: willow ? .03 : .045 });
      }
    }
    function launch(tx) {
      var x = tx != null ? tx : rnd(w * .12, w * .88);
      R.push({ x: x, y: hgt + 10, vx: rnd(-.5, .5), vy: -rnd(hgt * .0135, hgt * .0165), ty: rnd(hgt * .14, hgt * .46), k: ['burst', 'burst', 'ring', 'willow'][(Math.random() * 4) | 0], c: '#FFE9A8' });
    }

    var run = true, lastT = 0, nextAuto = 900, clock = 0, lastScroll = 0, lastY = W.pageYOffset || 0;
    var finale = []; /* scheduled launches for the welcome show: [time, x] */
    W.addEventListener('scroll', function () { var y = W.pageYOffset; if (Math.abs(y - lastY) > 6) lastScroll = clock; lastY = y; }, { passive: true });
    W.addEventListener('pointerdown', function (e) {
      if (e.target && e.target.closest && e.target.closest('input,textarea,select,button,a,label')) return;
      if (clock - (W.__nyTap || -999) < 260) return; W.__nyTap = clock;
      burst(e.clientX, e.clientY, 'burst');
    }, { passive: true });

    function tick(t) {
      if (!run) return;
      /* movement is measured in time, not frames, so it is identical on 60, 120 and 144 Hz screens */
      var dt = lastT ? Math.min(3, (t - lastT) / 16.667) : 1; lastT = t; clock += dt * 16.667;
      var i, p;

      for (i = finale.length - 1; i >= 0; i--) if (clock >= finale[i][0]) { launch(finale[i][1] * w); finale.splice(i, 1); }
      if (clock > nextAuto) {
        if (clock - lastScroll > 220) launch();      /* no new rockets while the page is scrolling fast */
        nextAuto = clock + (small ? rnd(2400, 4200) : rnd(1500, 3200));
      }

      cx.clearRect(0, 0, w, hgt);

      /* confetti: normal blending, width squeezes to fake the flip */
      cx.globalCompositeOperation = 'source-over';
      for (i = 0; i < C.length; i++) {
        p = C[i]; p.y += p.v * dt; p.s += p.ws * dt; p.x += (Math.sin(p.s * .7) * .45 + p.dr) * dt;
        if (p.y > hgt + 12) { C[i] = mkConf(false); continue; }
        cx.globalAlpha = p.a; cx.fillStyle = p.c;
        var ww = p.sz * Math.cos(p.s); cx.fillRect(p.x - ww / 2, p.y, ww, p.sz * .55);
      }

      /* rockets and sparks: additive blending looks like light */
      cx.globalCompositeOperation = 'lighter';
      for (i = R.length - 1; i >= 0; i--) {
        p = R[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += .028 * dt;
        cx.globalAlpha = .9; cx.fillStyle = p.c; cx.fillRect(p.x - 1, p.y, 2, 2);
        cx.globalAlpha = .35; cx.fillRect(p.x - 1, p.y + 4, 2, 7);
        if (p.y <= p.ty || p.vy > -.6) { burst(p.x, p.y, p.k); R.splice(i, 1); }
      }
      for (i = P.length - 1; i >= 0; i--) {
        p = P[i]; p.l += dt; if (p.l >= p.m) { P[i] = P[P.length - 1]; P.pop(); continue; }
        p.vx *= 1 - .018 * dt; p.vy = p.vy * (1 - .018 * dt) + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        var a = 1 - p.l / p.m; cx.globalAlpha = a * a; cx.fillStyle = p.c;
        cx.fillRect(p.x, p.y, p.s, p.s);
        cx.globalAlpha = a * a * .4; cx.fillRect(p.x - p.vx * 1.8, p.y - p.vy * 1.8, p.s * .7, p.s * .7);
      }
      cx.globalAlpha = 1;
      W.requestAnimationFrame(tick);
    }
    d.addEventListener('visibilitychange', function () { var was = run; run = !d.hidden; if (run && !was) { lastT = 0; W.requestAnimationFrame(tick); } });

    /* ---------- welcome screen: 2026 flips into 2027, once per visit ---------- */
    var seen = false, forced = /[?&]ny=1\b/.test(W.location.search); try { seen = W.sessionStorage.getItem('nySplash') === '1'; } catch (e) {}
    if (!seen || forced) {
      try { W.sessionStorage.setItem('nySplash', '1'); } catch (e) {}
      var sp = d.createElement('div'); sp.className = 'ny-splash'; sp.setAttribute('role', 'dialog'); sp.setAttribute('aria-label', 'Happy New Year 2027');
      sp.innerHTML = '<div class="k">Vigyapan Studio wishes you</div>' +
        '<div class="yr" aria-hidden="true"><span style="--i:1"><b>2</b></span><span style="--i:2"><b>0</b></span><span style="--i:3"><b>2</b></span><span style="--i:4" class="flip"><b>6<br>7</b></span></div>' +
        '<div class="h">Happy New Year!</div><div class="s">Thank you for being here. May 2027 bring you more customers, more calls and more growth.</div>' +
        '<button type="button" class="go">Enter the website</button>';
      body.appendChild(sp); root.classList.add('ny-lock');
      var done = false;
      function close() {
        if (done) return; done = true; sp.classList.add('out'); root.classList.remove('ny-lock');
        setTimeout(function () { sp.remove(); }, 800); d.removeEventListener('keydown', key, true);
      }
      function key(e) { if (e.key === 'Escape' || e.key === 'Enter') close(); }
      d.addEventListener('keydown', key, true);
      sp.addEventListener('click', close);
      setTimeout(function () { sp.classList.add('show'); }, 2300);
      setTimeout(close, 6800);
      /* the show: a few rockets while the digits arrive, a big finale when 2026 becomes 2027 */
      finale = [[300, .3], [650, .7], [1000, .5], [1500, .2], [1700, .8], [2250, .5], [2450, .3], [2650, .7], [3300, .15], [3450, .85], [3600, .5], [4200, .35], [4400, .65]];
      nextAuto = 5200;
    } else { nextAuto = 1200; }

    W.requestAnimationFrame(tick);
  }
  if (d.body) go(); else d.addEventListener('DOMContentLoaded', go);
})();
