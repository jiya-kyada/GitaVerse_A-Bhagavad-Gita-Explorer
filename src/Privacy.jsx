import { Link } from "react-router-dom";

const SECTIONS = [
  {
    title: "1. Local Browser Storage",
    body: "Your selected reading language (English or Hindi), theme preference (Prakash light or Nisha dark), newsletter sign-ups, contact form submissions, and recent GitaGPT conversations are stored locally in your browser's localStorage so the app remembers your preferences.",
  },
  {
    title: "2. No Tracking or Ads",
    body: "This website does not sell personal information, run third-party advertising networks, or inject behavioral tracking cookies.",
  },
  {
    title: "3. External API Requests",
    body: "When you browse chapters, verses, or look up a specific verse reference in GitaGPT, your browser fetches scripture data from the configured Bhagavad Gita API endpoint. Only the requested chapter or verse path is sent.",
  },
  {
    title: "4. Managing Your Data",
    body: "You can remove individual GitaGPT chats directly from the Recent Chats sidebar, or clear all locally stored preferences, chats, and form entries anytime through your browser's site data settings.",
  },
  {
    title: "5. Questions",
    body: "If you have questions about how this site handles data, reach out anytime through our Contact page.",
  },
];

export default function Privacy() {
  return (
    <>
      <div
        className="gita-hero"
        style={{ backgroundImage: 'url("/images/quotes-bg.webp")', minHeight: 260 }}
      >
        <div className="gita-hero-content">
          <h1 className="gita-hero-title">Privacy Policy</h1>
          <p className="gita-hero-subtitle">Clear, simple, and respectful of your reading space</p>
        </div>
      </div>

      <div className="gita-container-narrow my-5">
        <p className="text-muted mb-4" style={{ fontFamily: "var(--gita-font-sans)", fontSize: "0.9rem" }}>
          Last updated: December 2026
        </p>

        <div className="gita-info-stack">
          {SECTIONS.map((s) => (
            <div key={s.title} className="gita-info-card">
              <h2 className="gita-info-card__title">{s.title}</h2>
              <p className="gita-info-card__text mb-0">{s.body}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <Link to="/contact" className="gita-btn-outline-primary">
            Go to Contact Page &rarr;
          </Link>
        </div>
      </div>
    </>
  );
}
