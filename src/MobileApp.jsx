import { Link } from "react-router-dom";

const APP_FEATURES = [
  {
    title: "Bilingual Reading (EN / HI)",
    desc: "Switch effortlessly between English and Hindi translations and commentaries across all 18 chapters and 700 verses.",
  },
  {
    title: "Audio Narration",
    desc: "Listen to verses and translations read aloud using built-in Hindi and English voice playback directly on every verse page.",
  },
  {
    title: "GitaGPT Companion",
    desc: "Ask questions about karma, dharma, peace, or specific verses and save your recent conversations right in your browser.",
  },
  {
    title: "Light & Dark Themes",
    desc: "Read comfortably day or night with Prakash (warm ivory) and Nisha (soft charcoal) reading modes.",
  },
];

export default function MobileApp() {
  return (
    <>
      <div
        className="gita-hero"
        style={{ backgroundImage: 'url("/images/MB0009_Entering-Dwaraka_WebHR-1.jpg")', minHeight: 260 }}
      >
        <div className="gita-hero-content">
          <h1 className="gita-hero-title">Bhagavad Gita App</h1>
          <p className="gita-hero-subtitle">Carry timeless wisdom wherever you go</p>
        </div>
      </div>

      <div className="gita-container-narrow my-5">
        <div className="text-center mb-5">
          <h2 className="gita-section__title">Read, Listen &amp; Reflect Anywhere</h2>
          <p className="gita-section__subtitle">
            Everything in the Bhagavad Gita companion experience is available right here in this web app — responsive on phones, tablets, and desktops.
          </p>
        </div>

        <div className="gita-info-grid">
          {APP_FEATURES.map((feat) => (
            <div key={feat.title} className="gita-info-card">
              <h3 className="gita-info-card__title">{feat.title}</h3>
              <p className="gita-info-card__text">{feat.desc}</p>
            </div>
          ))}
        </div>

        <div className="gita-info-card text-center mt-4 p-4 p-md-5">
          <h3 className="gita-info-card__title mb-2">Install as a Home Screen Shortcut</h3>
          <p className="gita-info-card__text mb-4">
            Open this site in Chrome, Safari, or Edge on your phone and choose{" "}
            <strong>Add to Home Screen</strong> to launch it like a native app without leaving this website.
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Link to="/chapter/1" className="gita-btn-primary">
              Start Reading &rarr;
            </Link>
            <Link to="/GitaAi" className="gita-btn-outline-primary">
              Open Gita AI
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
