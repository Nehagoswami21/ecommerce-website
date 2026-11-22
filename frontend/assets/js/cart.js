const API = "http://127.0.0.1:8000";

function getCart() {
  return JSON.parse(localStorage.getItem("cart") || "[]");
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function addToCart(product) {
  if (product.stock === 0) return;
  const cart = getCart();
  const existing = cart.find(i => i.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart(cart);
  showToast(`✅ ${product.name} added to cart!`);
}

function updateCartCount() {
  const cart = getCart();
  const total = cart.reduce((sum, i) => sum + i.quantity, 0);
  const el = document.getElementById("cart-count");
  if (el) el.textContent = total;
}

function updateAuthLink() {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const el = document.getElementById("auth-link");
  if (!el) return;
  if (user) {
    el.textContent = `Logout (${user.name})`;
    el.href = "#";
    el.onclick = () => { localStorage.removeItem("user"); location.href = "/"; };
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 3000);
}

updateCartCount();
updateAuthLink();
