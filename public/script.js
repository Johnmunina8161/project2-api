const tableBody = document.querySelector('#booksTable tbody');
const form = document.getElementById('bookForm');
const apiUrl = '/api/books';

// Fetch and display all books
async function fetchBooks() {
  tableBody.innerHTML = '';
  const res = await fetch(apiUrl);
  const books = await res.json();

  books.forEach(book => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td><input value="${book.title}"></td>
      <td><input value="${book.author}"></td>
      <td><input type="number" value="${book.publishedYear}"></td>
      <td><input value="${book.genre}"></td>
      <td><input type="number" value="${book.pages}"></td>
      <td><input type="number" value="${book.rating}"></td>
      <td><input value="${book.summary}"></td>
      <td>
        <button onclick="updateBook('${book._id}', this)">Update</button>
        <button onclick="deleteBook('${book._id}')">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

// Add new book
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  const newBook = Object.fromEntries(formData.entries());
  newBook.publishedYear = Number(newBook.publishedYear);
  newBook.pages = Number(newBook.pages);
  newBook.rating = Number(newBook.rating);

  await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newBook)
  });
  form.reset();
  fetchBooks();
});

// Update book
async function updateBook(id, btn) {
  const row = btn.closest('tr');
  const inputs = row.querySelectorAll('input');
  const updatedBook = {
    title: inputs[0].value,
    author: inputs[1].value,
    publishedYear: Number(inputs[2].value),
    genre: inputs[3].value,
    pages: Number(inputs[4].value),
    rating: Number(inputs[5].value),
    summary: inputs[6].value
  };

  await fetch(`${apiUrl}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updatedBook)
  });
  fetchBooks();
}

// Delete book
async function deleteBook(id) {
  await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
  fetchBooks();
}

// Load books on page load
fetchBooks();
