// -------- LOGIN / SIGNUP ----------
function toggleForm() {
  document.getElementById("login-container").style.display =
    document.getElementById("login-container").style.display === "none" ? "block" : "none";
  document.getElementById("signup-container").style.display =
    document.getElementById("signup-container").style.display === "none" ? "block" : "none";
}

function signUpUser() {
  let email = document.getElementById("signup-email").value;
  let password = document.getElementById("signup-password").value;

  if (localStorage.getItem(email)) {
    document.getElementById("signup-error").style.display = "block";
    return false;
  }

  localStorage.setItem(email, password);
  alert("Sign up successful! You can now log in.");
  toggleForm();
  return false;
}

function loginUser() {
  let email = document.getElementById("login-email").value;
  let password = document.getElementById("login-password").value;

  if (localStorage.getItem(email) === password) {
    window.location.href = "books.html";
  } else {
    document.getElementById("login-error").style.display = "block";
  }
  return false;
}

// -------- BOOKS & CART ----------
function addToCart(title, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ title, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`✅ "${title}" has been added to your cart!`);
}

function openBook(link) {
  window.open(link, "_blank");
}

function checkout() {
  window.location.href = "payment.html";
}

// -------- CART PAGE ----------
window.onload = function() {
  if (document.getElementById("cart-items")) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const list = document.getElementById("cart-items");
    let total = 0;

    cart.forEach(item => {
      const li = document.createElement("li");
      li.textContent = `${item.title} - $${item.price}`;
      list.appendChild(li);
      total += item.price;
    });

    document.getElementById("total-price").textContent = `Total: $${total}`;
  }
};

// -------- PAYMENT ----------
function applyDiscount() {
  const code = document.getElementById("discount-code").value.trim().toUpperCase();
  const amount = parseFloat(localStorage.getItem("total")) || 0;
  let discount = 0;

  if (code === "BOOK10") discount = amount * 0.1;
  else alert("Invalid code!");

  document.getElementById("amount").value = amount - discount;
}

function completePayment() {
  alert("Payment successful! Thank you for shopping at BookNest.");
  localStorage.removeItem("cart");
  window.location.href = "books.html";
}
// ---------- CATEGORY PAGE ----------
const booksData = {
  educational: [
    { title: "Introduction to Computer Science", price: 15, img: "edu1.jpg", link: "https://cs.harvard.edu/malan/publications/cs50.pdf" },
    { title: "Physics Fundamentals", price: 20, img: "edu2.jpg", link: "#" },
    { title: "Mathematics Simplified", price: 18, img: "edu3.jpg", link: "#" },
  ],
  fiction: [
    { title: "Harry Potter", price: 25, img: "fic1.jpg", link: "#" },
    { title: "The Hobbit", price: 22, img: "fic2.jpg", link: "#" },
    { title: "The Alchemist", price: 20, img: "fic3.jpg", link: "#" },
  ],
  programming: [
    { title: "Learn Python the Hard Way", price: 30, img: "prog1.jpg", link: "#" },
    { title: "JavaScript for Beginners", price: 28, img: "prog2.jpg", link: "#" },
    { title: "React in Action", price: 35, img: "prog3.jpg", link: "#" },
  ],
  comics: [
    { title: "Marvel Avengers", price: 15, img: "comic1.jpg", link: "#" },
    { title: "Batman: The Dark Knight", price: 18, img: "comic2.jpg", link: "#" },
    { title: "Spider-Man Adventures", price: 16, img: "comic3.jpg", link: "#" },
  ],
};

window.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const type = params.get("type");
  const container = document.getElementById("book-list");
  const title = document.getElementById("category-title");

  if (type && booksData[type]) {
    title.textContent = type.charAt(0).toUpperCase() + type.slice(1) + " Books";
    booksData[type].forEach(book => {
      const div = document.createElement("div");
      div.classList.add("book-card");
      div.innerHTML = `
        <img src="${book.img}">
        <h3>${book.title}</h3>
        <p>$${book.price}</p>
        <button onclick="openBook('${book.link}')">Open</button>
        <button onclick="addToCart('${book.title}', ${book.price})">Add to Cart</button>
      `;
      container.appendChild(div);
    });
  } else if (title) {
    title.textContent = "No category found";
  }
});
