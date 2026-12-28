/* ==========================================================================
   Vigyapan Studio - scroll-story scenes (works with story.css).
   Each scene is a tall block with a "pinned" stage. While you scroll through the
   block, a number from 0 to 1 says how far along you are, and the scene reacts.
   If this file fails, or the visitor asked for reduced motion, the scenes stay as calm still pictures.
   ========================================================================== */
(function () {
  'use strict';
  var W = window, d = document, root = d.documentElement;
  if (W.__story) return;
  W.__story = 1;
  var reduce = W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var smooth = function (x, a, b) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

  function start() {
    var scenes = $$('[data-story]');
    if (!scenes.length) return;
    var live = [];

    /* ------- scene 1: the business that pulls apart ------- */
    function setupBuild(el) {
      var caps = $$('.xcap span', el), cut = [0, .14, .34, .62, .82], last = -1;
      var obj = $('.xobj', el), layers = $$('.xl', el), tags = $$('.xl .tag', el), words = $$('.sc-word', el);
      var zs = layers.map(function (l) { return parseFloat(W.getComputedStyle(l).getPropertyValue('--z')) || 0; });
      var lastP = -1, vw = W.innerWidth;
      return function (p) {
        if (Math.abs(p - lastP) < .0004) return;
        lastP = p; vw = W.innerWidth;
        var ex = smooth(p, .1, .4) - smooth(p, .74, .95) * .88, rt = p * 150;
        if (obj) obj.style.transform = 'rotateX(' + (ex * 58).toFixed(2) + 'deg) rotateZ(' + (ex * -32 + rt).toFixed(2) + 'deg) scale(' + (1 + ex * .02).toFixed(4) + ')';
        for (var i = 0; i < layers.length; i++) layers[i].style.transform = 'translateZ(' + (ex * zs[i]).toFixed(1) + 'px)';
        var tf = 'translate(100%,-50%) rotateZ(' + (ex * 32 - rt).toFixed(2) + 'deg) rotateX(' + (ex * -58).toFixed(2) + 'deg)', op = clamp((ex - .55) * 2.5, 0, 1).toFixed(3);
        for (var t = 0; t < tags.length; t++) { tags[t].style.transform = tf; tags[t].style.opacity = op; }
        if (words[0]) words[0].style.transform = 'translate3d(' + ((p - .5) * -.7 * vw).toFixed(1) + 'px,-98%,0)';
        if (words[1]) words[1].style.transform = 'translate3d(' + ((p - .5) * .7 * vw - .2 * vw).toFixed(1) + 'px,-2%,0)';
        var k = 0; for (var c = 0; c < cut.length; c++) if (p >= cut[c]) k = c;
        if (k !== last) { last = k; caps.forEach(function (cp, n) { cp.classList.toggle('on', n === k); }); }
      };
    }

    /* ------- scene 2: the road that draws itself ------- */
    function setupRoad(el) {
      var NS = 'http://www.w3.org/2000/svg';
      var svg = $('svg', el), fill = $('.rd-fill', el), car = $('.rd-car', el);
      var cards = $$('.ms', el), pts = [], len = 0, marks = [.04, .36, .68, .97], layerPts = $('.rd-pts', el);
      var base = $('.rd-base', el), days = $('.rd-days', el), words = $$('.sc-word', el), glowP = null, carGlow = null, lastOn = -1, lastP = -1;
      function build() {
        len = base.getTotalLength();
        layerPts.innerHTML = ''; pts = [];
        marks.forEach(function (f, i) {
          var pt = base.getPointAtLength(len * f), g = d.createElementNS(NS, 'g');
          g.setAttribute('class', 'rd-pt'); g.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ' ' + pt.y.toFixed(1) + ')');
          var c = d.createElementNS(NS, 'circle'); c.setAttribute('r', '17');
          var t = d.createElementNS(NS, 'text'); t.textContent = String(i + 1);
          g.appendChild(c); g.appendChild(t); layerPts.appendChild(g); pts.push(g);
        });
      }
      build();
      /* the soft glow is two plain shapes (no screen-sized blur effect, which was slow on phones) */
      try {
        glowP = fill.cloneNode(false); glowP.setAttribute('class', 'rd-glow'); fill.parentNode.insertBefore(glowP, fill);
        carGlow = d.createElementNS(NS, 'circle'); carGlow.setAttribute('class', 'rd-car-glow'); carGlow.setAttribute('r', '22'); car.parentNode.insertBefore(carGlow, car);
      } catch (e) { glowP = carGlow = null; }
      return function (p) {
        if (Math.abs(p - lastP) < .0004) return;
        lastP = p;
        var vw = W.innerWidth;
        if (words[0]) words[0].style.transform = 'translate3d(' + ((p - .5) * -.7 * vw).toFixed(1) + 'px,-98%,0)';
        if (words[1]) words[1].style.transform = 'translate3d(' + ((p - .5) * .7 * vw - .2 * vw).toFixed(1) + 'px,-2%,0)';
        var off = String(1 - p);
        fill.style.strokeDashoffset = off; if (glowP) glowP.style.strokeDashoffset = off;
        var pt = base.getPointAtLength(len * p), cx = pt.x.toFixed(1), cy = pt.y.toFixed(1);
        car.setAttribute('cx', cx); car.setAttribute('cy', cy);
        if (carGlow) { carGlow.setAttribute('cx', cx); carGlow.setAttribute('cy', cy); }
        if (days) days.style.opacity = clamp((p - .85) * 7, 0, 1).toFixed(2);
        var onN = 0; marks.forEach(function (f) { if (p >= f - .015) onN++; });
        if (onN !== lastOn) {
          lastOn = onN;
          marks.forEach(function (f, i) { var on = i < onN; pts[i].classList.toggle('on', on); if (cards[i]) cards[i].classList.toggle('on', on); });
        }
      };
    }

    /* ------- scene 3: our work, sliding sideways ------- */
    function setupGallery(el) {
      var track = $('.gal-track', el), cnt = $('.gal-count b', el), n = $$('.wk', el).length, dist = 0, prog = $('.gal-prog i', el), words = $$('.sc-word', el), lastCnt = '';
      var on = false;
      function measure() {
        var want = !reduce && W.innerWidth >= 900 && W.innerHeight >= 520;
        if (want !== on) { on = want; root.classList.toggle('sc-gal-on', on); if (!on) { track.style.transform = ''; el.style.height = ''; } }
        if (on) {
          track.style.transform = '';
          dist = Math.max(0, track.scrollWidth - W.innerWidth + 16);
          el.style.height = (W.innerHeight + dist + W.innerHeight * .15) + 'px';
        }
      }
      measure();
      var fn = function (p) {
        if (!on) return;
        var q = clamp(p / .92, 0, 1);
        track.style.transform = 'translate3d(' + (-dist * q).toFixed(1) + 'px,0,0)';
        var vw = W.innerWidth;
        if (words[0]) words[0].style.transform = 'translate3d(' + ((p - .5) * -.7 * vw).toFixed(1) + 'px,-98%,0)';
        if (words[1]) words[1].style.transform = 'translate3d(' + ((p - .5) * .7 * vw - .2 * vw).toFixed(1) + 'px,-2%,0)';
        if (prog) prog.style.transform = 'scaleX(' + p.toFixed(3) + ')';
        if (cnt) { var c = ('0' + (Math.round(q * (n - 1)) + 1)).slice(-2); if (c !== lastCnt) { lastCnt = c; cnt.textContent = c; } }
      };
      fn.measure = measure;
      return fn;
    }

    /* ------- scene 4: a day in a shop owner's life (loose ends tie themselves up) ------- */
    function setupDay(el) {
      var stage = $('.dstage', el), chips = $$('.dchip', el), words = $$('.sc-word', el);
      var clock = $('.d-clock', el), miss = $('.d-miss', el), state = $('.d-state', el), caps = $$('.d-cap span', el);
      var cfg = chips.map(function (c) { return { fx: parseFloat(c.style.getPropertyValue('--cx')) || 0, fy: parseFloat(c.style.getPropertyValue('--cy')) || 0, r: parseFloat(c.style.getPropertyValue('--cr')) || 0 }; });
      var W0 = 0, H0 = 0, cols = 4, cw = 150, rh = 58, lastP = -1, okOn = null, lastClock = '', lastCap = -1;
      function measure() {
        W0 = stage.clientWidth; H0 = stage.clientHeight;
        cols = W0 >= 560 ? 4 : 2; cw = Math.min(170, (W0 - 12) / cols); rh = W0 >= 560 ? 62 : 60;
        lastP = -1;
      }
      measure();
      var fn = function (p) {
        if (Math.abs(p - lastP) < .0004) return;
        lastP = p;
        var t = smooth(p, .4, .62), vw = W.innerWidth, rows = Math.ceil(chips.length / cols), i;
        for (i = 0; i < chips.length; i++) {
          var c = cfg[i], col = i % cols, row = (i / cols) | 0;
          var gx = (col - (cols - 1) / 2) * cw, gy = (row - (rows - 1) / 2) * rh;
          var jx = Math.sin(p * 14 + i * 1.7) * 7 * (1 - t), jy = Math.cos(p * 11 + i * 2.3) * 6 * (1 - t);
          var x = (c.fx * W0 + jx) * (1 - t) + gx * t, y = (c.fy * H0 + jy) * (1 - t) + gy * t, r = c.r * (1 - t);
          chips[i].style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + r.toFixed(2) + 'deg)';
        }
        var ok = t > .5;
        if (ok !== okOn) { okOn = ok; chips.forEach(function (c) { c.classList.toggle('ok', ok); }); if (state) state.textContent = ok ? 'Organised' : 'Messy'; if (miss) miss.textContent = ok ? '0' : '9'; }
        var mins = 540 + Math.round(p * 48) * 15, h = ((mins / 60) | 0), m = mins % 60, ap = h >= 12 ? 'pm' : 'am', hh = h > 12 ? h - 12 : h;
        var ck = hh + ':' + (m < 10 ? '0' : '') + m + ' ' + ap;
        if (clock && ck !== lastClock) { lastClock = ck; clock.textContent = ck; }
        var k = p < .38 ? 0 : p < .62 ? 1 : 2;
        if (k !== lastCap) { lastCap = k; caps.forEach(function (s, n) { s.classList.toggle('on', n === k); }); }
        if (words[0]) words[0].style.transform = 'translate3d(' + ((p - .5) * -.7 * vw).toFixed(1) + 'px,-98%,0)';
        if (words[1]) words[1].style.transform = 'translate3d(' + ((p - .5) * .7 * vw - .2 * vw).toFixed(1) + 'px,-2%,0)';
      };
      fn.measure = measure;
      return fn;
    }

    scenes.forEach(function (el) {
      var kind = el.getAttribute('data-story'), upd = null;
      try {
        if (kind === 'build') upd = setupBuild(el);
        else if (kind === 'road') upd = setupRoad(el);
        else if (kind === 'gal') upd = setupGallery(el);
        else if (kind === 'day') upd = setupDay(el);
      } catch (e) { if (W.console) console.warn('story:', e); }
      if (upd) live.push({ el: el, upd: upd, kind: kind });
    });
    if (!live.length) return;

    if (!reduce) root.classList.add('sc-on');
    else { live.forEach(function (s) { if (s.kind === 'gal') s.upd.measure(); }); return; }   // still pictures only

    var vh = W.innerHeight, ticking = false;
    function progress(el) {
      var r = el.getBoundingClientRect(), total = r.height - vh;
      if (total <= 1) return null;
      return clamp(-r.top / total, 0, 1);
    }
    function frame() {
      ticking = false;
      live.forEach(function (s) {
        var r = s.el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;     // off-screen: skip
        var p = progress(s.el);
        if (p === null) { if (s.kind === 'gal') s.upd(0); return; }
        s.upd(p);
      });
    }
    function req() { if (!ticking) { ticking = true; W.requestAnimationFrame(frame); } }
    function resize() { vh = W.innerHeight; live.forEach(function (s) { if (s.upd.measure) s.upd.measure(); }); frame(); }
    W.addEventListener('scroll', req, { passive: true });
    W.addEventListener('resize', resize);
    W.addEventListener('orientationchange', resize);
    W.addEventListener('load', resize);
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(resize);
    frame();
  }

  function go() { try { start(); } catch (e) { if (W.console) console.warn('story:', e); } }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', go); else go();
})();
