// A floating WhatsApp button. The number comes from config.js, so you change it in one place only.
// Optional: data-text="..." on the script tag changes the first message.
(function () {
  var n = (window.VS_CONFIG || {}).WHATSAPP; if (!n) return;
  var me = document.currentScript, txt = (me && me.getAttribute('data-text')) || 'Hi Vigyapan Studio! I have a question.';
  var a = document.createElement('a');
  a.className = 'wa-float'; a.target = '_blank'; a.rel = 'noopener';
  a.href = 'https://wa.me/' + n + '?text=' + encodeURIComponent(txt);
  a.setAttribute('aria-label', 'Chat with us on WhatsApp');
  a.innerHTML = '<svg viewBox="0 0 24 24" fill="#06301a" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg><span>Chat on WhatsApp</span>';
  document.body.appendChild(a);

  /* "Online now" dot: green during your working hours (India time), grey outside them. Hours are set in config.js. */
  var cfg = window.VS_CONFIG || {}, from = cfg.ONLINE_FROM == null ? 9 : cfg.ONLINE_FROM, to = cfg.ONLINE_TO == null ? 21 : cfg.ONLINE_TO;
  function isOnline() { var ist = new Date(Date.now() + 330 * 60000), h = ist.getUTCHours() + ist.getUTCMinutes() / 60; return h >= from && h < to; }
  function hourText(h) { var ap = h >= 12 && h < 24 ? 'pm' : 'am', hh = h % 12 === 0 ? 12 : h % 12; return hh + ' ' + ap; }
  var on = isOnline();
  var dot = document.createElement('i'); dot.className = 'wa-dot' + (on ? '' : ' off'); dot.setAttribute('aria-hidden', 'true'); a.appendChild(dot);
  a.title = on ? 'We are online now' : 'Offline right now. We reply from ' + hourText(from);
  document.querySelectorAll('[data-online]').forEach(function (el) {
    el.classList.toggle('off', !on);
    var t = el.querySelector('span'); if (t) t.textContent = on ? 'Online now. Chat on WhatsApp' : 'Offline now. We reply from ' + hourText(from);
  });
  /* any link with data-wa="message" gets the number from config.js */
  document.querySelectorAll('a[data-wa]').forEach(function (l) { l.href = 'https://wa.me/' + n + '?text=' + encodeURIComponent(l.getAttribute('data-wa')); });
})();
