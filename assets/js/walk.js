/* =============================================================================
   Rightway v3 · walk.js — the home page walk, "At Their Height" (doc 04; brief §3–5, §9)
   - One tall scroll track; the stage is position:sticky. Every picture/ruler/tone state is a
     pure function of the scroll position (no easing, snapping, inertia or smooth-scroll library).
   - Words appear only on arrival (scroll has stopped inside a stop): 160 ms fade, instant in Calm.
   - Placeholder footage: walks and stills are drawn procedurally on <canvas> and labelled
     "Frame to be filmed: …" (no images, no people, no faces).
   - Calm / Save data / short or zoomed screens / picture < 240 px  →  the flat (Calm) layout.
   Depends on common.js (window.RW). Page script: loaded with defer after common.js.
   ========================================================================== */
(function () {
  'use strict';
  const d = document, w = window, root = d.documentElement;
  const RW = w.RW;
  const walkEl = d.querySelector('[data-walk]');
  if (!RW || !walkEl) return;
  const $ = (s, c) => (c || d).querySelector(s);
  const $$ = (s, c) => Array.prototype.slice.call((c || d).querySelectorAll(s));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ta = () => RW.lang() === 'ta';
  const L = (pair) => pair[ta() ? 1 : 0];

  /* ----------------------------------------------------------- the stops --- */
  const RULER = ['LKG', 'UKG', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
  const S = [
    { cls: 'LKG', clsL: ['LKG', 'LKG'], ri: 0, tone: 'morning', eye: 90, clock: ['8:50 AM', 'காலை 8:50'], short: ['8:50', '8:50'], name: ['The gate', 'நுழைவாயில்'] },
    { cls: 'UKG', clsL: ['UKG', 'UKG'], ri: 1, tone: 'morning', eye: 95, clock: ['9:00 AM', 'காலை 9:00'], short: ['9:00', '9:00'], name: ['The corridor wall', 'நடைபாதைச் சுவர்'] },
    { cls: 'II', clsL: ['Class II', '2ஆம் வகுப்பு'], ri: 3, tone: 'morning-2', eye: 70, clock: ['10:30 AM', 'காலை 10:30'], short: ['10:30', '10:30'], name: ['The Qur’an class', 'குர்ஆன் வகுப்பு'] },
    { cls: 'VI', clsL: ['Class VI', '6ஆம் வகுப்பு'], ri: 7, tone: 'noon', eye: 100, clock: ['12:00 PM', 'மதியம் 12:00'], short: ['12:00', '12:00'], name: ['The classroom', 'வகுப்பறை'] },
    { cls: 'VIII', clsL: ['Class VIII', '8ஆம் வகுப்பு'], ri: 9, tone: 'afternoon', eye: 140, clock: ['3:00 PM', 'மாலை 3:00'], short: ['3:00', '3:00'], name: ['The ground', 'மைதானம்'] },
    { cls: 'IX', clsL: ['Class IX', '9ஆம் வகுப்பு'], ri: 10, tone: 'night', eye: 112, clock: ['Annual Day', 'ஆண்டு விழா'], short: ['Annual Day', 'ஆண்டு விழா'], date: true, name: ['The hall', 'அரங்கம்'] },
    { cls: 'X', clsL: ['Class X', '10ஆம் வகுப்பு'], ri: 11, tone: 'latesun', eye: 150, clock: ['4:10 PM', 'மாலை 4:10'], short: ['4:10', '4:10'], name: ['The gate, again', 'மீண்டும் நுழைவாயில்'] }
  ];
  /* placeholder labels (prototype annotations, English): what is to be filmed, per stop beat and per walk */
  const STILL = [
    [{ what: 'Gate from 90 cm, the new-name sign above; an adult’s hand holds mine (the adult’s face is never seen)', s: 'Gate, 90 cm · an adult’s hand holds mine', hands: true }],
    [{ what: 'Noticeboard with the printed archive photos pinned on it, slow tilt up, 95 cm', s: 'Noticeboard, printed archive photos · 95 cm', hands: false }],
    [{ what: 'Seated with the class, the book in my hands, the teacher listening; seated, about 70 cm; picture only, no recited audio', s: 'Seated, the book in my hands · about 70 cm · no audio', hands: true }],
    [{ what: 'At my desk: my hand goes up, the teacher nods, I stand to explain; 100 → 130 cm', s: 'Desk, my hand goes up · 100 → 130 cm', hands: true }],
    [{ what: 'The Silambam staff in my hands, the coach demonstrating the grip (no touching); 140 cm', s: 'Silambam staff in my hands · 140 cm', hands: true },
     { what: 'The same move again; 140 cm', s: 'The move again · 140 cm', hands: true }, { what: 'The move, clean; 140 cm', s: 'The move, clean · 140 cm', hands: true }],
    [{ what: 'The dark hall from a seat: seat backs, the lit stage, my hands low, clapping; seated, about 110 cm', s: 'Dark hall from a seat, clapping · about 110 cm', hands: true },
     null, null, null, null,
     { what: 'Part 2 · in the wings, a teacher nods, I step out into the light; 145 cm (next dress rehearsal)', s: 'Part 2 · the wings, into the light · 145 cm', hands: false }],
    [{ what: 'Same gate, same tripod mark, 150 cm: a small child leaves holding a parent’s hand, filmed from behind', s: 'Same gate, 150 cm · a small child leaves, from behind', hands: false },
     { what: 'Same gate, 150 cm: my hand waves', s: 'Same gate, 150 cm · my hand waves', hands: true }, { what: 'Same gate, 150 cm: the picture holds', s: 'Same gate, 150 cm · the picture holds', hands: false }]
  ];
  const WALKS = [
    { what: 'Walk 1 · through the gate, my hand lets go of the grown-up’s; 90 → 95 cm', s: 'Walk 1 · through the gate · 90 → 95 cm', hands: true },
    { what: 'Walk 2 · past classroom doors into a quiet room; 95 cm → seated', s: 'Walk 2 · past classroom doors', hands: false },
    { what: 'Walk 3 · out into the light and up a staircase; → 100 cm', s: 'Walk 3 · up a staircase · → 100 cm', hands: false },
    { what: 'Walk 4 · down the stairs and out to the ground; 100 → 140 cm', s: 'Walk 4 · out to the ground · 100 → 140 cm', hands: false },
    { what: 'Walk 5 · the light fades to evening; into the hall; 140 cm → seated', s: 'Walk 5 · into the hall, evening', hands: false },
    { what: 'Walk 6 · house lights up, back toward the gate; → 150 cm', s: 'Walk 6 · back toward the gate · → 150 cm', hands: false }
  ];
  /* walk distances in the scene (metres): forward from the stop, and the approach into the next */
  const FWD = [5.2, 6, 2.6, 3.6, 7, 4];
  const BACK = [4, 2.6, 3, 7, 3, 4.4];

  const stage = $('[data-stage]', walkEl), track = $('[data-track]', walkEl);
  const winCv = $('[data-window-cv]', walkEl), winLabel = $('[data-window-label]', walkEl);
  const ruler = $('[data-ruler]', walkEl), rulerScale = $('[data-ruler-scale]', walkEl), rulerStops = $('[data-ruler-stops]', walkEl);
  const marker = $('[data-ruler-marker]', walkEl), clockEl = $('[data-ruler-clock]', walkEl);
  const walkband = $('[data-walkband]', walkEl), wbTo = $('[data-walkband-to]', walkEl), wbBtn = $('[data-home-walkon="next"]', walkEl);
  const ARTS = $$('.home-stop', walkEl);
  const hdr = $('.hdr');
  const REVIEW = RW.review();

  ARTS.forEach((a, i) => { a.setAttribute('data-tone', S[i].tone); if (S[i].tone === 'night') a.classList.add('on-dark'); });
  const beatsOf = (i) => +(REVIEW && ARTS[i].getAttribute('data-beats-review') || ARTS[i].getAttribute('data-beats') || 1);

  /* -------------------------------------------------------- daughter / son -- */
  const HKEY = 'rw3-hands';
  let hands = 'daughter';   /* the school's default version: to supply (marked on the Stop 1 toggle) */
  try { const v = w.localStorage.getItem(HKEY); if (v === 'son' || v === 'daughter') hands = v; } catch (e) {}
  const handsText = () => hands === 'son' ? 'a boy’s hands (son version)' : 'a girl’s hands (daughter version)';
  function syncHands() { $$('[data-hands]').forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-hands') === hands))); }
  function setHands(v) {
    if (v === hands) return;
    hands = v; try { w.localStorage.setItem(HKEY, v); } catch (e) {}
    syncHands(); lastKey = ''; drawFlatStills(); frame(true);
  }

  /* ------------------------------------------------------------- canvas ---- */
  const TONES = { 'morning': '#DCEBF5', 'morning-2': '#EEF5FA', 'noon': '#F6F1E4', 'afternoon': '#F4E4C1', 'night': '#0B1426', 'latesun': '#E9A86A' };
  const NAVY = [16, 29, 53], IVORY = [250, 249, 245], WHITE = [255, 255, 255], GOLD = [200, 164, 93];
  const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
  const rgb = (c, a) => 'rgba(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ',' + (a == null ? 1 : a) + ')';
  function palette(tone) {
    const bg = hex(TONES[tone]), night = tone === 'night', late = tone === 'latesun';
    const ink = night ? IVORY : NAVY;
    return {
      bg: bg, night: night, late: late, ink: ink,
      sky0: night ? mix(bg, [38, 59, 99], 0.35) : mix(bg, WHITE, late ? 0.3 : 0.5),
      sky1: night ? bg : mix(bg, WHITE, late ? 0.08 : 0.12),
      gnd0: night ? mix(bg, [0, 0, 0], 0.15) : mix(bg, NAVY, 0.06),
      gnd1: night ? mix(bg, [0, 0, 0], 0.4) : mix(bg, NAVY, late ? 0.18 : 0.13),
      lite: (t) => rgb(mix(bg, WHITE, t)),
      dark: (t) => rgb(mix(bg, NAVY, t)),
      f: (a) => rgb(ink, a)
    };
  }
  function camera(W, H, eyeCm, z, tilt) {
    const hz = clamp(0.665 - (eyeCm - 70) / 80 * 0.225, 0.42, 0.7) + (tilt || 0);
    return { W: W, H: H, eye: eyeCm / 100, z: z, cx: W / 2, hy: H * hz, f: H * 1.02 };
  }
  const proj = (c, p) => { const zz = p[2] - c.z; return [c.cx + c.f * p[0] / zz, c.hy + c.f * (c.eye - p[1]) / zz]; };
  function clipZ(c, pts) {
    const zn = c.z + 0.22, out = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length], ai = a[2] >= zn, bi = b[2] >= zn;
      if (ai) out.push(a);
      if (ai !== bi) { const t = (zn - a[2]) / (b[2] - a[2]); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, zn]); }
    }
    return out;
  }
  function poly(x, c, pts, fill, stroke, lw) {
    const q = clipZ(c, pts); if (q.length < 3) return;
    x.beginPath();
    q.forEach((p, i) => { const s = proj(c, p); if (i) x.lineTo(s[0], s[1]); else x.moveTo(s[0], s[1]); });
    x.closePath();
    if (fill) { x.fillStyle = fill; x.fill(); }
    if (stroke) { x.strokeStyle = stroke; x.lineWidth = (lw || 1) * c.s; x.stroke(); }
  }
  function seg3(x, c, a, b, stroke, lw) {
    const zn = c.z + 0.22; if (a[2] < zn && b[2] < zn) return;
    if (a[2] < zn) { const t = (zn - a[2]) / (b[2] - a[2]); a = [lerp(a[0], b[0], t), lerp(a[1], b[1], t), zn]; }
    if (b[2] < zn) { const t = (zn - b[2]) / (a[2] - b[2]); b = [lerp(b[0], a[0], t), lerp(b[1], a[1], t), zn]; }
    const p = proj(c, a), q = proj(c, b);
    x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); x.strokeStyle = stroke; x.lineWidth = (lw || 1) * c.s; x.stroke();
  }
  function box(x, c, x0, x1, y0, y1, z0, z1, front, top, side) {
    if (c.eye > y1 && top) poly(x, c, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], top);
    if (x0 > 0 && side) poly(x, c, [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], side);
    if (x1 < 0 && side) poly(x, c, [[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], side);
    poly(x, c, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], front);
  }
  const quadZ = (x0, x1, y0, y1, z) => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]];
  const quadX = (xx, y0, y1, z0, z1) => [[xx, y0, z0], [xx, y0, z1], [xx, y1, z1], [xx, y1, z0]];
  const quadY = (yy, x0, x1, z0, z1) => [[x0, yy, z0], [x1, yy, z0], [x1, yy, z1], [x0, yy, z1]];
  function groundSky(x, c, p) {
    let g = x.createLinearGradient(0, 0, 0, c.hy);
    g.addColorStop(0, rgb(p.sky0)); g.addColorStop(1, rgb(p.sky1));
    x.fillStyle = g; x.fillRect(0, 0, c.W, c.hy + 1);
    g = x.createLinearGradient(0, c.hy, 0, c.H);
    g.addColorStop(0, rgb(p.gnd0)); g.addColorStop(1, rgb(p.gnd1));
    x.fillStyle = g; x.fillRect(0, c.hy, c.W, c.H - c.hy);
  }
  function floorLines(x, c, p, x0, x1, step, zFar, a) {
    for (let z = Math.ceil((c.z + 0.3) / step) * step; z < zFar; z += step) seg3(x, c, [x0, 0, z], [x1, 0, z], p.f(a));
  }
  function room(x, c, p, xl, xr, Hh, zb, walls) {
    const zn = c.z + 0.22;
    poly(x, c, quadY(Hh, xl, xr, zn, zb), p.lite(0.32));                       /* ceiling */
    poly(x, c, quadZ(xl, xr, 0, Hh, zb), walls.back || p.dark(0.035));        /* back wall */
    poly(x, c, quadX(xl, 0, Hh, zn, zb), walls.left || p.dark(0.085));       /* left wall */
    poly(x, c, quadX(xr, 0, Hh, zn, zb), walls.right || p.dark(0.055));      /* right wall */
    seg3(x, c, [xl, 0.12, zn], [xl, 0.12, zb], p.f(0.16)); seg3(x, c, [xr, 0.12, zn], [xr, 0.12, zb], p.f(0.16));
    seg3(x, c, [xl, 0, zb], [xr, 0, zb], p.f(0.2));
    seg3(x, c, [xl, 0, zn], [xl, 0, zb], p.f(0.22)); seg3(x, c, [xr, 0, zn], [xr, 0, zb], p.f(0.22));
    seg3(x, c, [xl, Hh, zn], [xl, Hh, zb], p.f(0.12)); seg3(x, c, [xr, Hh, zn], [xr, Hh, zb], p.f(0.12));
  }

  /* ---- scenes (world metres; camera at x = 0 looking along +z) ---- */
  function sceneGate(x, c, p) {
    groundSky(x, c, p);
    const GZ = 7.5;
    /* building beyond the gate */
    box(x, c, -10, 10, 0, 7.4, 23, 25, p.dark(0.075));
    for (let i = -4; i <= 4; i++) for (const yy of [[1.3, 2.4], [4.3, 5.4]]) poly(x, c, quadZ(i * 2.1 - 0.5, i * 2.1 + 0.5, yy[0], yy[1], 22.98), p.dark(0.12));
    seg3(x, c, [-10, 3.4, 22.97], [10, 3.4, 22.97], p.f(0.12));
    /* trees */
    [[-9, 15, 1.5], [-6, 17, 1.2], [6.4, 16, 1.4], [9.6, 14.5, 1.3]].forEach((t) => tree(x, c, p, t[0], t[1], t[2], 4.6));
    /* path */
    poly(x, c, quadY(0.001, -1.5, 1.5, c.z + 0.22, 23), p.lite(p.late ? 0.16 : 0.3));
    floorLines(x, c, p, -1.5, 1.5, 1.2, 23, 0.08);
    seg3(x, c, [-1.5, 0, c.z], [-1.5, 0, 23], p.f(0.16)); seg3(x, c, [1.5, 0, c.z], [1.5, 0, 23], p.f(0.16));
    /* late sun: long shadows of the pillars across the path */
    if (p.late) {
      poly(x, c, [[-2.8, 0.002, GZ], [-2.0, 0.002, GZ], [-4.6, 0.002, GZ - 3.6], [-5.4, 0.002, GZ - 3.6]], rgb(NAVY, 0.1));
      poly(x, c, [[2.0, 0.002, GZ], [2.8, 0.002, GZ], [0.2, 0.002, GZ - 3.6], [-0.6, 0.002, GZ - 3.6]], rgb(NAVY, 0.1));
      poly(x, c, [[-2.8, 0.002, GZ], [2.8, 0.002, GZ], [0.2, 0.002, GZ - 3.6], [-5.4, 0.002, GZ - 3.6]], rgb(NAVY, 0.035));
    }
    /* compound wall */
    box(x, c, -16, -2.8, 0, 2.1, GZ + 0.1, GZ + 0.4, p.dark(0.11), p.dark(0.05), p.dark(0.14));
    box(x, c, 2.8, 16, 0, 2.1, GZ + 0.1, GZ + 0.4, p.dark(0.11), p.dark(0.05), p.dark(0.14));
    /* gate leaves, open inward */
    [[-2.0, -3.3], [2.0, 3.3]].forEach((l) => {
      const a = [l[0], 0.08, GZ + 0.3], b = [l[1], 0.08, GZ + 1.9];
      poly(x, c, [a, b, [b[0], 2.3, b[2]], [a[0], 2.3, a[2]]], p.f(0.04), p.f(0.32), 1.25);
      for (let k = 1; k < 8; k++) { const t = k / 8; seg3(x, c, [lerp(a[0], b[0], t), 0.08, lerp(a[2], b[2], t)], [lerp(a[0], b[0], t), 2.3, lerp(a[2], b[2], t)], p.f(0.24)); }
      seg3(x, c, [a[0], 1.2, a[2]], [b[0], 1.2, b[2]], p.f(0.24));
    });
    /* pillars + beam + the (blank) new-name sign */
    box(x, c, -2.8, -2.0, 0, 3.5, GZ - 0.3, GZ + 0.3, p.dark(0.15), p.dark(0.08), p.dark(0.2));
    box(x, c, 2.0, 2.8, 0, 3.5, GZ - 0.3, GZ + 0.3, p.dark(0.15), p.dark(0.08), p.dark(0.2));
    box(x, c, -2.9, 2.9, 3.5, 4.25, GZ - 0.25, GZ + 0.25, p.dark(0.17), p.dark(0.09));
    poly(x, c, quadZ(-1.75, 1.75, 3.6, 4.15, GZ - 0.26), p.lite(p.late ? 0.35 : 0.6), p.f(0.38), 1.25);
    seg3(x, c, [-1.45, 3.88, GZ - 0.27], [1.45, 3.88, GZ - 0.27], p.f(0.14));
  }
  /* a tree: trunk + a cluster of foliage (never a smooth dome) */
  function tree(x, c, p, tx, tz, r, cy) {
    const zz = tz - c.z; if (zz < 0.6) return;
    seg3(x, c, [tx, 0, tz], [tx, cy - r * 0.4, tz], p.f(0.2), 2.2);
    const s0 = proj(c, [tx, cy, tz]), R = c.f * r / zz;
    x.fillStyle = p.dark(p.late ? 0.12 : 0.085);
    [[-0.55, 0.12, 0.62], [0.5, 0.05, 0.66], [0, -0.42, 0.6], [-0.2, 0.3, 0.55], [0.32, -0.15, 0.5]].forEach((k) => { x.beginPath(); x.arc(s0[0] + k[0] * R, s0[1] + k[1] * R, k[2] * R, 0, 7); x.fill(); });
  }
  function sceneCorridor(x, c, p) {
    groundSky(x, c, p);
    const xl = -1.7, xr = 1.7, Hh = 3.0, zb = 26;
    room(x, c, p, xl, xr, Hh, zb, { back: p.lite(0.8) });
    floorLines(x, c, p, xl, xr, 0.9, zb, 0.075);
    [-0.85, 0, 0.85].forEach((xx) => seg3(x, c, [xx, 0, c.z], [xx, 0, zb], p.f(0.06)));
    for (let z = 3.5; z < zb; z += 3.5) poly(x, c, quadY(Hh - 0.002, -0.32, 0.32, z, z + 1.1), p.lite(0.85));
    [[5, 6.1], [11, 12.1], [17, 18.1]].forEach((r) => { poly(x, c, quadX(xl + 0.002, 0, 2.2, r[0], r[1]), p.dark(0.16), p.f(0.28)); });
    [[7, 9], [13, 15], [19, 21.5]].forEach((r) => { poly(x, c, quadX(xr - 0.002, 1.55, 2.5, r[0], r[1]), p.lite(0.62), p.f(0.18)); });
    /* the noticeboard on the right wall, with printed photos pinned (blank: footage to be filmed) */
    const bx = xr - 0.004;
    poly(x, c, quadX(bx, 0.85, 2.05, 1.9, 4.4), 'rgb(234,227,211)', p.f(0.42), 2);
    [[2.15, 2.75, 1.2, 1.62], [2.95, 3.6, 1.05, 1.5], [3.75, 4.2, 1.25, 1.75], [2.3, 2.95, 1.7, 1.98], [3.15, 3.65, 1.6, 1.92]].forEach((r) => {
      poly(x, c, quadX(bx - 0.003, r[2], r[3], r[0], r[1]), 'rgb(250,249,245)', p.f(0.3));
      const pin = proj(c, [bx - 0.004, r[3] - 0.04, (r[0] + r[1]) / 2]);
      if (pin[0] < c.W * 2) { x.beginPath(); x.arc(pin[0], pin[1], 3 * c.s, 0, 7); x.fillStyle = rgb(GOLD); x.fill(); }
    });
  }
  function sceneQuran(x, c, p) {
    groundSky(x, c, p);
    const xl = -4, xr = 4, Hh = 3.2, zb = 7.4;
    room(x, c, p, xl, xr, Hh, zb, {});
    poly(x, c, quadZ(-1.6, 1.6, 1.0, 2.35, zb - 0.01), p.lite(0.9), p.f(0.25), 1.5);
    seg3(x, c, [0, 1.0, zb - 0.02], [0, 2.35, zb - 0.02], p.f(0.18)); seg3(x, c, [-1.6, 1.68, zb - 0.02], [1.6, 1.68, zb - 0.02], p.f(0.18));
    poly(x, c, [[-1.3, 0.003, 4.1], [1.7, 0.003, 4.1], [2.2, 0.003, zb], [-1.0, 0.003, zb]], rgb(WHITE, 0.32));
    for (const zr of [[4.5, 5.35], [3.1, 3.95], [1.7, 2.55]]) for (const xr2 of [[-3.2, -1.3], [-0.95, 0.95], [1.3, 3.2]]) {
      poly(x, c, quadY(0.01, xr2[0], xr2[1], zr[0], zr[1]), p.dark(0.07), p.f(0.13));
      seg3(x, c, [xr2[0] + 0.12, 0.012, zr[0] + 0.12], [xr2[1] - 0.12, 0.012, zr[0] + 0.12], p.f(0.08));
    }
    box(x, c, -1.0, 1.0, 0, 0.2, 6.2, 6.95, p.dark(0.12), p.dark(0.07));
  }
  function sceneClass(x, c, p) {
    groundSky(x, c, p);
    const xl = -4.4, xr = 4.4, Hh = 3.3, zb = 9;
    room(x, c, p, xl, xr, Hh, zb, {});
    [[2.6, 4.3], [5.1, 6.8]].forEach((r) => poly(x, c, quadX(xr - 0.002, 1.0, 2.3, r[0], r[1]), p.lite(0.75), p.f(0.2)));
    poly(x, c, quadZ(-2.3, 2.3, 0.95, 2.25, zb - 0.01), rgb([26, 42, 74], 0.86), p.f(0.4), 2);
    [[1.85, -1.8, 0.4], [1.62, -1.8, 1.1], [1.4, -1.8, -0.2]].forEach((l) => seg3(x, c, [l[1], l[0], zb - 0.02], [l[2], l[0], zb - 0.02], rgb(IVORY, 0.26), 1.5));
    box(x, c, 1.6, 3.0, 0, 0.78, 7.4, 8.1, p.dark(0.13), p.lite(0.45), p.dark(0.17));
    [6.6, 5.2, 3.8, 2.4].forEach((z0) => {
      [[-3.4, -2.0], [-0.7, 0.7], [2.0, 3.4]].forEach((r) => {
        poly(x, c, quadZ(r[0] + 0.05, r[1] - 0.05, 0.36, 0.74, z0), p.dark(0.13));
        poly(x, c, quadY(0.74, r[0], r[1], z0, z0 + 0.5), p.lite(0.55), p.f(0.24));
      });
    });
    poly(x, c, quadY(0.74, -0.85, 0.85, 0.45, 0.98), p.lite(0.62), p.f(0.28), 1.5);
  }
  function sceneGround(x, c, p, beat) {
    groundSky(x, c, p);
    box(x, c, -42, -14, 0, 9, 34, 38, p.dark(0.09));
    for (let i = 0; i < 6; i++) poly(x, c, quadZ(-40 + i * 4.4, -38 + i * 4.4, 2.2, 3.6, 33.98), p.dark(0.13));
    for (let i = -6; i <= 6; i++) tree(x, c, p, i * 7 + (i % 2) * 2.4, 52 + (i % 3) * 3, 2.4 + (i % 2) * 0.5, 5.2);
    box(x, c, -70, 70, 0, 2.4, 46, 46.4, p.dark(0.1), p.dark(0.05));
    const chalk = rgb(WHITE, 0.72);
    poly(x, c, quadY(0.002, -4.5, 4.5, 10, 28), null, chalk, 2);
    seg3(x, c, [-4.5, 0.002, 19], [4.5, 0.002, 19], chalk, 2);
    seg3(x, c, [-4.5, 0.002, 16], [4.5, 0.002, 16], chalk, 1.5); seg3(x, c, [-4.5, 0.002, 22], [4.5, 0.002, 22], chalk, 1.5);
    seg3(x, c, [-4.9, 0, 19], [-4.9, 2.43, 19], p.f(0.42), 2.5); seg3(x, c, [4.9, 0, 19], [4.9, 2.43, 19], p.f(0.42), 2.5);
    seg3(x, c, [-4.9, 2.43, 19], [4.9, 2.43, 19], rgb(WHITE, 0.8), 2); seg3(x, c, [-4.9, 1.7, 19], [4.9, 1.7, 19], p.f(0.25));
    for (let k = -9; k <= 9; k++) seg3(x, c, [k * 0.52, 1.7, 19], [k * 0.52, 2.43, 19], p.f(0.12));
    poly(x, c, [[-4.9, 0.003, 19], [-4.6, 0.003, 19], [-9.5, 0.003, 15.2], [-9.8, 0.003, 15.2]], rgb(NAVY, 0.1));
    poly(x, c, [[4.6, 0.003, 19], [4.9, 0.003, 19], [0, 0.003, 15.2], [-0.3, 0.003, 15.2]], rgb(NAVY, 0.1));
    if (beat) {
      /* the Silambam staff in my hands: one still per repeat (B1 heavy, B2 again, B3 clean) */
      const A = [[0.12, 1.02, 0.78, 0.5], [0.06, 0.9, 0.86, 0.44], [0.24, 1.04, 0.7, 0.26]][beat - 1];
      const a = [c.W * A[0], c.H * A[1]], b = [c.W * A[2], c.H * A[3]];
      x.lineCap = 'round';
      x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.strokeStyle = 'rgba(122,90,28,.82)'; x.lineWidth = 9 * c.s; x.stroke();
      x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.strokeStyle = 'rgba(255,255,255,.22)'; x.lineWidth = 2 * c.s; x.stroke();
      x.lineCap = 'butt';
    }
  }
  function sceneHall(x, c, p) {
    let g = x.createLinearGradient(0, 0, 0, c.H); g.addColorStop(0, rgb([20, 32, 58])); g.addColorStop(1, rgb([6, 11, 22]));
    x.fillStyle = g; x.fillRect(0, 0, c.W, c.H);
    poly(x, c, quadX(-9, 0, 7, c.z + 0.22, 17), rgb(WHITE, 0.025)); poly(x, c, quadX(9, 0, 7, c.z + 0.22, 17), rgb(WHITE, 0.02));
    /* the lit stage */
    const tl = proj(c, [-6, 5.4, 14]), br = proj(c, [6, 1.1, 14]);
    if (14 - c.z > 0.3) {
      const cxs = (tl[0] + br[0]) / 2, cys = lerp(tl[1], br[1], 0.62);
      const rg = x.createRadialGradient(cxs, cys, 4, cxs, cys, Math.max(40, (br[0] - tl[0]) * 0.62));
      rg.addColorStop(0, 'rgba(246,238,220,.62)'); rg.addColorStop(0.55, 'rgba(200,164,93,.34)'); rg.addColorStop(1, 'rgba(200,164,93,.1)');
      poly(x, c, quadZ(-6, 6, 1.1, 5.4, 14), rg);
      poly(x, c, quadZ(-6, -4.5, 1.1, 5.4, 13.99), 'rgba(26,42,74,.92)'); poly(x, c, quadZ(4.5, 6, 1.1, 5.4, 13.99), 'rgba(26,42,74,.92)');
      for (let k = 0; k < 4; k++) { seg3(x, c, [-5.6 + k * 0.35, 1.1, 13.98], [-5.6 + k * 0.35, 5.4, 13.98], 'rgba(250,249,245,.06)'); seg3(x, c, [4.9 + k * 0.35, 1.1, 13.98], [4.9 + k * 0.35, 5.4, 13.98], 'rgba(250,249,245,.06)'); }
      poly(x, c, quadZ(-6, 6, 4.75, 5.4, 13.98), 'rgba(26,42,74,.95)');
      poly(x, c, quadZ(-6.6, 6.6, 1.1, 5.9, 13.97), null, 'rgba(250,249,245,.16)', 1.5);
    }
    box(x, c, -6.6, 6.6, 0, 1.1, 14, 17, 'rgba(38,59,99,.55)', 'rgba(200,164,93,.3)');
    seg3(x, c, [-6.6, 1.1, 14], [6.6, 1.1, 14], 'rgba(226,201,143,.4)', 1.5);
    /* rows of seat backs, far to near */
    for (let z = 12.4; z >= 1.45; z -= 0.95) {
      if (z - c.z < 0.4) continue;
      for (let xx = -8.525; xx <= 8.6; xx += 0.55) {
        const a = proj(c, [xx - 0.24, 0.96, z]), b = proj(c, [xx + 0.24, 0.42, z]);
        if (b[0] < 0 || a[0] > c.W) continue;
        const wv = b[0] - a[0], hv = b[1] - a[1], r = Math.min(wv * 0.32, hv * 0.4);
        const gg = x.createLinearGradient(0, a[1], 0, b[1]);
        gg.addColorStop(0, 'rgb(44,62,98)'); gg.addColorStop(0.18, 'rgb(24,38,66)'); gg.addColorStop(1, 'rgb(12,20,38)');
        x.beginPath(); if (x.roundRect) x.roundRect(a[0], a[1], wv, hv, [r, r, 0, 0]); else x.rect(a[0], a[1], wv, hv);
        x.fillStyle = gg; x.fill();
      }
    }
  }
  function sceneWings(x, c, p) {
    let g = x.createLinearGradient(0, 0, c.W, 0); g.addColorStop(0, 'rgb(8,13,26)'); g.addColorStop(0.5, 'rgb(30,40,66)'); g.addColorStop(1, 'rgb(200,164,93)');
    x.fillStyle = g; x.fillRect(0, 0, c.W, c.H);
    const rg = x.createRadialGradient(c.W * 0.82, c.H * 0.35, 10, c.W * 0.82, c.H * 0.35, c.W * 0.6);
    rg.addColorStop(0, 'rgba(246,238,220,.75)'); rg.addColorStop(1, 'rgba(246,238,220,0)'); x.fillStyle = rg; x.fillRect(0, 0, c.W, c.H);
    for (let z = Math.ceil(c.z + 0.4); z < 20; z += 0.9) seg3(x, c, [-2, 0, z], [8, 0, z], 'rgba(226,201,143,.18)');
    for (let i = 0; i < 9; i++) { const x0 = c.W * (0.04 * i), x1 = x0 + c.W * 0.04; const gg = x.createLinearGradient(x0, 0, x1, 0); gg.addColorStop(0, 'rgba(26,42,74,.95)'); gg.addColorStop(0.5, 'rgba(38,59,99,.9)'); gg.addColorStop(1, 'rgba(16,29,53,.98)'); x.fillStyle = gg; x.fillRect(x0, 0, x1 - x0 + 1, c.H); }
  }
  const SCENES = [sceneGate, sceneCorridor, sceneQuran, sceneClass, sceneGround, sceneHall, sceneGate];
  function overlays(x, c, p, showHands) {
    /* thirds + corner marks: the placeholder-frame language of .ph (base.css) */
    x.strokeStyle = p.night ? 'rgba(250,249,245,.07)' : 'rgba(16,29,53,.07)'; x.lineWidth = 1;
    x.beginPath();
    [1, 2].forEach((k) => { x.moveTo(c.W * k / 3, 0); x.lineTo(c.W * k / 3, c.H); x.moveTo(0, c.H * k / 3); x.lineTo(c.W, c.H * k / 3); });
    x.stroke();
    const m = 14 * c.s, L2 = 22 * c.s; x.strokeStyle = p.night ? 'rgba(250,249,245,.4)' : 'rgba(16,29,53,.35)'; x.lineWidth = 1.5 * c.s;
    x.beginPath();
    [[m, m, 1, 1], [c.W - m, m, -1, 1], [m, c.H - m, 1, -1], [c.W - m, c.H - m, -1, -1]].forEach((q) => { x.moveTo(q[0], q[1] + q[3] * L2); x.lineTo(q[0], q[1]); x.lineTo(q[0] + q[2] * L2, q[1]); });
    x.stroke();
    if (showHands) {
      /* where my hands sit: low and centred (they survive the upright phone crop) */
      const hw = Math.min(c.W * (c.W > c.H ? 0.3 : 0.62), 300 * c.s), hh = c.H * 0.17, hx = (c.W - hw) / 2, hy = c.H - hh - c.H * 0.045;
      x.save(); x.setLineDash([6 * c.s, 6 * c.s]); x.lineWidth = 1.5 * c.s; x.strokeStyle = p.night ? 'rgba(250,249,245,.5)' : 'rgba(16,29,53,.42)';
      x.beginPath(); if (x.roundRect) x.roundRect(hx, hy, hw, hh, 14 * c.s); else x.rect(hx, hy, hw, hh); x.stroke(); x.restore();
    }
  }
  /* draw one placeholder frame: kind 'stop' (s, b) or 'walk' (s = from, tq = 0..1) */
  function drawFrame(cv, kind, s, bOrT) {
    const x = cv.getContext('2d'); if (!x) return;
    const W = cv.width, H = cv.height;
    let tone, eye, z, scene, beat = 0, tilt = 0, hands = false, idx = s;
    if (kind === 'stop') {
      tone = S[s].tone; eye = S[s].eye; z = 0; beat = bOrT;
      hands = !!(STILL[s][beat - 1] || STILL[s][0]).hands;
      if (s === 1) tilt = 0.055;
      if (s === 3 && beat === 1) eye = 100;
    } else {
      const t = bOrT, nx = s + 1;
      eye = lerp(S[s].eye, S[nx].eye, t);
      if (t < 0.5) { tone = S[s].tone; z = (t / 0.5) * FWD[s]; idx = s; }
      else { tone = S[nx].tone; z = -(1 - (t - 0.5) / 0.5) * BACK[s]; idx = nx; }
      hands = WALKS[s].hands;
      if (idx === 1) tilt = 0.02;
    }
    const p = palette(tone);
    const c = camera(W, H, eye, z, tilt); c.s = H / 450 * (W < H ? 1.25 : 1);
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H);
    if (kind === 'stop' && s === 5 && beat === 6) sceneWings(x, camera(W, H, 145, 0), p);
    else if (idx === 4) SCENES[4](x, c, p, kind === 'stop' ? beat : 0);
    else SCENES[idx](x, c, p);
    overlays(x, c, p, hands);
  }
  function labelHtml(kind, s, bOrT, frameNo, frames) {
    let item;
    if (kind === 'stop') item = STILL[s][bOrT - 1] || STILL[s][0]; else item = WALKS[s];
    const narrow = root.clientWidth < 768;
    const hand = item.hands ? ' · ' + (narrow ? (hands === 'son' ? 'boy’s hands' : 'girl’s hands') : handsText()) : '';
    if (narrow) return '<b>Frame to be filmed</b>' + esc(item.s + hand) + '<i>' + (kind === 'stop' ? 'Still' : 'Frame ' + String(frameNo).padStart(2, '0') + ' / ' + frames) + '</i>';
    const counter = kind === 'stop' ? 'Still · Stop ' + (s + 1) + (beatsOf(s) > 1 ? ', beat ' + bOrT : '') : 'Walk frame ' + String(frameNo).padStart(2, '0') + ' / ' + frames;
    return '<b>Frame to be filmed</b>' + esc(item.what + hand) + '<i>' + counter + '</i>';
  }
  const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const DPR = () => Math.min(w.devicePixelRatio || 1, 2);
  function sizeCanvas(cv, cw, ch) {
    const r = DPR(), W = Math.max(2, Math.round(cw * r)), H = Math.max(2, Math.round(ch * r));
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; return true; }
    return false;
  }

  /* ------------------------------------------------------------ geometry --- */
  const probe = d.createElement('div');
  probe.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:100svh;visibility:hidden;pointer-events:none;z-index:-1';
  d.body.appendChild(probe);
  let G = { mode: 'flat' };
  let SEGS = [], D = 0, unit = 0, lastW = 0, lastH = 0;
  const hdrH = () => (hdr ? hdr.offsetHeight : 0);
  function setVars(o) { Object.keys(o).forEach((k) => walkEl.style.setProperty('--' + k, typeof o[k] === 'number' ? o[k] + 'px' : o[k])); }

  function buildSegments(isWide) {
    /* brief §4.1: "about 0.3" a beat on a laptop (it is what fits the 9.5-screen budget, §5); 0.35 on a phone.
       Walks: 0.35 laptop / 0.3 phone (§5). */
    const BEAT = isWide ? 0.27 : 0.35, WALK = isWide ? 0.35 : 0.3;
    SEGS = []; let y = 0;
    for (let i = 0; i < S.length; i++) {
      const n = beatsOf(i);
      for (let b = 1; b <= n; b++) {
        let len = BEAT * unit;
        if (i === 0 && b === 1) len = 0.15 * unit;          /* the page opens at Stop 1: a shorter first rest */
        if (i === S.length - 1 && b === n) len = 0.1 * unit;  /* the last beat: a short rest, then it holds while the stage unpins */
        SEGS.push({ type: 'rest', s: i, b: b, y0: y, len: len }); y += len;
      }
      if (i < S.length - 1) { SEGS.push({ type: 'walk', s: i, y0: y, len: WALK * unit }); y += WALK * unit; }
    }
    D = Math.round(y);
  }
  const arrivalY = (i) => { const g = SEGS.find((q) => q.type === 'rest' && q.s === i); return g ? Math.round(g.y0 + Math.min(4, g.len / 3)) : 0; };

  function layout() {
    const vw = root.clientWidth, vh = probe.offsetHeight || w.innerHeight, hh = hdrH();
    lastW = vw; lastH = vh;
    const wide = vw >= 1024;
    let flat = RW.isCalm() || RW.isSave() || vh < 500 || vw < 320;
    walkEl.classList.remove('is-walk', 'is-wide', 'is-stack');
    if (!flat) {
      walkEl.classList.add('is-walk', wide ? 'is-wide' : 'is-stack');
      if (wide) {
        const strip = d.querySelector('.strip'), stripH = strip && getComputedStyle(strip).display !== 'none' ? strip.offsetHeight : 0;
        const stageH = vh - hh - stripH;
        const band = clamp(Math.round(vw * 0.32), 360, 480);
        const chipsR = 96;
        let pw = Math.min(1280, vw - 128 - band, (stageH - 48 - chipsR) * 16 / 9);
        pw = Math.floor(pw); const ph = Math.round(pw * 9 / 16);
        const total = 128 + pw + band, ox = Math.max(0, Math.floor((vw - total) / 2));
        const py = Math.round(clamp((stageH - ph - chipsR) / 2, 24, 120));
        const px = ox + 96, bx = px + pw + 32;
        const rt = 22, rb = 26;
        G = { mode: 'wide', stageH: stageH, pw: pw, ph: ph, px: px, py: py, ox: ox, rt: rt, rb: rb, rlen: stageH - rt - rb };
        setVars({ 'stage-h': stageH, px: px, py: py, pw: pw, ph: ph, ox: ox, rt: rt, rb: rb, bpt: 32, bpr: Math.max(32, vw - (ox + total) + 32), bpb: 96, bpl: bx, wbl: bx, wbt: 32 });
        ruler.classList.toggle('is-short', G.rlen < 528);
        /* the band must hold every stop at this text size; otherwise: the flat layout (brief §4.1 A++) */
        const over = ARTS.map((a) => {
          const r = a.getBoundingClientRect(), top = $('.home-band--top', a), bot = $('.home-band--bottom', a);
          const need = (top ? top.offsetHeight : 0) + (bot ? bot.offsetHeight + 8 : 0);
          return Math.round(need - (r.height - 32 - 96));
        });
        G.over = over;
        if (over.some((v) => v > 1)) flat = true;
        if (pw < 520) flat = true;
      } else {
        const qb = vw < 768 ? 56 : 0, stageH = vh - hh - qb, pad = 16;
        const extraB = vw < 768 ? 0 : 76;
        setVars({ 'stage-h': stageH, px: 0, py: 0, pw: vw, ph: 0, ox: 0, bpt: 10, bpr: pad, bpb: 10 + extraB, bpl: pad, wbl: pad, wbt: 10 });
        fitDoors();
        /* the band height is fixed for the whole walk: the tallest stop decides it */
        let bandH = 0; const each = [];
        ARTS.forEach((a) => {
          const top = $('.home-band--top', a), bot = $('.home-band--bottom', a);
          const hgt = (top ? top.offsetHeight : 0) + (bot ? bot.offsetHeight + 12 : 0) + 20 + extraB;
          each.push(Math.round(hgt));
          bandH = Math.max(bandH, hgt);
        });
        bandH = Math.ceil(bandH);
        const ph = stageH - bandH;
        G = { mode: 'stack', stageH: stageH, pw: vw, ph: ph, px: 0, py: 0, bandH: bandH, bands: each };
        setVars({ ph: ph, bpt: ph + 10, wbt: ph + 10 });
        /* brief §4.1: under 240 px the phone takes the Calm layout. Review mode adds "School to supply" tags to the
           band, so it allows 200 px there, letting the school still walk the page on a phone. */
        if (ph < (REVIEW ? 200 : 240)) flat = true;
      }
    }
    if (flat) {
      walkEl.classList.remove('is-walk', 'is-wide', 'is-stack');
      fitDoors();
      G = { mode: 'flat', wide: wide, rlen: wide ? vh - hh - 48 : 0, over: G.over, bandWas: G.bandH, bands: G.bands };
      if (wide) buildScale();
      walkEl.style.removeProperty('--track-h');
      unit = 0; SEGS = []; D = 0;
      ARTS.forEach((a) => a.classList.remove('is-on'));
      $$('.is-hid', walkEl).forEach((el) => el.classList.remove('is-hid'));
      $$('.home-beatpic', walkEl).forEach((el) => el.classList.remove('is-on'));
      walkband.hidden = true;
      drawFlatStills();
    } else {
      ruler.removeAttribute('data-tone');
      unit = G.stageH;
      buildSegments(G.mode === 'wide');
      setVars({ 'track-h': G.stageH + D });
      sizeCanvas(winCv, G.pw, G.ph);
      buildScale();
    }
    lastKey = ''; arrived = null;
    frame(true, true);
  }

  /* doors: the row stays on one line when it fits; otherwise (Tamil, review mode, A++) it wraps (brief §9) */
  function fitDoors() {
    const over = (el) => !!el && el.scrollWidth > el.clientWidth + 1;
    ARTS.forEach((a) => {
      a.classList.remove('is-doorwrap');
      const row = $('.home-doors', a), bot = $('.home-band--bottom', a);
      if (!row || !row.offsetParent) return;
      const kids = $$(':scope > *', row).filter((k) => k.offsetParent);
      const cut = kids.some((k) => k.scrollWidth > k.clientWidth + 1);
      if (over(row) || cut || (a.getAttribute('data-stop') === '1' && over(bot))) a.classList.add('is-doorwrap');
    });
  }

  /* ---------------------------------------------------------------- ruler --- */
  function rulerY(pos) { return G.rlen ? G.rlen * (1 - pos / 11) : 0; }
  function buildScale() {
    const len = G.rlen; if (!len) return;
    ruler.style.setProperty('--rstep', (len / 11).toFixed(1) + 'px');
    lastMarker = -1;
    rulerScale.innerHTML = RULER.map((r, i) => '<div class="home-ruler__tick' + (S.some((s) => s.ri === i) ? ' is-stop' : '') + '" style="top:' + (len * (1 - i / 11)).toFixed(1) + 'px"><span>' + r + '</span></div>').join('');
    $$('li', rulerStops).forEach((li, i) => { li.style.top = (len * (1 - S[i].ri / 11)).toFixed(1) + 'px'; });
  }
  function buildRulerButtons() {
    rulerStops.innerHTML = S.map((s, i) => '<li><button type="button" data-goto="' + i + '"><span class="home-ruler__dot" aria-hidden="true"></span><span class="home-ruler__cls">' + s.cls + '</span></button></li>').join('');
  }
  function stopLabel(i) { return L(S[i].clsL) + ' · ' + L(S[i].clock) + ' · ' + L(S[i].name); }
  function syncRulerNames() {
    $$('button', rulerStops).forEach((b, i) => b.setAttribute('aria-label', S[i].cls + ' · ' + L(S[i].clock) + ' · ' + L(S[i].name)));
  }

  /* ---------------------------------------------- header chip + stop list --- */
  const slot = $('[data-hdr-slot]');
  const chip = d.createElement('button');
  chip.type = 'button'; chip.className = 'home-chip'; chip.setAttribute('aria-expanded', 'false'); chip.setAttribute('aria-controls', 'home-stoplist');
  chip.innerHTML = '<span class="home-chip__t"></span><svg class="ic" aria-hidden="true"><use href="#i-chev"/></svg>';
  if (slot) { slot.appendChild(chip); RW.fitNav(); }
  const chipT = $('.home-chip__t', chip);
  const list = $('[data-stoplist]'), listOl = $('[data-stoplist-list]');
  function buildList() {
    listOl.innerHTML = S.map((s, i) => '<li><button type="button" data-goto="' + i + '"><span>' + esc(stopLabel(i)) + '</span></button></li>').join('');
  }
  function syncList(cur) {
    $$('button', listOl).forEach((b, i) => {
      const here = $('.home-stoplist__here', b);
      if (i === cur && !here) b.insertAdjacentHTML('beforeend', '<span class="home-stoplist__here">' + esc(RW.t('home.here', 'You are here')) + '</span>');
      if (i !== cur && here) here.remove();
      if (i === cur) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
  }
  function openList() {
    list.hidden = false; chip.setAttribute('aria-expanded', 'true');
    const cur = $('[aria-current="step"]', listOl) || $('button', listOl); if (cur) cur.focus({ preventScroll: true });
  }
  function closeList(back) { if (list.hidden) return; list.hidden = true; chip.setAttribute('aria-expanded', 'false'); if (back) chip.focus({ preventScroll: true }); }
  chip.addEventListener('click', () => { if (list.hidden) openList(); else closeList(true); });
  d.addEventListener('pointerdown', (e) => { if (!list.hidden && !list.contains(e.target) && !chip.contains(e.target)) closeList(false); });
  d.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !list.hidden) { e.stopPropagation(); closeList(true); } }, true);
  RW.on('dialog-open', () => closeList(false));

  /* ------------------------------------------------------- scroll → state --- */
  function curY() { return hdrH() - track.getBoundingClientRect().top; }
  function stateAt(y) {
    const yy = clamp(y, 0, D);
    let g = SEGS[SEGS.length - 1];
    for (let k = 0; k < SEGS.length; k++) { const q = SEGS[k]; if (yy < q.y0 + q.len) { g = q; break; } }
    if (g.type === 'walk') {
      const t = clamp((yy - g.y0) / g.len, 0, 1), mid = t >= 0.5;
      const N = G.mode === 'wide' ? 24 : 15, k = Math.min(N - 1, Math.floor(t * N));
      return { type: 'walk', s: g.s, t: t, k: k, N: N, tq: (k + 0.5) / N, tone: S[mid ? g.s + 1 : g.s].tone, cur: mid ? g.s + 1 : g.s, rpos: lerp(S[g.s].ri, S[g.s + 1].ri, t), dest: g.s + 1 };
    }
    return { type: 'rest', s: g.s, b: g.b, tone: S[g.s].tone, cur: g.s, rpos: S[g.s].ri, dest: g.s };
  }

  let lastKey = '', arrived = null, lastTone = '', lastCur = -1, lastChip = '', lastMarker = -1, lastScroll = 0;
  let settleT = 0;
  function setTone(tone) {
    if (tone === lastTone) return; lastTone = tone;
    if (tone) root.setAttribute('data-tone', tone); else root.removeAttribute('data-tone');
  }
  function setCurrent(cur) {
    if (cur === lastCur) return; lastCur = cur;
    $$('button', rulerStops).forEach((b, i) => { if (i === cur) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    syncList(cur);
    const txt = S[cur].cls + ' · ' + L(S[cur].short);
    if (txt !== lastChip) { lastChip = txt; chipT.textContent = txt; }
    chip.setAttribute('aria-label', stopLabel(cur) + ' — ' + RW.t('home.stopsH', 'Stops'));
  }
  /* the clock tag: two lines, the figure over the word ("8:50" / "AM", "Annual" / "Day"; Tamil "8:50" / "காலை") */
  function clockHtml(c) {
    const parts = c.split(' '), n = parts.findIndex((p) => /\d/.test(p));
    let a, b;
    if (n < 0) { a = parts[0]; b = parts.slice(1).join(' '); }
    else { a = parts[n]; b = parts.filter((p, k) => k !== n).join(' '); }
    /* the space keeps textContent readable ("8:50 AM") */
    return n > 0 ? '<span class="home-ruler__m">' + esc(b) + '</span> <span class="home-ruler__t">' + esc(a) + '</span>'
      : '<span class="home-ruler__t">' + esc(a) + '</span> <span class="home-ruler__m">' + esc(b) + '</span>';
  }
  let clockH = 0;
  function setClock(i, pos) {
    const c = L(S[i].clock), key = S[i].cls + '|' + c;
    if (clockEl.getAttribute('data-c') !== key) {
      clockEl.setAttribute('data-c', key);
      clockEl.innerHTML = '<span class="home-ruler__k">' + esc(S[i].cls) + '</span> ' + clockHtml(c);
      clockEl.classList.toggle('is-date', !!S[i].date);
      clockEl.classList.add('is-js');
      clockH = clockEl.offsetHeight; lastMarker = -1;
    }
    const yy = rulerY(pos);
    if (Math.abs(yy - lastMarker) <= 0.1) return;
    lastMarker = yy; marker.style.transform = 'translateY(' + yy.toFixed(1) + 'px)';
    /* the tag is centred on the marker but never leaves the rail */
    const h = clockH || clockEl.offsetHeight, rt = G.rt || 24, rb = G.rb || 24;
    const top = clamp(yy - h / 2, 4 - rt, G.rlen + rb - 4 - h);
    clockEl.style.top = (top - yy).toFixed(1) + 'px';
    /* any tick or stop label under the tag is hidden, so the tag never sits on a label (QA D7) */
    const a = top - 10, b = top + h + 10;
    $$('.home-ruler__tick', rulerScale).forEach((t, k) => { const ty = rulerY(k); t.classList.toggle('is-under', ty > a && ty < b); });
    $$('li', rulerStops).forEach((li, k) => { const ty = rulerY(S[k].ri); li.classList.toggle('is-under', ty > a && ty < b); });
  }
  function applyBeats(i, shown) {
    const a = ARTS[i], stack = G.mode === 'stack';
    $$('[data-beat], [data-beat-max], [data-beat-max-phone]', a).forEach((el) => {
      if (el.classList.contains('home-beatpic')) return;
      let hid = false;
      if (el.hasAttribute('data-beat') && +el.getAttribute('data-beat') > shown) hid = true;
      if (el.hasAttribute('data-beat-max') && shown > +el.getAttribute('data-beat-max')) hid = true;
      if (stack && el.hasAttribute('data-beat-max-phone') && shown > +el.getAttribute('data-beat-max-phone')) hid = true;
      el.classList.toggle('is-hid', hid);
    });
  }
  function frame(force, settled) {
    if (G.mode === 'flat') { flatFrame(); return; }
    const y = curY(), st = stateAt(y);
    /* picture: a pure function of position */
    const key = st.type === 'walk' ? 'w' + st.s + ':' + st.k : 's' + st.s + ':' + st.b;
    if (force || key !== lastKey) {
      lastKey = key;
      if (st.type === 'walk') { drawFrame(winCv, 'walk', st.s, st.tq); winLabel.innerHTML = labelHtml('walk', st.s, 0, st.k + 1, st.N); }
      else {
        const pic = $$('.home-beatpic', ARTS[st.s]).find((bp) => +bp.getAttribute('data-beat') === st.b);
        if (!pic) { drawFrame(winCv, 'stop', st.s, st.b); winLabel.innerHTML = labelHtml('stop', st.s, st.b); }
      }
      $$('.home-beatpic', walkEl).forEach((bp) => bp.classList.toggle('is-on', st.type === 'rest' && bp.closest('.home-stop') === ARTS[st.s] && +bp.getAttribute('data-beat') === st.b));
    }
    /* tone, clock and band switch at the walk's midpoint */
    if (stage.getAttribute('data-tone') !== st.tone) {
      stage.setAttribute('data-tone', st.tone); stage.classList.toggle('on-dark', st.tone === 'night');
      walkEl.style.setProperty('--stage-bg', TONES[st.tone]);
    }
    const stageGone = y > D + G.stageH - 8;
    setTone(stageGone ? toneAfter() : (y < -2 ? S[0].tone : st.tone));
    setCurrent(st.cur);
    if (G.mode === 'wide') setClock(st.type === 'walk' ? st.cur : st.s, st.rpos);
    /* words only on arrival (flick-safe) */
    if (st.type === 'rest') {
      if (settled) arrived = { s: st.s, b: st.b };
      else if (arrived && arrived.s === st.s) arrived = { s: st.s, b: Math.min(arrived.b, st.b) };
      else arrived = null;
    } else arrived = null;
    ARTS.forEach((a, i) => a.classList.toggle('is-on', !!arrived && arrived.s === i));
    if (arrived) applyBeats(arrived.s, arrived.b);
    walkband.hidden = !!arrived;
    if (!arrived) {
      const dst = st.dest, txt = L(S[dst].short) + ' · ' + L(S[dst].clsL) + ' · ' + L(S[dst].name);
      if (wbTo.textContent !== txt) wbTo.textContent = txt;
      const nextI = st.type === 'walk' ? dst : Math.min(S.length - 1, st.s + 1);
      if (wbBtn.getAttribute('data-target') !== String(nextI)) { wbBtn.setAttribute('data-target', String(nextI)); $('[data-home-to]', wbBtn).textContent = toText(nextI); }
      wbBtn.hidden = st.type === 'rest' && st.s === S.length - 1;
    }
  }
  function toneAfter() {
    const line = hdrH() + 2;
    const pr = $('.home-practical'), cl = $('.home-close'), ft = $('.foot');
    if (ft && ft.getBoundingClientRect().top <= line) return 'night';
    if (cl && cl.getBoundingClientRect().top <= line) return 'dusk';
    if (pr && pr.getBoundingClientRect().top <= line) return 'latesun';
    return 'latesun';
  }
  /* flat layout: the ruler marker / header chip jump to the stop in view; the header follows its tone */
  function flatFrame() {
    const line = hdrH() + (w.innerHeight - hdrH()) * 0.3;
    let cur = 0;
    ARTS.forEach((a, i) => { if (a.getBoundingClientRect().top <= line) cur = i; });
    const wr = walkEl.getBoundingClientRect();
    const inView = wr.top < w.innerHeight * 0.5 && wr.bottom > hdrH() + 40;
    walkEl.classList.toggle('is-inview', inView);
    setCurrent(cur);
    ruler.setAttribute('data-tone', S[cur].tone);
    if (G.wide) setClock(cur, S[cur].ri);
    const under = hdrH() + 2;
    let tone = null;
    ARTS.forEach((a, i) => { const r = a.getBoundingClientRect(); if (r.top <= under && r.bottom > under) tone = S[i].tone; });
    if (!tone) tone = wr.bottom <= under ? toneAfter() : S[0].tone;
    setTone(tone);
  }
  function drawFlatStills() {
    if (G.mode !== 'flat') return;
    ARTS.forEach((a, i) => {
      const box2 = $('.home-stop__still', a), cv = $('canvas', box2), lab = $('.home-label', box2);
      const r = box2.getBoundingClientRect(); if (r.width < 10 || r.height < 10) return;
      sizeCanvas(cv, r.width, r.height);
      drawFrame(cv, 'stop', i, 1);
      lab.innerHTML = labelHtml('stop', i, 1);
    });
  }

  /* ------------------------------------------------------------ scrolling --- */
  let raf = 0;
  function onScroll() {
    lastScroll = performance.now();
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; frame(false, false); });
    clearTimeout(settleT);
    settleT = setTimeout(() => { if (!anim) frame(false, true); }, 120);
  }
  w.addEventListener('scroll', onScroll, { passive: true });

  /* jump instantly to a stop's arrival and focus its heading (ruler, stop list, summary) */
  function scrollToY(y) { w.scrollTo({ top: Math.max(0, Math.round(y)), left: 0, behavior: 'instant' }); }
  function trackTopAbs() { return track.getBoundingClientRect().top + w.scrollY; }
  function heading(i) { return $('#stop-' + (i + 1) + '-h'); }
  function jumpTo(i, focus) {
    cancelAnim(); closeList(false);
    if (G.mode === 'flat') {
      const a = ARTS[i]; scrollToY(a.getBoundingClientRect().top + w.scrollY - hdrH());
    } else {
      scrollToY(trackTopAbs() - hdrH() + arrivalY(i));
    }
    frame(true, true);
    if (focus !== false) { const h = heading(i); if (h) h.focus({ preventScroll: true }); }
  }
  /* "Walk on →": plays the walk at filmed pace (~2.5 s) by moving the page; any input stops it */
  let anim = null;
  function cancelAnim() { if (anim) { cancelAnimationFrame(anim.raf); anim = null; } }
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach((ev) => w.addEventListener(ev, () => { if (anim) { cancelAnim(); frame(false, false); onScroll(); } }, { passive: true, capture: true }));
  function walkOn(target) {
    if (target == null || target < 0 || target >= S.length) return;
    if (G.mode === 'flat') { jumpTo(target); return; }
    cancelAnim();
    const base = trackTopAbs() - hdrH();
    const wseg = SEGS.find((q) => q.type === 'walk' && q.s === target - 1);
    const endY = base + arrivalY(target);
    let startY = w.scrollY;
    if (wseg && startY < base + wseg.y0) { startY = base + wseg.y0; scrollToY(startY); }
    const dist = endY - startY;
    if (dist <= 2 || !wseg) { jumpTo(target); return; }
    const dur = clamp(2500 * dist / wseg.len, 400, 2600);
    const t0 = performance.now();
    anim = { raf: 0 };
    const step = (now) => {
      if (!anim) return;
      const t = clamp((now - t0) / dur, 0, 1);
      scrollToY(startY + dist * t);
      frame(false, false);
      if (t < 1) anim.raf = requestAnimationFrame(step);
      else { anim = null; frame(true, true); const h = heading(target); if (h) h.focus({ preventScroll: true }); }
    };
    anim.raf = requestAnimationFrame(step);
  }
  function toText(i) { return (ta() ? ' → ' : ' to ') + (ta() ? L(S[i].name) : L(S[i].name).replace(/^The /, 'the ')); }
  function goFinder() {
    cancelAnim(); closeList(false);
    const f = $('#home-finder'); if (!f) return;
    scrollToY(f.getBoundingClientRect().top + w.scrollY - hdrH() - 16);
    frame(true, true);
    const h = $('#home-finder-h'); if (h) h.focus({ preventScroll: true });
  }

  /* ----------------------------------------------- summary + "More" sheets --- */
  function tr(node) {
    if (!ta()) return;
    $$('[data-i18n]', node).forEach((el) => { const k = el.getAttribute('data-i18n'); const v = RW.t(k, null); if (v != null && v !== k) el.textContent = v; else el.setAttribute('lang', 'en'); });
  }
  function openSummary(opener) {
    const tpl = $('#home-summary-tpl'); if (!tpl) return;
    const node = tpl.content.firstElementChild.cloneNode(true);
    tr(node);
    $('[data-sum-stops]', node).innerHTML = S.map((s, i) => '<li><button type="button" data-goto="' + i + '">' + esc(stopLabel(i)) + '</button></li>').join('');
    RW.sheet.open({ title: RW.t('home.sumH', 'Rightway at a glance'), node: node }, opener);
  }
  function openMore(btn) {
    const a = btn.closest('.home-stop'), i = ARTS.indexOf(a);
    const box2 = d.createElement('div'); box2.className = 'home-more-sheet';
    const sec = $('.home-second', a); if (sec && G.mode === 'flat') { const c3 = sec.cloneNode(true); c3.classList.remove('is-hid'); box2.appendChild(c3); }
    $$('[data-more]', a).forEach((el) => { const c2 = el.cloneNode(true); c2.removeAttribute('data-more'); c2.classList.remove('is-hid'); box2.appendChild(c2); });
    const skip = d.createElement('button'); skip.type = 'button'; skip.className = 'btn btn--secondary'; skip.setAttribute('data-home-skip', ''); skip.textContent = RW.t('home.skipWalk', 'Skip the walk');
    box2.appendChild(skip);
    RW.sheet.open({ title: L(S[i].clsL) + ' · ' + L(S[i].name), node: box2 }, btn);
  }

  /* ------------------------------------------------------------ delegation --- */
  d.addEventListener('click', (e) => {
    const t = e.target;
    const go = t.closest('[data-goto]');
    if (go && (walkEl.contains(go) || list.contains(go) || go.closest('#rw-sheet'))) {
      e.preventDefault();
      const i = +go.getAttribute('data-goto');
      if (go.closest('#rw-sheet')) RW.dialog.close();
      jumpTo(i); return;
    }
    const wo = t.closest('[data-home-walkon]');
    if (wo) { e.preventDefault(); const v = wo.getAttribute('data-home-walkon'); walkOn(v === 'next' ? +wo.getAttribute('data-target') : +v - 1); return; }
    const sk = t.closest('[data-home-skip], [data-home-skiplink]');
    if (sk) {
      e.preventDefault();
      const inSheet = sk.closest('#rw-sheet');
      if (inSheet) { RW.dialog.close(); }
      closeList(false); openSummary(inSheet ? null : sk); return;
    }
    const mo = t.closest('[data-home-more]'); if (mo) { e.preventDefault(); openMore(mo); return; }
    const fi = t.closest('[data-home-finder], [data-sum-finder]');
    if (fi) { e.preventDefault(); if (fi.closest('#rw-sheet')) RW.dialog.close(); goFinder(); return; }
    const hb = t.closest('[data-hands]'); if (hb) { setHands(hb.getAttribute('data-hands')); return; }
  });

  /* ------------------------------------------------------------- language --- */
  /* school years never break at the en dash ("2026–" / "27"): a word joiner after the dash */
  function keepYears() {
    const tw = d.createTreeWalker($('#main') || d.body, NodeFilter.SHOW_TEXT);
    const re = /(\d{4})–(?!⁠)(\d{2})/g;
    for (let n = tw.nextNode(); n; n = tw.nextNode()) if (re.test(n.nodeValue)) { re.lastIndex = 0; n.nodeValue = n.nodeValue.replace(re, '$1–⁠$2'); }
  }
  function syncTexts() {
    keepYears();
    $$('[data-home-walkon]', walkEl).forEach((b) => { const v = b.getAttribute('data-home-walkon'); if (v !== 'next') $('[data-home-to]', b).textContent = toText(+v - 1); });
    syncRulerNames(); buildList(); wbBtn.removeAttribute('data-target'); lastCur = -1; lastChip = ''; lastKey = '';
  }

  /* ------------------------------------------------------------------ init --- */
  const sk2 = $('[data-home-skiplink]'), sk1 = $('.skip');
  if (sk2 && sk1 && sk1 !== sk2) sk1.after(sk2);   /* order: Skip to content → Skip the walk → header */
  buildRulerButtons(); syncTexts(); syncHands();
  layout();
  if (/^#stop-[1-7]$/.test(location.hash)) jumpTo(+location.hash.slice(6) - 1, false);
  else if (location.hash === '#home-finder') goFinder();
  RW.on('lang', () => { syncTexts(); layout(); });
  RW.on('fonts', () => { const y = w.scrollY; layout(); scrollToY(y); frame(true, true); });
  RW.on('prefs', () => { const y = w.scrollY; layout(); scrollToY(y); frame(true, true); });
  let rz = 0;
  w.addEventListener('resize', () => {
    cancelAnimationFrame(rz);
    rz = requestAnimationFrame(() => {
      const vw = root.clientWidth, vh = probe.offsetHeight || w.innerHeight;
      if (vw === lastW && Math.abs(vh - lastH) < 1) return;   /* address bar: svh does not change */
      let cur = lastCur < 0 ? 0 : lastCur; const wasAt = arrived ? arrived.s : null;
      layout();
      if (wasAt != null) jumpTo(wasAt, false); else if (G.mode !== 'flat' && cur > 0) jumpTo(cur, false);
    });
  });
  w.addEventListener('hashchange', () => { if (/^#stop-[1-7]$/.test(location.hash)) jumpTo(+location.hash.slice(6) - 1); });
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(() => { const y = w.scrollY; layout(); scrollToY(y); frame(true, true); });
  RW.plates().then(() => setTimeout(() => { frame(true, true); }, 0));

  /* small hook for the lab scripts */
  w.RW_WALK = { state: () => (G.mode === 'flat' ? { mode: 'flat' } : Object.assign({ mode: G.mode, D: D, unit: unit, arrived: arrived }, stateAt(curY()))), arrivalAbs: (i) => trackTopAbs() - hdrH() + arrivalY(i), segs: () => SEGS, geo: () => G, base: () => trackTopAbs() - hdrH(), jump: jumpTo, walkOn: walkOn };
})();
