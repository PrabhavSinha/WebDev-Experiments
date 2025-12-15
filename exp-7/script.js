// Book data
const books = [
  { title: "The Alchemist", author: "Paulo Coelho", price: "₹350" },
  { title: "Atomic Habits", author: "James Clear", price: "₹420" },
  { title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", price: "₹390" },
  { title: "Think Like a Monk", author: "Jay Shetty", price: "₹450" }
];

// Function to display books
function displayBooks() {
  const bookList = document.getElementById("bookList");

  for (let i = 0; i < books.length; i++) {
    const book = books[i];

    bookList.innerHTML += `
      <div class="col-sm-6 col-md-4 col-lg-3 mb-4">
        <div class="book-card">
          <p class="book-title">${book.title}</p>
          <p class="book-author">by ${book.author}</p>
          <p class="book-price">${book.price}</p>
        </div>
      </div>
    `;
  }
}

// Call function
displayBooks();
