
const API_URL = "https://rickandmortyapi.com/api/character";

export async function fetchCharacters(page = 1) {
  try {
    if (
      typeof page !== "number" ||
      !Number.isInteger(page) ||
      page < 1
    ) {
      throw new TypeError("Page must be a positive integer");
    }

    const response = await fetch(`${API_URL}?page=${page}`);

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    const data = await response.json();

    if (!data || !Array.isArray(data.results)) {
      throw new Error("Invalid API response format");
    }

    return data.results;
  } catch (error) {
    console.error("Character API Error:", error);
    throw error;
  }
}

export function validateCharacters(characters) {
  try {
    if (!Array.isArray(characters)) {
      throw new TypeError("Characters must be an array");
    }

    return characters.filter(
      (character) =>
        character &&
        typeof character === "object" &&
        typeof character.id === "number" &&
        typeof character.name === "string" &&
        typeof character.image === "string"
    );
  } catch (error) {
    console.error("Character Validation Error:", error);
    return [];
  }
}
