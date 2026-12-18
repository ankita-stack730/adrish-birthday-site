# Prompts for VS Code Copilot

## Read this first

**Everything you asked for is already built and in this folder.** The natkhat chapter, the
food menu, the three birthdays, his real journey (2003 → Class 10 → Class 12 → JEE → college →
Cognizant), and a soundtrack that switches by era (childhood → teen → us) in both the film and
the page.

So you do **not** need Copilot to rebuild any of it. What is left is the two things only you
can do: **your songs** and **your photos**. The prompts below handle exactly that, plus a
template for anything you add later.

---

## How to use Copilot in VS Code (two minutes)

1. Unzip the folder, then in VS Code: **File → Open Folder** → pick `adrish-birthday-site`.
2. Open Copilot Chat (`Ctrl+Alt+I`, or the chat icon in the sidebar).
3. At the bottom of the chat box, switch the mode from **Ask** to **Agent**. Agent is the one
   that can edit files. Ask only answers questions.
4. Paste one prompt below, press Enter, and let it work.
5. It will show you a diff for each file it changes. Read it, then **Keep** or **Undo**.
6. Reload `index.html` in your browser to see the result.

If Copilot starts rewriting `app.js` or `style.css` when you only wanted a text change, stop
it and undo — the last section of this file tells you how to keep it in its lane.

---

## PROMPT A — add your songs (do this one first)

> You are working in a birthday website: `index.html`, `assets/css/style.css`,
> `assets/js/app.js`, `assets/js/config.js`. Vanilla JS, no frameworks, no build step.
>
> The site has an era-based soundtrack. Open `assets/js/config.js` and look at
> `music.tracks`. There are five keys — `childhood`, `teen`, `us`, `food`, `finale` — and each
> has `file`, `builtin` and `volume`.
>
> I have put my own mp3 files in the `music/` folder. Set the `file` value for each track to
> the matching file name, keeping the `music/` prefix, exactly as the files are named on disk.
> Read the folder first so the names are right.
>
> Rules:
> - Change only the `music.tracks` object in `assets/js/config.js`. Do not touch any other
>   file, do not rename keys, do not remove `builtin` or `volume`.
> - Keep every `volume` between 0.3 and 0.6 — these are background songs under a voice-free
>   page, loud music ruins it.
> - If a file is missing, leave that entry as `file: null` so the built-in fallback still plays.
> - Do not add any new libraries, CDNs, or audio players.
>
> When you are done, list which track got which file, and which ones are still on the built-in
> fallback.

Then open the page, click "Open your gift", and listen. The music should change when the film
moves from his childhood to his teenage years to the two of you.

---

## PROMPT B — add your photos

> You are working in a birthday website. All photo paths live in `assets/js/config.js`.
>
> I have added photo files to the `photos/` folder. Read that folder and list the actual file
> names first.
>
> Then update these arrays in `config.js` so each `src` points at a real file:
> - `film` — the full-screen opening film, 8 to 12 entries, childhood to now, each with
>   `era` ("childhood", "teen" or "us"), `year` and `caption`.
> - `journey` — his life timeline, one entry per milestone, each with `era`.
> - `us.photos` — photos of the two of us, `src` and `caption`.
> - `birthdays.items` — one photo per birthday year (2023, 2024, 2025, 2026).
>
> Rules:
> - Only edit `assets/js/config.js`. Do not change `app.js`, `style.css` or `index.html`.
> - Keep the existing object shape and key names exactly. Keep the `photos/` prefix.
> - Match the file extension exactly as it is on disk (`.jpg` vs `.jpeg` vs `.png`).
> - Do not invent captions for photos I have not described — if you are unsure what a photo
>   shows, leave the existing caption alone.
> - Photos are cropped with `object-fit: cover`, so any size works, but do not resize or move
>   the files.
>
> Finish by printing a table: array, file name, whether the file was found.

---

## PROMPT C — change any text

> In `assets/js/config.js`, change the text at `[the key path, e.g. bicker.pairs.0.mean]` to:
> `[your new text]`.
>
> Only change that one string. Do not reformat the file, do not touch other keys, do not
> change any other file.

That is genuinely the whole job — every word on the site is in that one file. `bicker.pairs`,
`food.items`, `birthdays.items`, `letter.paragraphs`, `balloons.reasons` and
`constellation.moments` are all just lists you can add to or edit by hand.

---

## PROMPT D — template for a new section later

> You are working in a birthday website: `index.html`, `assets/css/style.css`,
> `assets/js/app.js`, `assets/js/config.js`. Vanilla JS only — no frameworks, no build step,
> no npm.
>
> Add a new section called `[NAME]`, placed between `#bdays` and `#constellation`.
>
> Follow the existing patterns exactly:
> - Copy the markup shape of an existing chapter (`<section class="chapter X theme-Y" id="...">`
>   with a `<header class="chapter__head">` holding `.kicker`, `.chapter__title`,
>   `.chapter__sub`).
> - Add its content as a new array in `config.js`, and render it in `app.js` with a
>   `build[Name]()` function called from `boot()`.
> - Use the existing `makePhoto()` helper for images so the placeholder fallback keeps working.
> - Add a `data-track="us"` attribute to the section so the soundtrack keeps working.
> - Use the existing CSS variables (`--accent`, `--fg`, `--muted`, `--pad`) and the `.reveal`
>   class for scroll-in animation.
> - Add new CSS in `assets/css/style.css`, in a numbered section before "17. reveal system".
>
> Do not rename existing classes or IDs. Do not restructure or reformat other sections. Do not
> add dependencies. It must work at 390px wide (single column) and at 1440px.

---

## Song suggestions by era

These are picks that fit each chapter emotionally. **Use files you own or buy** — the site
just needs an mp3, and Bollywood tracks are licensed, so I can't ship them for you.

| Era | Feeling | Suggestions |
|---|---|---|
| `childhood` | Sweet, silly, birthday | Any instrumental Happy Birthday, or something soft and old-film — *Chanda Hai Tu*, *Lakdi Ki Kathi* |
| `teen` | Grind, ambition, getting knocked down and getting up | *Zinda* (Bhaag Milkha Bhaag), *Ilahi* (Yeh Jawaani Hai Deewani), *Phir Se Ud Chala* (Rockstar) |
| `us` | The two of you — friends first, love after | *Tera Yaar Hoon Main* (Sonu Ke Titu Ki Sweety — literally your relationship), *Raabta*, *Tum Se Hi* |
| `food` | Warm, cosy, kitchen at midnight | Something light and acoustic — *Khaabon Ke Parinday*, or a soft instrumental |
| `finale` | Big, celebratory | The Happy Birthday tune again, or *Kesariya* for the last scroll |

Pick the ones that are **yours**. A song you both associate with a specific auto ride will
beat any list I could write.

---

## Keeping Copilot in its lane

Paste this at the end of any prompt if it starts wandering:

> Constraints: change only the files needed for this task. Do not refactor, rename, reformat,
> or "improve" anything I did not ask about. Do not add dependencies, CDNs or build tools.
> Do not modify `assets/js/app.js` unless the task needs new behaviour. If something looks
> wrong but is outside the task, tell me about it instead of fixing it.

And if a change breaks the page: `Ctrl+Z` in VS Code, or restore from the zip you downloaded.
