import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppContext } from "./AppContext";

function ChapterNavbar() {
  const navigate = useNavigate();
  const { darkMode, toggleDarkMode, language, setLanguage } = useAppContext();
  const [langOpen, setLangOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const languages = [
    { code: "english", name: "English", abbr: "EN" },
    { code: "hindi", name: "Hindi", abbr: "HI" },
  ];

  const handleLangSelect = (code) => {
    setLanguage(code);
    setLangOpen(false);
  };

  const selectedLanguage = languages.find((lang) => lang.code === language) || languages[0];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchValue.trim()) return;
    navigate(`/chapters?search=${encodeURIComponent(searchValue.trim())}`);
  };

  return (
    <div className="full-nav gita-chapter-nav">
      <div className="nav d-flex justify-content-between align-items-center gita-container py-2 flex-wrap gap-2">
        {/* Left Nav */}
        <div className="left d-flex align-items-center gap-4">
          <Link
            to="/"
            className="d-flex align-items-center text-decoration-none text-dark"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16" style={{ marginRight: 5 }}>
              <path d="M8.354 1.146a.5.5 0 0 0-.708 0l-6 6A.5.5 0 0 0 1.5 7.5v7a.5.5 0 0 0 .5.5h4.5a.5.5 0 0 0 .5-.5v-4h2v4a.5.5 0 0 0 .5.5H14a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.146-.354z" />
            </svg>
            <span>Home</span>
          </Link>

          <Link to="/chapters" className="d-flex align-items-center text-decoration-none text-dark">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16" style={{ marginRight: 5 }}>
              <path d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.708.708 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3zM15 6.437l-5.977 2.884a1.5 1.5 0 0 1-1.046 0L1 6.437V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5z" />
            </svg>
            <span>Content</span>
          </Link>

          <Link
            to="#"
            onClick={(e) => { e.preventDefault(); toggleDarkMode(); }}
            className="d-flex align-items-center text-decoration-none text-dark"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16" style={{ marginRight: 5 }}>
              <path d="M6 .278a.77.77 0 0 1 .08.858 7.2 7.2 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277q.792-.001 1.533-.16a.79.79 0 0 1 .81.316.73.73 0 0 1-.031.893A8.35 8.35 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.75.75 0 0 1 6 .278" />
            </svg>
            <span>Appearance</span>
          </Link>
        </div>

        {/* Right Nav */}
        <div className="right d-flex align-items-center gap-3">
          {/* Search bar */}
          <form className="search-bar d-flex align-items-center border rounded px-2" onSubmit={handleSearchSubmit}>
            <input
              type="text"
              placeholder="Search"
              className="form-control border-0"
              style={{ outline: "none", boxShadow: "none" }}
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
            <button type="submit" className="btn btn-sm p-0 border-0 bg-transparent text-muted" aria-label="Search">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
              </svg>
            </button>
          </form>

          <div
            className="theme"
            onClick={toggleDarkMode}
            title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            style={{ cursor: "pointer", color: "var(--gita-heading)" }}
          >
            {darkMode ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                <path d="M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0m0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13m8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5M3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8m10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0m-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0m9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707M4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="currentColor" viewBox="0 0 16 16">
                <path d="M6 .278a.77.77 0 0 1 .08.858 7.2 7.2 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277q.792-.001 1.533-.16a.79.79 0 0 1 .81.316.73.73 0 0 1-.031.893A8.35 8.35 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.75.75 0 0 1 6 .278" />
              </svg>
            )}
          </div>

          {/* Language Dropdown */}
          <div
            className="lang dropdown"
            style={{ position: "relative", userSelect: "none" }}
          >
            <div
              className="d-flex align-items-center gap-1"
              style={{ cursor: "pointer" }}
              onClick={() => setLangOpen(!langOpen)}
            >
              <span className="fw-bold" style={{ fontSize: "14px" }}>{selectedLanguage.abbr}</span>
              <div className="down-arrow text-dark" style={{ fontSize: "16px" }}>
                &#9662;
              </div>
            </div>

            {langOpen && (
              <ul
                className="dropdown-menu show gita-lang-menu"
                style={{
                  position: "absolute",
                  top: "30px",
                  right: 0,
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                  listStyle: "none",
                  padding: "5px 0",
                  margin: 0,
                  width: "140px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                  zIndex: 1000,
                }}
              >
                {languages.map((lang) => (
                  <li
                    key={lang.code}
                    onClick={() => handleLangSelect(lang.code)}
                    className={lang.code === language ? "gita-lang-menu__item is-selected" : "gita-lang-menu__item"}
                    style={{
                      padding: "8px 12px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <span>{lang.name}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChapterNavbar;
