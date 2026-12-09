
import { describe, it, expect, vi, afterEach } from "vitest";

import {
  getDashboardStats,
  filterDashboardBooks,
} from "./dashboardUtils";

import books from "../data/books";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Dashboard Statistics", () => {
  it("should calculate total books correctly", () => {
    const stats = getDashboardStats(books);

    expect(stats.total).toBe(6);
  });

  it("should calculate available, issued and overdue books", () => {
    const stats = getDashboardStats(books);

    expect(stats.available).toBe(3);
    expect(stats.issued).toBe(2);
    expect(stats.overdue).toBe(1);
  });

  it("should handle invalid book data without crashing", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    const stats = getDashboardStats(null);

    expect(stats.total).toBe(0);
    expect(stats.available).toBe(0);
    expect(stats.issued).toBe(0);
    expect(stats.overdue).toBe(0);
    expect(console.error).toHaveBeenCalled();
  });
});

describe("Dashboard Book Filtering", () => {
  it("should search books by title", () => {
    const result = filterDashboardBooks(
      books,
      "Atomic Habits"
    );

    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("Atomic Habits");
  });

  it("should search books by author", () => {
    const result = filterDashboardBooks(
      books,
      "James Clear"
    );

    expect(result).toHaveLength(1);
    expect(result[0].author).toBe("James Clear");
  });

  it("should filter available books", () => {
    const result = filterDashboardBooks(
      books,
      "",
      "available"
    );

    expect(result).toHaveLength(3);
  });

  it("should filter issued books", () => {
    const result = filterDashboardBooks(
      books,
      "",
      "issued"
    );

    expect(result).toHaveLength(2);
  });

  it("should filter overdue books", () => {
    const result = filterDashboardBooks(
      books,
      "",
      "overdue"
    );

    expect(result).toHaveLength(1);
  });

  it("should combine search and status filters", () => {
    const result = filterDashboardBooks(
      books,
      "James Clear",
      "available"
    );

    expect(result).toHaveLength(1);
  });

  it("should return an empty array for invalid data", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    const result = filterDashboardBooks(null);

    expect(result).toEqual([]);
    expect(console.error).toHaveBeenCalled();
  });
});
