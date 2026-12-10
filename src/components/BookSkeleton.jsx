
import "./BookSkeleton.css";

export default function BookSkeleton() {
  return (
    <div className="book-skeleton" aria-hidden="true">
      <div className="skeleton-cover shimmer"></div>

      <div className="skeleton-details">
        <div className="skeleton-category shimmer"></div>
        <div className="skeleton-title shimmer"></div>
        <div className="skeleton-author shimmer"></div>
        <div className="skeleton-description shimmer"></div>
        <div className="skeleton-link shimmer"></div>
      </div>
    </div>
  );
}
