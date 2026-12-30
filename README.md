# GitaVerse: An Interactive ReactJS Platform for Reading the Bhagavad Gita Using REST API

A responsive React web app inspired by [bhagavadgita.com](https://bhagavadgita.com/), built to read all **18 chapters and 700 verses** of the Bhagavad Gita in **English and Hindi** with Sanskrit text, transliteration, commentaries, voice narration, quotes, an interactive **GitaGPT** companion, and fully internal React pages for every link.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

---

## Features

- **Home Page (`/`)**
  - Full-bleed hero banner with gradient fade into the active theme background, **Read now →** and **Learn more** CTAs, and smooth scroll cue.
  - **Shloka of the Day** floating card fetched live from the API (rotates daily and updates with the EN/HI toggle), with **Explore Daily Verse →**.
  - **Chapters** 2-column desktop preview grid with summaries and verse counts.
  - **Popular Verses** responsive, scrollbar-free grid featuring verse references and theme pill badges (*Karma Yog*, *Avatar Vani*, *Moksha*, etc.).
  - **Shloka of the Day Newsletter** 2-column split card with icon-prefixed inputs, validation, `localStorage` persistence, Krishna artwork, and a frosted **BG 6.35** quote overlay.
  - **Frequently Asked Questions** accordion with spaced rounded cards and animated terracotta `+` icons.

- **Chapters & Verse Reading**
  - **All 18 Chapters (`/chapters`)** — full responsive grid with live search.
  - **Chapter Detail (`/chapter/:chapterId`)** — chapter header, summary, verse count, **Go to Verse #** jump form, verse text search (respects EN/HI), Asc/Desc sort, and progressive verse loading.
  - **Verse Detail (`/chapter/:chapterId/verse/:verseId`)** — Sanskrit shloka, transliteration, translation, commentary, Previous/Next verse navigation, and **Play Audio** with proper **Hindi (`hi-IN`) & English** voice selection, sentence chunking, Devanagari fallback detection, and missing-voice notice.

- **GitaGPT AI Companion (`/GitaAi`)**
  - Full-viewport 2-column chat workspace matching the serene GitaGPT layout (collapsible/hidden sidebar on small screens, sticky bottom composer that never jumps after sending, **`← Home`** header button, and **`+ New Chat`**).
  - **Persistent Recent Chats** stored in `localStorage` — click any saved conversation to restore the full message thread, or hover to delete individual chats.
  - **30+ English & Hindi Topics** (karma, dharma, anger, fear, anxiety, stress, grief, failure/exams, relationships, ego, jealousy, forgiveness, discipline, moksha, greetings, etc.) with word-boundary scoring and clickable verse citations.
  - **Live Chapter & Verse Lookup** — ask for references like `2.47`, `BG 18:66`, or `chapter 6` to fetch real translations/summaries via the API (with automatic fallback to the local wisdom engine if offline).
  - **Bilingual Prompt Chips** (*"What is karma yoga?"*, *"How to find inner peace?"*, *"कर्म योग क्या है?"*, *"मन की शांति कैसे पाएं?"*).

- **Additional Internal Pages (Zero External Navigation)**
  - **Quotes (`/Quotes`)** — Lord Krishna quote carousel with dots, buttons, and keyboard arrow navigation.
  - **About Gita (`/AboutGita`)** — overview and context of the Bhagavad Gita.
  - **Donate (`/Donate`)** — mission summary and UPI QR donation card.
  - **Mobile App (`/app`)** — web-app feature showcase and Add to Home Screen guide.
  - **Acknowledgements (`/acknowledgements`)** — credits to classical commentators, scholars, and open-source tools.
  - **API Docs (`/api`)** — interactive endpoint reference with live **Try Endpoint** buttons powered by `src/api.js`.
  - **Privacy (`/privacy`)** & **Terms (`/terms`)** — clear policies matching the client-side architecture.
  - **Contact Us (`/contact`)** — validated message form saved locally to `localStorage`.

- **Prakash (Light) & Nisha (Dark) Themes + EN/HI Toggle**
  - Shared via React Context ([`src/AppContext.jsx`](src/AppContext.jsx)) and persisted in `localStorage`.
  - **Prakash (Light):** warm ivory canvas (`#FAF8F3`), white cards (`#FFFFFF`), warm charcoal text (`#3D3929`), terracotta accent (`#C86442`).
  - **Nisha (Dark):** warm charcoal canvas & cards (`#262624`), hairline borders (`#3E3E39`), warm stone text (`#C2BFB5`), coral-terracotta accent (`#D86F4D`).
  - Typography powered by **Crimson Pro** (serif headings, verses, summaries, FAQ) and **Inter** (UI, navigation, buttons, inputs, chips).

---

## Tech Stack

- **Frontend:** [React 19](https://react.dev/), [React Router 7](https://reactrouter.com/)
- **Build Tool:** [Vite 7](https://vite.dev/)
- **Styling:** Custom CSS design system (`src/index.css` & `src/styles.css`) + [Bootstrap 5](https://getbootstrap.com/) (CDN)
- **Fonts:** Google Fonts (`Crimson Pro`, `Inter`)
- **Data API:** [Bhagavad Gita API](https://rapidapi.com/bhagavad-gita-bhagavad-gita-default/api/bhagavad-gita3) via RapidAPI
- **Audio:** Browser [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API) (`window.speechSynthesis`)
- **Persistence:** Browser `localStorage` (no backend server required)

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy `.env.example` to `.env` and add your RapidAPI key for the Bhagavad Gita API:

```env
VITE_GITA_API_KEY=your_rapidapi_key_here
VITE_GITA_API_HOST=bhagavad-gita3.p.rapidapi.com
```

> **Security tip:** Keep `.env` out of version control (it is listed in `.gitignore`). If a key was ever committed publicly, rotate it on RapidAPI immediately.

### 4. Run locally

```bash
npm run dev      # Start local Vite dev server (http://localhost:5173)
npm run build    # Create production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint checks
```

---

## Routes

| Route | Component | Description |
| --- | --- | --- |
| `/` | `HomePage.jsx` | Hero, Shloka of the Day, Chapters preview, Popular Verses, Newsletter, FAQ |
| `/chapters` | `GitaChapters.jsx` | All 18 chapters with search |
| `/chapter/:chapterId` | `GitaChapterDetail.jsx` | Chapter summary, Go to Verse #, search, sort, verse list |
| `/chapter/:chapterId/verse/:verseId` | `GetVerseDetail.jsx` | Sanskrit, transliteration, translation, commentary, audio, prev/next |
| `/GitaAi` | `GitaAi.jsx` | GitaGPT chat workspace with Recent Chats & live verse lookup |
| `/Quotes` | `Quotes.jsx` | Interactive Lord Krishna quotes carousel |
| `/AboutGita` | `AboutGita.jsx` | Background and overview of the Gita |
| `/Donate` | `Donate.jsx` | Donation info and UPI QR card |
| `/app` | `MobileApp.jsx` | Web app features and Add to Home Screen guide |
| `/acknowledgements` | `Acknowledgements.jsx` | Scholar, commentary, and open-source credits |
| `/api` | `ApiDocs.jsx` | Interactive API documentation |
| `/privacy` | `Privacy.jsx` | Privacy policy |
| `/terms` | `Terms.jsx` | Terms of service |
| `/contact` | `Contact.jsx` | Contact form and quick internal links |

---

## Project Structure

```text
myproject/
├── public/
│   └── images/                 # Hero, Krishna artwork, quotes banner & QR assets
├── src/
│   ├── api.js                  # RapidAPI client & language-safe selection helpers
│   ├── App.jsx                 # Route definitions
│   ├── AppContext.jsx          # Shared EN/HI language & Prakash/Nisha theme state
│   ├── Layout.jsx              # Scroll-to-top, Navbar/ChapterNavbar, full-height chat shell & Footer
│   ├── Navbar.jsx              # Sticky frosted site navbar with search, theme & EN/HI switcher
│   ├── ChapterNavbar.jsx       # Sticky chapter/verse reading navbar
│   ├── Footer.jsx              # Internal-only 4-column footer
│   ├── index.css               # Design tokens (Prakash light / Nisha dark) & Bootstrap overrides
│   ├── styles.css              # Shared layout, components & responsive rules
│   ├── HomePage.jsx            # Home page
│   ├── ChapterCard.jsx         # Shared chapter preview card
│   ├── VerseCards.jsx          # Verse list item card
│   ├── popularVerses.js        # Curated Popular Verses data
│   ├── FAQSection.jsx          # Accordion FAQ section
│   ├── GitaChapters.jsx        # All 18 chapters view
│   ├── GitaChapterDetail.jsx   # Chapter detail & verse explorer
│   ├── GetVerseDetail.jsx      # Verse detail & Hindi/English TTS narration
│   ├── GitaAi.jsx              # GitaGPT chat interface with persistent Recent Chats
│   ├── gitaWisdom.js           # Bilingual topic engine & chapter/verse reference parser
│   ├── Quotes.jsx              # Quotes carousel
│   ├── quotesData.js           # Curated quotes & citations
│   ├── AboutGita.jsx           # About page
│   ├── Donate.jsx              # Donate page
│   ├── MobileApp.jsx           # App overview page
│   ├── Acknowledgements.jsx    # Acknowledgements page
│   ├── ApiDocs.jsx             # Interactive API explorer
│   ├── Privacy.jsx             # Privacy policy page
│   ├── Terms.jsx               # Terms of service page
│   ├── Contact.jsx             # Contact form page
│   └── main.jsx                # React entry point
├── .env.example                # Environment variable template
├── index.html                  # Google Fonts & Bootstrap CDN setup
├── package.json                # Dependencies & scripts
└── vite.config.js              # Vite configuration
```

---

## Local Storage Keys

| Key | Purpose |
| --- | --- |
| `gita-language` | Selected language (`"english"` or `"hindi"`) |
| `gita-theme` | Selected theme (`"light"` or `"dark"`) |
| `gita-ai-recent-chats` | Saved GitaGPT conversation threads (up to 20) |
| `gita-subscribers` | Local newsletter sign-up entries |
| `gita-contact-messages` | Local contact form submissions |

---

## Notes & Limitations

- **Client-side only:** Newsletter sign-ups, contact form submissions, and GitaGPT recent chats are stored in browser `localStorage` — there is no backend database or email server.
- **GitaGPT engine:** Combines live RapidAPI lookups (for chapter/verse references) with a curated bilingual topic engine rather than calling a paid LLM from the browser, avoiding exposed secret keys.
- **RapidAPI key exposure:** Because Vite bundles `VITE_*` variables into client code, use a free-tier/restricted key for public deployments.
- **Hindi Audio:** Uses the browser's Web Speech API (`hi-IN`). Actual voice playback quality and availability depend on whether your browser/OS provides a Hindi TTS voice (e.g. Chrome/Edge online Hindi voices or the Windows Hindi speech pack).

---

## License

This project is intended for educational and personal study purposes. You can license your repository under the [MIT License](LICENSE).
