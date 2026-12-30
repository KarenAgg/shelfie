"use sctrict";

// ===== DOM ELEMENTS =====

// ===== CALCULATIONS =====

async function init() {
  const books = await searchBooks("pride and prejudice");

  const booksResult = books.map((book) => formatBook(book));
  console.log(booksResult);
}

async function searchBooks(query) {
  const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=5&fields=key,title,author_name,cover_i,first_publish_year`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    return result.docs;
  } catch (error) {
    console.error(error.message);
  }
}

function formatBook(apiBook) {
  return {
    id: apiBook.key,
    title: apiBook.title,
    author: apiBook.author_name?.join(", ") ?? "Unknown author",
    year: apiBook.first_publish_year ?? null,
    coverId: apiBook.cover_i ?? null,
  };
}

init();
