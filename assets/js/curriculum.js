/* Rightway v3 · curriculum.js — page-only behaviour for Curriculum & Classes (loads after common.js). */
(function () {
  'use strict';
  const d = document;
  const RW = window.RW;
  if (!RW) return;

  /* open a stage tab by its panel id (used by the class ladder, in-page links and hash changes) */
  function openStage(panelId, focusTab) {
    const tab = d.querySelector('.cur-tabs [role="tab"][aria-controls="' + panelId + '"]');
    if (!tab) return false;
    tab.click();                                   /* common.js selects it and writes the #hash */
    const sec = d.getElementById('stages');
    if (sec) sec.scrollIntoView({ block: 'start' }); /* an instant jump: nothing animates */
    if (focusTab) tab.focus({ preventScroll: true });
    return true;
  }

  d.addEventListener('click', (e) => {
    const a = e.target.closest('[data-cur-stage]');
    if (a) { if (openStage(a.getAttribute('data-cur-stage'), true)) e.preventDefault(); return; }
    const c = e.target.closest('[data-cur-copylink]');
    if (c) {
      e.preventDefault();
      RW.copy(location.origin + location.pathname + (RW.lang() === 'ta' ? '?lang=ta' : '') + '#' + c.getAttribute('data-cur-copylink'));
    }
  });

  /* menu search results such as curriculum.html#stage-primary while already on this page */
  window.addEventListener('hashchange', () => {
    const id = location.hash.slice(1);
    if (/^stage-/.test(id)) openStage(id, false);
  });
})();
