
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
  // Normal functionality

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

  it("handles uppercase and lowercase searches", () => {
    expect(searchBooks(sampleBooks, "ATOMIC")).toHaveLength(1);
  });

  it("handles spaces around search input", () => {
    expect(searchBooks(sampleBooks, "  atomic  ")).toHaveLength(1);
  });

  // Empty input edge cases

  it("handles whitespace-only search input", () => {
    expect(searchBooks(sampleBooks, "   ")).toHaveLength(3);
  });

  it("handles an empty books array", () => {
    expect(searchBooks([])).toEqual([]);
  });

  // Very large input edge cases

  it("handles a search term containing 10,000 characters", () => {
    const largeSearch = "a".repeat(10000);

    expect(searchBooks(sampleBooks, largeSearch)).toEqual([]);
  });

  // Wrong-type input edge cases

  it("rejects null search input", () => {
    expect(() => searchBooks(sampleBooks, null))
      .toThrow("Search term must be a string");
  });

  it("rejects numeric search input", () => {
    expect(() => searchBooks(sampleBooks, 123))
      .toThrow("Search term must be a string");
  });

  it("rejects object search input", () => {
    expect(() => searchBooks(sampleBooks, {}))
      .toThrow("Search term must be a string");
  });

  it("rejects array search input", () => {
    expect(() => searchBooks(sampleBooks, []))
      .toThrow("Search term must be a string");
  });

  it("rejects invalid category input", () => {
    expect(() => searchBooks(sampleBooks, "", 123))
      .toThrow("Category must be a string");
  });

  it("rejects non-array books input", () => {
    expect(() => searchBooks(null))
      .toThrow("Books must be an array");
  });

  // Invalid book records

  it("skips invalid book entries safely", () => {
    const books = [
      ...sampleBooks,
      null,
      { title: 123, author: "Test" },
      { title: "Missing Author" },
    ];

    expect(searchBooks(books)).toHaveLength(3);
  });
});
