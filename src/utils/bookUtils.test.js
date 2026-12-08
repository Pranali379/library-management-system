
import { describe, it, expect } from "vitest";
import { searchBooks } from "./bookUtils";

const sampleBooks = [
  {
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Development",
  },
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Technology",
  },
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "Fiction",
  },
];

describe("BookNest search and filter", () => {
  it("returns all books when search is empty", () => {
    expect(searchBooks(sampleBooks)).toHaveLength(3);
  });

  it("finds a book by title", () => {
    expect(searchBooks(sampleBooks, "atomic")).toHaveLength(1);
  });

  it("finds a book by author", () => {
    expect(searchBooks(sampleBooks, "Paulo")).toHaveLength(1);
  });

  it("filters books by category", () => {
    const result = searchBooks(sampleBooks, "", "Technology");
    expect(result[0].title).toBe("Clean Code");
  });

  it("combines search and category filters", () => {
    const result = searchBooks(sampleBooks, "clean", "Technology");
    expect(result).toHaveLength(1);
  });

  it("returns an empty array when no book matches", () => {
    expect(searchBooks(sampleBooks, "unknown")).toHaveLength(0);
  });

  it("handles invalid book entries safely", () => {
    const books = [...sampleBooks, null, { title: 123, author: "Test" }];
    expect(searchBooks(books)).toHaveLength(3);
  });

  it("throws an error when books is not an array", () => {
    expect(() => searchBooks(null)).toThrow("Books must be an array");
  });
});
