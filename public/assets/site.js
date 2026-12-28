// Shared by every public page: loads the Meta Pixel when you have one.
// Put your Pixel ID either in config.js (PIXEL_ID) or in Netlify as META_PIXEL_ID.
// It is never loaded on the admin, dashboard or login pages.
(function () {
  var c = window.VS_CONFIG || {}, q = [], ready = false;
  function send(ev, data) { try { window.fbq('track', ev, data || {}); } catch (e) {} }
  window.vsTrack = function (ev, data) { if (ready) send(ev, data); else q.push([ev, data]); };
  if (/^\/(admin|dashboard|login)(\/|\.html|$)/.test(location.pathname)) { window.vsTrack = function () {}; return; }
  function start(id) {
    id = String(id || '').replace(/\D/g, '');
    if (!id || window.fbq) return;
    !function (f, b, e, v, n, t, s) {
      n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', id);
    window.fbq('track', 'PageView');
    ready = true;
    q.forEach(function (x) { send(x[0], x[1]); }); q = [];
    if (/^\/(instagram-analysis|hi|pa|for)\//.test(location.pathname)) send('ViewContent', { content_name: 'Instagram Growth Report', value: c.PRICE_BASE || 1499, currency: 'INR' });
  }
  if (c.PIXEL_ID) start(c.PIXEL_ID);
  else if (window.fetch) fetch('/api/site-config').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { if (j && j.pixelId) start(j.pixelId); }).catch(function () {});
})();

/* ---------- New Year 2027 theme: on from 26 Dec 2026 to 4 Jan 2027 (India time), gone from 5 Jan ---------- */
(function () {
  try {
    if (/^\/(admin|dashboard|login|thank-you)/.test(location.pathname)) return;
    var now = new Date(), ist = new Date(now.getTime() + now.getTimezoneOffset() * 60000 + 330 * 60000);
    var key = ist.getFullYear() * 10000 + (ist.getMonth() + 1) * 100 + ist.getDate();
    var force = /[?&]ny=1\b/.test(location.search);
    if (!force && (key < 20261226 || key > 20270104)) return;
    var d = document, l = d.createElement('link'); l.rel = 'stylesheet'; l.href = '/assets/ny.css'; d.head.appendChild(l);
    var s = d.createElement('script'); s.src = '/assets/ny.js'; s.defer = true; d.head.appendChild(s);
  } catch (e) {}
})();
