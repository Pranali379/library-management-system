
import { useState, useEffect } from "react";

import {
  fetchCharacters,
  validateCharacters,
} from "../utils/characterApi";

import "./CharacterExplorer.css";

function CharacterExplorer() {
  const [characters, setCharacters] = useState([]);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [retryCount, setRetryCount] = useState(0);
  const [completedRequestKey, setCompletedRequestKey] = useState("");

  const requestKey = `${page}-${retryCount}`;
  const loading = completedRequestKey !== requestKey;

  useEffect(() => {
    let cancelled = false;

    async function loadCharacters() {
      try {
        const data = await fetchCharacters(page);
        const validCharacters = validateCharacters(data);

        if (!cancelled) {
          setCharacters(validCharacters);
          setError("");
        }
      } catch (err) {
        console.error("Character Loading Error:", err);

        if (!cancelled) {
          setError("Unable to load characters. Please try again.");
          setCharacters([]);
        }
      } finally {
        if (!cancelled) {
          setCompletedRequestKey(requestKey);
        }
      }
    }

    loadCharacters();

    return () => {
      cancelled = true;
    };
  }, [page, requestKey]);

  const handleRetry = () => {
    setRetryCount((current) => current + 1);
  };

  return (
    <section className="character-section" id="explore">
      <div className="character-heading">
        <span className="section-tag">DISCOVER SOMETHING NEW</span>

        <h2>Explore Characters</h2>

        <p>
          Discover interesting characters through our external
          API integration.
        </p>
      </div>

      {loading && (
        <div className="character-message" role="status">
          <div className="loader"></div>
          <p>Loading characters...</p>
        </div>
      )}

      {!loading && error && (
        <div className="character-message" role="alert">
          <h3>Something went wrong!</h3>
          <p>{error}</p>

          <button type="button" onClick={handleRetry}>
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && characters.length === 0 && (
        <div className="character-message" role="status">
          <p>No characters available.</p>
        </div>
      )}

      {!loading && !error && characters.length > 0 && (
        <>
          <div className="character-grid">
            {characters.map((character) => (
              <article
                className="character-card"
                key={character.id}
              >
                <img
                  src={character.image}
                  alt={character.name}
                  loading="lazy"
                />

                <div className="character-card-info">
                  <h3>{character.name}</h3>

                  <p>
                    <strong>Species:</strong> {character.species}
                  </p>

                  <p>
                    <strong>Origin:</strong>{" "}
                    {character.origin?.name || "Unknown"}
                  </p>

                  <span
                    className={`character-status ${String(
                      character.status || "unknown"
                    ).toLowerCase()}`}
                  >
                    {character.status || "Unknown"}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="character-pagination">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => setPage((current) => current - 1)}
            >
              Previous
            </button>

            <span>Page {page}</span>

            <button
              type="button"
              onClick={() => setPage((current) => current + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </section>
  );
}

export default CharacterExplorer;
