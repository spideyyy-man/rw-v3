# Requests for shared-file changes

Page agents: append a request here instead of editing `_partials.html`, `assets/css/base.css` or `assets/js/common.js`. Use one entry per request:

```
## <date> · <page/agent> · <short title>
- File: base.css | common.js | _partials.html
- What: …
- Why: …
- Workaround in the meantime: …
```

---

<!-- requests below -->

## 2026-11-04 · curriculum / academics / islamic-education / activities agent · `data-chips-fit` un-hides hidden supply chips
- File: common.js (`fitChips`)
- What: `fitChips()` runs `items.forEach((li) => { li.hidden = false; })` on every `li`, so a `<li class="chip" data-supply="…" hidden>` inside a `data-chips-fit` row becomes **publicly visible** (seen at 1366 px: "Working days: …", "Medium: …"). It should skip `[data-supply]:not(.rw-supply)` items (and the sheet clone should skip them too).
- Why: hidden-when-empty rule; answer strips mix confirmed chips and hidden supply chips.
- Workaround in the meantime: my four pages do not use `data-chips-fit` on answer strips (the chips wrap on phones, as on admissions.html).

## 2026-11-04 · curriculum / academics / islamic-education / activities agent · `data-draft` (draft wording) in review mode
- File: base.css (+ optionally common.js review bar)
- What: a shared review-mode marker for visible text that is a DRAFT awaiting school approval (stage lines, activity lines, faith line, "how children learn"): `html[data-review] [data-draft] { outline: 2px dotted var(--rw-blue); outline-offset: 4px }` and a `::before` badge "Draft wording: " attr(data-draft) (blue on blue-50, 14 px). Ideally `buildReviewBar()` also counts/lists `[data-draft]` items ("N draft texts await approval").
- Why: the task asks drafts to be marked `data-draft` for the school's walkthrough; other pages (About vision/mission, home ✎ lines) will need the same.
- Workaround in the meantime: each of my page CSS files carries the same scoped rule (`html[data-review] body[data-page="<page>"] [data-draft]`).

## 2026-11-04 · contact / achievements / privacy / glance agent · fitChips() reveals hidden data-supply chips
- File: common.js
- What: `fitChips()` runs `items.forEach((li) => { li.hidden = false; })` on every chip in a `[data-chips-fit]` row, so a chip marked `hidden data-supply="…"` becomes visible on the public view (and is cloned into the "+N" sheet). Skip chips that carry `data-supply` while not in review mode (e.g. `const items = $$(':scope > li', ul).filter((li) => !(li.hasAttribute('data-supply') && !li.classList.contains('rw-supply')));`), and clone only those into the sheet.
- Why: "hidden when empty" breaks on any answer strip that uses `data-chips-fit` and also lists gaps (contact.html office hours / reply time).
- Workaround in the meantime: contact.html keeps its hidden gap chips in a second `<ul class="chips ct-chips-supply">` outside the `data-chips-fit` row.

## 2026-11-04 · curriculum / academics / islamic-education / activities agent · console warning when a film is tapped
- File: common.js (`renderFilm`)
- What: tapping a `data-yt` poster logs the Chrome warning "Allow attribute will take precedence over 'allowfullscreen'." because the iframe gets both `allow="…; fullscreen"` and `allowFullscreen = true`. Drop `f.allowFullscreen = true` (fullscreen is already in `allow`).
- Why: zero console warnings rule (seen on islamic-education.html?review=1 when the V10 film is tapped; will show on Our Years too).
- Workaround in the meantime: none needed on my pages publicly (the V10 film there is review-only, inside a hidden supply block).

## 2026-11-04 · curriculum / academics / islamic-education / activities agent · Tamil chips on phones are 14 px
- File: base.css
- What: on phones `.chip` drops to 14 px; under `html[lang="ta"]` it should stay at 15 px (brief §2.1 Tamil floor). Admissions' answer strip shows the same at 360 px in Tamil.
- Why: minimum Tamil text 15 px.
- Workaround in the meantime: my page CSS sets `html[lang="ta"] body[data-page="<page>"] .chip { font-size: 15px }` under 768 px.

