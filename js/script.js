"use sctrict";
// ===== DATA =====

const savedBooks = [];

// ===== DOM ELEMENTS =====

const resultsList = document.querySelector(".search-results");
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector(".search-form__input");
const searchMessage = document.querySelector(".search-message");

// ===== CALCULATIONS =====

function init() {
  searchForm.addEventListener("submit", handleSearch);
}

async function searchBooks(query) {
  const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=5&fields=key,title,author_name,cover_i,first_publish_year`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Response status: ${response.status}`);
  }

  const result = await response.json();
  return result.docs;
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

function createBookCard(book) {
  const card = document.createElement("li");
  card.classList.add("book-card");

  const title = document.createElement("h3");
  title.classList.add("book-card__title");
  title.textContent = book.title;

  const info = document.createElement("p");
  info.classList.add("book-card__info");
  info.textContent = book.year ? `${book.author}, ${book.year}` : book.author;

  if (book.coverId) {
    const cover = document.createElement("img");
    cover.classList.add("book-card__cover");
    cover.src = `https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg`;
    cover.alt = `Cover of ${book.title}`;
    card.append(cover);
  }

  card.append(title, info);
  return card;
}

function renderBooks(books) {
  resultsList.innerHTML = "";

  books.forEach((book) => {
    const bookCard = createBookCard(book);

    resultsList.appendChild(bookCard);
  });
}

async function handleSearch(event) {
  event.preventDefault();

  const search = searchInput.value.trim();

  if (search === "") {
    return showMessage("Please type an author or title");
  }

  showMessage("Searching...");
  try {
    renderBooks([]);
    const books = await searchBooks(search);
    const booksResult = books.map((book) => formatBook(book));
    if (booksResult.length !== 0) {
      renderBooks(booksResult);
      showMessage("");
    } else {
      showMessage("No books found");
    }
  } catch (error) {
    console.error(error.message);
    showMessage("Couldn't reach Open Library");
  }
}

function showMessage(text) {
  searchMessage.textContent = text;
}

function saveBook(book, status) {
  const existingBook = savedBooks.find((savedBook) => savedBook.id === book.id);
  if (existingBook) {
    existingBook.status = status;
  } else {
    savedBooks.push({ ...book, status: status });
  }
}

init();
