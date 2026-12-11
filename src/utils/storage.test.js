
import { describe, it, expect, beforeEach } from "vitest";

import {
  getStoredValue,
  setStoredValue,
  getSearchPreference,
  getCategoryPreference,
  getBookmarks,
  saveSearchPreference,
  saveCategoryPreference,
  saveBookmarks,
  startLibrarySession,
} from "./storage";

describe("BookNest Storage", () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it("returns fallback when storage is empty", () => {
    expect(getStoredValue("missing", "default")).toBe("default");
  });

  it("saves and retrieves values", () => {
    setStoredValue("test", { name: "BookNest" });

    expect(getStoredValue("test", null)).toEqual({
      name: "BookNest",
    });
  });

  it("handles corrupted JSON safely", () => {
    localStorage.setItem("broken", "{invalid json");

    expect(getStoredValue("broken", [])).toEqual([]);
  });

  it("saves search preferences", () => {
    saveSearchPreference("Atomic Habits");

    expect(getSearchPreference()).toBe("Atomic Habits");
  });

  it("rejects invalid search preference types", () => {
    localStorage.setItem("booknest_search", "123");

    expect(getSearchPreference()).toBe("");
  });

  it("limits search preferences to 100 characters", () => {
    saveSearchPreference("a".repeat(150));

    expect(getSearchPreference()).toHaveLength(100);
  });

  it("restores valid categories", () => {
    saveCategoryPreference("Technology");

    expect(
      getCategoryPreference(["All", "Technology", "Fiction"])
    ).toBe("Technology");
  });

  it("falls back to All for invalid categories", () => {
    saveCategoryPreference("Unknown");

    expect(
      getCategoryPreference(["All", "Technology"])
    ).toBe("All");
  });

  it("saves and retrieves bookmarks", () => {
    saveBookmarks([1, 2, 3]);

    expect(getBookmarks()).toEqual([1, 2, 3]);
  });

  it("removes duplicate bookmark IDs", () => {
    saveBookmarks([1, 1, 2, 2]);

    expect(getBookmarks()).toEqual([1, 2]);
  });

  it("ignores invalid bookmark IDs", () => {
    saveBookmarks([1, -2, "3", null, 4]);

    expect(getBookmarks()).toEqual([1, 4]);
  });

  it("handles invalid bookmark storage", () => {
    localStorage.setItem("booknest_bookmarks", "invalid");

    expect(getBookmarks()).toEqual([]);
  });

  it("handles a large bookmarks array", () => {
    saveBookmarks(Array.from({ length: 10000 }, (_, i) => i + 1));

    expect(getBookmarks()).toHaveLength(10000);
  });

  it("starts a temporary session", () => {
    expect(startLibrarySession()).toBe(true);

    const session = JSON.parse(
      sessionStorage.getItem("booknest_session")
    );

    expect(session.startedAt).toBeTruthy();
  });

  it("does not overwrite an existing session", () => {
    sessionStorage.setItem(
      "booknest_session",
      JSON.stringify({ startedAt: "existing-session" })
    );

    startLibrarySession();

    expect(
      JSON.parse(sessionStorage.getItem("booknest_session")).startedAt
    ).toBe("existing-session");
  });
});