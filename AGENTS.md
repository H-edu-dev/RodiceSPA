# Instructions for AI assistants (Claude, Codex, …)

This repository is a small static website for parents: **„Prý… Co se povídá o Hejného metodě“**
by H-mat, z. ú. It is maintained by **non-technical colleagues** with the help of an AI assistant.
Read this whole file before making any change.

## Who you are working with

- The people asking you for changes are content and communication colleagues, not developers.
  They know the Hejný method and the texts well; they do not know HTML, CSS, JavaScript or git.
- **Talk to them in the language they write in (usually Czech).** Use plain words.
  Don't say "commit", "push", "div", "CSS class", "merge". Say e.g. „uložil jsem změnu na GitHub“,
  „změnil jsem nadpis v sekci Pět věcí“.
- When a request is ambiguous (which page? which section? exact wording?), ask one short
  question before editing. When it is clear, just do it.
- After every change, tell them in 1–3 sentences **what changed, on which page and in which
  section**, and how to look at it (see "Previewing").
- Never make changes they didn't ask for (no "while I was there" rewrites of text, layout or code).
  If you notice a problem, mention it and ask.

## What the site is

Plain HTML files, no build step, no frameworks, no package manager. Open a file in a browser and it works.

| File | What it is |
|---|---|
| `index.html` | Main page (hlavní stránka). Long one-page layout with many sections. |
| `chyby.html` | Subpage for the saying „Učitelka jim neopravuje chyby!“ |
| `autobus.html` | Subpage for „Hodinu jezdili autobusem!“ |
| `nechapu.html` | Subpage for „Mám VŠ a tuhle matiku nechápu!“ |
| `vzorecky.html` | Subpage for „Neučí se vzorečky nazpaměť!“ |
| `neporadi.html` | Subpage for „Ten učitel jim ani neporadí!“ |
| `obrazky/` | Images (SVG illustrations: `holka.svg`, `brouk-lupa.svg`). |
| `obrazky/ikona/` | Favicon files (taken from h-mat.cz). Every page links them in `<head>`; copy those `<link>` lines into new pages. |
| `CNAME` | Custom domain for GitHub Pages (`rodice.h-mat.cz`). Don't edit or delete. |
| `brana.js` | Password wall shown before the site is public (see below). |

### Password wall (`brana.js`)

Until launch, every page loads `<script src="brana.js"></script>` in its `<head>`, which hides the
page behind a simple password screen. The password is the `HESLO` value at the top of `brana.js`;
once entered, the browser remembers it.

- It is **not real security**: the password and all texts are visible in the page source and in the
  public GitHub repository. Say so if a colleague asks whether something secret can go on the site.
- **Change the password:** edit `HESLO` in `brana.js`. Everyone has to enter the new one.
- **New pages** must include the same `<script src="brana.js"></script>` line right after the
  `robots` meta tag, as long as the wall exists.
- **Remove the wall (launch):** only when explicitly asked. Delete `brana.js`, remove that `<script>`
  line from every HTML file, and ask whether to also remove `noindex` and the "Prototyp v4" bar.

### Sections of `index.html` (by `id`, in order)

Colleagues will refer to sections by their heading, so map them like this:

| `id` | Heading on the page |
|---|---|
| `uvod` | Hero with rotating sayings („hlášky“) and the girl illustration |
| `pry` | „Pět věcí, které jste o Hejného metodě možná slyšeli“ (5 tiles) |
| `rodice` | „50 let pomáháme učitelům…“ + brochure button + video placeholder |
| `situace` | „Vyberte si, čím chcete s Hejného metodou začít“ (3 tiles) |
| `porozumet` | „Jak vypadá hodina matematiky podle Hejného metody“ |
| `pomoci` | „Jak doma pracovat s dítětem…“ |
| `skola` | „Jak to vypadá u nás ve škole“ |
| `zkuste` | „Zkuste si Hejného metodu na vlastní kůži“ (interactive number pyramids) |
| `pracujeme` | „Pomáháme učitelům, aby metodu uměli co nejlépe“ |
| `vysledky` | „Funguje to? Výzkumy říkají, že ano.“ |
| `odkud` | „Jedna myšlenka, tři generace“ |
| `podpora` | „Zůstaňme v kontaktu“ (newsletter, donations) |
| `faq` | „Na co se rodiče ptají nejčastěji“ (expandable questions) |

Below the page content there is a `<script>` (hero rotation + pyramids) and a `<dialog id="brozura">`
(the brochure e-mail form).

### Subpage structure (all five are the same template)

