# Rightway v3 · Contract for page builders

Read this before you write a page. The foundation is the following files. **Do not edit any of them:**

| File | What it is |
|---|---|
| `_partials.html` | The shared chrome: three blocks you paste verbatim |
| `assets/css/base.css` | Tokens, type, layout helpers, every shared component |
| `assets/js/common.js` | Prefs, i18n, review mode, dialogs, finder, enquiry, helpers. Exposes `window.RW` |
| `assets/archive/*.jpg` + `plates.json` | The ten preview thumbnails and their plate and use rules |
| `admissions.html` + `assets/css/admissions.css` | The reference inner page. Copy its patterns |
| `_components.html` | Component sheet: every shared part rendered. Internal, not linked |

**Need a change to a shared file?** Append it to `REQUESTS.md` (who, what, why) and work around it in your page CSS or JS meanwhile. Never fork shared markup.

Specs, newest wins: `rightway-media-library/reports/02_decisions_log.md` → `05_designer_brief.md` → `04_first_person_journey_script.md` (home) → `03_storyboard_scene_by_scene.md` (§4 inner pages).

---

## 1. Hard rules (short form)

- **Confirmed facts only:**
  - Rightway Matriculation School (the name was changed recently) · founded 2011 (confirmed 8 Nov 2026; earlier drafts said 2016) · LKG to Class X · Tamil Nadu Matriculation
  - 300+ students · 50+ teachers · 8:50 AM – 4:10 PM · +91 77080 50500 · rightwayislamicschool@gmail.com
  - Flat No. 93, 94, 95, Rightway 2nd Street, Nethaji Nagar, Avaniyapuram, Madurai 625012, Tamil Nadu
  - Alhidhaya Educational Trust · Correspondent Alhaj Abdul Azeez
  - Silambam, Karate, Gymnastics, Badminton, Volleyball, Arts & Creativity
  - National level in Wushu, Grappling and the 2023 National Science Fair: **no** names, years, medals or results
  - Instagram, YouTube and the WhatsApp channel (links are in the footer)

  Invent nothing else. That includes the principal, fees, documents, age rule, working days, facilities, transport, staff, testimonials, results and event dates.
- **Anything the school must still send is hidden** with `hidden` + `data-supply="what the school must send"` (§6). Never write "coming soon" or "to be confirmed".
- **Footage has not arrived.**
  - Allowed images: the archive prints via `data-print` (§7) and labelled placeholder frames (`.ph`, §8).
  - Never use stock, AI images, illustrated children or fake photos.
  - Never show a child's face on share previews or the glance card.
- **No event numbers** ("5th", "12th") anywhere, in text or legible in a still.
- **Faith content** (recitation, hadith, Tamil Thai Vazhthu):
  - only through the listening view (`RW.listen.open`);
  - never autoplayed, looped or set under music;
  - Listen buttons stay `hidden` with `data-supply="Confirm the recording is complete"` until the school confirms the recording is complete.
- **Words never sit on a picture.** Put them on solid bands.
- **Accessibility, WCAG 2.2 AA:**
  - one `h1`, real heading order and landmarks;
  - targets of 44 px or more, minimum text 14 px (Tamil 15 px);
  - colour pairs only from brief §2.2–2.3; nothing moves by itself;
  - `lang` on any foreign-language span.
- **Zero console errors** at 1366 × 768 and 360 × 740.

## 2. Page skeleton (copy exactly)

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title data-i18n="about.title">About · Rightway Matriculation School, Madurai</title>
<meta name="description" content="…confirmed facts only…">
<!-- RW3:HEAD block from _partials.html, verbatim -->
<link rel="stylesheet" href="assets/css/about.css">          <!-- your page CSS (optional) -->
<script>
window.RW_TA = { 'about.title': '…', 'about.h1': '…' };      /* Tamil DRAFTS for this page */
window.RW_SEARCH = [ { u: 'about.html#trust', t: 'The Trust', d: 'Alhidhaya Educational Trust', x: 'trust management' } ]; /* optional menu-search entries */
window.RW_LISTEN = { /* optional listening items, see §5 */ };
</script>
<script src="assets/js/common.js" defer></script>
<script src="assets/js/about.js" defer></script>            <!-- your page JS (optional), AFTER common.js -->
</head>
<body data-page="about">
<!-- RW3:BODY-TOP block, verbatim -->
<main id="main" tabindex="-1">
  … title band → answer strip → sections → archive → end band …
