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
      return function (p) {
        var ex = smooth(p, .1, .4) - smooth(p, .74, .95) * .88;
        el.style.setProperty('--ex', ex.toFixed(3));
        el.style.setProperty('--rt', (p * 150).toFixed(1));
        el.style.setProperty('--wx', p.toFixed(3));
        el.style.setProperty('--ph', (p * -50).toFixed(1));
        var k = 0; for (var i = 0; i < cut.length; i++) if (p >= cut[i]) k = i;
        if (k !== last) { last = k; caps.forEach(function (c, i) { c.classList.toggle('on', i === k); }); }
      };
    }

    /* ------- scene 2: the road that draws itself ------- */
    function setupRoad(el) {
      var NS = 'http://www.w3.org/2000/svg';
      var svg = $('svg', el), fill = $('.rd-fill', el), car = $('.rd-car', el);
      var cards = $$('.ms', el), pts = [], len = 0, marks = [.04, .36, .68, .97], layerPts = $('.rd-pts', el);
      var base = $('.rd-base', el);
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
      return function (p) {
        el.style.setProperty('--wx', p.toFixed(3));
        el.style.setProperty('--ph', (p * 40).toFixed(1));
        fill.style.strokeDashoffset = String(1 - p);
        var pt = base.getPointAtLength(len * p);
        car.setAttribute('cx', pt.x.toFixed(1)); car.setAttribute('cy', pt.y.toFixed(1));
        marks.forEach(function (f, i) {
          var on = p >= f - .015;
          pts[i].classList.toggle('on', on); if (cards[i]) cards[i].classList.toggle('on', on);
        });
      };
    }

    /* ------- scene 3: our work, sliding sideways ------- */
    function setupGallery(el) {
      var track = $('.gal-track', el), cnt = $('.gal-count b', el), n = $$('.wk', el).length, dist = 0;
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
        el.style.setProperty('--wx', p.toFixed(3));
        el.style.setProperty('--ph', (p * -35).toFixed(1));
        if (cnt) cnt.textContent = ('0' + (Math.round(q * (n - 1)) + 1)).slice(-2);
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
