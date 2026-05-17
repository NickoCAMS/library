const myLibrary = [];


function book(title, author, pages, read) {

  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

book.prototype.toggleRead = function() {
  this.read = !this.read;
}

function addBookToLibrary(title, author, pages, read) {

  const newBook = new book(title, author, pages, read);
  myLibrary.push(newBook);
}

addBookToLibrary("Il Signore degli Anelli", "J.R.R. Tolkien", 1200, true);
addBookToLibrary("Lo Hobbit", "J.R.R. Tolkien", 300, false);

const container = document.getElementById("libreria-container");

function showBooks() {

  container.innerHTML = "";

  myLibrary.forEach(book => {

    const card = document.createElement("div");
    card.classList.add("book-card");

    card.setAttribute("data-id", book.id);


    card.innerHTML = `
            <h3>${book.title}</h3>
            <p><strong>Autore:</strong> ${book.author}</p>
            <p><strong>Pagine:</strong> ${book.pages}</p>
            <p><strong>Stato:</strong> <span class="stato-testo">${book.read ? "Letto" : "Non letto"}</span></p>
            <button class="btn-toggle-letto">${book.read ? "Segna come da leggere" : "Segna come letto"}</button>
            <button class="btn-rimuovi">Rimuovi</button>
        `;

    card.querySelector(".btn-rimuovi").addEventListener("click", () => {
      removeBook(book.id);
    })

    card.querySelector(".btn-toggle-letto").addEventListener("click", () => {
      book.toggleRead();

      showBooks();
    })

    container.appendChild(card);

  })
}

function removeBook(id) {
  const index = myLibrary.findIndex(book => book.id === id);

  if (index != -1) {
    myLibrary.splice(index, 1);

    showBooks();
  }
}

const bookDialog = document.getElementById("dialog-libro");
const btnNewBook = document.getElementById("btn-nuovo-libro");
const btnClose = document.getElementById("btn-chiudi");
const bookForm = document.getElementById("form-libro");

btnNewBook.addEventListener("click", () => {

  bookDialog.showModal();
})

btnClose.addEventListener("click", () => {

  bookDialog.close();
  bookForm.reset();
})

bookForm.addEventListener("submit", (e) => {

  e.preventDefault();

  const title = document.getElementById("titolo").value;
  const author = document.getElementById("autore").value;
  const pages = parseInt(document.getElementById("pagine").value);
  const read = document.getElementById("letto").checked;

  addBookToLibrary(title, author, pages, read);
  showBooks();
  btnClose.click();
})

showBooks();