</main>
<!-- RW3:BODY-BOTTOM block, verbatim -->
</body>
</html>
```

- **`data-page` keys:** `home`, `about`, `curriculum`, `academics`, `islamic-education`, `activities`, `achievements`, `faculty`, `admissions`, `contact`, `our-years`, `events`, `privacy`, `glance`.
  - common.js uses the key to set `aria-current="page"` on the nav, menu and Admissions links. You may also add it statically where the partial's "page-specific" comments say.
  - The key is also the default `data-use` for archive prints.
- **File names:**
  - pages: `index.html`, `about.html`, `curriculum.html`, `academics.html`, `islamic-education.html`, `activities.html`, `achievements.html`, `faculty.html`, `admissions.html`, `contact.html`, `our-years.html`, `events.html`, `privacy.html`, `glance.html`;
  - page CSS goes in `assets/css/<page>.css`; page JS goes in `assets/js/<page>.js`;
  - page-only images go in `assets/img/<page>/`.
- **Home only:**
  - add the second skip link (`<a class="skip skip--2" href="#skip-walk">Skip the walk</a>`) right after the first skip link;
  - put the ruler chip in `[data-hdr-slot]` from your JS;
  - set the stop tone with `document.documentElement.dataset.tone = 'morning' | 'morning-2' | 'noon' | 'afternoon' | 'night' | 'latesun' | 'dusk'`. The header follows it.
- **Prefix every class and id you invent** with your page key, e.g. `.about-trust` or `#about-honest`. Never restyle a shared class globally. To change one on your page, scope it, e.g. `body[data-page="about"] .chip {…}`.
- **Verify:**
  - `node lab/foundation/check-partials.cjs your-page.html` must print ✓;
  - screenshots: `node lab/foundation/shoot.cjs your-page`, then `node lab/foundation/phone-sections.cjs your-page`;
  - functional checks: copy `lab/foundation/func.cjs`;
  - the whole site in about four minutes: `node lab/e2e.cjs [--base=http://localhost:4700/]` (shared blocks, page sources, facts, every page loads cleanly, the enquiry form, Tamil, Calm). `node lab/qa.cjs` is the deep run.
- **Pages with a source** (`lab/<group>/src/<page>.head.html` + `.main.html`): the built page is the truth. After editing a built page by hand, run `node lab/foundation/pages.cjs sync <page>`. `node lab/<group>/assemble.cjs` rebuilds pages from their sources and refuses to overwrite a page edited since its last sync (`--force` overrides). `node lab/foundation/pages.cjs check` shows whether every source still rebuilds its page byte for byte.

## 3. Inner-page template (brief §8). See `admissions.html`

| Part | Markup |
|---|---|
| Title band | `<section class="tband"><div class="wrap"><p class="tband__eyebrow"><span class="dot dot--faith" aria-hidden="true"></span>…</p><h1>…</h1><p class="tband__lede">…</p><div class="cluster tband__acts">buttons</div></div></section>`. Use `.tband__grid` for a right-hand aside. |
| Answer strip | `<section class="astrip" aria-label="…"><div class="wrap astrip__in"><ul class="chips"><li class="chip">Since 2011</li>…</ul><a class="astrip__link" href="tel:+917708050500">…</a></div></section>` (night band, chips are not interactive) |
| Section | `<section class="sec" id="…" aria-labelledby="…"><div class="wrap"><div class="sec__head"><p class="label">…</p><h2 id="…">…</h2><p class="sec__lede">…</p></div> … </div></section>`. Direct `main > .sec` children alternate ivory/sand automatically, skipping hidden ones. Add `data-tone` to opt out, plus your own background. |
| Archive block | `<div class="archive"><p class="label">From our years</p><div class="prints"><figure data-print="V04" class="print--sm"></figure></div><p class="archive__note">…</p></div>` |
| End band | `<section class="endband on-dark"><div class="wrap"><h2>…</h2><p>…</p><div class="cluster"><a class="btn btn--primary btn--lg" href="admissions.html">Admissions <span class="arr" aria-hidden="true">→</span></a> <a class="btn btn--secondary btn--lg" href="https://wa.me/917708050500" data-wa="Hello Rightway, …">Ask on WhatsApp</a></div></div></section>` |
| Hidden-when-empty | A section, tile, tab or button without supplied content is not rendered publicly: `hidden data-supply="…"`. |

