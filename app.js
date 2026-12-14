const products = [
  {
    id: 1, brand: "iPhone", name: "iPhone 11 128GB", storage: "128 GB", condition: "Mulus",
    price: 4250000, oldPrice: 4700000, location: "Kalirejo, dekat pasar", posted: 1, tag: "Banyak dicari",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 2, brand: "Samsung", name: "Samsung Galaxy A54", storage: "8/128 GB", condition: "Bekas",
    price: 2850000, location: "Kalirejo, Sendang Agung", posted: 2, tag: "Harga menarik",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 3, brand: "Xiaomi", name: "Redmi Note 12 Pro", storage: "8/256 GB", condition: "Mulus",
    price: 2200000, oldPrice: 2500000, location: "Kalirejo kota", posted: 3, tag: "Turun harga",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 4, brand: "iPhone", name: "iPhone XR 64GB", storage: "64 GB", condition: "Bekas",
    price: 2850000, location: "Kalirejo, Poncowarno", posted: 4, tag: "",
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 5, brand: "OPPO", name: "OPPO Reno 8 5G", storage: "8/256 GB", condition: "Mulus",
    price: 3100000, oldPrice: 3500000, location: "Kalirejo, dekat terminal", posted: 5, tag: "Kondisi oke",
    image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 6, brand: "Vivo", name: "Vivo V27e", storage: "8/256 GB", condition: "Mulus",
    price: 2700000, location: "Kalirejo, Sendang Rejo", posted: 6, tag: "",
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 7, brand: "Samsung", name: "Samsung Galaxy S21 FE", storage: "8/128 GB", condition: "Bekas",
    price: 3450000, location: "Kalirejo, dekat pasar", posted: 7, tag: "Siap COD",
    image: "https://images.unsplash.com/photo-1603891128711-11b4b03bb138?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 8, brand: "Xiaomi", name: "Poco X5 Pro 5G", storage: "8/256 GB", condition: "Mulus",
    price: 2650000, oldPrice: 2900000, location: "Kalirejo kota", posted: 8, tag: "Worth it",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 9, brand: "iPhone", name: "iPhone 12 128GB", storage: "128 GB", condition: "Mulus",
    price: 5950000, location: "Kalirejo, dekat terminal", posted: 9, tag: "Bisa nego",
    image: "https://images.unsplash.com/photo-1603939072397-4e8d1c6a9605?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 10, brand: "iPhone", name: "iPhone 13 128GB", storage: "128 GB", condition: "Mulus",
    price: 8200000, location: "Kalirejo kota", posted: 10, tag: "Bisa COD",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 11, brand: "Samsung", name: "Samsung Galaxy A15", storage: "8/128 GB", condition: "Bekas",
    price: 1850000, location: "Kalirejo, Sendang Rejo", posted: 11, tag: "Harga ramah",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 12, brand: "Samsung", name: "Samsung Galaxy A34 5G", storage: "8/256 GB", condition: "Mulus",
    price: 2950000, oldPrice: 3250000, location: "Kalirejo, dekat pasar", posted: 12, tag: "Turun harga",
    image: "https://images.unsplash.com/photo-1603891128711-11b4b03bb138?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 13, brand: "Xiaomi", name: "Redmi Note 13", storage: "8/256 GB", condition: "Mulus",
    price: 1950000, location: "Kalirejo, Poncowarno", posted: 13, tag: "Bisa nego",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 14, brand: "Xiaomi", name: "Redmi 13C", storage: "6/128 GB", condition: "Bekas",
    price: 1150000, location: "Kalirejo, Sendang Agung", posted: 14, tag: "Harga hemat",
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 15, brand: "Xiaomi", name: "POCO M5", storage: "6/128 GB", condition: "Bekas",
    price: 1350000, location: "Kalirejo kota", posted: 15, tag: "",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 16, brand: "OPPO", name: "OPPO A78 5G", storage: "8/128 GB", condition: "Mulus",
    price: 2250000, location: "Kalirejo, dekat terminal", posted: 16, tag: "Siap COD",
    image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 17, brand: "Vivo", name: "Vivo Y36", storage: "8/256 GB", condition: "Bekas",
    price: 1950000, location: "Kalirejo, Sendang Rejo", posted: 17, tag: "",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 18, brand: "Realme", name: "realme C55 NFC", storage: "8/256 GB", condition: "Mulus",
    price: 1750000, location: "Kalirejo, dekat pasar", posted: 18, tag: "Kondisi oke",
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 19, brand: "Infinix", name: "Infinix Note 30", storage: "8/256 GB", condition: "Mulus",
    price: 1650000, location: "Kalirejo, Poncowarno", posted: 19, tag: "Bisa nego",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 20, brand: "Infinix", name: "Infinix Hot 40 Pro", storage: "8/256 GB", condition: "Bekas",
    price: 1450000, location: "Kalirejo, Sendang Agung", posted: 20, tag: "Harga hemat",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85",
  },
];

