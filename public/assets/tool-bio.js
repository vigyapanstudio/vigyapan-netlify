/* Instagram bio writer. It fills ready-made patterns with your answers and keeps each bio within 150 characters. */
(function () {
  'use strict';
  var d = document, $ = function (s) { return d.querySelector(s); };
  var f = { name: $('#b-name'), type: $('#b-type'), city: $('#b-city'), offer: $('#b-offer'), special: $('#b-special'), cta: $('#b-cta'), phone: $('#b-phone') };
  var list = $('#bios'), again = $('#again'), err = $('#b-err');
  var EMOJI = { 'Salon': '💇', 'Clinic': '🩺', 'Mobile shop': '📱', 'Gym': '💪', 'Restaurant or cafe': '🍽️', 'Boutique or clothing': '👗', 'Coaching or classes': '📚', 'Real estate': '🏡', 'Jewellery': '💍', 'Bakery or cakes': '🎂', 'Photographer': '📸', 'Other business': '✨' };
  var NOUN = { 'Salon': 'salon', 'Clinic': 'clinic', 'Mobile shop': 'mobile shop', 'Gym': 'gym', 'Restaurant or cafe': 'food', 'Boutique or clothing': 'boutique', 'Coaching or classes': 'coaching', 'Real estate': 'property advice', 'Jewellery': 'jewellery', 'Bakery or cakes': 'bakery', 'Photographer': 'photography', 'Other business': 'business' };
  var CTA = { wa: 'WhatsApp us to book', dm: 'DM us to order', call: 'Call to book', visit: 'Visit us today', link: 'Book via the link below' };
  var round = 0;

  function len(s) { var n = 0; for (var ch of s) n += ch.codePointAt(0) > 0xFFFF ? 2 : 1; return n; }
  function clean(s) { return (s || '').replace(/\s+/g, ' ').trim(); }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function trimTo(lines) {            // lines: [{t, p}] p = priority (0 must keep, higher = drop first)
    var cur = lines.filter(function (l) { return l.t; });
    function text() { return cur.map(function (l) { return l.t; }).join('\n'); }
    while (len(text()) > 150 && cur.some(function (l) { return l.p > 0; })) {
      var worst = 0; cur.forEach(function (l, i) { if (l.p > cur[worst].p) worst = i; });
      cur.splice(worst, 1);
    }
    var t = text();
    if (len(t) > 150) { var arr = Array.from(t); t = arr.slice(0, 147).join('').replace(/\s+\S*$/, '') + '…'; }
    return t;
  }

  function make() {
    var name = clean(f.name.value), type = f.type.value, city = clean(f.city.value), offer = clean(f.offer.value), special = clean(f.special.value), phone = clean(f.phone.value);
    var cta = CTA[f.cta.value], e = EMOJI[type] || '✨', noun = NOUN[type] || 'business';
    var ph = phone ? '📞 ' + phone : '';
    var where = city ? 'in ' + city : '';
    var offerLine = offer ? cap(offer) + (where ? ' ' + where : '') : cap(noun) + (where ? ' ' + where : '');
    var P = [
      function () { return [{ t: e + ' ' + name, p: 0 }, { t: offerLine, p: 2 }, { t: special ? '⭐ ' + special : '', p: 3 }, { t: '📩 ' + cta, p: 1 }, { t: ph, p: 4 }]; },
      function () { return [{ t: name + ' | ' + cap(noun), p: 0 }, { t: city ? '📍 ' + city : '', p: 2 }, { t: offer ? cap(offer) : '', p: 3 }, { t: '👇 ' + cta, p: 1 }, { t: ph, p: 4 }]; },
      function () { return [{ t: 'Trusted ' + noun + (where ? ' ' + where : ''), p: 0 }, { t: '— ' + name, p: 0 }, { t: special ? '✔ ' + special : '', p: 3 }, { t: offer ? '✔ ' + cap(offer) : '', p: 2 }, { t: '📲 ' + cta, p: 1 }, { t: ph, p: 4 }]; },
      function () { return [{ t: e + ' ' + name, p: 0 }, { t: special || offer ? cap(special || offer) : '', p: 2 }, { t: (city ? '📍 ' + city + ' · ' : '') + cta, p: 1 }, { t: ph, p: 3 }]; },
      function () { return [{ t: name + ' ' + e, p: 0 }, { t: city ? 'Where ' + city + ' comes for ' + (offer ? offer.toLowerCase() : noun) : (offer ? cap(offer) : ''), p: 2 }, { t: special ? '⭐ ' + special : '', p: 3 }, { t: '👉 ' + cta, p: 1 }, { t: ph, p: 4 }]; },
      function () { return [{ t: name + (offer ? ' · ' + cap(offer) : ''), p: 0 }, { t: (city ? city + ' · ' : '') + cta, p: 1 }, { t: special ? '⭐ ' + special : '', p: 3 }, { t: ph, p: 2 }]; },
      function () { return [{ t: e + ' ' + (offer ? cap(offer) : cap(noun)), p: 0 }, { t: name + (where ? ' ' + where : ''), p: 0 }, { t: special ? '✨ ' + special : '', p: 3 }, { t: '💬 ' + cta, p: 1 }, { t: ph, p: 4 }]; },
      function () { return [{ t: name, p: 0 }, { t: city ? '📍 ' + city : '', p: 2 }, { t: offer ? '🛍 ' + cap(offer) : '', p: 3 }, { t: special ? '⭐ ' + special : '', p: 4 }, { t: '👇 ' + cta, p: 1 }]; }
    ];
    var order = P.map(function (_, i) { return i; });
    for (var k = 0; k < round % order.length; k++) order.push(order.shift());
    var seen = {}, res = [];
    order.forEach(function (i) { var t = trimTo(P[i]()); if (!seen[t]) { seen[t] = 1; res.push(t); } });
    return res.slice(0, 6);
  }

  function render() {
    if (!clean(f.name.value)) { err.textContent = 'Please type your business name first.'; list.innerHTML = ''; var p = d.createElement('div'); p.className = 'tl-empty'; p.textContent = 'Your bios will appear here.'; list.appendChild(p); return; }
    err.textContent = '';
    list.innerHTML = '';
    make().forEach(function (t) {
      var box = d.createElement('div'); box.className = 'tl-bio';
      var pre = d.createElement('pre'); pre.textContent = t;
      var foot = d.createElement('footer'); var n = len(t);
      var small = d.createElement('small'); small.textContent = n + ' / 150 characters'; if (n > 150) small.className = 'over';
      var b = d.createElement('button'); b.type = 'button'; b.className = 'tl-copy'; b.textContent = 'Copy';
      b.addEventListener('click', function () {
        var done = function () { b.textContent = 'Copied ✓'; b.classList.add('done'); setTimeout(function () { b.textContent = 'Copy'; b.classList.remove('done'); }, 1600); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, function () {}); else { var ta = d.createElement('textarea'); ta.value = t; d.body.appendChild(ta); ta.select(); d.execCommand('copy'); ta.remove(); done(); }
      });
      foot.appendChild(small); foot.appendChild(b); box.appendChild(pre); box.appendChild(foot); list.appendChild(box);
    });
  }
  Object.keys(f).forEach(function (k) { f[k].addEventListener('input', function () { round = 0; render(); }); f[k].addEventListener('change', function () { round = 0; render(); }); });
  again.addEventListener('click', function () { round++; render(); });
  render();
})();