**At most one current photograph or film per section; otherwise type only.** Footage does not exist yet, so inner pages are type plus archive prints. A "to film" picture is a hidden `data-supply` placeholder (§8).

## 4. Classes (base.css)

### Layout
- `.wrap`: max 76rem with gutters. `.wrap--narrow`: 52rem.
- `.stack` / `.stack-lg`: vertical rhythm.
- `.cluster`: wrapping row of buttons.
- `.grid-2`, `.grid-3`, `.split` (1.15 : 0.85): all collapse to one column under 900 px. `.grid-auto` with `--min`.
- `.sr-only`.

### Type
- `h1` is 3xl (70/40); `h2` is xl (36/24); `h3` uses `--sc-t-h3`.
- `.t-3xl`, `.t-2xl` (the home headline), `.t-xl`, `.t-lg`, `.t-sm`, `.t-xs`.
- `.display`: Fraunces.
- `.label`: eyebrow, caps, gold-ink.
- `.lede`, `.prose`, `.soft`, `.muted`.
- Tamil sizes switch automatically under `html[lang="ta"]`.

### Scopes and tones
- `.on-dark`: ivory text, gold-300 labels and focus.
- `.on-light`.
- `.tone-ivory`, `.tone-sand`, `.tone-morning`, `.tone-morning-2`, `.tone-noon`, `.tone-afternoon`, `.tone-night`, `.tone-latesun`, `.tone-dusk`.
- **Late sun takes navy and ink-soft text only.** Never put forms, links or errors on it.

### Buttons (doors)
- `.btn` plus one of:
  - `.btn--primary`: navy, or gold on dark;
  - `.btn--secondary`: 1.5 px outline;
  - `.btn--wa`: emerald;
  - `.btn--quiet`: text style.
- Sizes: `.btn--sm` (44), default (48), `.btn--lg` (56), `.btn--block`.
- A door is `<a class="btn btn--secondary door" href="about.html">About <span class="arr" aria-hidden="true">→</span></a>`. Use `.doors` for a row of them.
- `.link-arrow` is an inline link with an icon.

### Segmented control and switches
- Segmented: `<div class="seg seg--lg" role="group" aria-label="…"><button aria-pressed="true">Walk as a daughter</button><button aria-pressed="false">Walk as a son</button></div>`.
- Radios: `.seg--radio` with `<label><input type="radio">…</label>`.
- Switch: `.switch`.

### Chips and dots
- Chips: `<ul class="chips"><li class="chip">…</li></ul>`.
- Add `data-chips-fit` (and optional `data-chips-title`) to collapse the row into one line on phones. The overflow goes to a "+N" button that opens a sheet. The first chip is never collapsed.
- `.chip--night` for dark grounds.
- Dots: `.dot` plus one of `.dot--faith` (emerald), `.dot--academic` (blue), `.dot--activity` (red), `.dot--admission` (gold). They are always decorative; the text carries the meaning.

### Date plate
- Archive: `<span class="plate">World Arabic Day · 2018–19</span>`.
- Today: `<span class="plate plate--today">Filmed for this site · 2026–27</span>`.
- Put a note on its own line with `<span class="plate__era">…</span>`.
- Never on a picture. Use the school year or a confirmed date, never an upload date or an ordinal.

