
export function searchBooks(books, searchTerm = "", category = "All") {
  // Validate books input
  if (!Array.isArray(books)) {
    throw new Error("Books must be an array");
  }

  // Validate search input
  if (typeof searchTerm !== "string") {
    throw new TypeError("Search term must be a string");
  }

  // Validate category input
  if (typeof category !== "string") {
    throw new TypeError("Category must be a string");
  }

  const search = searchTerm.trim().toLowerCase();

  return books.filter((book) => {
    if (
      !book ||
      typeof book.title !== "string" ||
      typeof book.author !== "string"
    ) {
      return false;
    }

    const matchesSearch =
      book.title.toLowerCase().includes(search) ||
      book.author.toLowerCase().includes(search);

    const matchesCategory =
      category === "All" || book.category === category;

    return matchesSearch && matchesCategory;
  });
}