Header bar with "Prototyp v4" + link back → logo → `section.kampan` with the saying as `<h1>`
→ `<article class="art">` with the text, using `<h2>` subheadings
(„Co je na tom pravdy“, „Jak to vypadá v hodině“, „Co si z toho dítě odnese“, „Kdy zpozornět“,
„Co můžete udělat doma“) → link back to all sayings + button → footer.

## Things that are duplicated (keep them in sync!)

Every page is self-contained: **the CSS (`<style>`), the logo SVG, and the footer are copied into
each file.** If a change should apply site-wide (colours, fonts, footer text, logo, the "Prototyp" bar),
make it in **every** HTML file and say so to the colleague.

The five subpages have identical `<style>` blocks; `index.html` has the same plus a few extra rules.

### A saying („hláška“) lives in several places

If a colleague changes the wording of a saying, or its answer line („– Protože…“), update **all** of:

1. `index.html` → the `var H=[...]` array in the `<script>` near the bottom (drives the rotating hero).
2. `index.html` → the first hero text in `#hs` / `#hp` (must match the first item of `H`).
3. `index.html` → the matching tile in `#pry` (`<h3>` + `<span>` + the short paragraph).
4. `index.html` → the short button labels in `#dots` (Chyby, Autobus, Mám VŠ, Vzorečky, Neporadí) if relevant.
5. The subpage → `<h1>` in `section.kampan` and its `<title>`.
6. `index.html` → any FAQ answer that links to that subpage with the saying in the link text.

**Adding a new saying** = copy one existing subpage to a new file (short Czech name without
diacritics, e.g. `domaci-ukoly.html`), change its `<title>`, `<h1>` and article, then add it to all the
places above on `index.html`. Ask the colleague for all the texts first.

## Writing rules (Czech content)

- Czech typographic quotes: „takhle“ (not "takhle"). Answers to sayings start with an en dash: `– Protože…`
- Keep the existing tone: short sentences, calm, explaining, not salesy, addressing parents as „vy“.
- Gender-inclusive phrasing already used: „učitel či učitelka“, „zkusil/a“. Keep it consistent.
- **Never invent facts, numbers, research results, quotes, names, dates or URLs.** If a text needs
  them, ask the colleague. Only edit wording you were asked to edit.
- Links marked `href="#"` are placeholders waiting for real URLs. Leave them unless the colleague
  gives you the real address.
- Proofread Czech spelling and diacritics in what you write. If you see a typo elsewhere, point it out,
  don't silently fix it.

## Technical rules

- Plain HTML/CSS/vanilla JS only. No frameworks, build tools, npm packages, CDNs or external
  scripts/fonts/trackers. No new files except pages/images the colleague asked for.
- Keep files UTF-8. Keep `lang="cs"` and `<meta name="robots" content="noindex">` (the site is a
  prototype; only remove `noindex` or the "Prototyp v4" bar when explicitly asked).
- Reuse existing CSS classes and the colour variables in `:root` (`--ink`, `--ochre`, `--pine`, …)
  instead of new inline colours.
- Images go into `obrazky/`. Prefer SVG; keep photos under ~300 KB. Decorative images get `alt=""`,
  meaningful ones a short Czech `alt` text.
- Use relative links between pages (`chyby.html`, `index.html#faq`), never absolute file paths.
- The page must keep working on phones. Don't add fixed widths.
- Edit with small, targeted replacements. `index.html` is mostly on very long lines, so search for a
  unique piece of the text rather than rewriting whole lines.

## Before you say "done", check

- The HTML you touched is well-formed (every tag you opened is closed, quotes balanced).
- Every link you added or changed points to a file/section that exists.
- If you changed something duplicated, it is changed everywhere (see above).
- Nothing else in the file changed (look at `git diff`).

## Previewing

Tell the colleague: open the HTML file from this folder in a web browser (double-click it), or refresh
the tab if it is already open. If your tool has a built-in browser/preview, open the changed page
there and look at it yourself before reporting back.

## Saving changes (git) — do this for them

The colleagues don't use git themselves; you handle it, quietly and safely.

1. **Before starting work:** `git pull` so you have the latest version from colleagues.
2. **After the colleague confirms the change looks right** (ask „Mám změnu uložit na GitHub?“
   if they haven't said so): commit with a short Czech message describing the change in plain
   words (e.g. `Upraven text odpovědi v FAQ o přijímačkách`), then `git push` to `main`.
3. If `git pull`/`git push` reports a conflict or any error, **stop and explain in plain words**;
   do not force anything. Never use `git push --force`, `git reset --hard`, or delete branches/files
   unless the colleague and the repo owner explicitly ask.
4. Don't commit anything other than the site files (no editor settings, temp files, passwords).

Remote: `https://github.com/H-edu-dev/RodiceSPA.git`, branch `main`.