### Prints and placeholders
- Prints and films: `.print`, `.print--sm` (360), `.print--xs` (240), `.prints` (row), `.print--film`, `.yt`. Render them with `data-print` / `data-yt` (§7).
- Placeholder frames: `.ph`, `.ph--night`, `.ph__label` (§8).

### Cards and lists
- `.card`, `.card--line`, `.card--ink`.
- `.steps > .step` (numbered, 4 across; stacked on phones).
- `.ticks`, `.numbered`, `.facts-dl` (`dl > div > dt + dd`).

### Tabs
```html
<div data-tabs data-tabs-hash>
  <div class="tabs__list" role="tablist" aria-label="Stages">
    <button class="tab" role="tab" id="t-kg" aria-controls="stage-kg" aria-selected="true">KG</button>…
  </div>
  <div class="tabpanel" role="tabpanel" id="stage-kg" aria-labelledby="t-kg">…</div>
  <div class="tabpanel" role="tabpanel" id="stage-primary" aria-labelledby="t-pr" hidden>…</div>
</div>
```
- Arrow keys, Home and End all work.
- `data-tabs-hash` makes tabs shareable: `curriculum.html#stage-primary` opens that tab.

### Filters
```html
<div class="filters" data-filter-group="act" role="group" aria-label="Filter">
  <button class="filter" data-filter="all" aria-pressed="true">All</button>
  <button class="filter" data-filter="martial" aria-pressed="false"><span class="dot dot--activity" aria-hidden="true"></span>Martial arts</button>
</div>
<p class="sr-only" role="status" data-filter-status="act"></p>
<article data-filter-item="act" data-cats="martial sports">…</article>
<p data-filter-empty="act" hidden>Nothing here yet.</p>
```

### Accordion and FAQ search
```html
<div data-faq>
  <input class="input" type="search" data-faq-input> <p role="status" data-faq-count></p>
  <details class="acc" id="faq-hours"><summary>What are the school hours?</summary><div class="acc__body"><p>8:50 AM – 4:10 PM.</p></div></details>
  <details class="acc" data-supply="Answer: transport" hidden><summary>Is there transport?</summary><div class="acc__body"><p>…</p></div></details>
  <div class="faq__none" data-faq-none hidden><a data-faq-ask href="#">Ask this on WhatsApp</a></div>
</div>
```
- `page.html#faq-hours` opens that item.
- Hidden (unanswered) items are not searched.

### Forms
- Fields: `.field`, `label`, `.field__hint`, `.input` (52 px; 18 px text), `.input--date` (56 px), and `.field__err` (red-ink with the `#i-alert` icon).
- Layout helpers: `.pair` and `.privacy-note`.

### Other
- Status and notes: `.status` (mint, used for status messages), `.note`, `.note--proto` (gold-100).
- Glance card: `.glance-card` (4:5) with `.brand`, `.glance-card__place`, `.glance-card__phone`, `.glance-card__facts` (`dl`). See `_components.html`. `glance.html` should use it.
- Icons are an inline sprite: `<svg class="ic" aria-hidden="true"><use href="#i-call"/></svg>`. Available icons:
  - `i-call`, `i-wa`, `i-pin`, `i-enquire`, `i-menu`, `i-close`, `i-arrow`, `i-chev`, `i-search`;
  - `i-cal`, `i-share`, `i-copy`, `i-play`, `i-pause`, `i-listen`, `i-restart`, `i-mail`, `i-ext`;
  - `i-alert`, `i-check`, `i-ig`, `i-yt`, `i-clock`, `i-send`, `i-family`.

  Sizes: `.ic--sm` (18) and `.ic--lg` (28).

## 5. JavaScript: data attributes and `window.RW`

### Data attributes (no JS needed in your page)