const grid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const favorites = new Set();
let activeCategory = "Semua";
let favoritesOnly = false;
let minimumPrice = 0;
let maximumPrice = Infinity;
let visibleCount = 6;
let toastTimer;

const rupiah = (amount) => `Rp ${new Intl.NumberFormat("id-ID").format(amount)}`;

function getFilteredProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase("id");
  const brands = [...document.querySelectorAll('input[name="brand"]:checked')].map((input) => input.value);
  const conditions = [...document.querySelectorAll('input[name="condition"]:checked')].map((input) => input.value);
  const filtered = products.filter((product) => {
    const matchesText = !query || `${product.brand} ${product.name} ${product.storage} ${product.location}`.toLocaleLowerCase("id").includes(query);
    const matchesCategory = activeCategory === "Semua" || product.brand === activeCategory;
    const matchesBrand = brands.length === 0 || brands.includes(product.brand);
    const matchesCondition = conditions.length === 0 || conditions.includes(product.condition);
    const matchesPrice = product.price >= minimumPrice && product.price <= maximumPrice;
    const matchesFavorite = !favoritesOnly || favorites.has(product.id);
    return matchesText && matchesCategory && matchesBrand && matchesCondition && matchesPrice && matchesFavorite;
  });

  const sort = sortSelect.value;
  if (sort === "price-low") filtered.sort((a, b) => a.price - b.price);
  if (sort === "price-high") filtered.sort((a, b) => b.price - a.price);
  if (sort === "newest") filtered.sort((a, b) => b.posted - a.posted);
  return filtered;
}

function productCard(product) {
  const favorite = favorites.has(product.id);
  const tagClass = product.tag === "Turun harga" ? "product-tag product-tag--sale" : "product-tag";
  const message = encodeURIComponent(`Halo, saya tertarik dengan ${product.name} (${rupiah(product.price)}) yang dipasang di Kalirejo Phone Market. Masih tersedia?`);
  return `
    <article class="product-card">
      <div class="product-card__image">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        ${product.tag ? `<span class="${tagClass}">${product.tag}</span>` : ""}
        <button class="heart-button${favorite ? " is-favorite" : ""}" type="button" data-favorite="${product.id}" aria-label="${favorite ? "Hapus dari" : "Tambah ke"} favorit" aria-pressed="${favorite}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.7c0 5.2-8.8 10-8.8 10S3.2 13.9 3.2 8.7a4.7 4.7 0 0 1 8.8-2.3 4.7 4.7 0 0 1 8.8 2.3Z"></path></svg>
        </button>
      </div>
      <div class="product-card__body">
        <div class="product-card__brand">${product.brand}</div>
        <h3>${product.name}</h3>
        <div class="product-card__specs"><span>${product.storage}</span><span class="spec-dot"></span><span>${product.condition}</span></div>
        <div class="product-card__price">${rupiah(product.price)}${product.oldPrice ? `<span class="product-card__old-price">${rupiah(product.oldPrice)}</span>` : ""}</div>
        <div class="product-card__meta"><span class="product-card__location">${product.location}</span><span class="product-card__condition">${product.condition}</span></div>
        <a class="product-card__contact" href="https://wa.me/?text=${message}" target="_blank" rel="noopener noreferrer">Tanya penjual ↗</a>
      </div>
    </article>
  `;
}

