/**
 * ============================================================================
 * LÓGICA DE TIENDA, CATÁLOGO, CARRITO Y WHATSAPP — "LA CASE"
 * ============================================================================
 * Lee el contacto desde datos/contacto.js (DATOS_CONTACTO)
 * y el catálogo desde datos/productos.js (DATOS_PRODUCTOS).
 */

(function () {
  const CLAVE_CARRITO = 'lacase_carrito_v1';
  const negocio = typeof DATOS_CONTACTO !== 'undefined' ? DATOS_CONTACTO : {};
  const carpetaCatalogo =
    typeof CARPETA_IMAGENES_CATALOGO !== 'undefined'
      ? CARPETA_IMAGENES_CATALOGO
      : 'imagenes/catalogo/';
  const moneda = negocio.moneda || 'Bs.';
  const listaProductos = typeof DATOS_PRODUCTOS !== 'undefined' ? DATOS_PRODUCTOS : [];
  const productosActivos = listaProductos.filter((p) => p.disponible !== false);

  let carrito = cargarCarrito();
  let categoriaActual = 'todos';
  let textoBusqueda = '';
  let toastTimeout = null;

  // ==========================================================================
  // UTILIDADES
  // ==========================================================================

  function formatearPrecio(valor) {
    return `${moneda} ${Number(valor).toFixed(2)}`;
  }

  function cargarCarrito() {
    try {
      const guardado = localStorage.getItem(CLAVE_CARRITO);
      return guardado ? JSON.parse(guardado) : {};
    } catch (e) {
      return {};
    }
  }

  function guardarCarrito() {
    try {
      localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
    } catch (e) {
      // Ignorar si el navegador bloquea localStorage
    }
  }

  function obtenerProductoPorId(id) {
    return productosActivos.find((p) => p.id === id);
  }

  function calcularTotales() {
    let totalUnidades = 0;
    let totalPrecio = 0;
    const items = [];

    for (const [id, cantidad] of Object.entries(carrito)) {
      if (cantidad <= 0) continue;
      const prod = obtenerProductoPorId(id);
      if (!prod) continue;
      const subtotal = prod.precio * cantidad;
      totalUnidades += cantidad;
      totalPrecio += subtotal;
      items.push({ producto: prod, cantidad, subtotal });
    }

    return { items, totalUnidades, totalPrecio };
  }

  function mostrarToast(mensaje) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = mensaje;
    toast.classList.add('visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('visible');
    }, 2200);
  }

  // ==========================================================================
  // ACCIONES DEL CARRITO
  // ==========================================================================

  function cambiarCantidad(id, delta) {
    const prod = obtenerProductoPorId(id);
    if (!prod) return;

    const nuevaCantidad = (carrito[id] || 0) + delta;
    if (nuevaCantidad <= 0) {
      delete carrito[id];
    } else {
      carrito[id] = nuevaCantidad;
      if (delta > 0 && nuevaCantidad === 1) {
        mostrarToast(`Agregado: ${prod.nombre}`);
      }
    }

    guardarCarrito();
    actualizarInterfaz();
  }

  function eliminarDelCarrito(id) {
    delete carrito[id];
    guardarCarrito();
    actualizarInterfaz();
  }

  function vaciarCarrito() {
    carrito = {};
    guardarCarrito();
    actualizarInterfaz();
    mostrarToast('Carrito vaciado');
  }

  function enviarPedidoWhatsApp() {
    const { items, totalPrecio } = calcularTotales();
    if (items.length === 0) {
      mostrarToast('Tu carrito está vacío. Agrega productos primero.');
      return;
    }

    const inputNombre = document.getElementById('clienteNombre');
    const inputNota = document.getElementById('clienteNota');
    const nombreCliente = inputNombre ? inputNombre.value.trim() : '';
    const notaCliente = inputNota ? inputNota.value.trim() : '';

    let lineas = [
      `Hola *${negocio.nombre}*! 👋`,
      'Quisiera hacer el siguiente pedido:',
      ''
    ];

    items.forEach(({ producto, cantidad, subtotal }) => {
      lineas.push(
        `• ${cantidad} x ${producto.nombre} (${producto.unidad}) — ${formatearPrecio(subtotal)}`
      );
    });

    lineas.push('');
    lineas.push(`*Total estimado: ${formatearPrecio(totalPrecio)}*`);

    if (nombreCliente) {
      lineas.push(`👤 *Cliente:* ${nombreCliente}`);
    }
    if (notaCliente) {
      lineas.push(`📝 *Nota / Entrega:* ${notaCliente}`);
    }

    const mensaje = lineas.join('\n');
    const numero = String(negocio.whatsapp || '').replace(/\D/g, '');
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  }

  // ==========================================================================
  // RENDERIZADO DE TARJETAS DE PRODUCTO
  // ==========================================================================

  function resolverRutaImagen(imagen) {
    if (!imagen || !imagen.trim()) return '';
    const limpia = imagen.trim();
    if (limpia.startsWith('http://') || limpia.startsWith('https://') || limpia.includes('/')) {
      return limpia;
    }
    return `${carpetaCatalogo}${limpia}`;
  }

  function crearHtmlTarjeta(prod) {
    const cantidad = carrito[prod.id] || 0;
    const claseCategoria = `cat-${prod.categoria}`;
    const emoji = prod.emoji || '🛒';
    const rutaImagen = resolverRutaImagen(prod.imagen);
    const mediaHtml = rutaImagen
      ? `<img src="${rutaImagen}" alt="${prod.nombre}" loading="lazy" onerror="this.outerHTML='<span class=\\'producto-emoji-grande\\' aria-hidden=\\'true\\'>${emoji}</span>'">`
      : `<span class="producto-emoji-grande" aria-hidden="true">${emoji}</span>`;

    const controlesHtml =
      cantidad === 0
        ? `<button type="button" class="btn-agregar" data-accion="sumar" data-id="${prod.id}">+ Añadir al carrito</button>`
        : `
          <div class="control-cantidad">
            <button type="button" data-accion="restar" data-id="${prod.id}" aria-label="Quitar uno">−</button>
            <span>${cantidad} en carrito</span>
            <button type="button" data-accion="sumar" data-id="${prod.id}" aria-label="Agregar uno">+</button>
          </div>
        `;

    return `
      <article class="producto-card">
        <div class="producto-media ${claseCategoria}">
          ${mediaHtml}
          <span class="producto-badge">${prod.emoji || ''} ${prod.categoria}</span>
        </div>
        <div class="producto-cuerpo">
          <h3 class="producto-titulo">${prod.nombre}</h3>
          <p class="producto-desc">${prod.descripcion || ''}</p>
          <div class="producto-precio-fila">
            <span class="producto-precio">${formatearPrecio(prod.precio)}</span>
            <span class="producto-unidad">${prod.unidad}</span>
          </div>
          ${controlesHtml}
        </div>
      </article>
    `;
  }

  function renderizarDestacados() {
    const contenedor = document.getElementById('productosDestacados');
    if (!contenedor) return;

    const destacados = productosActivos.filter((p) => p.destacado).slice(0, 6);
    const lista = destacados.length > 0 ? destacados : productosActivos.slice(0, 6);
    contenedor.innerHTML = lista.map(crearHtmlTarjeta).join('');
  }

  function renderizarCatalogo() {
    const contenedor = document.getElementById('gridCatalogo');
    if (!contenedor) return;

    const consulta = textoBusqueda.trim().toLowerCase();
    const filtrados = productosActivos.filter((prod) => {
      const coincideCat = categoriaActual === 'todos' || prod.categoria === categoriaActual;
      const coincideTexto =
        !consulta ||
        prod.nombre.toLowerCase().includes(consulta) ||
        (prod.descripcion && prod.descripcion.toLowerCase().includes(consulta)) ||
        prod.categoria.toLowerCase().includes(consulta);
      return coincideCat && coincideTexto;
    });

    const resumen = document.getElementById('resumenResultados');
    if (resumen) {
      resumen.textContent = `Mostrando ${filtrados.length} de ${productosActivos.length} productos disponibles`;
    }

    if (filtrados.length === 0) {
      contenedor.innerHTML = `
        <div class="estado-vacio">
          <p style="font-size: 2rem; margin-bottom: 8px;">🔍</p>
          <h3>No encontramos productos con ese filtro</h3>
          <p>Intenta con otro nombre o selecciona "Todos".</p>
        </div>
      `;
      return;
    }

    contenedor.innerHTML = filtrados.map(crearHtmlTarjeta).join('');
  }

  // ==========================================================================
  // RENDERIZADO DEL PANEL DEL CARRITO Y CONTADORES
  // ==========================================================================

  function renderizarCarrito() {
    const { items, totalUnidades, totalPrecio } = calcularTotales();

    // Contadores en header y barra móvil
    document.querySelectorAll('.carrito-contador').forEach((el) => {
      el.textContent = totalUnidades;
    });

    const barraMovil = document.getElementById('barraCarritoMovil');
    if (barraMovil) {
      const textoMovil = document.getElementById('barraCarritoTexto');
      const totalMovil = document.getElementById('barraCarritoTotal');
      if (textoMovil) textoMovil.textContent = `Ver carrito (${totalUnidades})`;
      if (totalMovil) totalMovil.textContent = formatearPrecio(totalPrecio);
      barraMovil.classList.toggle('visible', totalUnidades > 0);
    }

    const listaEl = document.getElementById('carritoLista');
    const totalEl = document.getElementById('carritoTotal');
    const btnWhatsApp = document.getElementById('btnEnviarWhatsApp');
    const btnVaciar = document.getElementById('btnVaciarCarrito');

    if (totalEl) totalEl.textContent = formatearPrecio(totalPrecio);
    if (btnWhatsApp) btnWhatsApp.disabled = items.length === 0;
    if (btnVaciar) btnVaciar.style.display = items.length > 0 ? 'inline-block' : 'none';

    if (!listaEl) return;

    if (items.length === 0) {
      listaEl.innerHTML = `
        <div class="carrito-vacio">
          <div class="emoji-vacio">🧺</div>
          <h3>Tu canasta está vacía</h3>
          <p>Selecciona frutas, verduras o abarrotes del catálogo para armar tu lista y enviarla por WhatsApp.</p>
        </div>
      `;
      return;
    }

    listaEl.innerHTML = items
      .map(
        ({ producto, cantidad, subtotal }) => `
        <div class="carrito-item">
          <div class="carrito-item-info">
            <strong>${producto.emoji || '🛒'} ${producto.nombre}</strong>
            <small>${formatearPrecio(producto.precio)} / ${producto.unidad} · Subtotal: <b>${formatearPrecio(subtotal)}</b></small>
          </div>
          <div class="carrito-item-controles">
            <button type="button" data-accion="restar" data-id="${producto.id}" aria-label="Restar">−</button>
            <span>${cantidad}</span>
            <button type="button" data-accion="sumar" data-id="${producto.id}" aria-label="Sumar">+</button>
            <button type="button" class="btn-quitar" data-accion="eliminar" data-id="${producto.id}" aria-label="Quitar producto">✕</button>
          </div>
        </div>
      `
      )
      .join('');
  }

  function actualizarInterfaz() {
    renderizarDestacados();
    renderizarCatalogo();
    renderizarCarrito();
  }

  // ==========================================================================
  // DATOS DINÁMICOS DEL NEGOCIO (FOOTER Y PÁGINA ACERCA DE)
  // ==========================================================================

  function cargarDatosNegocio() {
    const numeroLimpio = String(negocio.whatsapp || '').replace(/\D/g, '');
    const linkWhatsAppGeneral = `https://wa.me/${numeroLimpio}?text=${encodeURIComponent(
      `Hola ${negocio.nombre}! Quiero hacer una consulta.`
    )}`;

    document.querySelectorAll('[data-dato="direccion"]').forEach((el) => {
      el.textContent = negocio.direccion;
    });
    document.querySelectorAll('[data-dato="referencia"]').forEach((el) => {
      el.textContent = negocio.referencia;
    });
    document.querySelectorAll('[data-dato="horarios"]').forEach((el) => {
      el.textContent = negocio.horarios;
    });
    document.querySelectorAll('[data-dato="pagos"]').forEach((el) => {
      el.textContent = negocio.pagos;
    });
    document.querySelectorAll('[data-dato="telefono"]').forEach((el) => {
      el.textContent = negocio.telefonoVisible;
    });
    document.querySelectorAll('[data-dato="fb-usuario"]').forEach((el) => {
      el.textContent = negocio.redes.facebookUsuario;
    });
    document.querySelectorAll('[data-dato="ig-usuario"]').forEach((el) => {
      el.textContent = negocio.redes.instagramUsuario;
    });

    document.querySelectorAll('[data-link="whatsapp"]').forEach((el) => {
      el.href = linkWhatsAppGeneral;
    });
    document.querySelectorAll('[data-link="facebook"]').forEach((el) => {
      el.href = negocio.redes.facebook;
    });
    document.querySelectorAll('[data-link="instagram"]').forEach((el) => {
      el.href = negocio.redes.instagram;
    });
    document.querySelectorAll('[data-link="mapa"]').forEach((el) => {
      el.href = negocio.mapaUrl;
    });
  }

  // ==========================================================================
  // EVENTOS E INICIALIZACIÓN
  // ==========================================================================

  function abrirCarrito() {
    document.getElementById('carritoFondo')?.classList.add('abierto');
    document.getElementById('carritoPanel')?.classList.add('abierto');
  }

  function cerrarCarrito() {
    document.getElementById('carritoFondo')?.classList.remove('abierto');
    document.getElementById('carritoPanel')?.classList.remove('abierto');
  }

  document.addEventListener('DOMContentLoaded', () => {
    // 1. Inyectar datos de contacto y redes desde datos/contacto.js
    cargarDatosNegocio();

    // 2. Leer categoría inicial desde URL (ej. catalogo.html?categoria=frutas)
    const params = new URLSearchParams(window.location.search);
    const catUrl = params.get('categoria');
    if (catUrl && ['frutas', 'verduras', 'abarrotes'].includes(catUrl)) {
      categoriaActual = catUrl;
      document.querySelectorAll('.btn-filtro').forEach((btn) => {
        btn.classList.toggle('activo', btn.dataset.categoria === categoriaActual);
      });
    }

    // 3. Menú móvil
    const btnMenu = document.getElementById('btnMenuMovil');
    const navLinks = document.getElementById('navLinks');
    if (btnMenu && navLinks) {
      btnMenu.addEventListener('click', () => {
        navLinks.classList.toggle('abierto');
      });
    }

    // 4. Abrir y cerrar panel del carrito
    document.getElementById('btnAbrirCarrito')?.addEventListener('click', abrirCarrito);
    document.getElementById('barraCarritoMovil')?.addEventListener('click', abrirCarrito);
    document.getElementById('btnCerrarCarrito')?.addEventListener('click', cerrarCarrito);
    document.getElementById('carritoFondo')?.addEventListener('click', cerrarCarrito);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') cerrarCarrito();
    });

    // 5. Botones de envío a WhatsApp y vaciar carrito
    document.getElementById('btnEnviarWhatsApp')?.addEventListener('click', enviarPedidoWhatsApp);
    document.getElementById('btnVaciarCarrito')?.addEventListener('click', vaciarCarrito);

    // 6. Filtros de categoría y buscador en catalogo.html
    document.querySelectorAll('.btn-filtro').forEach((btn) => {
      btn.addEventListener('click', () => {
        categoriaActual = btn.dataset.categoria || 'todos';
        document.querySelectorAll('.btn-filtro').forEach((b) => b.classList.remove('activo'));
        btn.classList.add('activo');
        renderizarCatalogo();
      });
    });

    const inputBuscador = document.getElementById('buscadorProductos');
    if (inputBuscador) {
      inputBuscador.addEventListener('input', (e) => {
        textoBusqueda = e.target.value;
        renderizarCatalogo();
      });
    }

    // 7. Delegación de eventos para botones +, -, eliminar en tarjetas y carrito
    document.body.addEventListener('click', (e) => {
      const boton = e.target.closest('button[data-accion]');
      if (!boton) return;

      const accion = boton.dataset.accion;
      const id = boton.dataset.id;

      if (accion === 'sumar') cambiarCantidad(id, 1);
      if (accion === 'restar') cambiarCantidad(id, -1);
      if (accion === 'eliminar') eliminarDelCarrito(id);
    });

    // 8. Primer renderizado
    actualizarInterfaz();
  });
})();