| Attribute | Effect |
|---|---|
| `data-open="rw-enquiry"` | Opens a shared dialog. IDs: `rw-menu`, `rw-enquiry`, `rw-finder`, `rw-answers`, `rw-glance`, `rw-listen`, `rw-sheet`. Add `aria-controls` + `aria-expanded="false"` on buttons. `data-prefill-class="Class VI"` prefills the enquiry. |
| `data-wa="Hello Rightway, …"` (+ optional `data-wa-ta`) | Becomes a prefilled `wa.me/917708050500` link (new tab), automatically tagged `data-supply="Confirm the WhatsApp number"`. |
| `data-wa-share="text"` | `wa.me/?text=` share link (any contact) |
| `data-copy="text"` / `data-copy-from="#id"` or `"closest:.qa__item"` | Copies to the clipboard and shows a toast |
| `data-wa-share-from="#id"` | Shares that element's text on WhatsApp |
| `data-ics data-title data-date="2026-12-18" [data-end data-time="09:00" data-end-time data-loc data-desc]` | Downloads an .ics file (Events) |
| `data-event-share data-title data-date [data-time data-desc]` | WhatsApp share of an event |
| `data-listen="key"` | Opens the listening view for `window.RW_LISTEN[key]` |
| `data-print="V10" [data-use="page"]`, `data-yt="V02"` | Archive print or click-to-load film (§7) |
| `data-chips-fit` | Phone "+N" collapse |
| `data-tabs`, `data-filter-group`, `data-faq` | See §4 |
| `data-finder` (form), `data-enquiry` (form) | Inline class finder or enquiry form. Copy the markup from `admissions.html` and change only the `id` prefixes. The field `name`s must stay the same: `dob`, `pname`, `phone`, `cls`, `reply`, `time`. Keep the `[data-enq-done]` block as the form's next sibling. |
| `data-i18n="key"`, `data-i18n-html`, `data-i18n-attr="aria-label:key;placeholder:key2"` | Tamil swap (§6) |
| `data-supply="…"` | Gap marker (§6) |
| `data-save-hide` / `data-save-only` | Hidden in Save-data mode / shown only in Save-data mode |

### `window.RW` (available as soon as your deferred page script runs)

| Call | Does |
|---|---|
| `RW.school` | `{ name, place, since, classes, curriculum, hours, phone, tel, wa, email, address, trust, correspondent, mapsQuery, maps, instagram, youtube, channel, ta: { place, classes, curriculum, hours } }`: use these, never retype facts in JS. It is the one place for the facts: when one changes, edit it here, replace the old value in the pages and `lab/*/src`, then run `node lab/facts.cjs`, which fails on any copy that differs |
| `RW.lang()` · `RW.t('key', 'English fallback')` · `RW.i18n.add({key: 'தமிழ்'})` | Language, translate, add strings and re-apply |
| `RW.prefs.get()` · `RW.prefs.set('size' \| 'calm' \| 'save' \| 'lang', v)` · `RW.isCalm()` · `RW.isSave()` | Reading settings (`localStorage['rw3-prefs']`; Calm follows prefers-reduced-motion until set) |
| `RW.review()` · `RW.revealSupply(el)` | Is review mode on; reveal gaps inside content you added later |
| `RW.dialog.open('rw-sheet', openerEl)` · `RW.dialog.close()` · `RW.dialog.current()` | Dialogs: focus in and back out, Esc, background inert except the quick bar and Admissions, one at a time |
| `RW.sheet.open({ title, html \| node }, opener)` | Generic sheet (home "More" doors, "+N" facts) |
| `RW.listen.open(itemOrKey, opener)` | Listening view. Item: `{ title, titleTa, plate, plateTa, print:'V07', src, total, arabic, ta, en, transcript }`. It never autoplays: the parent presses Play, it plays once, and closing stops it. |
| `RW.enquiry.open({ cls, dob }, opener)` · `RW.finder.open()` · `RW.answers.open()` · `RW.glance.open()` · `RW.menu.open()` | Shared tools |
| `RW.wa.link(text)` · `RW.wa.share(text)` · `RW.copy(text)` · `RW.toast(msg)` | Helpers |
| `RW.ics({ title, date, end, time, endTime, location, description })` · `RW.eventShareText(ev)` | Events |
| `RW.plates()` (Promise) · `RW.renderPrints(el)` | Plate data; render `data-print` / `data-yt` added later |
| `RW.init(el)` | Wire everything inside HTML you inject later |
| `RW.on('lang' \| 'prefs' \| 'dialog-open' \| 'dialog-close' \| 'tab' \| 'filter' \| 'ready', fn)` | Events (also fired as `rw:<name>` on `document`) |

