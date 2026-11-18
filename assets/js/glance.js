/* Rightway v3 · glance.js: share text, copy, print, and the 1080 × 1350 card picture (drawn on the device). */
(function () {
  'use strict';
  var RW = window.RW;
  if (!RW) return;
  var d = document;
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };

  function fillText() {
    var txt = RW.glance.text();
    var pre = d.querySelector('[data-gl-text]');
    if (pre) pre.textContent = txt;
    $$('[data-gl-wa]').forEach(function (a) { a.href = RW.wa.share(txt); });
  }
  fillText();
  RW.on('lang', fillText);

  d.addEventListener('click', function (e) {
    var t = e.target;
    if (t.closest('[data-gl-copy]')) { RW.copy(RW.glance.text()); return; }
    if (t.closest('[data-gl-print]')) { window.print(); return; }
    var img = t.closest('[data-gl-img]');
    if (img) { makePicture(img); }
  });

  /* ------------------------------------------------ the card as a picture */
  var C = { ivory: '#FAF9F5', navy: '#101D35', soft: '#3A4558', gold: '#7A5A1C', hair: 'rgba(16,29,53,.14)',
    band: ['#E50914', '#1515D9', '#176B50', '#C8A45D'] };

  function fonts(ta) {
    var head = '"Fraunces", Georgia, serif';
    var text = ta ? '"Hind Madurai", "Noto Sans Tamil", "Nirmala UI", "Tamil Sangam MN", sans-serif' : '"Plus Jakarta Sans", "Segoe UI", Roboto, sans-serif';
    return { head: head, text: text };
  }
  function wrap(ctx, str, maxW) {
    var words = str.split(/\s+/), lines = [], line = '';
    words.forEach(function (w) {
      var test = line ? line + ' ' + w : w;
      if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test;
    });
    if (line) lines.push(line);
    return lines;
  }
  function rowsFromCard() {
    return $$('#gl-card .glance-card__facts > div').filter(function (r) { return !r.hidden && !r.classList.contains('rw-supply'); })
      .map(function (r) { return [r.querySelector('dt').textContent.trim(), r.querySelector('dd').textContent.trim()]; });
  }

  function draw() {
    var ta = RW.lang() === 'ta', F = fonts(ta);
    var W = 1080, H = 1350, P = 96;
    var cv = d.createElement('canvas'); cv.width = W; cv.height = H;
    var ctx = cv.getContext('2d');
    ctx.fillStyle = C.ivory; ctx.fillRect(0, 0, W, H);
    C.band.forEach(function (c, i) { ctx.fillStyle = c; ctx.fillRect(i * W / 4, 0, W / 4 + 1, 22); });
    ctx.textBaseline = 'alphabetic';

    ctx.fillStyle = C.navy; ctx.font = '600 136px ' + F.head;
    ctx.fillText('Rightway', P, 236);
    ctx.font = '700 38px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '4px';
    ctx.fillText('MATRICULATION SCHOOL', P + 4, 330);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';

    var place = (d.querySelector('#gl-card .glance-card__place') || {}).textContent || '';
    ctx.fillStyle = C.soft; ctx.font = '600 40px ' + F.text;
    ctx.fillText(place.trim(), P, 404);

    ctx.fillStyle = C.navy; ctx.font = '600 88px ' + F.head;
    ctx.fillText(RW.school.phone, P, 524);

    var rows = rowsFromCard(), labelW = ta ? 330 : 300;
    ctx.font = '500 30px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    var addr = wrap(ctx, RW.school.address, W - 2 * P);
    /* lay the rows out at a scale that always fits above the address (Tamil runs longer) */
    function layout(k) {
      var out = [], y = 0, fl = Math.round(32 * k), fv = Math.round(38 * k), lh = Math.round((ta ? 52 : 48) * k);
      rows.forEach(function (r) {
        ctx.font = '700 ' + fl + 'px ' + F.text; var lab = wrap(ctx, r[0], labelW - 24);
        ctx.font = '600 ' + fv + 'px ' + F.text; var val = wrap(ctx, r[1], W - 2 * P - labelW);
        var n = Math.max(lab.length, val.length); out.push({ y: y, lab: lab, val: val, lh: lh, fl: fl, fv: fv });
        y += Math.round(40 * k) + n * lh;
      });
      return { rows: out, h: y };
    }
    var top = 590, room = H - 64 - addr.length * 42 - 40 - top, k = 1, L = layout(k);
    while (L.h > room && k > 0.7) { k -= 0.04; L = layout(k); }
    L.rows.forEach(function (r) {
      var y = top + r.y;
      ctx.fillStyle = C.hair; ctx.fillRect(P, y, W - 2 * P, 2);
      ctx.font = '700 ' + r.fl + 'px ' + F.text; ctx.fillStyle = C.gold;
      r.lab.forEach(function (l, i) { ctx.fillText(l, P, y + r.lh + 6 + i * r.lh); });
      ctx.font = '600 ' + r.fv + 'px ' + F.text; ctx.fillStyle = C.navy;
      r.val.forEach(function (l, i) { ctx.fillText(l, P + labelW, y + r.lh + 6 + i * r.lh); });
    });
    var yEnd = top + L.h;
    ctx.fillStyle = C.hair; ctx.fillRect(P, yEnd, W - 2 * P, 2);
    ctx.fillStyle = C.soft; ctx.font = '500 30px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    var ay = H - 64 - (addr.length - 1) * 42;
    addr.forEach(function (l, i) { ctx.fillText(l, P, ay + i * 42); });
    return cv;
  }

  function makePicture(btn) {
    var ta = RW.lang() === 'ta', F = fonts(ta);
    var want = ['600 136px ' + F.head, '700 38px "Plus Jakarta Sans"', '600 40px ' + F.text, '700 32px ' + F.text];
    var loads = d.fonts && d.fonts.load ? Promise.all(want.map(function (f) { return d.fonts.load(f).catch(function () {}); })) : Promise.resolve();
    btn.setAttribute('aria-busy', 'true');
    loads.then(function () {
      var cv = draw();
      cv.toBlob(function (blob) {
        btn.removeAttribute('aria-busy');
        if (!blob) { RW.toast(ta ? 'படத்தை உருவாக்க முடியவில்லை.' : 'Could not make the picture.'); return; }
        var name = ta ? 'rightway-oru-paarvaiyil.png' : 'rightway-at-a-glance.png';
        var file = null;
        try { file = new File([blob], name, { type: 'image/png' }); } catch (e) {}
        var coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
        if (file && coarse && navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: RW.school.name }).catch(function () {});
          return;
        }
        var url = URL.createObjectURL(blob);
        var a = d.createElement('a'); a.href = url; a.download = name; d.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
        RW.toast(ta ? 'படம் சேமிக்கப்பட்டது' : 'Picture saved');
      }, 'image/png');
    });
  }
  window.rwGlanceDraw = draw; /* for the lab screenshot only */
})();
