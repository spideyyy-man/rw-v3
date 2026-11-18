/* Rightway v3 · contact.js: click-to-load map (no Google request until the parent presses the button). */
(function () {
  'use strict';
  var RW = window.RW;
  var box = document.querySelector('[data-ct-map]');
  if (!RW || !box) return;
  var SRC = 'https://www.google.com/maps?q=' + encodeURIComponent(RW.school.mapsQuery) + '&z=16&output=embed';

  box.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-ct-map-load]');
    if (!btn) return;
    var ta = RW.lang() === 'ta';
    var f = document.createElement('iframe');
    f.src = SRC;
    f.title = ta ? 'வரைபடம்: ரைட்வே மெட்ரிகுலேஷன் பள்ளி, அவனியாபுரம், மதுரை' : 'Map: Rightway Matriculation School, Avaniyapuram, Madurai';
    f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    f.setAttribute('allowfullscreen', '');
    var poster = box.querySelector('.ct-map__poster');
    if (poster) poster.remove();
    box.classList.add('is-loaded');
    box.appendChild(f);
    var note = document.createElement('p');
    note.className = 'ct-map__after';
    note.setAttribute('data-supply', 'Confirm the Google Maps listing name and pin');
    note.textContent = ta
      ? 'வரைபடம் கூகுள் மேப்ஸிலிருந்து ஏற்றப்பட்டது. வழி காண “வழி காட்டு” பொத்தானைப் பயன்படுத்துங்கள்.'
      : 'Map loaded from Google Maps. For directions, use the “Directions” button.';
    box.insertAdjacentElement('afterend', note);
    RW.revealSupply(note.parentNode);
    f.focus();
  });
})();
