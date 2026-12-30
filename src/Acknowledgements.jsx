import { Link } from "react-router-dom";

const CREDITS = [
  {
    title: "Classical Commentators & Scholars",
    desc: "This study edition honors the rich lineage of Bhagavad Gita translators and commentators — including Adi Shankaracharya, Ramanujacharya, Madhvacharya, Swami Sivananda, Swami Chinmayananda, Swami Ramsukhdas, and Swami Gambhirananda — whose insights make the 700 verses accessible worldwide.",
  },
  {
    title: "Ved Vyas Foundation",
    desc: "Inspired by the mission of preserving and presenting timeless Indian scriptures in clean, modern, ad-free digital formats for readers across languages and generations.",
  },
  {
    title: "Open-Source Technology",
    desc: "Built with React, React Router, Vite, and Bootstrap, with typography powered by Crimson Pro and Inter for calm, legible long-form reading in both light and dark modes.",
  },
  {
    title: "Community & Readers",
    desc: "Thank you to every seeker, student, developer, and contributor who studies, shares, and helps improve digital access to the Bhagavad Gita.",
  },
];

export default function Acknowledgements() {
  return (
    <>
      <div
        className="gita-hero"
        style={{ backgroundImage: 'url("/images/quotes-bg.webp")', minHeight: 260 }}
      >
        <div className="gita-hero-content">
          <h1 className="gita-hero-title">Acknowledgements</h1>
          <p className="gita-hero-subtitle">With gratitude to scholars, creators, and contributors</p>
        </div>
      </div>

      <div className="gita-container-narrow my-5">
        <p className="gita-prose mb-4">
          Sharing the Bhagavad Gita in a modern digital experience is made possible by centuries of preserved scholarship, dedicated translators, and open-source software creators.
        </p>

        <div className="gita-info-stack">
          {CREDITS.map((item) => (
            <div key={item.title} className="gita-info-card">
              <h2 className="gita-info-card__title">{item.title}</h2>
              <p className="gita-info-card__text">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-5 d-flex justify-content-center gap-3 flex-wrap">
          <Link to="/AboutGita" className="gita-btn-outline-primary">
            About the Gita
          </Link>
          <Link to="/chapters" className="gita-btn-primary">
            Browse Chapters &rarr;
          </Link>
        </div>
      </div>
    </>
  );
}
