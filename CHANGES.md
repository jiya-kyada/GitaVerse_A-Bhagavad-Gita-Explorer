# What changed

## Setup
```bash
npm install
npm run dev      # local dev server
npm run build    # production build
```
Your RapidAPI key lives in `.env` (already filled in, gitignored now — it
wasn't before, so if this project was ever pushed to a public repo, rotate
the key on RapidAPI as a precaution). `.env.example` shows the expected
variable names.

## Latest pass — feature parity with bhagavadgita.io + full language/dark-mode fixes

- **Language toggle now actually changes chapter content, not just verse
  translations.** `api.js` gained `pickChapterTitle()` / `pickChapterSummary()`
  helpers that try every field shape the API might return a Hindi chapter
  name/summary under, with a safe English fallback. `HomePage`,
  `GitaChapters`, and `GitaChapterDetail` now all read chapter titles/
  summaries through these helpers instead of hardcoding the English field
  names, so switching EN/HI updates chapter cards and the chapter detail
  header everywhere, not just verse text.
- **Chapter verse search now respects the selected language** — it used to
  always search `translations[0]` (whichever translation happened to be
  first in the API response) regardless of the language toggle; it now
  searches the translation actually being displayed.
- **Verse of the Day** now re-fetches in the selected language when you
  toggle EN/HI instead of staying English-only.
- **Dark mode no longer suppresses navbar/menu text.** Several Bootstrap
  utility classes (`.text-muted`, `.text-secondary`, `.btn-outline-*`,
  `.dropdown-item`, the navbar hamburger icon, input placeholders, `<hr>`)
  aren't theme-aware by default, so they kept their light-mode colors in
  dark mode — this is what made the Chapters mega-menu, language dropdown,
  search placeholder, and outline buttons look washed out or unreadable.
  All of these now have proper dark-mode rules in `index.css`.
- **Chapter-reading navbar's language dropdown** used to hardcode a white
  background and rely on inherited (light) text color, so in dark mode it
  showed light gray text on a white box. Refactored to use real CSS classes
  (`.gita-lang-menu`) with matching light/dark styling instead of inline
  colors.
- **New homepage sections** matching the real site: a "Popular Verses"
  horizontal scroller (curated, links to the real API-backed verse pages)
  and a "Frequently Asked Questions" accordion, plus a two-CTA hero
  ("Read Now" / "Learn More") like the live site.
- **Footer rebuilt** into the real site's three-column layout (Quick Links /
  Resources / Legal & Contact) with brand + social row and app-store badge
  links, all dark-mode aware.
- **Donate page's** white donation card now switches to a dark panel in
  dark mode instead of staying a bright white box.

## Bugs fixed
- **`.env` was never actually used.** It used the Create-React-App prefix
  (`REACT_APP_...`); Vite requires `VITE_...`. Every page hardcoded its own
  copy of the API key instead. Now there's one `src/api.js` that reads the
  key from `.env`.
- **Quotes page**: the quote text and citation were swapped, and the "quote"
  field was literally placeholder text (`"QUOTE 1"`, `"QUOTE 2"`...).
  Replaced with real, correctly-cited quotes.
- **`GetVerseDetail` commentary**: picked `commentaries[15]` unconditionally,
  which only worked by luck on verses with 16+ commentaries. Now picks the
  best available commentary in the selected language, with a graceful
  "no commentary available" fallback.
- **Footer**: "App" linked to `/HomePage` (a route that doesn't exist —
  the real route is `/`). "Contact Us" linked to `#` (dead). Both fixed.
- **Navbar "Gita AI"** linked off-site to the real bhagavadgita.io instead
  of this project's own `/GitaAi` page.
- **Dark mode toggle** flipped a `dark-theme` class that had no matching CSS
  anywhere (the actual stylesheet, `index.css`, wasn't even imported —
  it was unused leftover Vite template boilerplate). Now there's a shared
  `AppContext` + real dark-theme CSS wired in on both navbars.
- Removed `footer2.jsx`, a dead/broken scratch file that wasn't valid JS and
  wasn't imported anywhere.

## Functionality added (previously static-only)
- **GitaAi (`/GitaAi`)**: was a non-functional mock UI with no state. Now a
  real working chat — type a message, it responds with an actual Gita verse
  matched to your topic (anger, fear, purpose, karma, attachment, peace,
  the mind, love, hard times). This runs entirely client-side; it is **not**
  wired to a real LLM, because doing that would require embedding a secret
  API key inside the public browser bundle, which is not secure. If you want
  a real LLM-backed version later, that needs a small backend/proxy to hold
  the key server-side.
- **Verse of the day** on the homepage now actually fetches a real verse
  from the API (rotates daily) instead of showing the same hardcoded text
  forever.
- **Newsletter form** on the homepage now validates input and gives
  feedback (there's no email backend, so it's stored locally and
  acknowledged, rather than doing nothing).
- **"Go to Verse"** box on a chapter page now actually jumps to that verse
  (previously it silently filtered the verse list instead).
- **Previous / Next verse** navigation added to the verse detail page.
- **Play Audio** button added to the verse detail page (uses the browser's
  built-in text-to-speech).
- **Search** in both navbars now works — it navigates to `/chapters?search=`
  and filters chapters by name/summary.
- **Language switch (English/Hindi)** now actually changes which
  translation is shown, via shared `AppContext`, instead of only logging to
  the console.
- **Dark mode** now actually applies a dark theme across the site and stays
  in sync between the two different navbars (home/chapters navbar vs.
  chapter-reading navbar).
- Chapter cards are now a single shared `ChapterCard` component so the
  homepage preview and the full `/chapters` list look identical, and
  `/chapters` also gained its own working search box.

## Visual refresh (design pass to match the real site)
- **Fixed overlapping chapter cards.** `ChapterCard` combined a Bootstrap
  `col-5` grid class with a hardcoded `width: 36vw` on the card itself —
  the two sizing systems fought each other and caused cards to overlap
  instead of wrapping. Cards now sit in a real responsive CSS Grid
  (`.chapter-grid` in `src/styles.css`) that reflows from 3 columns down
  to 1 as the screen narrows, with equal card heights and clamped/
  truncated description text.
- **Rebuilt the navbar** to match bhagavadgita.io's clean, sticky white
  top bar: a logo mark, underline-on-hover nav links, a pill-shaped
  search box, and a proper mobile hamburger — instead of default
  unstyled Bootstrap nav markup crammed with fixed `mx-5`/`px-5` margins.
- **Removed fixed `vw`/`px` layout hacks** on the Home, About, Donate,
  Quotes and GitaAI pages (things like `marginLeft: 125`, `width: '85vw'`,
  and `vh`-based negative margins) that only lined up correctly at one
  exact window size and overlapped or clipped content at others. These
  are replaced with `max-width` containers, `clamp()`-based spacing, and
  flexbox/grid so every page is responsive.
- **New shared design system** in `src/styles.css`: CSS variables for the
  site's saffron/orange + warm off-white palette, and reusable classes
  (`.gita-container`, `.gita-hero`, `.gita-panel`, `.chapter-grid`,
  `.chapter-card`, `.gita-navbar`, `.gita-chapter-nav`) so every page
  pulls from one consistent look instead of one-off inline styles.
- Footer social icons no longer use a fixed `marginLeft: 650px` (which
  pushed them off-screen/overlapping on anything narrower than a large
  desktop) — they're centered with flexbox now.