function renderProducts() {
  const filtered = getFilteredProducts();
  const shown = filtered.slice(0, visibleCount);
  grid.innerHTML = shown.map(productCard).join("");
  document.querySelector("#empty-state").hidden = filtered.length !== 0;
  document.querySelector("#load-more").hidden = filtered.length <= visibleCount;
  document.querySelector("#results-count").textContent = favoritesOnly
    ? `${filtered.length} produk favorit`
    : `${filtered.length} ${filtered.length === 1 ? "HP ditemukan" : "pilihan HP"}${activeCategory !== "Semua" ? ` · ${activeCategory}` : ""}`;
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

function setCategory(category) {
  activeCategory = category;
  favoritesOnly = false;
  document.querySelectorAll(".chip").forEach((chip) => chip.classList.toggle("is-active", chip.dataset.category === category));
  document.querySelectorAll(".nav-link[data-nav-category]").forEach((link) => link.classList.toggle("is-active", link.dataset.navCategory === category));
  document.querySelector(".nav-link:not([data-nav-category])").classList.toggle("is-active", category === "Semua");
  visibleCount = 6;
  renderProducts();
}

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  favoritesOnly = false;
  visibleCount = 6;
  renderProducts();
  document.querySelector("#produk").scrollIntoView({ behavior: "smooth" });
});
searchInput.addEventListener("input", () => {
  favoritesOnly = false;
  visibleCount = 6;
  renderProducts();
});
sortSelect.addEventListener("change", renderProducts);
document.querySelectorAll(".chip").forEach((chip) => chip.addEventListener("click", () => setCategory(chip.dataset.category)));
document.querySelectorAll(".nav-link[data-nav-category]").forEach((link) => {
  link.addEventListener("click", () => setCategory(link.dataset.navCategory));
});
document.querySelector(".nav-link:not([data-nav-category])").addEventListener("click", () => setCategory("Semua"));
document.querySelectorAll('input[name="brand"], input[name="condition"]').forEach((input) => {
  input.addEventListener("change", () => {
    favoritesOnly = false;
    visibleCount = 6;
    renderProducts();
  });
});

document.querySelector("#apply-price").addEventListener("click", () => {
  const parsePrice = (value) => Number(value.replace(/[^\d]/g, "")) || 0;
  const minValue = parsePrice(document.querySelector("#min-price").value);
  const maxInput = document.querySelector("#max-price").value;
  minimumPrice = minValue;
  maximumPrice = maxInput ? parsePrice(maxInput) : Infinity;
  if (maximumPrice < minimumPrice) {
    [minimumPrice, maximumPrice] = [maximumPrice, minimumPrice];
  }
  favoritesOnly = false;
  visibleCount = 6;
  renderProducts();
});

document.querySelector("#clear-filters").addEventListener("click", resetFilters);
document.querySelector("#empty-reset").addEventListener("click", resetFilters);
function resetFilters() {
  searchInput.value = "";
  document.querySelectorAll('input[type="checkbox"]').forEach((input) => { input.checked = false; });
  document.querySelector("#min-price").value = "";
  document.querySelector("#max-price").value = "";
  minimumPrice = 0;
  maximumPrice = Infinity;
  favoritesOnly = false;
  setCategory("Semua");
}

document.querySelector("#show-favorites").addEventListener("click", () => {
  favoritesOnly = !favoritesOnly;
  activeCategory = "Semua";
  document.querySelectorAll(".chip").forEach((chip) => chip.classList.toggle("is-active", chip.dataset.category === "Semua"));
  document.querySelectorAll(".nav-link[data-nav-category]").forEach((link) => link.classList.remove("is-active"));
  document.querySelector(".nav-link:not([data-nav-category])").classList.add("is-active");
  visibleCount = 6;
  renderProducts();
  showToast(favoritesOnly ? "Menampilkan produk favoritmu." : "Menampilkan semua HP.");
  document.querySelector("#produk").scrollIntoView({ behavior: "smooth" });
});

grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-favorite]");
  if (!button) return;
  event.preventDefault();
  event.stopPropagation();
  const id = Number(button.dataset.favorite);
  if (favorites.has(id)) favorites.delete(id);
  else favorites.add(id);
  document.querySelector("#favorite-count").textContent = favorites.size;
  renderProducts();
});

document.querySelector("#load-more").addEventListener("click", () => {
  visibleCount += 3;
  renderProducts();
});

grid.addEventListener("error", (event) => {
  if (event.target instanceof HTMLImageElement && event.target.dataset.fallback !== "true") {
    event.target.dataset.fallback = "true";
    event.target.src = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85";
  }
}, true);

renderProducts();
