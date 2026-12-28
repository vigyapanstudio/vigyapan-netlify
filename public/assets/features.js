/* Vigyapan Studio - homepage extras (works with features.css).
   1) "See your website in 10 seconds": type a name, pick a business and a colour, the phone updates.
   2) Phone demo viewer: tabs switch the sample screens, which scroll by themselves while on screen.
   3) Meet Nipun: if you add a short video at /assets/meet-nipun.mp4 a play button appears by itself.
   Nothing here touches the page layout while you scroll. */
(function () {
  'use strict';
  var d = document, W = window;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var reduce = W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function waLink(text) {
    var n = (W.VS_CONFIG || {}).WHATSAPP || '917009884880';
    return 'https://wa.me/' + n + '?text=' + encodeURIComponent(text);
  }

  /* ------------------------------------------------------------------ 1) live preview */
  var TYPES = {
    'Salon':       { t: 'Your best look, booked in 30 seconds', s: 'Hair, skin and bridal services. Pick a time that suits you.', c: 'Book appointment', l: ['Haircut & styling', 'Facial & skin care', 'Bridal makeup'], col: 3, open: '10 am – 8 pm' },
    'Clinic':      { t: 'Caring for you, with easy appointments', s: 'Meet the doctors, see timings and book your visit online.', c: 'Book a visit', l: ['General consultation', 'Follow-up visits', 'Health check-ups'], col: 1, open: '9 am – 7 pm' },
    'Mobile shop': { t: 'The latest phones at fair prices', s: 'New and pre-owned phones, accessories and quick repairs.', c: "See today's deals", l: ['New phones', 'Pre-owned phones', 'Repairs & accessories'], col: 0, open: '10 am – 9 pm' },
    'Gym':         { t: 'Get stronger, one session at a time', s: 'Trainers, plans and a community that keeps you going.', c: 'Start free trial', l: ['Strength training', 'Weight-loss plans', 'Personal coaching'], col: 4, open: '5 am – 10 pm' },
    'Restaurant':  { t: 'Fresh food, ready when you are', s: 'Browse the menu, reserve a table or order on WhatsApp.', c: 'View menu', l: ["Today's specials", 'Family combos', 'Party orders'], col: 5, open: '11 am – 11 pm' },
    'Coaching':    { t: 'Clear concepts. Better results.', s: 'Batches, timings and fees in one place. Enrol online.', c: 'Join a batch', l: ['Class 9–12 batches', 'Doubt-clearing sessions', 'Test series'], col: 1, open: '8 am – 8 pm' },
    'Real estate': { t: 'Find the right property with confidence', s: 'Honest advice and site visits arranged for you.', c: 'Book a site visit', l: ['Flats & apartments', 'Plots & villas', 'Commercial spaces'], col: 2, open: '10 am – 7 pm' },
    'Jewellery':   { t: 'Jewellery for every special moment', s: 'Browse collections, then visit us for a personal viewing.', c: 'Explore collection', l: ['Bridal sets', 'Daily wear', 'Gold & silver coins'], col: 5, open: '10:30 am – 8 pm' }
  };
  var COLS = [['#FF7A3D', '#F0467F'], ['#2BB6FF', '#6A5CFF'], ['#2FBF71', '#0E8F6A'], ['#8B5CF6', '#C04BFF'], ['#F0467F', '#FF8FA3'], ['#FFB72B', '#FF8A1F']];

  function initPreview() {
    var root = $('#pv'); if (!root) return;
    var phone = $('.pv-phone', root), nameIn = $('#pv-name'), body = $('.pv-body', root), shine = $('.pv-shine', root);
    var typeBtns = $$('.pv-types button', root), colBtns = $$('.pv-cols button', root), go = $('#pv-go');
    var state = { name: 'Sharma Salon', type: 'Salon', col: 3, userCol: false }, swapT = 0;
    colBtns.forEach(function (b, i) { b.style.setProperty('--c1', COLS[i][0]); b.style.setProperty('--c2', COLS[i][1]); });

    function paint(anim) {
      var T = TYPES[state.type], nm = (state.name || '').trim() || 'Your Business', C = COLS[state.col];
      phone.style.setProperty('--a1', C[0]); phone.style.setProperty('--a2', C[1]);
      function set() {
        $('.pv-name', root).textContent = nm;
        $('.pv-logo', root).textContent = nm.charAt(0).toUpperCase();
        $('.pv-title', root).textContent = T.t;
        $('.pv-sub', root).textContent = T.s;
        $('.pv-cta', root).textContent = T.c;
        $$('.pv-list b', root).forEach(function (e, i) { e.textContent = T.l[i]; });
        $('.pv-hours', root).textContent = T.open;
      }
      if (anim && !reduce) {
        body.classList.add('swap'); clearTimeout(swapT);
        swapT = setTimeout(function () { set(); body.classList.remove('swap'); }, 160);
        if (shine) { shine.classList.remove('go'); void shine.offsetWidth; shine.classList.add('go'); }
      } else set();
      typeBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-t') === state.type ? 'true' : 'false'); });
      colBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', i === state.col ? 'true' : 'false'); });
      var msg = 'Hi Vigyapan Studio! I run ' + nm + ' (' + state.type.toLowerCase() + '). I tried the website preview on your site and I would like a website like this.';
      if (go) go.href = waLink(msg);
    }
    nameIn.addEventListener('input', function () { state.name = nameIn.value.slice(0, 28); var nm = (state.name || '').trim() || 'Your Business'; $('.pv-name', root).textContent = nm; $('.pv-logo', root).textContent = nm.charAt(0).toUpperCase(); if (go) go.href = waLink('Hi Vigyapan Studio! I run ' + nm + ' (' + state.type.toLowerCase() + '). I tried the website preview on your site and I would like a website like this.'); });
    typeBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        state.type = b.getAttribute('data-t');
        if (!state.userCol) state.col = TYPES[state.type].col;
        paint(true);
      });
    });
    colBtns.forEach(function (b, i) { b.addEventListener('click', function () { state.col = i; state.userCol = true; paint(false); if (shine && !reduce) { shine.classList.remove('go'); void shine.offsetWidth; shine.classList.add('go'); } }); });
    nameIn.value = state.name; paint(false);
  }

  /* ------------------------------------------------------------------ 2) phone demo viewer */
  function initPeek() {
    var root = $('#pk'); if (!root) return;
    var tabs = $$('.pk-tabs button', root), screens = $$('.pk-scr', root), scr = $('.ph-scr', root), cur = 0;
    function measure() {
      var s = screens[cur], inner = $('.pk-in', s); if (!s || !inner) return;
      var dist = Math.max(0, inner.scrollHeight - scr.clientHeight);
      inner.style.setProperty('--pk-d', dist.toFixed(0));
    }
    function show(i) {
      cur = i;
      tabs.forEach(function (t, k) { t.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
      screens.forEach(function (s, k) { s.classList.toggle('on', k === i); });
      measure();
      // restart the little auto-scroll from the top
      var inn = $('.pk-in', screens[i]); if (inn) { inn.style.animation = 'none'; void inn.offsetWidth; inn.style.animation = ''; }
    }
    tabs.forEach(function (t, k) { t.addEventListener('click', function () { show(k); }); });
    W.addEventListener('resize', measure, { passive: true });
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(measure);
    show(0);
    if (!reduce && 'IntersectionObserver' in W) {
      new IntersectionObserver(function (es) { es.forEach(function (e) { root.classList.toggle('run', e.isIntersecting); }); }, { threshold: 0.25 }).observe(root);
    }
  }

  /* ------------------------------------------------------------------ 3) Meet Nipun (optional video) */
  function initMeet() {
    var root = $('#meet'); if (!root) return;
    var face = $('.meet-face', root), btn = $('.meet-play', root); if (!face || !btn || !W.fetch) return;
    var URL_ = '/assets/meet-nipun.mp4', vid = null;
    W.fetch(URL_, { method: 'HEAD' }).then(function (r) {
      if (!r.ok || !/^video\//.test(r.headers.get('content-type') || '')) return;
      root.classList.add('has-video');
      btn.addEventListener('click', function () {
        if (!vid) {
          vid = d.createElement('video'); vid.src = URL_; vid.playsInline = true; vid.controls = false; vid.preload = 'auto';
          face.appendChild(vid);
          vid.addEventListener('ended', function () { vid.remove(); vid = null; btn.lastChild.nodeValue = ' Watch again'; });
        }
        if (vid.paused) { vid.play(); btn.lastChild.nodeValue = ' Pause'; } else { vid.pause(); btn.lastChild.nodeValue = ' Play'; }
      });
    }).catch(function () {});
  }

  function go() { try { initPreview(); initPeek(); initMeet(); } catch (e) { if (W.console) console.warn('features:', e); } }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', go); else go();
})();
