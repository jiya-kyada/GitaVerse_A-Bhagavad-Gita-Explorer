import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getChapters, pickChapterTitle, pickChapterSummary } from "./api";
import ChapterCard from "./ChapterCard";
import { useAppContext } from "./AppContext";

function GetChapters() {
  const { language } = useAppContext();
  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");

  useEffect(() => {
    setLoading(true);
    setError(null);
    getChapters()
      .then((data) => setChapters(Array.isArray(data) ? data : data?.results || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // Keep the search box in sync if someone lands here with ?search=... from
  // the navbar search input on another page.
  useEffect(() => {
    setSearchTerm(searchParams.get("search") || "");
  }, [searchParams]);

  const filteredChapters = useMemo(() => {
    if (!searchTerm.trim()) return chapters;
    const term = searchTerm.toLowerCase();
    return chapters.filter(
      (chapter) =>
        chapter.name_transliterated?.toLowerCase().includes(term) ||
        chapter.name?.toLowerCase().includes(term) ||
        chapter.chapter_summary?.toLowerCase().includes(term) ||
        String(chapter.chapter_number) === term
    );
  }, [chapters, searchTerm]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    setSearchParams(value ? { search: value } : {});
  };

  if (loading) {
    return (
      <div className="gita-container my-5 text-center">
        <p>Loading chapters...</p>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="mb-3 placeholder-glow">
            <div className="placeholder col-6 mx-auto" style={{ height: "1.5rem" }}></div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return <p className="text-center mt-5 text-danger">Error: {error}</p>;
  }

  return (
    <div className="gita-container my-5">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
        <h1 className="fw-bold m-0">All 18 Chapters</h1>
        <input
          type="text"
          className="form-control"
          style={{ maxWidth: 320 }}
          placeholder="Search chapters..."
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </div>

      {filteredChapters.length === 0 && (
        <p className="text-center text-muted mt-4">No chapters match "{searchTerm}".</p>
      )}

      <div className="chapter-grid">
        {filteredChapters.map((chapter) => (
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
  );
}

export default GetChapters;
