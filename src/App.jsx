
import { useState, useMemo, useCallback, useEffect } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import BookCard from "./components/BookCard";
import About from "./components/About";
import Footer from "./components/Footer";
import Dashboard from "./components/Dashboard";
import CharacterExplorer from "./components/CharacterExplorer";
import Toast from "./components/Toast";
import BookSkeleton from "./components/BookSkeleton";

import books from "./data/books";
import { handleError } from "./utils/errorHandler";
import { searchBooks } from "./utils/bookUtils";

import {
  getSearchPreference,
  getCategoryPreference,
  getBookmarks,
  saveSearchPreference,
  saveCategoryPreference,
  saveBookmarks,
  startLibrarySession,
} from "./utils/storage";

import "./App.css";

const categories = [
  "All",
  ...new Set(
    books
      .filter((book) => book && typeof book.category === "string")
      .map((book) => book.category)
  ),
];

function App() {
  const [searchTerm, setSearchTerm] = useState(getSearchPreference);

  const [selectedCategory, setSelectedCategory] = useState(
    () => getCategoryPreference(categories)
  );

  const [bookmarks, setBookmarks] = useState(getBookmarks);

  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState(null);

  // Persist user preferences
  useEffect(() => {
    saveSearchPreference(searchTerm);
  }, [searchTerm]);

  useEffect(() => {
    saveCategoryPreference(selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    saveBookmarks(bookmarks);
  }, [bookmarks]);

  // Start temporary browser session
  useEffect(() => {
    startLibrarySession();
  }, []);

  const catalogue = useMemo(() => {
    try {
      const filtered = searchBooks(
        books,
        searchTerm,
        selectedCategory
      );

      return { filtered, error: null };
    } catch (error) {
      const result = handleError(error, "Book Catalogue");

      return {
        filtered: [],
        error: result.message,
      };
    }
  }, [searchTerm, selectedCategory]);

  const closeToast = useCallback(() => {
    setToast(null);
  }, []);

  const showToast = useCallback((type, message) => {
    setToast({ type, message });
  }, []);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setSearchTerm("");

    showToast(
      "success",
      category === "All"
        ? "Showing all books."
        : `Showing ${category} books.`
    );

    document.getElementById("books")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");

    showToast("success", "All filters have been cleared!");
  };

  const handleSearchChange = (value) => {
    setIsLoading(true);
    setSearchTerm(value);

    setTimeout(() => {
      setIsLoading(false);
    }, 350);
  };

  const toggleBookmark = (bookId) => {
    setBookmarks((previous) => {
      const isBookmarked = previous.includes(bookId);

      const updated = isBookmarked
        ? previous.filter((id) => id !== bookId)
        : [...previous, bookId];

      showToast(
        "success",
        isBookmarked
          ? "Book removed from bookmarks."
          : "Book added to bookmarks."
      );

      return updated;
    });
  };

  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <Dashboard books={books} />

        <CharacterExplorer />

        <Categories onSelectCategory={handleCategorySelect} />

        <section className="catalogue-section" id="books">
          <div className="section-heading">
            <span className="section-tag">OUR COLLECTION</span>

            <h2>Explore Our Library</h2>

            <p>
              Find your next favourite book from our
              carefully selected collection.
            </p>
          </div>

          <div className="catalogue-controls">
            <div className="search-container">
              <input
                type="search"
                placeholder="Search by book title or author..."
                value={searchTerm}
                maxLength={100}
                onChange={(event) =>
                  handleSearchChange(event.target.value)
                }
                aria-label="Search books by title or author"
              />
            </div>

            <div className="category-filters">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={
                    selectedCategory === category
                      ? "category-button selected"
                      : "category-button"
                  }
                  onClick={() => handleCategorySelect(category)}
                  aria-pressed={selectedCategory === category}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="catalogue-info">
            <p aria-live="polite">
              Showing {catalogue.filtered.length} books
            </p>
            <p>
              Bookmarks: {bookmarks.length}
            </p>
          </div>

          {catalogue.error ? (
            <div className="empty-state" role="alert">
              {catalogue.error}
            </div>
          ) : isLoading ? (
            <div className="books-grid" aria-label="Loading books">
              {Array.from({ length: 6 }).map((_, index) => (
                <BookSkeleton key={index} />
              ))}
            </div>
          ) : catalogue.filtered.length > 0 ? (
            <div className="books-grid">
              {catalogue.filtered.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  isBookmarked={bookmarks.includes(book.id)}
                  onToggleBookmark={toggleBookmark}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state" role="status">
              <h3>No Books Found</h3>

              <p>
                Try another title, author or category.
              </p>

              <button
                className="reset-button"
                onClick={clearFilters}
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>

        <About />
      </main>

      <Footer />

      <Toast toast={toast} onClose={closeToast} />
    </>
  );
}

export default App;
