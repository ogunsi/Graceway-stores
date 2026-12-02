// Grace Way Stores — store logic

const WHATSAPP_NUMBER = "2349116249020"; // international format, no leading 0 / no +

function formatNaira(amount) {
  return "₦" + amount.toLocaleString("en-NG");
}

function buildWhatsAppLink(product) {
  const message = `Hi Grace Way Stores, I want to buy the ${product.name} (${formatNaira(product.price)}).`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function productCard(product) {
  return `
    <article class="product-card" data-category="${product.category}">
      <div class="card-visual">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <span class="card-tag" aria-hidden="true"></span>
      </div>
      <div class="card-body">
        <p class="card-category">${product.category}</p>
        <h3 class="card-name">${product.name}</h3>
        <p class="card-note">${product.note}</p>
        <div class="card-foot">
          <span class="card-price">${formatNaira(product.price)}</span>
          <a class="btn-buy" href="${buildWhatsAppLink(product)}" target="_blank" rel="noopener">Buy now</a>
        </div>
      </div>
    </article>
  `;
}

function renderProducts(filter = "all") {
  const grid = document.getElementById("productGrid");
  const items = filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);
  grid.innerHTML = items.map(productCard).join("");
}

function setActiveFilter(filter) {
  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.filter === filter);
  });
  document.querySelectorAll(".main-nav a").forEach((link) => {
    link.classList.toggle("active", link.dataset.filter === filter);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts("all");

  document.getElementById("filters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-chip");
    if (!btn) return;
    const filter = btn.dataset.filter;
    setActiveFilter(filter);
    renderProducts(filter);
  });

  document.getElementById("mainNav").addEventListener("click", (e) => {
    const link = e.target.closest("a[data-filter]");
    if (!link) return;
    const filter = link.dataset.filter;
    setActiveFilter(filter);
    renderProducts(filter);
    document.getElementById("mainNav").classList.remove("open");
  });

  const toggle = document.getElementById("navToggle");
  toggle.addEventListener("click", () => {
    document.getElementById("mainNav").classList.toggle("open");
    toggle.classList.toggle("open");
  });

  document.getElementById("year").textContent = new Date().getFullYear();
});
