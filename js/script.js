"use sctrict";

// ===== DOM ELEMENTS =====

// ===== CALCULATIONS =====

async function init() {
  const books = await searchBooks("pride and prejudice");
  console.log(books);
}

async function searchBooks(query) {
  const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=5&fields=key,title,author_name,cover_i,first_publish_year`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    //console.log(result.docs);
    return result.docs;
  } catch (error) {
    console.error(error.message);
  }
}

init();
