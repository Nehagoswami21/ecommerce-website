function renderCheckout() {
  const cart = getCart();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const container = document.getElementById("checkout-items");

  if (!user) {
    alert("Please login to checkout.");
    location.href = "/login";
    return;
  }

  document.getElementById("user-name").textContent = user.name;

  if (cart.length === 0) {
    container.innerHTML = `<p class="text-gray-500">Your cart is empty.</p>`;
    return;
  }

  let total = 0;
  container.innerHTML = cart.map(item => {
    total += item.price * item.quantity;
    return `
      <div class="flex justify-between py-2 border-b">
        <span class="text-gray-700">${item.name} x${item.quantity}</span>
        <span class="font-bold text-blue-600">$${(item.price * item.quantity).toFixed(2)}</span>
      </div>
    `;
  }).join("");

  document.getElementById("checkout-total").textContent = total.toFixed(2);
}

async function placeOrder() {
  const cart = getCart();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const msgEl = document.getElementById("order-msg");
  const errEl = document.getElementById("order-error");

  if (!user || cart.length === 0) return;

  const payload = {
    user_id: user.user_id,
    items: cart.map(i => ({ product_id: i.id, quantity: i.quantity }))
  };

  try {
    const res = await fetch(`${API}/orders/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      saveCart([]);
      msgEl.textContent = "✅ Order placed successfully!";
      msgEl.classList.remove("hidden");
      errEl.classList.add("hidden");
      setTimeout(() => location.href = "/", 2000);
    } else {
      const data = await res.json();
      errEl.textContent = data.detail || "Failed to place order.";
      errEl.classList.remove("hidden");
    }
  } catch (e) {
    errEl.textContent = "Could not connect to server.";
    errEl.classList.remove("hidden");
  }
}

renderCheckout();
