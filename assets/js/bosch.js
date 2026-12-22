// DATOS: productos de la marca Bosch
const productos = [
  { sku: "BOS-TAL-001", nombre: "Taladro Percutor Bosch 750W", marca: "Bosch", precio: 79990, old: 99990, badge: "OFERTA" },
  { sku: "BOS-TAL-002", nombre: "Taladro Inalámbrico Bosch 18V", marca: "Bosch", precio: 89990, old: null, badge: null },
  { sku: "BOS-ESM-003", nombre: "Esmeril Angular Bosch 850W", marca: "Bosch", precio: 59990, old: 79990, badge: "OFERTA" },
  { sku: "BOS-SIE-004", nombre: "Sierra Circular Bosch 1400W", marca: "Bosch", precio: 84990, old: 99990, badge: "OFERTA" },
  { sku: "BOS-LIJ-005", nombre: "Lijadora Orbital Bosch 300W", marca: "Bosch", precio: 34990, old: 42990, badge: "OFERTA" },
  { sku: "BOS-ROT-006", nombre: "Rotomartillo Bosch SDS-Plus", marca: "Bosch", precio: 119990, old: null, badge: null },
  { sku: "BOS-ATB-007", nombre: "Atornillador Inalámbrico Bosch 12V", marca: "Bosch", precio: 54990, old: null, badge: null },
  { sku: "BOS-NIV-008", nombre: "Nivel Láser Bosch Autonivelante", marca: "Bosch", precio: 24990, old: null, badge: "NUEVO" },
  { sku: "BOS-PIS-009", nombre: "Pistola de Calor Bosch 2000W", marca: "Bosch", precio: 29990, old: null, badge: null },
  { sku: "BOS-KIT-010", nombre: "Kit Herramientas Bosch 18V x5", marca: "Bosch", precio: 179990, old: 199990, badge: "OFERTA" }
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