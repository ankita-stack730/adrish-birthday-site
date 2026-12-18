# Happy Birthday, Adrish ♡

A one-page, cinematic birthday website. Scroll-story, a full-screen photo film, a
childhood-to-now timeline, a chapter about how much you two argue, your food menu, the three
birthdays you have spent together, a letter, a sealed letter that only opens on 19 December
2026, a cake with 23 candles, and balloons with reasons inside.

The soundtrack changes with the story: the Happy Birthday tune for his childhood, a
growing-up song for his teenage years, and a romantic song for the part where you arrive.

No backend. No build step. No npm. No accounts. It is plain HTML + CSS + JavaScript and it
runs from a folder on any laptop, phone or free web host.

---

## 1. See it right now

Double-click **`index.html`**. That's it.

Sound starts only after you click **“Open your gift”** — browsers block audio before a tap,
and it also makes the reveal feel deliberate.

> If the fonts look plain when you open it straight from the folder, that is your browser
> being strict about local files. Everything else still works. Upload it (section 4) and the
> fonts load perfectly.

---

## 2. Put your photos in

Drop image files into the **`photos/`** folder, then open **`assets/js/config.js`** and change
the file names to match. Every entry looks like this:

```js
{ src: "photos/child-01.jpg", year: "2003", caption: "And so it began." },
```

- `src` — the file path. Keep the `photos/` prefix.
- `year` — shown in gold on the film frame and on the timeline dot.
- `caption` — the italic line under the photo in the film.

**If a photo is missing, nothing breaks.** You get a soft placeholder card instead, so you
can build it up one photo at a time. That is also why the site looks complete right now
with no photos in it.

### Which photos to add — 24 files

Put them in `photos/` with these exact names. Six groups, in the order of his life:

| Group | Files | What to pick |
|---|---|---|
| Childhood | `child-01` to `child-03` | 0–4, 5–8, 9–11 years |
| Teenage / school | `teen-01` to `teen-04` | 2013 to 2019 |
| Exams, before college | `exam-01` to `exam-03` | Class 10, Class 12, JEE years |
| College, before you | `preme-01` to `preme-03` | first college photo, first year, the last one before you |
| After you | `him-01` to `him-05` | 2023, 2024, 2025, 2025, 2026 |
| The two of you | `us-01` to `us-06` | earliest to most recent |

18 photos of him, 6 of you both — he is the story, you are the ending.

**Best sizes:** any photo works, but landscape 1600×1200 and portrait 1200×1600 look sharpest.
Phone photos are fine — the site crops them with `object-fit: cover`.

**Tip:** rename your files to `child-01.jpg`, `us-01.jpg` etc. before adding them. Spaces in
file names break links on some hosts.

---

## 2b. "My photos are not showing"

Open **`check-photos.html`** in the same folder. It looks inside `photos/` for all 24
files and shows a green or red row for each one, plus the exact name it wanted. If your
browser supports it, the **Compare with my photos folder** button will even tell you which
of your files needs renaming.

The five usual causes, in order of likelihood:

1. A space instead of a dash — `teen 01.jpg` is not `teen-01.jpg` (`.jpeg` and `.png` are both fine)
2. Capital letters — `Teen-01.jpg` is not `teen-01.jpg`
3. The files sit in `photos/photos/` or `photos/childhood/` instead of directly in `photos/`
4. A double extension — `teen-01.jpg.jpg` (Windows hides extensions by default)
5. You are opening an older copy of `index.html` that is not next to the `photos` folder

After fixing names, press **Ctrl + F5** in the browser (hard refresh) so it stops using the
cached version.

## 3. Change the words

Everything you might want to edit is in **`assets/js/config.js`**, in one file, with comments.
You never need to touch the HTML or the CSS.

The parts worth personalising:

| In `config.js` | What it does |
|---|---|
| `him.petName` | What you actually call him — used in the finale and the letter |
| `options.togetherSince` | The “days with me” counter in the hero. Set the real date. |
| `letter.paragraphs` | Your letter. Add, remove or rewrite any paragraph. |
| `future.paragraphs` | The letter that opens on his birthday |
| `balloons.reasons` | The 12 reasons inside the balloons |
| `constellation.moments` | The six memories in the night sky |
| `journey` | His life story, one card per year |
| `finale.rotation` | The lines that fade in and out at the very end |

The default letter is written to read properly even if you change nothing — but the four
places that will make it *his* are: how you met, your first “I love you”, your funniest
memory, and your best date. Those live in `constellation.moments` and `letter.paragraphs`.

**One thing to check:** the years in `journey` (Class 10 in 2020, Class 12 and JEE in 2022) are
my best guess from his age. If he wrote them in a different year, change the `year` and delete
the «check» note at the end of those two paragraphs.

---

## 4. Put it online (free, 10 minutes)

### Option A — Netlify Drop (fastest, no account needed to start)
1. Go to **app.netlify.com/drop**
2. Drag the whole folder onto the page
3. You get a link like `adrish-23.netlify.app` — send it to him
4. In Site settings you can rename it to something like `adrish-23.netlify.app`

### Option B — GitHub Pages (free forever, and he can see the code)
1. Create a new repository, e.g. `happy-birthday-adrish`
2. Upload all the files (keep the folder structure: `index.html`, `assets/`, `photos/`)
3. Settings → Pages → Source: `Deploy from a branch` → Branch: `main` → `/ (root)` → Save
4. In about a minute: `https://<your-username>.github.io/happy-birthday-adrish/`

### Option C — send it as a file
Zip the folder and send it. He opens `index.html`. Works with no internet at all.

**Before you send the link**, open it on your own phone once. Check the music plays and the
photos look right.

---

## 5. The music (it changes with the story)

The site has **five soundtrack cues**, one per era:

| Cue | Plays during |
|---|---|
| `childhood` | the gate, the hero, and his early years in the film and timeline |
| `teen` | his school years, Class 10, Class 12, the JEE years |
| `us` | the moment you arrive — and every chapter after it |
| `food` | the menu chapter |
| `finale` | the cake, the balloons, the ending |

**Out of the box** there are no mp3s, so each cue falls back to a built-in sound: the Happy
Birthday melody is *generated live in the browser* (no file, never runs out, no copyright
question) and the other cues use a soft dreamy pad. Nothing is ever silent.

**To use your own songs:**

1. Put your mp3 files in the `music/` folder.
2. Open `assets/js/config.js`, find `music.tracks`, and set the file for each cue:

```js
music: {
  tracks: {
    childhood: { file: "music/happy-birthday.mp3", builtin: "birthday", volume: 0.55 },
    teen:      { file: "music/zinda.mp3",          builtin: "ambient",  volume: 0.45 },
    us:        { file: "music/tera-yaar.mp3",      builtin: "ambient",  volume: 0.50 },
    food:      { file: null,                       builtin: "ambient",  volume: 0.42 },
    finale:    { file: "music/kesariya.mp3",       builtin: "birthday", volume: 0.55 },
  },
  fadeMs: 1400,
}
```

Leave `file: null` for any cue you have not got a song for — it keeps the built-in fallback.
`fadeMs` is how long the crossfade takes between songs.

**Use songs you own or buy.** Bollywood tracks are licensed; the site just needs an mp3, but
it is not something I can include for you. There are suggested picks by era in
`PROMPT-FOR-COPILOT.md`.

The sound button (bottom right) mutes everything.

## 6. The sealed letter

`future.unlockAt` is set to `2026-12-19T00:00:00+05:30`. Before that moment the seal shows a
live countdown and **will not open**. On the day, a single tap opens it — or he can press and
hold the wax seal for 2.6 seconds, which is the intended little ritual.

**To test it yourself before the 19th:** temporarily change `unlockAt` to a past date, check
it, then set it back.

---

## 7. The colours, and why each page looks the way it does

The whole site uses **midnight blue + blush pink + antique gold**. Blue carries his life
before you (cool, wide, a little lonely); pink carries the part where you arrive; gold is the
thread running through both, and it is what ties the two halves together so it never looks
like two different websites.

