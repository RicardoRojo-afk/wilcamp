<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Herramientas Eléctricas - Wilcamp</title>
  <link rel="stylesheet" href="../assets/css/wilcamp.css">
</head>
<body>

<!-- HEADER (igual al index) -->
<header class="header">
  <div class="container header-inner">
    <a href="../index-wilcamp.html" class="logo">
      <img src="../assets/images/logo3.jpeg" alt="Wilcamp">
      <span class="logo-text">WILCAMP</span>
    </a>

    <div class="search-bar">
      <input type="text" placeholder="Buscar por producto, marca o SKU...">
      <button>🔍</button>
    </div>

    <div class="header-actions">
      <a href="#" class="icon-btn" title="Mi cuenta">👤</a>
      <a href="#" class="icon-btn cart-icon" title="Carrito">
        🛒<span class="cart-count" id="cartCount">0</span>
      </a>
    </div>
  </div>
</header>

<!-- NAV (igual al index) -->
<nav class="nav-categorias">
  <div class="container nav-inner">
    <div class="nav-menu-dropdown">
      <button class="nav-menu-toggle">☰ Categorías ▾</button>
      <div class="nav-menu-panel">
        <a href="#">Gasfitería</a>
        <a href="#">Pinturas</a>
        <a href="#">Jardín</a>
        <a href="#">Seguridad Industrial</a>
        <a href="#">Soldadura</a>
        <a href="#">Adhesivos y Sellantes</a>
        <a href="#">Ferretería General</a>
        <a href="#">Accesorios y Repuestos</a>
        <a href="#">Iluminación</a>
        <a href="#">Herramientas de Medición</a>
      </div>
    </div>
    <a href="#">Herramientas Eléctricas</a>
    <a href="#">Herramientas Manuales</a>
    <a href="#">Herramientas Inalámbricas</a>
    <a href="#">Pernos y Fijaciones</a>
    <a href="#">Materiales de Construcción</a>
    <a href="#">Electricidad</a>
    <a href="#" class="ofertas">Ofertas 🔥</a>
    <a href="#" class="liquidacion">Liquidación</a>
  </div>
</nav>

<!-- CONTENEDOR DEL TÍTULO DE CATEGORÍA -->
<div class="categoria-header">
  <div class="container">
    <h2>Herramientas <span>Eléctricas</span></h2>
  </div>
</div>

<!-- CONTENIDO: SIDEBAR + GRID (una sola vez) -->
<main class="section">
  <div class="container categoria-layout">

    <!-- SIDEBAR IZQUIERDO -->
    <aside class="sidebar">
      <div class="sidebar-block">
        <h3>Categorías</h3>
        <ul>
          <li><a href="#" class="activo">Todas</a></li>
          <li><a href="#">Atornilladores</a></li>
          <li><a href="#">Taladros</a></li>
          <li><a href="#">Esmeriles</a></li>
          <li><a href="#">Sierras</a></li>
          <li><a href="#">Lijadoras</a></li>
          <li><a href="#">Rotomartillos</a></li>
          <li><a href="#">Cepillos</a></li>
          <li><a href="#">Pistolas de Calor</a></li>
          <li><a href="#">Soldadoras</a></li>
          <li><a href="#">Atornilladores Drywall</a></li>
          <li><a href="#">Herramientas de Medición</a></li>
        </ul>
      </div>

      <div class="sidebar-block">
        <h3>Marcas</h3>
        <ul>
          <li><a href="#">Makita</a></li>
          <li><a href="#">Bosch</a></li>
          <li><a href="#">DeWalt</a></li>
          <li><a href="#">Stanley</a></li>
          <li><a href="#">Hilti</a></li>
          <li><a href="#">Truper</a></li>
          <li><a href="#">Black + Decker</a></li>
        </ul>
      </div>
    </aside>

    <!-- GRID DE PRODUCTOS -->
    <div class="categoria-contenido">
      <div class="productos-grid" id="productGrid"></div>
    </div>

  </div>
</main>

<!-- TEMPLATE: el molde de la ficha -->
<template id="ficha-producto">
  <div class="producto-card">
    <div class="producto-img">
      <span class="badge"></span>
      <img src="" alt="">
    </div>
    <div class="producto-info">
      <div class="producto-marca"></div>
      <h4></h4>
      <div class="producto-precio"></div>
      <button class="add-btn">Agregar al carrito</button>
    </div>
  </div>
</template>

<script src="herramientas-electricas.js"></script>
</body>
</html>