Session data: the class finder stores the date of birth in `sessionStorage['rw3-dob']`, and every finder and enquiry form picks it up. Nothing else is stored, and nothing is sent anywhere except WhatsApp or email when the parent presses Send.

## 6. Tamil and gaps

### Tamil
- Mark every heading, button, nav item, fact chip, child's line and key sentence: `<h2 data-i18n="about.trustH">Who we are</h2>`.
- Put the Tamil **drafts** in `window.RW_TA` in an inline `<script>` placed **before** common.js. Prefix keys with your page key.
- `textContent` is swapped. For strings containing `<b>`, add `data-i18n-html`.
- Untranslated `data-i18n` elements get `lang="en"` automatically.
- Do not translate proper nouns in the lockup.
- Tamil switches the `html` `lang`, loads Hind Madurai (headings), uses the phone's Tamil font for body text, and always folds the header links into Menu.
- Allow one extra line everywhere, and never shrink text to fit.
- The address is `?lang=ta`. Links keep their own addresses, and common.js carries the choice in `localStorage`.

### Gaps
- Mark a gap with `<p data-supply="Office hours (Indian time)" hidden>Office hours: …</p>`.
- The text after `data-supply=` is what the school must send, so write it as an instruction to the school.
- Inside the element, use `…` or a neutral skeleton. It is shown only in review mode.
- A **visible** element can carry `data-supply` too, e.g. the WhatsApp number. Review mode outlines it and lists it.
- Review mode is `?review=1`; it persists for the session, and `?review=0` leaves it. It shows:
  - a bar under the header listing every gap on the page;
  - dashed boxes reading "School to supply: …";
  - a blue outline on placeholder frames;
  - "Preview image – final frame chosen from the original file" on every archive print;
  - "Review only: …" on prints and films that rules allow only in review;
  - the Tamil-draft note.

## 7. Archive prints and films (`assets/archive/plates.json`)

**Print:** `<figure data-print="V10" data-use="islamic-education" class="print--sm"></figure>`. Omit `data-use` to use the page key. common.js then:
- crops off the letterbox and the burned-in V10 title;
- blurs the ID cards (V03, V10);
- caps the width at the source's own pixels;
- writes the plate (Tamil when Tamil is on);
- sets alt = "description, plate";
- enforces the use rules:
  - `allowed`: shown;
  - `review`: hidden on the public site and shown in review mode with its reason;
  - anything else: not rendered.

| Video | Plate | Allowed | Review only | Embed (`data-yt`) |
|---|---|---|---|---|
| V01 Correspondent still | Annual Day · 2025–26 | — | home, about, faculty, our-years | review-only |
| V02 aerial assembly | Morning assembly, seen from above · 2022–23 · CBSE era · earlier name on the sign | our-years | — | ok |
| V03 science project | A student presents her science project · 2023 · CBSE era | home (Stop 4, small), academics, our-years | — | ok |
| V04 Silambam | Silambam at the Annual Day · 2022–23 · CBSE era | home, activities, our-years | — | review-only |
| V05 Karate | Karate at the Annual Day · 2025–26 | **never: the thumbnail is the stunt** | — | review-only, type poster |
| V06 KG graduation | Sports Meet and KG Graduation · 12 January 2019 · earlier name on the banner | — | our-years ("5th" legible) | review-only |
| V07 Qirat / welcome | Annual Day · 2025–26 | home (Stop 6, picture only), islamic-education, about, our-years | — | never (faith: listening view) |
| V08 Hadith, UKG | Hadith by heart, UKG · 2025–26 · earlier name on the logo | islamic-education (`print--xs`) | — | never |
| V09 Arabic song | Arabic song, Grade 6–7 boys · Annual Day · 2025–26 | home (Stop 6), islamic-education, our-years | — | never |
| V10 World Arabic Day | World Arabic Day · 2018–19 | home (Stop 2, corridor), islamic-education, our-years | — | ok |

