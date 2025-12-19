const books = {
  harry: {
    name: "Harry Potter",
    img: "./images/OIP (2).webp",
    desc: "Harry Potter — sehrgar bola haqidagi mashhur fantastik roman. U Hogwarts maktabida sehr o‘rganadi."
  },
  lotr: {
    name: "Lord of the Rings",
    img: "./images/images.webp",
    desc: "Lord of the Rings — yaxshilik va yovuzlik o‘rtasidagi buyuk jang haqida epik asar."
  },
  hobbit: {
    name: "The Hobbit",
    img: "./images/images (1).webp",
    desc: "The Hobbit — Bilbo Bagginsning sarguzashtlari va ajdar bilan bo‘lgan sayohati haqida."
  },
  got: {
    name: "Game of Thrones",
    img: "./images/MV5BMTNhMDJmNmYtNDQ5OS00ODdlLWE0ZDAtZTgyYTIwNDY3OTU3XkEyXkFqcGc@._V1_.jpg",
    desc: "Game of Thrones — taxt uchun kurash, siyosat va urushlar haqida mashhur asar."
  }
};

// URL dan book parametri olish
const params = new URLSearchParams(window.location.search);
const bookKey = params.get("book");

const book = books[bookKey];

if (book) {
  document.getElementById("book-title").textContent = book.name;
  document.getElementById("book-name").textContent = book.name;
  document.getElementById("book-img").src = book.img;
  document.getElementById("book-desc").textContent = book.desc;
} 
// Orqaga qaytish
function goBack() {
  window.location.href = "index.html";
}



