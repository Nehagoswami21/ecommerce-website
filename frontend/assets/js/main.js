let allProducts = [];

function renderProducts(products) {
  const grid = document.getElementById("products-grid");
  if (products.length === 0) {
    grid.innerHTML = `<p class="text-gray-500 col-span-4">No products found.</p>`;
    return;
  }
  grid.innerHTML = products.map(p => `
    <div class="bg-white rounded shadow p-4 flex flex-col">
      <div class="relative">
        <img src="${p.image_url || 'https://placehold.co/300x200?text=No+Image'}" alt="${p.name}" class="w-full h-40 object-cover rounded mb-3"/>
        ${p.stock === 0 ? `<span class="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">Out of Stock</span>` : `<span class="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded">In Stock</span>`}
      </div>
      <h3 class="font-bold text-gray-800 text-lg">${p.name}</h3>
      <p class="text-gray-500 text-sm flex-1">${p.description || ""}</p>
      <p class="text-blue-600 font-bold text-xl mt-2">$${p.price.toFixed(2)}</p>
      <p class="text-gray-400 text-sm mb-3">Stock: ${p.stock}</p>
      <button
        onclick='addToCart(${JSON.stringify(p)})'
        ${p.stock === 0 ? "disabled" : ""}
        class="py-2 rounded text-white ${p.stock === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}">
        ${p.stock === 0 ? "Out of Stock" : "Add to Cart"}
      </button>
    </div>
  `).join("");
}

function filterProducts() {
  const query = document.getElementById("search-input").value.toLowerCase();
  const filtered = allProducts.filter(p =>
    p.name.toLowerCase().includes(query) ||
    (p.description && p.description.toLowerCase().includes(query))
  );
  renderProducts(filtered);
}

async function loadProducts() {
  const grid = document.getElementById("products-grid");
  try {
    const res = await fetch(`${API}/products/`);
    allProducts = await res.json();
    renderProducts(allProducts);
  } catch (e) {
    grid.innerHTML = `<p class="text-red-500 col-span-4">Failed to load products. Make sure the backend is running.</p>`;
  }
}

loadProducts();
