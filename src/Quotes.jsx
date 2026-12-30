import { useEffect, useState } from "react";
import quotes from "./quotesData";

export default function Quotes() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((activeIndex - 1 + quotes.length) % quotes.length);
  };

  const handleNext = () => {
    setActiveIndex((activeIndex + 1) % quotes.length);
  };

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  return (
    <>
      <div
        className="gita-hero"
        style={{ backgroundImage: `url('/images/quotes-bg.webp')`, minHeight: 260 }}
      >
        <div className="gita-hero-content">
          <h1 className="gita-hero-title">Bhagavad Gita Quotes</h1>
          <h1 className="gita-hero-subtitle" style={{ fontSize: 'clamp(1.1rem, 2.4vw, 1.6rem)' }}>
            By Lord Krishna
          </h1>
        </div>
      </div>

      <div className="gita-container-narrow my-5" style={{ position: "relative" }}>
        <div className="d-flex align-items-center justify-content-center gap-3">
          <button
            className="btn btn-outline-dark rounded-circle flex-shrink-0"
            style={{ width: 44, height: 44, fontSize: '1.3rem', lineHeight: 1 }}
            onClick={handlePrev}
            aria-label="Previous quote"
          >
            &#8592;
          </button>

          <blockquote
            className="text-center m-0"
            style={{
              backgroundColor: "var(--gita-surface)",
              border: "1px solid var(--gita-border)",
              boxShadow: "var(--gita-shadow)",
              borderRadius: "12px",
              padding: "clamp(20px, 4vw, 40px)",
              minHeight: 180,
              flex: 1,
            }}
          >
            <p style={{ fontSize: "clamp(1.1rem, 2.4vw, 1.6rem)", color: "var(--gita-primary)", fontStyle: "italic" }}>
              &ldquo;{quotes[activeIndex].quote}&rdquo;
            </p>
            <footer style={{ fontSize: "1.1rem", color: "var(--gita-heading)" }}>
              &mdash; {quotes[activeIndex].citation}
            </footer>
          </blockquote>

          <button
            className="btn btn-outline-dark rounded-circle flex-shrink-0"
            style={{ width: 44, height: 44, fontSize: '1.3rem', lineHeight: 1 }}
            onClick={handleNext}
            aria-label="Next quote"
          >
            &#8594;
          </button>
        </div>

        <div style={{ display: "flex", justifyContent: "center", marginTop: 20, gap: 8 }}>
          {quotes.map((_, index) => (
            <div
              key={index}
              onClick={() => setActiveIndex(index)}
              role="button"
              aria-label={`Go to quote ${index + 1}`}
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                cursor: "pointer",
                backgroundColor: index === activeIndex ? "rgb(255, 145, 0)" : "rgb(220, 220, 220)",
                transition: "background-color 0.2s",
              }}
            />
          ))}
        </div>
      </div>
      <hr className='mt-5' />
    </>
  );
}
