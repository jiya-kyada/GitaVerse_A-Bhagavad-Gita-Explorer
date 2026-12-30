import React from "react";
import { pickTranslation } from "./api";
import { useAppContext } from "./AppContext";

function VerseCard({ verse, onClick }) {
  const { language } = useAppContext();
  const translation = pickTranslation(verse, language);

  return (
    <div className="col-md-12 mb-3">
      <div
        className="card3 shadow-sm p-3"
        onClick={onClick}
        style={{ cursor: "pointer" }}
      >
        <div className="d-flex align-items-start ">

          <div
            style={{
              color: 'orange',
              fontSize: 'large',
              width: '100px',
              minWidth: '100px',
              marginRight: '20px',
              whiteSpace: 'nowrap',
            }}
          >
            VERSE {verse.verse_number}
          </div>

          <div style={{ flex: 1, marginLeft: '40px' }}>
            {translation ? (
              <p className="mb-0">{translation.description}</p>
            ) : (
              <p className="text-muted mb-0">No translation available.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default VerseCard;
