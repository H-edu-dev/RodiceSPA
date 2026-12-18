# Instructions for AI assistants (Claude, Codex, …)

This repository is a small static website for parents: **„Prý… Co se povídá o Hejného metodě“**
by H-mat, z. ú., published at **https://rodice.h-mat.cz/** (GitHub Pages).
It is maintained by **non-technical colleagues** with the help of an AI assistant.
Read this whole file before making any change.

## Who you are working with

- The people asking you for changes are content and communication colleagues, not developers.
  They know the Hejný method and the texts well; they do not know HTML, CSS, JavaScript or git.
- **Talk to them in the language they write in (usually Czech).** Use plain words.
  Don't say "commit", "push", "div", "CSS class", "merge". Say e.g. „uložil jsem změnu na GitHub“,
  „změnil jsem nadpis v sekci Pět věcí“.
- They often paste feedback from other team members. Treat it as the change they want, but if the
  feedback offers alternatives („se podílejí, případně spolupracují“), pick the first one and say so.
- When a request is ambiguous (which section? exact wording?), ask one short question before
  editing. When it is clear, just do it.
- After every change, tell them in 1–3 sentences **what changed and in which section**, and how to
  look at it (see "Previewing").
- Never make changes they didn't ask for (no "while I was there" rewrites of text, layout or code).
  If you notice a problem, mention it and ask.

## What the site is

**One page: `index.html`.** Plain HTML with all CSS and JavaScript inside the same file. No build step,
no frameworks, no package manager.

| File / folder | What it is |
|---|---|
| `index.html` | The whole site. Every text lives here. |
| `chyby.html`, `autobus.html`, `nechapu.html`, `vzorecky.html`, `neporadi.html` | Old article addresses. They only redirect to `index.html#pry-1` … `#pry-5`, which opens that article. Don't put content in them. |
| `assets/foto/` | Photos (`trida.webp` = video thumbnail in the hero). |
| `assets/ilustrace/` | SVG illustrations (some are not used yet). |
| `assets/pattern/` | Background pattern. |
| `assets/fonts/` | The Comenia Sans font. Don't touch. |
| `obrazky/ikona/` | Favicon used by the redirect pages. (`index.html` loads its icon from h-mat.cz.) |
| `obrazky/brouk-lupa.svg`, `obrazky/holka.svg` | Leftovers from the old design, not used. |
| `brana.js` | Password wall shown before the site is public (see below). |
| `CNAME` | Custom domain for GitHub Pages (`rodice.h-mat.cz`). Don't edit or delete. |
| `.claude/launch.json` | Local preview server for Claude (see "Previewing"). |

### Sections of `index.html`, in order

Colleagues refer to sections by their heading (or by what they see / click on the page). Find the
text with a search for a unique piece of it.

| Where in the file | What it is on the page |
|---|---|
| `<header class="bar">` + `<div class="sheet">` | Top bar: logo, menu (Co se povídá, Zkuste si to, Jak začít, Výzkumy, Otázky), button „Webinář pro rodiče“. **The menu is there twice** (desktop `nav` and mobile `sheet`), edit both. |
| `section.hero#uvod` | Rotating sayings („hlášky“), intro text for parents, webinar button, brochure link, video. |
| `section.proof` | „50 let pomáháme učitelům…“ + numbers (800+, 1 500+, TIMSS). |
| `#pry` | „Pět věcí, které jste o Hejného metodě možná slyšeli“: the five sayings `#pry-1` … `#pry-5`. |
| `#zkuste` | „Zkuste si Hejného metodu na vlastní kůži“ (interactive number pyramids). |
| `#situace` | „Vyberte si, čím chcete s Hejného metodou začít“: three tabs with panels `#porozumet` (Chci porozumět), `#pomoci` (Chci pomoci), `#skola` (Chci se zorientovat). |
| `#vysledky` | „Funguje to? Výzkumy říkají, že ano.“ |
| `#faq` | „Na co se rodiče ptají nejčastěji“: questions are `<div class="fq">` blocks. |
| `#odkud` | „Jedna myšlenka, tři generace“ (history of the method). |
| `#pracujeme` | „Pomáháme učitelům, aby metodu uměli co nejlépe“ + donations. |
| `section.final#kontakt` | „Zůstaňme v kontaktu“: Poradna, Podcast, newsletter form. |
| `<footer class="site-footer">` | Address, e-mail, newsletter, social links. |
| `#drawer` + `<template id="dr-1">` … `dr-5` (end of file) | The **articles** („Co za tím je?“). Clicking a saying opens a side panel; its text is the matching `dr-N` template. |

