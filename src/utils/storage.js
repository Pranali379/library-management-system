
const STORAGE_KEYS = {
  search: "booknest_search",
  category: "booknest_category",
  bookmarks: "booknest_bookmarks",
};

export function getStoredValue(key, fallback) {
  try {
    const value = localStorage.getItem(key);

    if (value === null) return fallback;

    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

export function setStoredValue(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function getSearchPreference() {
  const value = getStoredValue(STORAGE_KEYS.search, "");
  return typeof value === "string" ? value.slice(0, 100) : "";
}

export function getCategoryPreference(categories) {
  const value = getStoredValue(STORAGE_KEYS.category, "All");

  return typeof value === "string" && categories.includes(value)
    ? value
    : "All";
}

export function getBookmarks() {
  const value = getStoredValue(STORAGE_KEYS.bookmarks, []);

  if (!Array.isArray(value)) return [];

  return [...new Set(
    value.filter(
      (id) => Number.isInteger(id) && id > 0
    )
  )];
}

export function saveSearchPreference(value) {
  return setStoredValue(STORAGE_KEYS.search, value);
}

export function saveCategoryPreference(value) {
  return setStoredValue(STORAGE_KEYS.category, value);
}

export function saveBookmarks(value) {
  return setStoredValue(STORAGE_KEYS.bookmarks, value);
}

// Temporary session information
export function startLibrarySession() {
  try {
    const existingSession = sessionStorage.getItem(
      "booknest_session"
    );

    if (!existingSession) {
      sessionStorage.setItem(
        "booknest_session",
        JSON.stringify({
          startedAt: new Date().toISOString(),
        })
      );
    }

    return true;
  } catch {
    return false;
  }
}
