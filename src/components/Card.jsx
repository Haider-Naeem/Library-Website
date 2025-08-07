import React, { useState } from "react";
import "./Card.css";
import Button from "./Button";

const Card = ({ title, author, cover, onView, onDownload }) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="card-container" onClick={() => setFlipped(!flipped)}>
      <div className={`card-inner ${flipped ? "flipped" : ""}`}>
        <div className="card-front">
          <img src={cover} alt="cover" />
          <h3>{title}</h3>
          <p>{author}</p>
        </div>
        <div className="card-back">
          <Button onClick={onView}>View Online</Button>
          <Button onClick={onDownload} variant="secondary">
            Download
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Card;
