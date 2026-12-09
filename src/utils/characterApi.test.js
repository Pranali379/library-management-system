
import { describe, it, expect, vi, afterEach } from "vitest";

import {
  fetchCharacters,
  validateCharacters,
} from "./characterApi";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("Character API", () => {
  it("should fetch characters successfully", async () => {
    const mockCharacters = [
      {
        id: 1,
        name: "Rick Sanchez",
        image: "rick.jpg",
      },
    ];

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ results: mockCharacters }),
      })
    );

    const result = await fetchCharacters(1);

    expect(result).toEqual(mockCharacters);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("should reject invalid page input", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    await expect(fetchCharacters("wrong")).rejects.toThrow(
      "Page must be a positive integer"
    );
  });

  it("should handle an empty character array", () => {
    expect(validateCharacters([])).toEqual([]);
  });

  it("should handle a very large character array", () => {
    const largeData = Array.from({ length: 10000 }, (_, index) => ({
      id: index + 1,
      name: `Character ${index + 1}`,
      image: "image.jpg",
    }));

    expect(validateCharacters(largeData)).toHaveLength(10000);
  });

  it("should handle wrong-type input", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    expect(validateCharacters("invalid")).toEqual([]);
    expect(validateCharacters(null)).toEqual([]);
    expect(validateCharacters(123)).toEqual([]);
  });

  it("should remove invalid character records", () => {
    const data = [
      { id: 1, name: "Rick", image: "rick.jpg" },
      { id: "wrong", name: "Invalid", image: "invalid.jpg" },
      null,
    ];

    expect(validateCharacters(data)).toHaveLength(1);
  });

  it("should handle API failure", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
      })
    );

    await expect(fetchCharacters(1)).rejects.toThrow(
      "API request failed: 500"
    );
  });

  it("should handle malformed API response", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ wrong: "data" }),
      })
    );

    await expect(fetchCharacters(1)).rejects.toThrow(
      "Invalid API response format"
    );
  });
});
