// DATOS: los productos de esta categoría
const productos = [
  { sku: "MAR-STA-001", nombre: "Martillo Carpintero Stanley 16oz", marca: "Stanley", precio: 9990, old: null, badge: null },
  { sku: "MAR-TRU-002", nombre: "Martillo Galvanizador Truper 24oz", marca: "Truper", precio: 12990, old: 15990, badge: "OFERTA" },
  { sku: "DES-STA-003", nombre: "Set Destornilladores Stanley x12", marca: "Stanley", precio: 18990, old: 34990, badge: "OFERTA" },
  { sku: "DES-BAH-004", nombre: "Destornillador Bahco Punta Plana 6\"", marca: "Bahco", precio: 5990, old: null, badge: null },
  { sku: "ALI-IRW-005", nombre: "Alicate Universal Irwin 8\"", marca: "Irwin", precio: 7990, old: 9990, badge: "OFERTA" },
  { sku: "LLV-BAH-006", nombre: "Juego Llaves Mixtas Bahco x10", marca: "Bahco", precio: 15990, old: null, badge: null },
  { sku: "SER-TRU-007", nombre: "Serrucho Manual Truper 20\"", marca: "Truper", precio: 11990, old: 14990, badge: "OFERTA" },
  { sku: "CIN-STN-008", nombre: "Cincel Stanley 1\"", marca: "Stanley", precio: 5990, old: null, badge: null },
  { sku: "NIV-BOS-009", nombre: "Nivel de Burbuja Bosch 60cm", marca: "Bosch", precio: 8990, old: null, badge: null },
  { sku: "CIN-MAK-010", nombre: "Cinta Métrica Makita 5m", marca: "Makita", precio: 3990, old: null, badge: "NUEVO" }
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