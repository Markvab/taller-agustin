const SITE_JSON = "./data/site.json";
const PRODUCTS_JSON = "./data/products.json";

const modal = document.getElementById("productModal");
const modalTitle = document.getElementById("modal-title");
const modalImages = document.getElementById("modal-images");
const modalPrice = document.getElementById("modal-price");
const modalWarranty = document.getElementById("modal-warranty");
const modalDescription = document.getElementById("modal-description");
const closeBtn = document.querySelector(".close");

/* ===== MODAL ===== */
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = e => {
  if (e.target === modal) modal.style.display = "none";
};

function openProductModal(product) {
  modalTitle.textContent = product.name;
  modalPrice.textContent = product.price ? "$" + product.price : "-";
  modalWarranty.textContent = product.warranty || "Sin garantía";
  modalDescription.textContent = product.description || "";

  modalImages.innerHTML = "";

  const images = product.images && product.images.length
    ? product.images
    : [product.image];

  images.forEach(src => {
    const img = document.createElement("img");
    img.src = src;
    modalImages.appendChild(img);
  });

  modal.style.display = "block";
}

/* ===== TARJETA ===== */
function createCard(product) {
  const div = document.createElement("div");
  div.className = "product";

  const img = document.createElement("img");
  img.src = product.images?.[0] || product.image;
  div.appendChild(img);

  const h4 = document.createElement("h4");
  h4.textContent = product.name;
  div.appendChild(h4);

  const p = document.createElement("p");
  p.textContent = product.price ? "$" + product.price : "";
  div.appendChild(p);

  div.addEventListener("click", () => openProductModal(product));
  return div;
}

/* ===== CARGA DATOS ===== */
async function fetchJSON(path) {
  const res = await fetch(path);
  return res.json();
}

async function render() {
  const site = await fetchJSON(SITE_JSON);
  const products = await fetchJSON(PRODUCTS_JSON);

  document.getElementById("year").textContent =
    new Date().getFullYear();

  document.getElementById("contact-info").innerHTML =
    `Tel: ${site.phone}<br>WhatsApp: ${site.whatsapp}`;

  document.getElementById("fb-link").href = site.facebook;
  document.getElementById("whatsappBtn").href =
    `https://wa.me/${site.whatsapp}`;

  const venta = document.getElementById("venta-list");
  const reparaciones = document.getElementById("reparaciones-list");

  products.forEach(p => {
    if (p.category === "venta") {
      venta.appendChild(createCard(p));
    } else {
      reparaciones.appendChild(createCard(p));
    }
  });
}

render();


