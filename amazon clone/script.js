// PRODUCTS ARRAY - mapping box titles to dummy product names
const products = Array.from(document.querySelectorAll(".box")).map(box => ({
    name: box.querySelector("h2").innerText,
    element: box
}));

// Search Functionality
const searchInput = document.querySelector(".search-input");
const searchIcon = document.querySelector(".search-icon");

searchIcon.addEventListener("click", () => {
    const query = searchInput.value.toLowerCase();
    products.forEach(product => {
        const matches = product.name.toLowerCase().includes(query);
        product.element.style.display = matches ? "block" : "none";
    });
});



// Add to Cart with localStorage
function addToCart(productName) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(productName);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(`${productName} added to cart`);
}
//Add to wishlist
function addToWishlist(productName) {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  if (!wishlist.includes(productName)) {
    wishlist.push(productName);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    alert(`${productName} added to wishlist!`);
  } else {
    alert(`${productName} is already in your wishlist.`);
  }
}


// Show item count in navbar
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const navCart = document.querySelector(".nav-cart");
    navCart.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Cart (${cart.length})`;
}

// Initial update on page load
updateCartCount();

const suggestionsContainer = document.querySelector(".search-suggestions");
const input = document.querySelector(".search-input");

// Get product names from your DOM
const productNames = Array.from(document.querySelectorAll(".box h2")).map(el => el.innerText);

// Debounce function
function debounce(func, delay) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), delay);
  };
}

// Show suggestions
function showSuggestions() {
  const query = input.value.toLowerCase();
  if (!query) {
    suggestionsContainer.style.display = "none";
    return;
  }

  const matches = productNames.filter(name => name.toLowerCase().includes(query));

  if (matches.length === 0) {
    suggestionsContainer.style.display = "none";
    return;
  }

  suggestionsContainer.innerHTML = matches
    .map(name => `<div class="suggestion-item">${name}</div>`)
    .join("");

  suggestionsContainer.style.display = "block";

  // Click to select
  document.querySelectorAll(".suggestion-item").forEach(item => {
    item.addEventListener("click", () => {
      input.value = item.innerText;
      suggestionsContainer.style.display = "none";
    });
  });
}

// Attach input listener
input.addEventListener("input", debounce(showSuggestions, 300));

// Hide when clicked elsewhere
document.addEventListener("click", (e) => {
  if (!e.target.closest(".nav-search")) {
    suggestionsContainer.style.display = "none";
  }
});
// Add "Add to Cart" and "Add to Wishlist" buttons dynamically
products.forEach(product => {
  const container = product.element.querySelector(".box-content");

  // Add to Cart Button
  const cartBtn = document.createElement("button");
  cartBtn.innerText = "Add to Cart";
  cartBtn.classList.add("add-to-cart-btn");
  cartBtn.addEventListener("click", () => addToCart(product.name));

  // Wishlist Button
  const wishBtn = document.createElement("span");
  wishBtn.innerHTML = "❤️";
  wishBtn.classList.add("wishlist-icon");
  wishBtn.title = "Add to Wishlist";
  wishBtn.addEventListener("click", () => addToWishlist(product.name));

  // Button Container
  const btnRow = document.createElement("div");
  btnRow.style.display = "flex";
  btnRow.style.justifyContent = "space-between";
  btnRow.style.alignItems = "center";
  btnRow.appendChild(cartBtn);
  btnRow.appendChild(wishBtn);

  container.appendChild(btnRow);
});

