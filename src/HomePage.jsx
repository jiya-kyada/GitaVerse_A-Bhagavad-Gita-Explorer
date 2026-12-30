import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './styles.css';
import { getChapters, getVerse, pickTranslation, pickChapterTitle, pickChapterSummary } from './api';
import ChapterCard from './ChapterCard';
import { useAppContext } from './AppContext';
import { POPULAR_VERSES } from './popularVerses';
import FAQSection from './FAQSection';

// Deterministic "Shloka of the Day": derived from today's date so it's the
// same for everyone all day and rotates tomorrow.
const VERSE_OF_THE_DAY_POOL = [
  { chapter: 9, verse: 27 },
  { chapter: 6, verse: 9 },
  { chapter: 2, verse: 47 },
  { chapter: 2, verse: 20 },
  { chapter: 18, verse: 66 },
  { chapter: 6, verse: 35 },
  { chapter: 4, verse: 7 },
  { chapter: 9, verse: 22 },
  { chapter: 2, verse: 14 },
];

function pickVerseOfTheDay() {
  const dayIndex = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
  return VERSE_OF_THE_DAY_POOL[dayIndex % VERSE_OF_THE_DAY_POOL.length];
}

export default function HomePage() {
  const { language } = useAppContext();
  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const dailyRef = pickVerseOfTheDay();
  const [votd, setVotd] = useState(null);
  const [votdLoading, setVotdLoading] = useState(true);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subscribeStatus, setSubscribeStatus] = useState(null);

  useEffect(() => {
    getChapters()
      .then((data) => {
        setChapters(Array.isArray(data) ? data : data?.results || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const { chapter, verse } = pickVerseOfTheDay();
    setVotdLoading(true);
    getVerse(chapter, verse)
      .then((data) => {
        const translation = pickTranslation(data, language);
        setVotd({
          chapter,
          verse,
          reference: `BG ${chapter}.${verse}`,
          text: translation?.description || 'Translation unavailable right now.',
        });
      })
      .catch(() => setVotd(null))
      .finally(() => setVotdLoading(false));
  }, [language]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      setSubscribeStatus({ ok: false, message: 'Please enter your name and a valid email address.' });
      return;
    }
    const existing = JSON.parse(localStorage.getItem('gita-subscribers') || '[]');
    localStorage.setItem('gita-subscribers', JSON.stringify([...existing, { name, email }]));
    setSubscribeStatus({ ok: true, message: `Thank you, ${name}! You're subscribed for the Shloka of the Day.` });
    setName('');
    setEmail('');
  };

  const scrollToDaily = () => {
    document.getElementById('shloka-of-the-day')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section
        className="gita-hero-full"
        style={{ backgroundImage: `url('/images/MB0009_Entering-Dwaraka_WebHR-1.jpg')` }}
      >
        <div className="gita-hero-full__content">
          <h1 className="gita-hero-full__title">
            Bhagavad Gita in
            <br />
            Hindi &amp; English with Audio
          </h1>
          <p className="gita-hero-full__tagline">
            Read, study, and practice the eternal wisdom of Lord Krishna&rsquo;s Bhagavad Gita
          </p>
          <div className="mt-4 d-flex gap-3 justify-content-center flex-wrap">
            <button
              className="gita-btn-primary"
              onClick={() => navigate('/chapter/1')}
            >
              Read now <span aria-hidden="true">&rarr;</span>
            </button>
            <button
              className="gita-btn-light"
              onClick={() => navigate('/AboutGita')}
            >
              Learn more
            </button>
          </div>
        </div>

        <button
          type="button"
          className="gita-hero-full__scroll"
          onClick={scrollToDaily}
          aria-label="Scroll to Shloka of the Day"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </section>

      {/* ---------- Shloka of the Day ---------- */}
      <div className="gita-section-band" id="shloka-of-the-day">
        <div className="gita-panel">
          <h2 className="gita-panel__label">
            Shloka of the Day &ndash; {votd ? votd.reference : `BG ${dailyRef.chapter}.${dailyRef.verse}`}
          </h2>
          <p className="gita-votd-text">
            {votdLoading && 'Loading today\u2019s verse...'}
            {!votdLoading && votd && votd.text}
            {!votdLoading && !votd &&
              'Whatever you do, whatever you eat, whatever you offer in sacrifice, whatever you give away, and whatever austerities you practice — do that as an offering to Me.'}
          </p>
          <button
            className="gita-btn-outline-primary"
            onClick={() =>
              navigate(`/chapter/${votd?.chapter || dailyRef.chapter}/verse/${votd?.verse || dailyRef.verse}`)
            }
          >
            Explore Daily Verse <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
      </div>

      {/* ---------- Chapters ---------- */}
      <section className="gita-section gita-section--glow">
        <div className="gita-container">
          <div className="d-flex justify-content-between align-items-end flex-wrap gap-3">
            <div>
              <h2 className="gita-section__title">Chapters</h2>
            </div>
            <button
              className="gita-btn-outline-primary"
              onClick={() => navigate('/chapters')}
            >
              View All Chapters
            </button>
          </div>

          {loading && <p className="mt-4 text-muted">Loading chapters...</p>}
          {error && <p className="text-center text-danger mt-4">Error: {error}</p>}
          {!loading && chapters.length === 0 && !error && (
            <p className="text-center text-muted mt-4">No chapters available.</p>
          )}

          <div className="chapter-grid">
            {chapters.slice(0, 6).map((chapter) => (
              <ChapterCard
                key={chapter.chapter_number}
                number={chapter.chapter_number}
                title={pickChapterTitle(chapter, language)}
                description={pickChapterSummary(chapter, language)}
                versesCount={chapter.verses_count}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Popular Verses (scrollbar-free grid) ---------- */}
      <section className="gita-section">
        <div className="gita-container">
          <div className="text-center">
            <h2 className="gita-section__title">Popular Verses</h2>
            <p className="gita-section__subtitle">
              Explore timeless wisdom from Lord Krishna on karma yoga, bhakti, dharma, and moksha
            </p>
          </div>

          <div className="popular-verses-row">
            {POPULAR_VERSES.map((v) => (
              <div
                key={`${v.chapter}-${v.verse}`}
                className="popular-verse-card"
                role="button"
                tabIndex={0}
                onClick={() => navigate(`/chapter/${v.chapter}/verse/${v.verse}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') navigate(`/chapter/${v.chapter}/verse/${v.verse}`);
                }}
              >
                <div className="popular-verse-card__header">
                  <p className="popular-verse-card__ref">Verse {v.chapter}.{v.verse}</p>
                  <span className="popular-verse-card__badge">{v.theme}</span>
                </div>
                <p className="popular-verse-card__blurb">{v.blurb}</p>
                <span className="popular-verse-card__link">Read full verse &rarr;</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Newsletter Split Card (Shloka of the Day) ---------- */}
      <section className="gita-subscribe-band">
        <div className="gita-container">
          <div className="gita-subscribe-card">
            <div className="gita-subscribe-card__left">
              <h2 className="gita-subscribe-band__title">Shloka of the Day</h2>
              <p className="gita-subscribe-band__subtitle">
                Have the Shloka of the Day delivered to your inbox each morning
              </p>

              <form onSubmit={handleSubscribe}>
                <div className="d-flex flex-column gap-3">
                  <div className="gita-input-icon-wrap">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    <input
                      className="gita-subscribe-input"
                      type="text"
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div className="gita-input-icon-wrap">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                    <input
                      className="gita-subscribe-input"
                      type="email"
                      placeholder="Your Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="gita-subscribe-band__btn w-100">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
                    </svg>
                    Subscribe
                  </button>
                </div>

                {subscribeStatus && (
                  <p
                    className={`text-center ${
                      subscribeStatus.ok ? 'gita-subscribe-status--ok' : 'gita-subscribe-status--err'
                    }`}
                  >
                    {subscribeStatus.message}
                  </p>
                )}

                <p className="gita-subscribe-card__note">
                  &#10024; Join thousands of seekers on this spiritual journey
                </p>
              </form>
            </div>

            <div className="gita-subscribe-card__right">
              <img
                src="/images/Lord Krishna 10000.jpg"
                alt="Lord Krishna"
                className="gita-subscribe-card__img"
              />
              <div className="gita-subscribe-card__quote">
                <p>
                  &ldquo;The mind is restless and difficult to restrain, but it is subdued by practice.&rdquo;
                </p>
                <span>&mdash; Bhagavad Gita 6.35</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQSection />
    </>
  );
}
