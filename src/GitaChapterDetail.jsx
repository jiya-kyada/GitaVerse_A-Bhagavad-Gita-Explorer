import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import VerseCard from "./VerseCards";
import { getChapter, getVerses, pickChapterTitle, pickChapterSummary, pickTranslation } from "./api";
import { useAppContext } from "./AppContext";

function GitaChapterDetail() {
  const { chapterId } = useParams();
  const navigate = useNavigate();
  const { language } = useAppContext();

  const [chapterData, setChapterData] = useState(null);
  const [allVerses, setAllVerses] = useState([]);
  const [displayedVerses, setDisplayedVerses] = useState([]);

  const [loadingChapter, setLoadingChapter] = useState(true);
  const [loadingVerses, setLoadingVerses] = useState(true);
  const [errorChapter, setErrorChapter] = useState(null);
  const [errorVerses, setErrorVerses] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  // "Go to Verse" jumps straight to a verse number, the way the real site does.
  const [goToVerse, setGoToVerse] = useState("");
  const [goToVerseError, setGoToVerseError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [chapterId]);

  useEffect(() => {
    if (!chapterId) return;
    setLoadingChapter(true);
    setErrorChapter(null);

    getChapter(chapterId)
      .then((data) => setChapterData(data))
      .catch((err) => setErrorChapter(err.message))
      .finally(() => setLoadingChapter(false));
  }, [chapterId]);

  useEffect(() => {
    if (!chapterId) return;

    setLoadingVerses(true);
    setErrorVerses(null);

    getVerses(chapterId)
      .then((data) => {
        const versesList = Array.isArray(data) ? data : data.verses || [];
        setAllVerses(versesList);
      })
      .catch((err) => setErrorVerses(err.message))
      .finally(() => setLoadingVerses(false));
  }, [chapterId]);

  useEffect(() => {
    if (!allVerses.length) return;

    let filtered = allVerses.filter((verse) => {
      const translation = pickTranslation(verse, language);
      const desc = translation?.description?.toLowerCase() || "";
      return desc.includes(searchTerm.toLowerCase());
    });

    if (sortOrder === "desc") {
      filtered.sort((a, b) => b.verse_number - a.verse_number);
    } else {
      filtered.sort((a, b) => a.verse_number - b.verse_number);
    }

    let batchSize = 10;
    let index = batchSize;
    setDisplayedVerses(filtered.slice(0, index));

    const interval = setInterval(() => {
      index += batchSize;
      if (index >= filtered.length) {
        setDisplayedVerses(filtered);
        clearInterval(interval);
      } else {
        setDisplayedVerses(filtered.slice(0, index));
      }
    }, 100);

    return () => clearInterval(interval);
  }, [allVerses, searchTerm, sortOrder, language]);

  const handleGoToVerse = (e) => {
    e.preventDefault();
    const num = parseInt(goToVerse, 10);
    const maxVerse = chapterData?.verses_count || allVerses.length;

    if (!num || num < 1 || (maxVerse && num > maxVerse)) {
      setGoToVerseError(`Enter a verse number between 1 and ${maxVerse || "?"}.`);
      return;
    }
    setGoToVerseError(null);
    navigate(`/chapter/${chapterId}/verse/${num}`);
  };

  if (!chapterId) {
    return <p className="text-center mt-5 text-danger">Invalid Chapter ID.</p>;
  }

  if (loadingChapter) {
    return (
      <div className="container my-5">
        <p>Loading chapter info...</p>
        <div className="d-flex mb-3">
          <div className="spinner-border text-danger" style={{ width: '3rem', height: '3rem' }} role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (errorChapter) {
    return <p className="text-center mt-5 text-danger">Error: {errorChapter}</p>;
  }

  return (
    <>

      <div className="gita-container-narrow my-5">
        <h5 className="text-center text-warning" style={{ marginTop: "40px", fontWeight: "700" }}>
          CHAPTER {chapterData.chapter_number || chapterData.id}
        </h5>

        <p className="text-center display-6 mt-3" style={{ fontFamily: "sans-serif", fontWeight: "800" }}>
          {pickChapterTitle(chapterData, language)}
        </p>

        <p className="justify-content-center mt-5 fs-5 mb-5">
          {pickChapterSummary(chapterData, language) || "No summary available."}
        </p>

        {errorVerses && (
          <p className="text-center text-danger">Error loading verses: {errorVerses}</p>
        )}

        <hr className="mb-4" style={{ marginTop: '100px' }} />

        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
          <div className="text-dark fs-3 fw-bolder">
            {allVerses.length} Verses
          </div>

          <div className="d-flex gap-2 flex-wrap">
            <form className="d-flex gap-2" onSubmit={handleGoToVerse}>
              <input
                type="number"
                min={1}
                max={chapterData.verses_count || undefined}
                className="form-control"
                style={{ width: 140 }}
                placeholder="Go to Verse #"
                value={goToVerse}
                onChange={(e) => setGoToVerse(e.target.value)}
              />
              <button type="submit" className="btn btn-warning text-white">Go</button>
            </form>

            <input
              type="text"
              className="form-control"
              style={{ width: 200 }}
              placeholder="Search verse text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              className="form-select"
              style={{ width: 110 }}
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="asc">Asc</option>
              <option value="desc">Desc</option>
            </select>
          </div>
        </div>
        {goToVerseError && <p className="text-danger text-end">{goToVerseError}</p>}

        <hr className="mt-4" />

        {loadingVerses && displayedVerses.length === 0 && (
          <div className="container mt-5">
            <p className="text-muted">Loading verses...</p>
            {[...Array(5)].map((_, i) => (
              <div key={i} className="row mb-3">
                <div className="col-md-12">
                  <div className="placeholder-glow" style={{ height: "80px" }}>
                    <div>
                      <div className="placeholder col-2 placeholder-wave"></div>
                      <div className="placeholder col-8 placeholder-wave"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loadingVerses && !errorVerses && displayedVerses.length === 0 && (
          <p className="text-center text-muted">No verses found for this chapter.</p>
        )}

        <div className="row">
          {displayedVerses.map((verse) => (
            <VerseCard
              key={verse.verse_number}
              verse={verse}
              onClick={() => navigate(`/chapter/${chapterId}/verse/${verse.verse_number}`)}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default GitaChapterDetail;
