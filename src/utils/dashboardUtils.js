
export function getDashboardStats(books) {
  try {
    if (!Array.isArray(books)) {
      throw new Error("Invalid book data provided");
    }

    return {
      total: books.length,
      available: books.filter(
        (book) => book.status === "available"
      ).length,
      issued: books.filter(
        (book) => book.status === "issued"
      ).length,
      overdue: books.filter(
        (book) => book.status === "overdue"
      ).length,
    };
  } catch (error) {
    console.error("Dashboard Statistics Error:", error);

    return {
      total: 0,
      available: 0,
      issued: 0,
      overdue: 0,
    };
  }
}

export function filterDashboardBooks(
  books,
  searchTerm = "",
  status = "all"
) {
  try {
    if (!Array.isArray(books)) {
      throw new Error("Book collection must be an array");
    }

    const search = String(searchTerm).trim().toLowerCase();

    return books.filter((book) => {
      if (!book || typeof book !== "object") {
        return false;
      }

      const title = String(book.title || "").toLowerCase();
      const author = String(book.author || "").toLowerCase();

      const matchesSearch =
        title.includes(search) || author.includes(search);

      const matchesStatus =
        status === "all" || book.status === status;

      return matchesSearch && matchesStatus;
    });
  } catch (error) {
    console.error("Dashboard Filtering Error:", error);
    return [];
  }
}

