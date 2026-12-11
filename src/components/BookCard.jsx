
import { BookOpen, Bookmark } from "lucide-react";

export default function BookCard({
  book,
  isBookmarked = false,
  onToggleBookmark,
}) {
  return (
    <article className="book-card">
      <div className="book-cover">
        <img
          src={book.cover}
          alt={`Cover of ${book.title}`}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = "none";
            event.currentTarget.nextElementSibling.style.display = "flex";
          }}
        />

        <div className="cover-fallback" aria-hidden="true">
          <BookOpen size={38} />
          <span>BookNest</span>
        </div>
      </div>

      <div className="book-details">
        <span className="book-category">{book.category}</span>

        <h3>{book.title}</h3>

        <p className="book-author">
          By {book.author}
        </p>

        <p className="book-description">
          {book.description}
        </p>

        <button
          type="button"
          className="bookmark-button"
          onClick={() => onToggleBookmark?.(book.id)}
          aria-pressed={isBookmarked}
          aria-label={
            isBookmarked
              ? `Remove ${book.title} from bookmarks`
              : `Bookmark ${book.title}`
          }
        >
          <Bookmark size={17} fill={isBookmarked ? "currentColor" : "none"} />
          {isBookmarked ? "Bookmarked" : "Add Bookmark"}
        </button>

        <a href="#contact" className="book-link">
          Learn More →
        </a>
      </div>
    </article>
  );
}
