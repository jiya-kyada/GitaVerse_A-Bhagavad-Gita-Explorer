import { useNavigate } from "react-router-dom";

export default function ChapterCard({ number, title, description, versesCount }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/chapter/${number}`);
  };

  return (
    <div
      className="chapter-card"
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === "Enter") handleCardClick(); }}
    >
      <p className="chapter-card__number">Chapter {number}</p>
      <h4 className="chapter-card__title">{title}</h4>
      <p className="chapter-card__desc">
        {description ? `${description.slice(0, 180)}...` : "No summary available."}
      </p>

      <div className="chapter-card__footer">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          className="bi bi-list-ul"
          viewBox="0 0 16 16"
        >
          <path
            fillRule="evenodd"
            d="M5 11.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m-3 1a1 1 0 1 0 0-2 1 1 0 0 0 0 2m0 4a1 1 0 1 0 0-2 1 1 0 0 0 0 2m0 4a1 1 0 1 0 0-2 1 1 0 0 0 0 2"
          />
        </svg>
        <span>{versesCount} Verses</span>
      </div>
    </div>
  );
}
