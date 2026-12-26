import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Flashcards.css";
import deck from "../game/deck.js";
import { preview } from "../api/client";
import { api } from "../api/client";

const CATEGORIES = [
  ["constitution", "Constitution"],
  ["ipc", "IPC"],
  ["crpc", "CrPC"],
  ["cpc", "CPC"],
  ["evidence", "Evidence Act"],
  ["special", "Special Acts"],
];

export default function LawFlashcards() {
  const { category = "ipc" } = useParams();
  const navigate = useNavigate();

  const [cards, setCards] = useState([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    setIndex(0);
    setFlipped(false);

    let live = true;
    const local = () => {
      if (!live) return;
      setCards(deck.filter((c) => c.category === category));
      setLoading(false);
    };
    local();
    if (preview) {
      local();
      return;
    }
    api
      .get(`/law-cards/${category}`)
      .then((res) => {
        if (live) res.data?.length ? setCards(res.data) : local();
      })
      .catch(local)
      .finally(() => {
        if (live) setLoading(false);
      });
    return () => {
      live = false;
    };
  }, [category]);

  const card = cards[index];

  return (
    <div className="flash-container">
      <h1 className="flash-title">{category.toUpperCase()} — INDIAN LAW</h1>
      <p>
        Tap the card to flip. Historical study material. Verify current law
        before relying on these cards.
      </p>

      <div className="flash-categories">
        {CATEGORIES.map(([slug, label]) => (
          <button
            key={slug}
            className={`flash-cat-btn ${category === slug ? "active" : ""}`}
            onClick={() => navigate(`/law-flashcards/${slug}`)}
          >
            {label}
          </button>
        ))}
      </div>

      {loading && <p className="flash-empty">Loading cards…</p>}
      {!loading && error && <p className="flash-empty">{error}</p>}
      {!loading && !error && cards.length === 0 && (
        <p className="flash-empty">No cards in this category yet.</p>
      )}

      {!loading && !error && card && (
        <>
          <div
            className={`flash-card ${flipped ? "flipped" : ""}`}
            tabIndex={0}
            role="button"
            aria-label="Flip card"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setFlipped(!flipped);
              }
            }}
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
            <span>
              {index + 1} / {cards.length}
            </span>
            <button
              onClick={() => {
                setIndex(Math.min(index + 1, cards.length - 1));
                setFlipped(false);
              }}
            >
              Next ▶
            </button>
          </div>
        </>
      )}
    </div>
  );
}