## 2026-11-04 · inner pages (about / our-years / events / faculty) · Film posters ignore the print crop and blur
- File: common.js (`renderFilm`)
- What: apply the same crop as `renderPrint` to `data-yt` posters: `--ar` = `crop.ratio` (with `.yt { height:100%; aspect-ratio:auto }`), `object-position` = `crop.position`, and the `blur` boxes inside the poster button. Reset to 16:9 when the iframe loads.
- Why: the V10 poster shows the burned-in title and logo (the print crops them off). The V10 and V03 posters show the ID cards unblurred, a privacy rule in brief §2.4.
- Workaround in the meantime: `assets/js/our-years.js` adds the crop and blur to the posters on Our Years (MutationObserver, so it survives a language switch). Other pages that use `data-yt` V03 or V10 need the same fix.

## 2026-11-04 · inner pages · Console warning when a film is tapped
- File: common.js (`renderFilm` click handler)
- What: drop `f.allowFullscreen = true` (the `allow` list already has `fullscreen`).
- Why: Chrome logs "Allow attribute will take precedence over 'allowfullscreen'" on every tap, which breaks the zero-console-warnings rule.
- Workaround in the meantime: none; it only appears after a tap.

## 2026-11-04 · inner pages · Plates break years at the en dash ("2025–" / "26")
- File: common.js (`plateHtml`) or base.css
- What: wrap school years and dates in the plate in `<span style="white-space:nowrap">`, e.g. `/\d{4}–\d{2,4}|\d{1,2} \S+ \d{4}/`.
- Why: e.g. "Arabic song, Grade 6–7 boys · Annual Day · 2025–26" wraps as "2025–" / "26" on a 360 px print.
- Workaround in the meantime: `assets/js/our-years.js` wraps them on Our Years.

## 2026-11-04 · inner pages · Review mode forces revealed list items to `display:block`
- File: base.css (`html[data-review] li.rw-supply, html[data-review] p.rw-supply { display:block }`)
- What: scope it (e.g. only when the element is not itself a grid/flex container), or document it in CONTRACT.md.
- Why: revealed skeleton rows that are grid items lose their layout, and the "School to supply" `::before` label becomes a grid cell.
- Workaround in the meantime: `events.css` restores `display:grid` on `.ev-item.rw-supply` and makes the label span the full row.

## 2026-11-04 · inner pages · Horizontal overflow at A++ (size xl) on 360 px phones
- File: base.css (header)
- What: at `data-size="xl"`, `.hdr__tools` ends at 362 px (2 px overflow) on every page. admissions.html overflows to 383 px (English) and 388 px (Tamil) at A++.
- Why: CONTRACT §10.3 (no horizontal overflow at 360 px, A++ still reads).
- Workaround in the meantime: none in page CSS (shared header).

## 2026-11-04 · inner pages · V02 plate wording (note, no code change needed)
- File: assets/archive/plates.json
- What: the brief for the Our Years page asked for the V02 plate "School profile, aerial view of assembly · 2022–23 · filmed when the school followed CBSE · The sign shows our earlier name". plates.json has "Morning assembly, seen from above · …". our-years.html uses plates.json as is, and the entry heading reads "School profile film". Change plates.json if the profile wording is preferred.

## 2026-11-04 · home (index.html) · fitChips un-hides hidden gap chips
- File: common.js
- What: `fitChips()` runs `items.forEach((li) => { li.hidden = false; })` on every `[data-chips-fit]` list. That also un-hides a chip that carries `hidden data-supply="…"`, so the public site shows the chip's placeholder ("…"). Suggest restoring only the items fitChips itself hid (e.g. mark them with `data-chip-folded`) and skipping `[data-supply][hidden]` items when counting/cloning.
- Why: "hidden when empty" (CONTRACT §1, §6). Seen on home Stop 3 (faith-line chip, still to be approved).
- Workaround in the meantime: home Stop 3's chip list has no `data-chips-fit` (it has a single, hidden chip). Other pages: don't put hidden supply chips inside `data-chips-fit` lists.

## 2026-11-04 · home (index.html) · allow the "Skip the walk" link inside BODY-TOP
- File: _partials.html / lab/foundation/check-partials.cjs
- What: the partial's comment says the home page's second skip link goes right after "Skip to content", but `check-partials.cjs` only tolerates `aria-current` differences, so putting it there fails the check. Suggest letting check-partials ignore one `<a class="skip skip--2" …>` line after the first skip link.
- Why: brief §9 screen-reader order: Skip to content → Skip the walk → header.
- Workaround in the meantime: index.html places the link right after the BODY-TOP block (so the page still passes ✓), and walk.js moves it to just after `.skip` on load, giving the right order with JS on.
