/**
 * ============================================================================
 * SLIDER PRINCIPAL — JavaScript básico para transiciones del carrusel
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  const pista = document.getElementById('sliderPista');
  const puntosContenedor = document.getElementById('sliderPuntos');
  const btnPrev = document.getElementById('sliderPrev');
  const btnNext = document.getElementById('sliderNext');
  const marco = document.getElementById('sliderMarco');

  if (!pista || typeof DATOS_CONTACTO === 'undefined' || !DATOS_CONTACTO.slides) {
    return;
  }

  const slides = DATOS_CONTACTO.slides;
  let indiceActual = 0;
  let intervaloAuto = null;
  const TIEMPO_CAMBIO = 5000; // 5 segundos

  // 1. Generar los slides y los puntos indicadores desde datos/contacto.js
  pista.innerHTML = slides
    .map(
      (slide, index) => `
      <div class="slide ${index === 0 ? 'activo' : ''}">
        <img src="${slide.imagen}" alt="${slide.titulo}" loading="${index === 0 ? 'eager' : 'lazy'}">
        <div class="slide-contenido">
          <span class="slide-etiqueta">${slide.etiqueta}</span>
          ${index === 0 ? `<h1>${slide.titulo}</h1>` : `<h2>${slide.titulo}</h2>`}
          <p>${slide.descripcion}</p>
          <a href="${slide.botonUrl}" class="btn btn-naranja">${slide.botonTexto} →</a>
        </div>
      </div>
    `
    )
    .join('');

  puntosContenedor.innerHTML = slides
    .map(
      (_, index) => `
      <button
        type="button"
        class="slider-punto ${index === 0 ? 'activo' : ''}"
        aria-label="Ir a la diapositiva ${index + 1}"
        data-indice="${index}"
      ></button>
    `
    )
    .join('');

  const nodosSlide = pista.querySelectorAll('.slide');
  const nodosPunto = puntosContenedor.querySelectorAll('.slider-punto');

  // 2. Función para mover el slider con transición suave
  function irASlide(nuevoIndice) {
    indiceActual = (nuevoIndice + slides.length) % slides.length;
    pista.style.transform = `translateX(-${indiceActual * 100}%)`;

    nodosSlide.forEach((s, i) => s.classList.toggle('activo', i === indiceActual));
    nodosPunto.forEach((p, i) => p.classList.toggle('activo', i === indiceActual));
  }

  function siguienteSlide() {
    irASlide(indiceActual + 1);
  }

  function anteriorSlide() {
    irASlide(indiceActual - 1);
  }

  // 3. Reproducción automática (se pausa si el usuario pasa el mouse)
  function iniciarAuto() {
    detenerAuto();
    intervaloAuto = setInterval(siguienteSlide, TIEMPO_CAMBIO);
  }

  function detenerAuto() {
    if (intervaloAuto) {
      clearInterval(intervaloAuto);
      intervaloAuto = null;
    }
  }

  // 4. Eventos de botones y puntos
  if (btnNext) {
    btnNext.addEventListener('click', () => {
      siguienteSlide();
      iniciarAuto();
    });
  }

  if (btnPrev) {
    btnPrev.addEventListener('click', () => {
      anteriorSlide();
      iniciarAuto();
    });
  }

  nodosPunto.forEach((punto) => {
    punto.addEventListener('click', () => {
      const idx = Number(punto.dataset.indice);
      irASlide(idx);
      iniciarAuto();
    });
  });

  if (marco) {
    marco.addEventListener('mouseenter', detenerAuto);
    marco.addEventListener('mouseleave', iniciarAuto);

    // Soporte táctil básico (deslizar con el dedo en celular)
    let inicioX = 0;
    marco.addEventListener(
      'touchstart',
      (e) => {
        inicioX = e.touches[0].clientX;
        detenerAuto();
      },
      { passive: true }
    );

    marco.addEventListener(
      'touchend',
      (e) => {
        const finX = e.changedTouches[0].clientX;
        const diferencia = inicioX - finX;
        if (Math.abs(diferencia) > 45) {
          if (diferencia > 0) {
            siguienteSlide();
          } else {
            anteriorSlide();
          }
        }
        iniciarAuto();
      },
      { passive: true }
    );
  }

  iniciarAuto();
});
