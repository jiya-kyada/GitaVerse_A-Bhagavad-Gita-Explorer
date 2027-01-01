# GitaVerse – Bhagavad Gita Web Application

A responsive React web application inspired by [bhagavadgita.com](https://bhagavadgita.com/), featuring all **18 chapters and 700 verses** of the Bhagavad Gita in English and Hindi, with Sanskrit text, translations, commentaries, audio narration, and an interactive AI-inspired companion, **GitaGPT**.

## ✨ Features

- **Home Page:** Hero section, Shloka of the Day, chapter previews, popular verses, newsletter subscription, and FAQs.
- **Chapter Explorer:** Browse all 18 chapters with search, summaries, and verse counts.
- **Verse Reading:** Sanskrit shlokas, transliteration, English/Hindi translations, commentaries, audio narration, and previous/next navigation.
- **GitaGPT:** Bilingual AI-inspired chat companion with 30+ topics, verse lookup, clickable references, and saved conversations.
- **Additional Pages:** Krishna Quotes, About Gita, Donate, Mobile App, Acknowledgements, API Documentation, Privacy, Terms, and Contact.
- **Themes & Language:** Prakash (Light) and Nisha (Dark) themes with English/Hindi switching.
- **Responsive Design:** Optimized layouts for desktop, tablet, and mobile devices.

## 🛠️ Tech Stack

- **Frontend:** React 19, JavaScript
- **Routing:** React Router 7
- **Build Tool:** Vite 7
- **Styling:** Custom CSS, Bootstrap 5
- **API:** Bhagavad Gita API via RapidAPI
- **Audio:** Browser Web Speech API
- **Storage:** Browser LocalStorage
- **Fonts:** Crimson Pro, Inter

## 🚀 Getting Started

**1. Clone the repository**

```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure environment variables**

Create a `.env` file using `.env.example`:

```env
VITE_GITA_API_KEY=your_rapidapi_key
VITE_GITA_API_HOST=bhagavad-gita3.p.rapidapi.com
```

**4. Run the application**

```bash
npm run dev
```

Other commands:

```bash
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 📍 Application Routes

| Route | Description |
|---|---|
| `/` | Home Page |
| `/chapters` | All 18 Chapters |
| `/chapter/:chapterId` | Chapter Details |
| `/chapter/:chapterId/verse/:verseId` | Verse Details |
| `/GitaAi` | GitaGPT Chat |
| `/Quotes` | Krishna Quotes |
| `/AboutGita` | About Bhagavad Gita |
| `/Donate` | Donation Page |
| `/app` | Mobile App Guide |
| `/acknowledgements` | Credits |
| `/api` | API Documentation |
| `/privacy` | Privacy Policy |
| `/terms` | Terms of Service |
| `/contact` | Contact Us |

## 📂 Project Structure

```text
myproject/
├── public/
│   └── images/
├── src/
│   ├── api.js
│   ├── App.jsx
│   ├── AppContext.jsx
│   ├── Layout.jsx
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── HomePage.jsx
│   ├── GitaChapters.jsx
│   ├── GitaChapterDetail.jsx
│   ├── GetVerseDetail.jsx
│   ├── GitaAi.jsx
│   ├── gitaWisdom.js
│   ├── Quotes.jsx
│   ├── AboutGita.jsx
│   ├── Donate.jsx
│   ├── MobileApp.jsx
│   ├── Acknowledgements.jsx
│   ├── ApiDocs.jsx
│   ├── Privacy.jsx
│   ├── Terms.jsx
│   ├── Contact.jsx
│   ├── styles.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

## 💾 Data Storage

The application uses browser LocalStorage to maintain:
- Selected language and theme preferences.
- GitaGPT recent conversations (up to 20).
- Newsletter subscriptions.
- Contact form submissions.

## ⚠️ Notes & Limitations

- The application is frontend-only and does not require a backend server or database.
- GitaGPT combines live API verse lookups with a curated bilingual wisdom engine; it does not use a paid LLM.
- Hindi audio availability depends on the browser and operating system.
- RapidAPI credentials should be kept out of version control. Client-side API keys should use restricted access.

## 📄 License

This project is developed for educational and personal study purposes. See the [MIT License](LICENSE) for licensing details.
