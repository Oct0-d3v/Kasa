import { useState } from "react";
import Arrow from '../../assets/Arrow.png'
import './Collapse.scss'

function Collapse({ titre, children }) {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="collapse">
      <div className="collapse_header">
        <span className="collapse_title">{titre}</span>
        <button 
          className="collapse_button"
          type="button" 
          onClick={() => setIsOpen((prev) => !prev)}>
          <img 
            className={`collapse_arrow ${isOpen ? "is-open" : ""}`}
            src={Arrow} 
            alt={isOpen ? "Fermer" : "Ouvrir"} 
          />
        </button>
      </div>

      {isOpen && (
        <div className="collapse_content"
        style={{
          overflow: "hidden",
          display: "grid",
          gridTemplateRows: isOpen ? "1fr" : "0fr",
          transition: "grid-template-rows 0.25s ease",
        }}>
        {children}
      </div>
    )}
    </div>
  );
}

export default Collapse