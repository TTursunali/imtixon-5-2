

async function loadBooks() {
  try {
   
    const res = await fetch('http://localhost:5000/api/books');
    const books = await res.json();

    const gallery = document.querySelector('main'); 

    books.forEach(book => {
      // Card yaratish
      const a = document.createElement('a');
      a.href = `detail.html?book=${book.id}`;
      a.className = 'card';
      a.innerHTML = `
        <img src="${book.img}" alt="${book.name}">
        <p>${book.name}</p>
      `;
      gallery.appendChild(a);
    });
  } catch (err) {
    console.error("Kitoblar yuklanmadi:", err);
  }
}


document.addEventListener('DOMContentLoaded', loadBooks);
