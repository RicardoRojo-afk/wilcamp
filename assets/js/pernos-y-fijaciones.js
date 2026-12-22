// DATOS: los productos de esta categoría
const productos = [
  { sku: "PER-HIL-001", nombre: "Perno de Anclaje Hilti 1/2\" x 4\"", marca: "Hilti", precio: 1990, old: null, badge: null },
  { sku: "PER-TRU-002", nombre: "Perno Hexagonal Truper 3/8\" x 2\"", marca: "Truper", precio: 990, old: 1290, badge: "OFERTA" },
  { sku: "TOR-STN-003", nombre: "Tornillo Madera Stanley 4\" x50", marca: "Stanley", precio: 4990, old: null, badge: null },
  { sku: "TOR-GEN-004", nombre: "Tornillo Drywall 1\" x100", marca: "Generic", precio: 2990, old: 3990, badge: "OFERTA" },
  { sku: "TUE-GEN-005", nombre: "Tuerca Hexagonal 3/8\" x50", marca: "Generic", precio: 2490, old: null, badge: null },
  { sku: "GOL-GEN-006", nombre: "Golilla Plana 3/8\" x50", marca: "Generic", precio: 1990, old: null, badge: null },
  { sku: "ANC-HIL-007", nombre: "Anclaje Químico Hilti 300ml", marca: "Hilti", precio: 15990, old: 18990, badge: "OFERTA" },
  { sku: "TAR-FIS-008", nombre: "Tarugo Fischer 8mm x100", marca: "Fischer", precio: 3990, old: null, badge: null },
  { sku: "REM-STN-009", nombre: "Remache Stanley 1/8\" x100", marca: "Stanley", precio: 4990, old: null, badge: null },
  { sku: "CLA-GEN-010", nombre: "Clavo Corriente 2\" x1kg", marca: "Generic", precio: 2990, old: 3490, badge: "OFERTA" }
];

const formatCLP = (n) => "$" + n.toLocaleString('es-CL');
const grid = document.getElementById('productGrid');
const template = document.getElementById('ficha-producto');

productos.forEach(p => {
  const clon = template.content.cloneNode(true);

  const img = clon.querySelector('img');
  img.src = '../assets/images/no-disponible.png';
  img.alt = p.nombre;

  const badge = clon.querySelector('.badge');
  if (p.badge) {
    badge.textContent = p.badge;
  } else {
    badge.remove();
  }

  clon.querySelector('.producto-marca').textContent = `${p.marca} · ${p.sku}`;
  clon.querySelector('h4').textContent = p.nombre;
  clon.querySelector('.producto-precio').innerHTML =
    `${formatCLP(p.precio)} ${p.old ? `<span class="old">${formatCLP(p.old)}</span>` : ''}`;

  grid.appendChild(clon);
});

// CARRITO (contador simple)
let cartCount = 0;
const cartCountEl = document.getElementById('cartCount');
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('add-btn')) {
    cartCount++;
    cartCountEl.textContent = cartCount;
    e.target.textContent = "✓ Agregado";
    e.target.style.background = "#2e7d32";
    setTimeout(() => {
      e.target.textContent = "Agregar al carrito";
      e.target.style.background = "";
    }, 1000);
  }
});