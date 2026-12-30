# Bhagavad Gita — Read, Listen & Learn

A React clone of [bhagavadgita.io](https://bhagavadgita.io) — read all 18 chapters and 700 verses of the Bhagavad Gita with translations, commentary, quotes, and a Gita-themed chatbot, built on top of the [Bhagavad Gita API](https://rapidapi.com/bhagavad-gita-bhagavad-gita-default/api/bhagavad-gita3).

![Made with React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

## Preview

| Home | Chapters | Chapter reading |
| --- | --- | --- |
| Warm hero banner, verse of the day, chapter previews | Responsive chapter card grid with search | Sticky reading navbar with verse list, search & jump-to-verse |

> Run `npm run dev` and open `http://localhost:5173` to see it live.

## Features

- **Home page** — hero section, a real (daily-rotating) verse of the day, a newsletter signup form, and a preview of chapters
- **Chapters** (`/chapters`) — all 18 chapters with summaries and verse counts, laid out in a responsive card grid, with a working search box
- **Chapter detail** (`/chapter/:id`) — full verse list for a chapter, sortable, with a "Go to Verse" jump box
- **Verse detail** (`/chapter/:id/verse/:id`) — Sanskrit text, transliteration, translation, commentary, Previous/Next verse navigation, and a Play Audio button (browser text-to-speech)
- **Quotes** (`/Quotes`) — a carousel of correctly-cited Krishna quotes with clickable pagination and arrow-key navigation
- **GitaAI** (`/GitaAi`) — a working chatbot that replies with real, relevant Gita verses based on keywords in your message (anger, fear, purpose, karma, attachment, peace, the mind, love, hard times)
- **About** (`/AboutGita`) and **Donate** (`/Donate`) — static info pages
- **Dark mode** and **English/Hindi language toggle**, both shared across every page via React Context and persisted in `localStorage`

## Design

The UI is styled to match the real bhagavadgita.io: a warm off-white background, saffron/orange accents, a clean sticky white navbar, and soft-shadow rounded chapter cards. All page layout uses responsive CSS (max-width containers, CSS Grid, `clamp()`-based spacing) instead of fixed viewport-width or pixel-margin values, so nothing overlaps at different screen sizes — the chapter card grid in particular reflows from 3 columns down to 1 as the viewport narrows. Shared layout primitives live in `src/styles.css` (`.gita-container`, `.gita-hero`, `.chapter-grid`, `.chapter-card`, `.gita-navbar`, `.gita-chapter-nav`, etc.) so every page pulls from the same design system.

## Tech stack

- [React 19](https://react.dev/) + [React Router 7](https://reactrouter.com/)
- [Vite 7](https://vite.dev/) as the build tool/dev server
- [Bootstrap 5](https://getbootstrap.com/) (loaded via CDN) for grid/utility classes, layered with a custom design system in `src/styles.css`
- [Bhagavad Gita API](https://rapidapi.com/bhagavad-gita-bhagavad-gita-default/api/bhagavad-gita3) (RapidAPI) for chapter, verse, translation, and commentary data
- Browser [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API) for "Play Audio"
- No backend — everything runs client-side

## Getting started

```bash
git clone <this-repo>
cd myproject
npm install
```

Create a `.env` file in the project root (see `.env.example`) with your own RapidAPI key for the Bhagavad Gita API:

```
VITE_GITA_API_KEY=your_rapidapi_key_here
VITE_GITA_API_HOST=bhagavad-gita3.p.rapidapi.com
```

Then:

```bash
npm run dev      # start the dev server
npm run build    # production build to dist/
npm run preview  # preview the production build locally
npm run lint     # run ESLint
```

## Project structure

```
src/
  api.js                  # all Bhagavad Gita API calls (chapters, verses, translations, commentary)
  AppContext.jsx           # shared dark mode + language state (React Context)
  App.jsx                  # routes
  Layout.jsx                # picks Navbar vs ChapterNavbar, renders Outlet + Footer
  Navbar.jsx                 # main site navbar (home, chapters, quotes, about, AI, donate, search, dark mode, language)
  ChapterNavbar.jsx          # slimmer sticky navbar shown while reading a chapter/verse
  Footer.jsx                  # site footer
  styles.css                   # shared design system: containers, hero, chapter grid/cards, navbar
  index.css                     # base theme + dark mode overrides
  HomePage.jsx                   # "/"
  GitaChapters.jsx                # "/chapters"
  GitaChapterDetail.jsx            # "/chapter/:chapterId"
  GetVerseDetail.jsx                # "/chapter/:chapterId/verse/:verseId"
  ChapterCard.jsx                    # shared chapter card (used on home + chapters list)
  VerseCards.jsx                      # verse list item
  Quotes.jsx                           # "/Quotes"
  quotesData.js                         # curated quote text + citations
  GitaAi.jsx                             # "/GitaAi" chatbot UI
  gitaWisdom.js                           # keyword -> verse matching for the chatbot
  AboutGita.jsx / Donate.jsx               # static pages
public/
  images/                     # hero and content images used across pages
```

## Notes & limitations

- **GitaAI is not a real LLM.** It's a client-side keyword matcher that maps your message to a relevant, real Gita verse. Wiring in an actual language model would require a secret API key, which can't safely live in a public front-end bundle — that needs a small backend/proxy holding the key server-side.
- **The RapidAPI key in `.env` is a client-side secret.** Anyone can read it out of the built JS bundle. Don't reuse a key you care about; use a free-tier key and keep `.env` out of version control (it's already gitignored here).
- The newsletter signup and subscriber list are stored in `localStorage` only — there's no email backend behind them.

See `CHANGES.md` for a full list of bugs fixed and functionality/design changes made to the original scaffold.