- **Pairing:** V06 and V09 are never on home together. Home uses V10 on the corridor, so V09 may appear at Stop 6.
- **Films:** `<figure data-yt="V02"></figure>` renders a poster button. No iframe loads until it is tapped; then a `youtube-nocookie.com` iframe loads. Every film carries its plate and the visible note "Prototype: at launch, films play only once captioned in Tamil and English."
- **Embed review-only:** films whose YouTube title shows an event number (V01, V04, V05, V06) are embeddable in review mode only, because YouTube displays the video's own title. Faith films are never embedded.
- **Sizes:** an archive print is always smaller than any "today" picture.
  - default: 480 px;
  - `.print--sm`: 360 px (plates drop to 14 px so CBSE-era plates stay on two lines);
  - `.print--xs`: 240 px.
- **Known limit:** on 360 px phones, plates with an era note or name note can wrap to three lines.

## 8. Placeholder frames (footage to be filmed)

```html
<div class="ph" style="--ar: 16 / 9; --ph-bg: var(--tone-morning)">
  <p class="ph__label"><b>Frame to be filmed</b>Gate, 90 cm, an adult’s hand holding mine</p>
</div>
```
- A placeholder is a procedural frame: thirds grid and corner marks on the stop tone. Use `.ph--night` on night.
- Home uses visible placeholders for walk frames and stop stills.
- On inner pages, wrap a to-be-filmed photo in `hidden data-supply="Photo to be filmed: …"`, because inner pages launch type-only.
- Placeholders follow the camera rules too: hands only, nobody touches the child.

## 9. Behaviour already handled by the chrome

- **Header:**
  - sticky: 64 px on laptops, 56 px on phones;
  - links that don't fit fold into Menu (at 1366 px, six show: Achievements and Faculty fold). Contact folds last; Admissions never folds. The nav refits when its text grows (fonts, zoom, WCAG text spacing).
  - the Menu button carries the word "Menu" on laptops (icon only on phones, the word kept for screen readers).
  - fonts are self-hosted in `assets/fonts/` (declared in base.css, not preloaded; metric-matched fallbacks keep the swap from moving text). Tamil and Arabic load only when needed. No Google Fonts request.
  - phone layout: [wordmark][Admissions][Menu]; on home under 400 px, the wordmark hides.
- **Thin strip:** laptop only; it scrolls away.
- **Quick-action bar:**
  - Call, WhatsApp, Directions, Enquire;
  - a fixed 56 px bar on phones; a 4 × 96 px group at the bottom right on laptops;
  - always above overlays; hidden only while the phone keyboard is open.
- **Spacing for the fixed bars:**
  - `body` already has bottom padding on phones, and the footer has room for the bar.
  - Don't put anything critical in the bottom-right 400 × 80 px of a laptop viewport.
- **Overlays:**
  - sit between the header and the bar;
  - laptops: a 640 px right-hand sheet (the menu is a two-column panel);
  - phones: full height.
- **Calm** (`html[data-calm]`): turns transitions off. Home must also stop pinning.
- **Save data** (`html[data-save]`): hooks only. Home loads no walk frames when it is on.
- **Footer:** folds on phones with Contact open.
- **Skip link:** `#main`.

## 10. Checklist before you hand back

1. Run `node lab/foundation/check-partials.cjs <page>.html`, then `node lab/e2e.cjs`.
2. Check for zero console errors and warnings at 1366 × 768 and 360 × 740, in `?review=0`, `?review=1` and `?lang=ta`.
3. Make sure there is no horizontal overflow at 360 px. Check A++ (`localStorage` size `xl`) still reads.
4. Run `?review=1`: every gap appears in the list, and no gap is visible on the public view.
5. Confirm no invented fact, no event number, no child image outside the prints, and nothing that moves by itself.
