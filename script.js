let books = [];
let ascending = true;

// Elements
const form = document.getElementById("bookForm");
const bookList = document.getElementById("bookList");
const sortBtn = document.getElementById("sortBtn");
const filterSelect = document.getElementById("filter");

// Add Book
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const category = document.getElementById("category").value;

    const book = {
        title,
        author,
        category,
        imageUrl: "https://m.media-amazon.com/images/I/71ZB18P3inL._SY522_.jpg"
    };

    books.push(book);
    renderBooks(books);

    form.reset();
});

// Render Books
function renderBooks(data) {
    bookList.innerHTML = "";

    data.forEach((book, index) => {
        const card = document.createElement("div");
        card.className = "book-card";

        card.innerHTML = `
            <img src="${book.imageUrl}" alt="Book Image">
            <h3>${book.title}</h3>
            <p><strong>Author:</strong> ${book.author}</p>
            <p><strong>Category:</strong> ${book.category}</p>
            <button onclick="deleteBook(${index})">Delete</button>
        `;

        bookList.appendChild(card);
    });
}

// Delete book
function deleteBook(index) {
    books.splice(index, 1);
    renderBooks(books);
}

// Sort Functionality
sortBtn.addEventListener("click", () => {
    books.sort((a, b) => {
        if (ascending) {
            return a.title.localeCompare(b.title);
        } else {
            return b.title.localeCompare(a.title);
        }
    });

    ascending = !ascending;
    sortBtn.textContent = ascending ? "Sort A → Z" : "Sort Z → A";
    renderBooks(books);
});

// Filter
filterSelect.addEventListener("change", () => {
    let value = filterSelect.value;

    if (value === "All") {
        renderBooks(books);
    } else {
        const filtered = books.filter(book => book.category === value);
        renderBooks(filtered);
    }
});
