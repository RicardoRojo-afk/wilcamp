// DATOS: los productos de esta categoría
const productos = [
  { sku: "TAL-MAK-001", nombre: "Taladro Inalámbrico Makita 18V", marca: "Makita", precio: 89990, old: 109990, badge: "OFERTA" },
  { sku: "TAL-BOS-002", nombre: "Taladro Inalámbrico Bosch 18V", marca: "Bosch", precio: 79990, old: null, badge: null },
  { sku: "TAL-DEW-003", nombre: "Taladro Inalámbrico DeWalt 20V", marca: "DeWalt", precio: 99990, old: 119990, badge: "OFERTA" },
  { sku: "ATB-MAK-004", nombre: "Atornillador Inalámbrico Makita 12V", marca: "Makita", precio: 59990, old: null, badge: null },
  { sku: "ATB-MIL-005", nombre: "Atornillador Milwaukee M12", marca: "Milwaukee", precio: 69990, old: 84990, badge: "OFERTA" },
  { sku: "ESM-BOS-006", nombre: "Esmeril a Batería Bosch 18V", marca: "Bosch", precio: 74990, old: null, badge: null },
  { sku: "SIE-DEW-007", nombre: "Sierra Circular DeWalt 20V", marca: "DeWalt", precio: 119990, old: 139990, badge: "OFERTA" },
  { sku: "LJA-MAK-008", nombre: "Lijadora a Batería Makita 18V", marca: "Makita", precio: 64990, old: null, badge: null },
  { sku: "ROT-HIL-009", nombre: "Rotomartillo Inalámbrico Hilti 22V", marca: "Hilti", precio: 189990, old: 219990, badge: "OFERTA" },
  { sku: "KIT-STA-010", nombre: "Kit Herramientas Stanley 20V x5", marca: "Stanley", precio: 149990, old: null, badge: "NUEVO" }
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