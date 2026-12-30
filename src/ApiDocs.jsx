import { useState } from "react";
import { getChapter, getChapters, getVerse } from "./api";

const ENDPOINTS = [
  {
    id: "chapters",
    method: "GET",
    path: "/v2/chapters/",
    desc: "Returns metadata and summaries for all 18 chapters of the Bhagavad Gita.",
    run: () => getChapters(),
  },
  {
    id: "chapter",
    method: "GET",
    path: "/v2/chapters/2/",
    desc: "Returns details, verse count, and summary for Chapter 2 (Sankhya Yoga).",
    run: () => getChapter(2),
  },
  {
    id: "verse",
    method: "GET",
    path: "/v2/chapters/2/verses/47/",
    desc: "Returns Sanskrit text, transliteration, translations, and commentaries for BG 2.47.",
    run: () => getVerse(2, 47),
  },
];

export default function ApiDocs() {
  const [activeId, setActiveId] = useState(null);
  const [loadingId, setLoadingId] = useState(null);
  const [result, setResult] = useState(null);
  const [err, setErr] = useState(null);

  const handleTry = async (ep) => {
    setActiveId(ep.id);
    setLoadingId(ep.id);
    setResult(null);
    setErr(null);
    try {
      const data = await ep.run();
      const preview = Array.isArray(data) ? data.slice(0, 2) : data;
      setResult(JSON.stringify(preview, null, 2).slice(0, 2200));
    } catch (e) {
      setErr(e.message || "Unable to fetch endpoint preview right now.");
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <>
      <div
        className="gita-hero"
        style={{ backgroundImage: 'url("/images/quotes-bg.webp")', minHeight: 260 }}
      >
        <div className="gita-hero-content">
          <h1 className="gita-hero-title">Bhagavad Gita API</h1>
          <p className="gita-hero-subtitle">Endpoints powering chapters, verses &amp; commentaries</p>
        </div>
      </div>

      <div className="gita-container-narrow my-5">
        <p className="gita-prose mb-4">
          This web app loads all 18 chapters, 700 verses, translations, and commentaries through a centralized client in{" "}
          <code>src/api.js</code>. Use the endpoints below to explore live sample responses directly on this page.
        </p>

        <div className="gita-info-stack">
          {ENDPOINTS.map((ep) => (
            <div key={ep.id} className="gita-info-card">
              <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
                <div className="d-flex align-items-center gap-2 flex-wrap">
                  <span className="popular-verse-card__badge">{ep.method}</span>
                  <code className="gita-code-inline">{ep.path}</code>
                </div>
                <button
                  type="button"
                  className="gita-btn-outline-primary py-1 px-3"
                  style={{ fontSize: "0.82rem", borderWidth: "1px" }}
                  onClick={() => handleTry(ep)}
                  disabled={loadingId === ep.id}
                >
                  {loadingId === ep.id ? "Loading..." : "Try Endpoint"}
                </button>
              </div>
              <p className="gita-info-card__text mb-0">{ep.desc}</p>

              {activeId === ep.id && err && (
                <p className="gita-subscribe-status--err mt-3">{err}</p>
              )}

              {activeId === ep.id && result && (
                <pre className="gita-code-block mt-3 mb-0">
                  <code>{result}</code>
                </pre>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
