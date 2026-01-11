import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./Flashcards.css"; // reuse same CSS

export default function LawFlashcards() {
  const { category = "ipc" } = useParams();

  const [cards, setCards] = useState([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:5000/api/law-cards/${category}`)
      .then(res => res.json())
      .then(data => setCards(data));
  }, [category]);

  if (!cards.length) {
    return <div className="flash-loading">Loading law cards...</div>;
  }

  const card = cards[index];

  return (
    <div className="flash-container">
      <h1 className="flash-title">
        {category.toUpperCase()} – INDIAN LAW
      </h1>

      <div
        className={`flash-card ${flipped ? "flipped" : ""}`}
        onClick={() => setFlipped(!flipped)}
      >
        <div className="flash-front">
          <h3>{card.actName}</h3>
          <p>{card.sectionOrArticle}</p>
        </div>

        <div className="flash-back">
          <p>{card.brief}</p>
        </div>
      </div>

      <div className="flash-controls">
        <button
          onClick={() => {
            setIndex(Math.max(index - 1, 0));
            setFlipped(false);
          }}
        >
          ◀ Prev
        </button>

        <span>{index + 1} / {cards.length}</span>

        <button
          onClick={() => {
            setIndex(Math.min(index + 1, cards.length - 1));
            setFlipped(false);
          }}
        >
          Next ▶
        </button>
      </div>
    </div>
  );
}
