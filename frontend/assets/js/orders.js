async function loadOrders() {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const container = document.getElementById("orders-container");

  if (!user) {
    container.innerHTML = `<div class="bg-white p-6 rounded shadow text-center text-gray-500">Please <a href="/login" class="text-blue-600 hover:underline">login</a> to view your orders.</div>`;
    return;
  }

  try {
    const [ordersRes, productsRes] = await Promise.all([
      fetch(`${API}/orders/${user.user_id}`),
      fetch(`${API}/products/`)
    ]);

    const orders = await ordersRes.json();
    const products = await productsRes.json();
    const productMap = {};
    products.forEach(p => productMap[p.id] = p);

    if (orders.length === 0) {
      container.innerHTML = `<div class="bg-white p-6 rounded shadow text-center text-gray-500">No orders yet. <a href="/" class="text-blue-600 hover:underline">Start shopping</a></div>`;
      return;
    }

    container.innerHTML = orders.map(order => {
      const total = order.items.reduce((sum, item) => {
        const p = productMap[item.product_id];
        return sum + (p ? p.price * item.quantity : 0);
      }, 0);

      return `
        <div class="bg-white rounded shadow p-6 mb-4">
          <div class="flex justify-between items-center mb-3">
            <h3 class="font-bold text-gray-800 text-lg">Order #${order.id}</h3>
            <span class="bg-yellow-100 text-yellow-700 text-xs font-semibold px-3 py-1 rounded-full">Pending</span>
          </div>
          <div class="divide-y">
            ${order.items.map(item => {
              const p = productMap[item.product_id];
              return `
                <div class="flex justify-between py-2 text-gray-600">
                  <span>${p ? p.name : `Product #${item.product_id}`}</span>
                  <span class="text-gray-400">x${item.quantity}</span>
                  <span class="font-semibold text-blue-600">$${p ? (p.price * item.quantity).toFixed(2) : "N/A"}</span>
                </div>
              `;
            }).join("")}
          </div>
          <div class="mt-3 text-right font-bold text-gray-700">Total: $${total.toFixed(2)}</div>
        </div>
      `;
    }).join("");
  } catch (e) {
    container.innerHTML = `<div class="bg-white p-6 rounded shadow text-center text-red-500">Failed to load orders.</div>`;
  }
}

loadOrders();
