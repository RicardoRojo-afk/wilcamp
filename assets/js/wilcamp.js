const productos = [
  { id: 1, sku: "TAL-MAK-001", nombre: "Taladro Percutor Makita 750W", marca: "Makita", precio: 89990, old: 109990, badge: "OFERTA" },
  { id: 2, sku: "ESM-BOS-002", nombre: "Esmeril Angular Bosch 850W", marca: "Bosch", precio: 59990, old: 79990, badge: "OFERTA" },
  { id: 3, sku: "SIE-DEW-003", nombre: "Sierra Circular DeWalt 1400W", marca: "DeWalt", precio: 74990, old: null, badge: null },
  { id: 4, sku: "ROT-HIL-004", nombre: "Rotomartillo Hilti SDS-Plus", marca: "Hilti", precio: 119990, old: 149990, badge: "OFERTA" },
  { id: 5, sku: "DES-STA-005", nombre: "Set Destornilladores Stanley x12", marca: "Stanley", precio: 18990, old: 34990, badge: "OFERTA" },
  { id: 6, sku: "MAR-TRU-006", nombre: "Martillo Carpintero Truper 16oz", marca: "Truper", precio: 9990, old: null, badge: null },
  { id: 7, sku: "LJA-MAK-007", nombre: "Lijadora Orbital Makita 300W", marca: "Makita", precio: 34990, old: 42990, badge: "OFERTA" },
  { id: 8, sku: "NIV-BOS-008", nombre: "Nivel Láser Bosch Autonivelante", marca: "Bosch", precio: 24990, old: null, badge: "NUEVO" },
  { id: 9, sku: "CIN-STA-009", nombre: "Cinta Métrica Stanley 5m", marca: "Stanley", precio: 3990, old: null, badge: null },
  { id: 10, sku: "BRO-DEW-010", nombre: "Set Brocas DeWalt Concreto x5", marca: "DeWalt", precio: 7990, old: 9990, badge: "OFERTA" }
];

const formatCLP = (n) => "$" + n.toLocaleString('es-CL');

const grid = document.getElementById('productGrid');
productos.forEach(p => {
  grid.innerHTML += `
    <div class="producto-card">
      <div class="producto-img">
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
        <img src="assets/images/no-disponible.png" alt="${p.nombre}">
      </div>
      <div class="producto-info">
        <div class="producto-marca">${p.marca} · ${p.sku}</div>
        <h4>${p.nombre}</h4>
        <div class="producto-precio">${formatCLP(p.precio)} ${p.old ? `<span class="old">${formatCLP(p.old)}</span>` : ''}</div>
        <button class="add-btn">Agregar al carrito</button>
      </div>
    </div>
  `;
});

let cartCount = 0;
const cartCountEl = document.getElementById('cartCount');

document.querySelectorAll('.add-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    cartCount++;
    cartCountEl.textContent = cartCount;
    btn.textContent = "✓ Agregado";
    btn.style.background = "#2e7d32";
    setTimeout(() => {
      btn.textContent = "Agregar al carrito";
      btn.style.background = "";
    }, 1000);
  });
});
/* CARRUSEL DE MARCAS (continuo) */
const marcasTrack = document.getElementById('marcasTrack');

// Duplicamos los slides para que el bucle sea infinito
marcasTrack.innerHTML += marcasTrack.innerHTML;

let marcasPos = 0;
const marcasVelocidad = 1.0; // píxeles por frame (ajusta a gusto)

function animarMarcas() {
  marcasPos -= marcasVelocidad;
  const mitad = marcasTrack.scrollWidth / 2;

  if (Math.abs(marcasPos) >= mitad) {
    marcasPos = 0;
  }
  marcasTrack.style.transform = `translateX(${marcasPos}px)`;
  requestAnimationFrame(animarMarcas);
}

animarMarcas();

/* CARRUSEL DEL HERO (manual) */
const heroSlides = document.querySelectorAll('#heroSlides .hero-slide');
const heroDots = document.querySelectorAll('#heroDots .dot');
let heroIndex = 0;

function showHero(index) {
  heroSlides.forEach((s, i) => s.classList.toggle('active', i === index));
  heroDots.forEach((d, i) => d.classList.toggle('active', i === index));
  heroIndex = index;
}

function moveHero(dir) {
  const total = heroSlides.length;
  showHero((heroIndex + dir + total) % total);
}

function goToHero(index) {
  showHero(index);
}