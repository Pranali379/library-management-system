
export function searchBooks(books, searchTerm = "", category = "All") {
  if (!Array.isArray(books)) {
    throw new Error("Books must be an array");
  }

  const search = searchTerm.trim().toLowerCase();

  return books.filter((book) => {
    if (!book || typeof book.title !== "string" || typeof book.author !== "string") {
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