| Chapter | Background | Why |
|---|---|---|
| The gate | Deep indigo → near black, with a rose glow | Night before a wish. Quiet, then a surprise. |
| Hero | Midnight blue + gold, pink gradient name | The “big screen” moment. |
| His journey | Warm ivory + apricot | Old photographs, nostalgia, daylight. |
| And then, 2023 | Dusk rose + plum | Warmth arriving. The emotional turn. |
| We fight like siblings | Cream + apricot | Daylight, playground, siblings squabbling |
| Our menu | Dark plum, warm lamp light | A restaurant at night, a table for two |
| The birthdays I got | Dusk rose, 2023 slightly greyed out | Warm, with the one you missed muted |
| Constellation | Deep indigo + lilac glow | Night sky, stars, memory. |
| The letter | Ivory paper + wax seal | Something you hold in your hands. |
| Sealed future | Dark plum + gold foil | A letter you are not allowed to open yet. |
| Cake | Midnight + candlelight | The only light is the flames. |
| Balloons | Cream again | Daytime joy, back to childhood. |
| Finale | Night sky + confetti | Full circle, gold and pink together. |

**To recolour anything:** open `assets/css/style.css`, find the `:root` block at the top, and
change the colour values there. Each chapter's palette is one line further down, in the
`5. themes` section.

---

## 8. The chapters, in order

1. The gate → 2. The film → 3. Hero → 4. His journey → 5. And then, 2023 → 6. **We fight like
siblings** → 7. **Our menu** → 8. **The birthdays I got** → 9. Constellation → 10. The letter
→ 11. The sealed future → 12. The cake → 13. Balloons → 14. Finale

The three in bold are the new ones: the natkhat chapter (tap a row to see what the argument is
really about, and drag the rope knot), the food menu, and the three birthdays — including the
2023 one you could not celebrate.

## 9. What is in the folder

```
index.html                  the page
assets/css/style.css        all styling (colours at the top)
assets/css/fonts.css        the fonts, self-hosted (works offline)
assets/fonts/               font files
assets/js/config.js         ← THE ONLY FILE YOU NEED TO EDIT
assets/js/app.js            all the behaviour
check-photos.html           tells you which photos are found and which are not
PROMPT-FOR-COPILOT.md       prompts for editing this in VS Code with Copilot
photos/                     your photos go here
music/                      optional: your own songs
```

---

## 10. If something looks wrong

| Problem | Fix |
|---|---|
| No sound | Click “Open your gift” first. On iPhone, check the silent switch on the side. |
| Photos not showing | Run `check-photos.html`. `.jpg`, `.jpeg` and `.png` all work — the site tries each automatically. |
| A photo shows a placeholder | The path is wrong or the file is not in `photos/`. |
| Everything is huge on a laptop | It is responsive; use a normal browser window, not a phone-sized one. |
| Fonts look like Times New Roman | You opened it as a local file on a strict browser, or the `assets/fonts/` folder did not upload. |
| The film starts too early | In `app.js`, search for `startFilm(true)` and raise the `1700` above it. |
| I want no auto-film | Change `startFilm(true)` to `startFilm(false)`. |

---

## 11. If you want to extend it with another AI

You do not need to — but if you want to add a section later, this is the prompt that will keep
someone else's hands off the parts that work:

> This is a single-page birthday site: `index.html`, `assets/css/style.css`,
> `assets/js/app.js`, with all copy and photo paths in `assets/js/config.js`.
> Vanilla JS only, no frameworks, no build step. Keep the existing visual system
> (Playfair Display for display type, Manrope for body, Caveat for handwriting; the
> per-chapter `theme-*` colour classes; the `.reveal` IntersectionObserver pattern).
> Add [YOUR FEATURE] as a new section between the balloons and the finale, populated from
> a new array in `config.js`. Do not rename existing classes or restructure other sections.
> Match the mobile behaviour (single column under 820px) and respect
> `prefers-reduced-motion`.

---

Happy birthday to him. Go make him cry a little.