### A saying („hláška“) lives in several places

If a colleague changes the wording of a saying or its answer line („– Protože…“), update **all** of:

1. Hero rotator in `#uvod`: `<p class="myth">` with `myth-q` (saying) and `myth-a` (answer).
2. `#pry-N` in `#pry`: the `<h3>` (saying + `<em>` answer) and the short paragraph.
   The article panel takes its title from this `<h3>` automatically.
3. FAQ answers that link to it with the saying in the link text (search `href="#pry-N"`).
4. The redirect page's `<title>` and link text (e.g. `chyby.html`).

The article itself is only in `<template id="dr-N">`.

**Adding or removing a saying** is not a text change: the rotator, the article panel (it counts to 5,
„1 / 5“) and the redirects assume exactly five. Tell the colleague it needs the site maintainer.

### Password wall (`brana.js`)

Until launch, every page loads `<script src="brana.js"></script>` in its `<head>`, which hides the
page behind a simple password screen. The password is the `HESLO` value at the top of `brana.js`;
once entered, the browser remembers it. `index.html` also has `#brana` styles and opens a linked
article after the password is entered.

- It is **not real security**: the password and all texts are visible in the page source and in the
  public GitHub repository. Say so if a colleague asks whether something secret can go on the site.
- **Change the password:** edit `HESLO` in `brana.js`. Everyone has to enter the new one.
- **Remove the wall (launch):** only when explicitly asked. Delete `brana.js`, remove that `<script>`
  line from every HTML file, remove the `#brana` styles from `index.html`, and ask whether to also
  remove `<meta name="robots" content="noindex">`.

## Writing rules (Czech content)

- Czech typographic quotes: „takhle“ (not "takhle"). Answers to sayings start with an en dash: `– Protože…`
- Keep the existing tone: short sentences, calm, explaining, not salesy, addressing parents as „vy“.
- Gender-inclusive phrasing already used: „učitel či učitelka“, „počítal/a“. Keep it consistent.
- Some texts use `&nbsp;` (e.g. `o&nbsp;Hejného`) to stop a one-letter word ending a line. Keep them,
  and use `&nbsp;` after one-letter prepositions (k, s, v, z, o, u, a, i) in new headings.
- **Never invent facts, numbers, research results, quotes, names, dates or URLs.** If a text needs
  them, ask the colleague. Only edit wording you were asked to edit.
- Links marked `href="#"` are placeholders waiting for real URLs (brochure PDF, video, Poradna,
  podcast…). Leave them unless the colleague gives you the real address.
- Proofread Czech spelling and diacritics in what you write. If you see a typo elsewhere, point it out,
  don't silently fix it.

## Technical rules

- Plain HTML/CSS/vanilla JS only. No frameworks, build tools, npm packages, CDNs or external
  scripts/fonts/trackers. No new files except images the colleague asked for.
- Keep files UTF-8. Keep `lang="cs"` and `<meta name="robots" content="noindex">` (pre-launch;
  remove only when explicitly asked).
- Reuse existing CSS classes and the colour variables in `:root` (`--primary`, `--secondary`,
  `--ink`, `--muted`, `--tint-5` …) instead of new inline colours.
- New images go into `assets/foto/` (photos, prefer `.webp`, under ~300 KB) or `assets/ilustrace/`
  (SVG). Decorative images get `alt=""`, meaningful ones a short Czech `alt` text. Give `<img>`
  `width` and `height`.
- Links inside the page use `#id` (`#faq`, `#kontakt`). The page must keep working on phones:
  don't add fixed widths.
- Many texts are split into animated words by JavaScript (rotator, FAQ). Edit the plain text in the
  HTML as usual; don't add markup inside `myth-q` / `myth-a`.
- Edit with small, targeted replacements: search for a unique piece of the text rather than
  rewriting whole lines.

## Before you say "done", check

- The HTML you touched is well-formed (every tag you opened is closed, quotes balanced).
- Every link you added or changed points to a section that exists.
- If you changed something duplicated (menu, saying), it is changed everywhere (see above).
- Nothing else in the file changed (look at `git diff`).
- You looked at the change in the preview (below).

## Previewing

- **Claude app:** start the preview server named `web` from `.claude/launch.json`; it opens
  `http://localhost:8765/` in the built-in browser. Unlock the password wall there (it is a local
  copy), scroll to the change and look at it, also at phone width.
- **Other tools:** tell the colleague to open `index.html` from this folder in a web browser
  (double-click it), or refresh the tab if it is already open.
- The live site **https://rodice.h-mat.cz/** shows a change only a minute or two after it is
  saved to GitHub.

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
