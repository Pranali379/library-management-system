
import { useState, useMemo } from "react";
import booksData from "../data/books";
import {
  getDashboardStats,
  filterDashboardBooks,
} from "../utils/dashboardUtils";
import "./Dashboard.css";

function Dashboard({ books = booksData }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const stats = useMemo(() => {
    try {
      return getDashboardStats(books);
    } catch (error) {
      console.error("Dashboard Stats Error:", error);
      return {
        total: 0,
        available: 0,
        issued: 0,
        overdue: 0,
      };
    }
  }, [books]);

  const filteredBooks = useMemo(() => {
    try {
      return filterDashboardBooks(
        books,
        searchTerm,
        selectedStatus
      );
    } catch (error) {
      console.error("Dashboard Search Error:", error);
      return [];
    }
  }, [books, searchTerm, selectedStatus]);

  const handleSearch = (event) => {
    try {
      setSearchTerm(event.target.value);
    } catch (error) {
      console.error("Search Input Error:", error);
    }
  };

  const handleStatusChange = (status) => {
    try {
      setSelectedStatus(status);
    } catch (error) {
      console.error("Status Filter Error:", error);
    }
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedStatus("all");
  };

  const statCards = [
    {
      label: "Total Books",
      value: stats.total,
      icon: "📚",
      color: "blue",
    },
    {
      label: "Available Books",
      value: stats.available,
      icon: "📗",
      color: "green",
    },
    {
      label: "Issued Books",
      value: stats.issued,
      icon: "📖",
      color: "orange",
    },
    {
      label: "Overdue Books",
      value: stats.overdue,
      icon: "⚠️",
      color: "red",
    },
  ];

  return (
    <section className="dashboard-section" id="dashboard">
      <div className="dashboard-heading">
        <span className="section-tag">LIBRARY OVERVIEW</span>
        <h2>Library Dashboard</h2>
        <p>
          Monitor your library collection and track book availability
          in real time.
        </p>
      </div>

      <div className="dashboard-stats">
        {statCards.map((card) => (
          <div
            className={`stat-card ${card.color}`}
            key={card.label}
          >
            <div className="stat-icon">{card.icon}</div>
            <div>
              <h3>{card.value}</h3>
              <p>{card.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-library">
        <div className="dashboard-list-heading">
          <div>
            <h3>Book Activity</h3>
            <p>Search and filter your library collection.</p>
          </div>
          <span className="book-count">
            {filteredBooks.length} Results
          </span>
        </div>

        <div className="dashboard-controls">
          <input
            type="search"
            placeholder="Search title or author..."
            value={searchTerm}
            onChange={handleSearch}
            maxLength={100}
            aria-label="Search dashboard books"
          />

          <div className="dashboard-filters">
            {["all", "available", "issued", "overdue"].map(
              (status) => (
                <button
                  key={status}
                  type="button"
                  className={
                    selectedStatus === status ? "active" : ""
                  }
                  onClick={() => handleStatusChange(status)}
                  aria-pressed={selectedStatus === status}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              )
            )}
          </div>
        </div>

        <div className="dashboard-book-list" aria-live="polite">
          {filteredBooks.length > 0 ? (
            filteredBooks.map((book) => (
              <div className="dashboard-book" key={book.id}>
                <div className="dashboard-book-info">
                  <h4>{book.title}</h4>
                  <p>{book.author}</p>
                  <span>{book.category}</span>
                </div>

                <span
                  className={`book-status ${book.status}`}
                >
                  {book.status}
                </span>
              </div>
            ))
          ) : (
            <div className="dashboard-empty">
              <p>No matching books found.</p>
              <button type="button" onClick={clearFilters}>
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
