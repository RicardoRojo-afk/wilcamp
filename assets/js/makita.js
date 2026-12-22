// DATOS: productos de la marca Makita
const productos = [
  { sku: "MKT-TAL-001", nombre: "Taladro Percutor Makita 750W", marca: "Makita", precio: 89990, old: 109990, badge: "OFERTA" },
  { sku: "MKT-TAL-002", nombre: "Taladro Inalámbrico Makita 18V", marca: "Makita", precio: 99990, old: null, badge: null },
  { sku: "MKT-ESM-003", nombre: "Esmeril Angular Makita 850W", marca: "Makita", precio: 59990, old: 79990, badge: "OFERTA" },
  { sku: "MKT-SIE-004", nombre: "Sierra Circular Makita 1400W", marca: "Makita", precio: 84990, old: 99990, badge: "OFERTA" },
  { sku: "MKT-LIJ-005", nombre: "Lijadora Orbital Makita 300W", marca: "Makita", precio: 34990, old: 42990, badge: "OFERTA" },
  { sku: "MKT-ROT-006", nombre: "Rotomartillo Makita SDS-Plus", marca: "Makita", precio: 119990, old: null, badge: null },
  { sku: "MKT-ATB-007", nombre: "Atornillador Inalámbrico Makita 12V", marca: "Makita", precio: 59990, old: null, badge: null },
  { sku: "MKT-CIN-008", nombre: "Cinta Métrica Makita 5m", marca: "Makita", precio: 3990, old: null, badge: null },
  { sku: "MKT-SOL-009", nombre: "Soldador Inverter Makita 200A", marca: "Makita", precio: 139990, old: null, badge: "NUEVO" },
  { sku: "MKT-KIT-010", nombre: "Kit Herramientas Makita 18V x5", marca: "Makita", precio: 189990, old: 219990, badge: "OFERTA" }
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