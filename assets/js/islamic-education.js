/* Rightway v3 · islamic-education.js — page-only behaviour (loads after common.js).
   Listening room: the listening view never autoplays (common.js). In this prototype no recording file exists yet,
   so pressing Play plays nothing and says "Recording to be added" instead of a loading error. */
(function () {
  'use strict';
  const d = document, RW = window.RW;
  if (!RW) return;
  const items = window.RW_LISTEN || {};
  let current = null;
  const msg = () => (RW.lang() === 'ta' ? RW.t('isl.toAdd', 'Recording to be added. Nothing plays yet.') : 'Recording to be added. Nothing plays yet.');

  d.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-listen]');
    if (opener) { current = items[opener.getAttribute('data-listen')] || null; return; }
    if (e.target.closest('[data-listen-play], [data-listen-restart]') && current && !current.src) {
      /* runs after common.js's own handler (registered first), so this message replaces its error text */
      const st = d.querySelector('[data-listen-status]');
      if (st) st.textContent = msg();
    }
  });
  RW.on('dialog-close', () => { current = null; });
})();
