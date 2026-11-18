/* Rightway v3 · events.js — page-only behaviour for events.html (loads after common.js).
   The empty state ("No dates published yet. Call +91 77080 50500.") shows whenever no real, published
   entry is visible. Review-mode skeletons (data-supply, revealed as .rw-supply) never count as published.
   Add to calendar (.ics) and WhatsApp share are wired by common.js via data-ics / data-event-share. */
(function () {
  'use strict';
  const d = document;
  const empty = d.querySelector('[data-ev-empty]');
  const list = d.querySelector('[data-ev-list]');
  if (!empty || !list) return;
  function sync() {
    const published = Array.prototype.some.call(list.querySelectorAll('.ev-item'), (li) => !li.hidden && !li.hasAttribute('data-supply'));
    empty.hidden = published;
    list.classList.toggle('ev-list--empty', !list.querySelector('.ev-item:not([hidden])'));
  }
  sync();
  d.addEventListener('rw:ready', sync);
  new MutationObserver(sync).observe(list, { subtree: true, attributes: true, attributeFilter: ['hidden'], childList: true });
})();
