import { Link } from "react-router-dom";

const TERMS = [
  {
    title: "1. Educational & Personal Use",
    body: "This website is provided for personal study, reading, and reflection on the Bhagavad Gita. You may browse chapters, read translations and commentaries, listen to voice playback, and use GitaGPT free of charge.",
  },
  {
    title: "2. Translations & Commentaries",
    body: "Translations and commentaries displayed via the Bhagavad Gita API remain attributed to their respective authors and scholars. Please verify important interpretations with traditional texts or qualified teachers.",
  },
  {
    title: "3. GitaGPT Informational Guidance",
    body: "GitaGPT provides reflective guidance inspired by Bhagavad Gita verses and topic matching. Responses are informational only and are not a substitute for professional medical, legal, financial, or mental health advice.",
  },
  {
    title: "4. Availability & Accuracy",
    body: "While we strive to keep scripture data, audio playback, and navigation accurate and reliable, occasional API outages or browser speech limitations may occur.",
  },
  {
    title: "5. Respectful Conduct",
    body: "Please avoid automated scraping or misuse of the API credentials associated with this application. Reach out via our Contact page if you notice any verse formatting issues or broken behavior.",
  },
];

export default function Terms() {
  return (
    <>
      <div
        className="gita-hero"
        style={{ backgroundImage: 'url("/images/quotes-bg.webp")', minHeight: 260 }}
      >
        <div className="gita-hero-content">
          <h1 className="gita-hero-title">Terms of Service</h1>
          <p className="gita-hero-subtitle">Guidelines for using this Bhagavad Gita study platform</p>
        </div>
      </div>

      <div className="gita-container-narrow my-5">
        <p className="text-muted mb-4" style={{ fontFamily: "var(--gita-font-sans)", fontSize: "0.9rem" }}>
          Last updated: December 2026
        </p>

        <div className="gita-info-stack">
          {TERMS.map((item) => (
            <div key={item.title} className="gita-info-card">
              <h2 className="gita-info-card__title">{item.title}</h2>
              <p className="gita-info-card__text mb-0">{item.body}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-5 d-flex justify-content-center gap-3 flex-wrap">
          <Link to="/privacy" className="gita-btn-outline-primary">
            Read Privacy Policy
          </Link>
          <Link to="/" className="gita-btn-primary">
            Back to Home &rarr;
          </Link>
        </div>
      </div>
    </>
  );
}
