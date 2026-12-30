import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { useAppContext } from './AppContext'

function ChapterLink({ chapter }) {
    return (
        <div className="col-6">
            <Link className="dropdown-item" to={`/chapter/${chapter}`}>
                <h6>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="17"
                        height="17"
                        fill="currentColor"
                        className="bi bi-file-earmark-bar-graph"
                        viewBox="0 0 16 16"
                    >
                        <path d="M10 13.5a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-6a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5zm-2.5.5a.5.5 0 0 1-.5-.5v-4a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5zm-3 0a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5z" />
                        <path d="M14 14V4.5L9.5 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2M9.5 3A1.5 1.5 0 0 0 11 4.5h2V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h5.5z" />
                    </svg>{" "}
                    Chapter {chapter}
                </h6>
            </Link>
        </div>
    );
}

function ChapterNumber(chapter1, chapter2) {
    return (
        <div className="row mt-2">
            <ChapterLink chapter={chapter1} />
            <ChapterLink chapter={chapter2} />
        </div>
    );
}

export default function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();
    const { darkMode, toggleDarkMode, language, setLanguage } = useAppContext();
    const [searchValue, setSearchValue] = useState('');

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (!searchValue.trim()) return;
        navigate(`/chapters?search=${encodeURIComponent(searchValue.trim())}`);
    };

    const isActive = (path) => location.pathname.toLowerCase() === path.toLowerCase();

    return (
        <nav className="gita-navbar navbar navbar-expand-lg">
            <div className="gita-navbar__inner">
                <Link className="gita-navbar__brand" to="/">
                    <span className="gita-navbar__brand-mark">&#3435;</span>
                    Bhagavad Gita
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarContent"
                    aria-controls="navbarContent"
                    aria-expanded="false"
                    aria-label="toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse flex-grow-0" id="navbarContent">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center gap-lg-1">
                        <li className="nav-item dropdown mx-lg-1">
                            <Link
                                className="nav-link dropdown-toggle"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                            >
                                Chapters
                            </Link>
                            <ul className="dropdown-menu" style={{ minWidth: "300px", padding: "5px", maxHeight: "500px", overflowY: "auto" }}>
                                {ChapterNumber(1, 2)}
                                {ChapterNumber(3, 4)}
                                {ChapterNumber(5, 6)}
                                {ChapterNumber(7, 8)}
                                {ChapterNumber(9, 10)}
                                {ChapterNumber(11, 12)}
                                {ChapterNumber(13, 14)}
                                {ChapterNumber(15, 16)}
                                {ChapterNumber(17, 18)}
                            </ul>
                        </li>
                        <li className="nav-item mx-lg-1">
                            <Link className={`nav-link ${isActive('/Quotes') ? 'active' : ''}`} to="/Quotes">Quotes</Link>
                        </li>
                        <li className="nav-item mx-lg-1">
                            <Link className={`nav-link ${isActive('/AboutGita') ? 'active' : ''}`} to="/AboutGita">About Gita</Link>
                        </li>
                        <li className="nav-item mx-lg-1">
                            <Link className={`nav-link ${isActive('/GitaAi') ? 'active' : ''}`} to="/GitaAi">Gita AI</Link>
                        </li>
                        <li className="nav-item mx-lg-1">
                            <Link className={`nav-link ${isActive('/Donate') ? 'active' : ''}`} to="/Donate">Donate</Link>
                        </li>
                        <li className="nav-item mx-lg-2 my-2 my-lg-0">
                            <form className="gita-navbar__search" role="search" onSubmit={handleSearchSubmit}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                                    <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
                                </svg>
                                <input
                                    type="text"
                                    placeholder="Search chapters"
                                    value={searchValue}
                                    onChange={(e) => setSearchValue(e.target.value)}
                                />
                            </form>
                        </li>
                        <li className="nav-item mx-lg-1">
                            <button
                                type="button"
                                className="gita-navbar__icon-btn"
                                onClick={toggleDarkMode}
                                title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
                                aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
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
                            </button>
                        </li>
                        <li className="nav-item dropdown">
                            <Link className="nav-link dropdown-toggle gita-navbar__lang-btn" to="#" role="button" data-bs-toggle="dropdown"
                                aria-expanded="false">
                                {language === 'hindi' ? 'HI' : 'EN'}
                            </Link>
                            <ul className="dropdown-menu dropdown-menu-end fs-6" style={{ minWidth: "140px" }}>
                                <li>
                                    <Link
                                        className={`dropdown-item ${language === 'english' ? 'fw-bold text-warning' : ''}`}
                                        to="#"
                                        onClick={(e) => { e.preventDefault(); setLanguage('english'); }}
                                    >
                                        English
                                    </Link>
                                </li>
                                <hr className="my-1" />
                                <li>
                                    <Link
                                        className={`dropdown-item ${language === 'hindi' ? 'fw-bold text-warning' : ''}`}
                                        to="#"
                                        onClick={(e) => { e.preventDefault(); setLanguage('hindi'); }}
                                    >
                                        Hindi
                                    </Link>
                                </li>
                            </ul>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}
