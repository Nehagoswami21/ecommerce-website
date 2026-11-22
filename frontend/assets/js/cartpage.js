function renderCart() {
  const cart = getCart();
  const container = document.getElementById("cart-items");
  const summary = document.getElementById("cart-summary");

  if (cart.length === 0) {
    container.innerHTML = `<div class="bg-white p-6 rounded shadow text-center text-gray-500">Your cart is empty. <a href="/" class="text-blue-600 hover:underline">Shop now</a></div>`;
    return;
  }

  let total = 0;
  container.innerHTML = cart.map(item => {
    total += item.price * item.quantity;
    return `
      <div class="bg-white rounded shadow p-4 flex justify-between items-center mb-3">
        <div>
          <p class="font-bold text-gray-800">${item.name}</p>
          <p class="text-gray-500 text-sm">$${item.price.toFixed(2)} x ${item.quantity}</p>
        </div>
        <div class="flex items-center gap-3">
          <p class="font-bold text-blue-600">$${(item.price * item.quantity).toFixed(2)}</p>
          <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:text-red-700 text-sm">Remove</button>
        </div>
      </div>
    `;
  }).join("");

  document.getElementById("cart-total").textContent = total.toFixed(2);
  summary.classList.remove("hidden");
}

function removeFromCart(id) {
  const cart = getCart().filter(i => i.id !== id);
  saveCart(cart);
  renderCart();
}

renderCart();
