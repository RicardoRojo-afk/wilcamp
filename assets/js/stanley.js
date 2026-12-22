// DATOS: productos de la marca Stanley
const productos = [
  { sku: "STN-MAR-001", nombre: "Martillo Carpintero Stanley 16oz", marca: "Stanley", precio: 9990, old: null, badge: null },
  { sku: "STN-DES-002", nombre: "Set Destornilladores Stanley x12", marca: "Stanley", precio: 18990, old: 34990, badge: "OFERTA" },
  { sku: "STN-CIN-003", nombre: "Cinta Métrica Stanley 5m", marca: "Stanley", precio: 3990, old: null, badge: null },
  { sku: "STN-NIV-004", nombre: "Nivel de Burbuja Stanley 60cm", marca: "Stanley", precio: 8990, old: null, badge: null },
  { sku: "STN-ALI-005", nombre: "Alicate Universal Stanley 8\"", marca: "Stanley", precio: 7990, old: 9990, badge: "OFERTA" },
  { sku: "STN-LLV-006", nombre: "Juego Llaves Mixtas Stanley x10", marca: "Stanley", precio: 15990, old: null, badge: null },
  { sku: "STN-CAJ-007", nombre: "Caja de Herramientas Stanley 16\"", marca: "Stanley", precio: 4990, old: null, badge: null },
  { sku: "STN-TAL-008", nombre: "Taladro Percutor Stanley 750W", marca: "Stanley", precio: 64990, old: 80990, badge: "OFERTA" },
  { sku: "STN-KIT-009", nombre: "Kit Herramientas Stanley 20V x5", marca: "Stanley", precio: 149990, old: null, badge: "NUEVO" },
  { sku: "STN-ORG-010", nombre: "Organizador de Tornillos Stanley", marca: "Stanley", precio: 6990, old: null, badge: null }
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