/**
 * ============================================================================
 * DECORACIÓN NAVIDEÑA — "LA CASE"
 * ============================================================================
 * 1. Árboles de Navidad a mitades en los bordes izquierdo y derecho.
 * 2. Efecto slider al cambiar de página (las dos mitades se juntan y se abren).
 * 3. Melodía navideña en bucle (Web Audio API o MP3 opcional) con botón
 *    Play/Pausa en la esquina inferior izquierda.
 *
 * Todo se controla desde datos/contacto.js:
 *   "arbolesNavidad": true / false
 *   "musicaNavidad": true / false
 *   "audioNavidadUrl": "" (opcional, ej. "audio/navidad.mp3")
 * ============================================================================
 */

(function () {
  const CLAVE_SLIDE = 'lacase_nav_slide_v1';
  const CLAVE_MUSICA = 'lacase_musica_navidad_v1';

  // SVG de árbol navideño detallado con nieve, estrella y luces parpadeantes
  function crearSvgArbol(sufijo) {
    return `
      <svg viewBox="0 0 220 380" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="pinoGrad-${sufijo}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#2e7d32"/>
            <stop offset="55%" stop-color="#1b5e20"/>
            <stop offset="100%" stop-color="#113d17"/>
          </linearGradient>
          <linearGradient id="estrellaGrad-${sufijo}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fff59d"/>
            <stop offset="100%" stop-color="#f9a825"/>
          </linearGradient>
        </defs>

        <!-- Tronco -->
        <rect x="92" y="328" width="36" height="48" rx="6" fill="#5d4037"/>
        <rect x="108" y="328" width="20" height="48" rx="4" fill="#4e342e" opacity="0.6"/>

        <!-- Capa inferior -->
        <polygon points="110,175 12,336 208,336" fill="url(#pinoGrad-${sufijo})"/>
        <path d="M24,332 Q55,318 82,330 Q110,316 138,330 Q168,318 196,332" fill="none" stroke="#e8f5e9" stroke-width="5" stroke-linecap="round" opacity="0.72"/>

        <!-- Capa media-baja -->
        <polygon points="110,122 28,272 192,272" fill="url(#pinoGrad-${sufijo})"/>
        <path d="M40,268 Q70,256 110,268 Q150,256 180,268" fill="none" stroke="#e8f5e9" stroke-width="4.5" stroke-linecap="round" opacity="0.72"/>

        <!-- Capa media-alta -->
        <polygon points="110,75 46,204 174,204" fill="url(#pinoGrad-${sufijo})"/>
        <path d="M58,200 Q86,190 110,200 Q134,190 162,200" fill="none" stroke="#e8f5e9" stroke-width="4" stroke-linecap="round" opacity="0.75"/>

        <!-- Capa superior -->
        <polygon points="110,36 66,138 154,138" fill="url(#pinoGrad-${sufijo})"/>
        <path d="M76,135 Q94,126 110,135 Q126,126 144,135" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.8"/>

        <!-- Guirnaldas doradas -->
        <path d="M74,120 Q110,140 146,120" fill="none" stroke="#ffd54f" stroke-width="3" stroke-dasharray="5 4" opacity="0.85"/>
        <path d="M56,184 Q110,210 164,184" fill="none" stroke="#ffd54f" stroke-width="3.2" stroke-dasharray="5 4" opacity="0.85"/>
        <path d="M38,252 Q110,282 182,252" fill="none" stroke="#ffd54f" stroke-width="3.5" stroke-dasharray="6 4" opacity="0.85"/>
        <path d="M26,314 Q110,342 194,314" fill="none" stroke="#ffd54f" stroke-width="3.5" stroke-dasharray="6 4" opacity="0.85"/>

        <!-- Luces y esferas parpadeantes -->
        <circle class="luz-navidad" cx="95" cy="108" r="6" fill="#ff5252"/>
        <circle class="luz-navidad luz-2" cx="127" cy="116" r="5.5" fill="#ffd740"/>
        <circle class="luz-navidad luz-3" cx="80" cy="166" r="6.5" fill="#40c4ff"/>
        <circle class="luz-navidad" cx="114" cy="176" r="6" fill="#ff5252"/>
        <circle class="luz-navidad luz-2" cx="144" cy="168" r="6.5" fill="#ffd740"/>
        <circle class="luz-navidad luz-3" cx="62" cy="234" r="7" fill="#ff5252"/>
        <circle class="luz-navidad" cx="96" cy="244" r="6.5" fill="#ffd740"/>
        <circle class="luz-navidad luz-2" cx="132" cy="240" r="7" fill="#40c4ff"/>
        <circle class="luz-navidad luz-3" cx="164" cy="236" r="6.5" fill="#ff5252"/>
        <circle class="luz-navidad" cx="48" cy="300" r="7.5" fill="#ffd740"/>
        <circle class="luz-navidad luz-2" cx="88" cy="308" r="7.5" fill="#ff5252"/>
        <circle class="luz-navidad luz-3" cx="134" cy="308" r="7.5" fill="#40c4ff"/>
        <circle class="luz-navidad" cx="172" cy="298" r="7.5" fill="#ffd740"/>

        <!-- Estrella superior -->
        <polygon
          class="luz-navidad"
          points="110,6 117,22 135,23 121,34 125,51 110,41 95,51 99,34 85,23 103,22"
          fill="url(#estrellaGrad-${sufijo})"
          stroke="#fffde7"
          stroke-width="1.5"
        />
      </svg>
    `;
  }

  // ==========================================================================
  // 1. ÁRBOLES A MITADES + EFECTO SLIDER AL CAMBIAR DE PÁGINA
  // ==========================================================================

  function iniciarArbolesYSlider() {
    if (typeof DATOS_CONTACTO !== 'undefined' && DATOS_CONTACTO.arbolesNavidad === false) {
      return;
    }

    const velo = document.createElement('div');
    velo.className = 'navidad-velo';
    velo.setAttribute('aria-hidden', 'true');

    const arbolIzq = document.createElement('div');
    arbolIzq.className = 'arbol-navidad-lado arbol-izq';
    arbolIzq.setAttribute('aria-hidden', 'true');
    arbolIzq.innerHTML = crearSvgArbol('izq');

    const arbolDer = document.createElement('div');
    arbolDer.className = 'arbol-navidad-lado arbol-der';
    arbolDer.setAttribute('aria-hidden', 'true');
    arbolDer.innerHTML = crearSvgArbol('der');

    const vieneDeSlider = sessionStorage.getItem(CLAVE_SLIDE) === '1';

    if (vieneDeSlider) {
      sessionStorage.removeItem(CLAVE_SLIDE);
      velo.classList.add('sin-transicion', 'activo');
      arbolIzq.classList.add('sin-transicion', 'al-centro');
      arbolDer.classList.add('sin-transicion', 'al-centro');
    } else {
      arbolIzq.classList.add('fuera');
      arbolDer.classList.add('fuera');
    }

    document.body.appendChild(velo);
    document.body.appendChild(arbolIzq);
    document.body.appendChild(arbolDer);

    // Abrir suavemente los árboles hacia los costados
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        velo.classList.remove('sin-transicion', 'activo');
        arbolIzq.classList.remove('sin-transicion', 'al-centro', 'fuera');
        arbolDer.classList.remove('sin-transicion', 'al-centro', 'fuera');
      });
    });

    // Asegurar que al volver con el botón "Atrás" del navegador no quede cerrado
    window.addEventListener('pageshow', () => {
      velo.classList.remove('activo');
      arbolIzq.classList.remove('al-centro', 'fuera');
      arbolDer.classList.remove('al-centro', 'fuera');
    });

    // Interceptar enlaces internos (.html) para hacer el efecto slider de árboles
    document.addEventListener('click', (e) => {
      const enlace = e.target.closest('a[href]');
      if (!enlace) return;
      if (enlace.target === '_blank' || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;

      const href = enlace.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) {
        return;
      }

      if (!href.includes('.html')) return;

      e.preventDefault();
      sessionStorage.setItem(CLAVE_SLIDE, '1');
      velo.classList.add('activo');
      arbolIzq.classList.add('al-centro');
      arbolDer.classList.add('al-centro');

      setTimeout(() => {
        window.location.href = href;
      }, 360);
    });
  }

  // ==========================================================================
  // 2. MÚSICA NAVIDEÑA EN BUCLE + BOTÓN INFERIOR IZQUIERDO
  // ==========================================================================

  function iniciarMusicaNavidad() {
    if (typeof DATOS_CONTACTO !== 'undefined' && DATOS_CONTACTO.musicaNavidad === false) {
      return;
    }

    const audioUrl =
      typeof DATOS_CONTACTO !== 'undefined' && DATOS_CONTACTO.audioNavidadUrl
        ? DATOS_CONTACTO.audioNavidadUrl.trim()
        : '';

    // Frecuencias musicales (Hz) para caja musical navideña
    const N = {
      _: 0,
      D4: 293.66, E4: 329.63, Fs4: 369.99, G4: 392.0, A4: 440.0, B4: 493.88,
      C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99
    };

    // Popurrí navideño: Jingle Bells + We Wish You a Merry Christmas (duración en pulsos)
    const melodia = [
      // Jingle Bells
      ['E5', 1], ['E5', 1], ['E5', 2],
      ['E5', 1], ['E5', 1], ['E5', 2],
      ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
      ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
      ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
      ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2],
      ['E5', 1], ['E5', 1], ['E5', 2],
      ['E5', 1], ['E5', 1], ['E5', 2],
      ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
      ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
      ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
      ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 4], ['_', 1.5],
      // We Wish You a Merry Christmas
      ['D4', 1], ['G4', 1], ['G4', 0.5], ['A4', 0.5], ['G4', 0.5], ['Fs4', 0.5],
      ['E4', 1], ['E4', 1], ['E4', 1],
      ['A4', 1], ['A4', 0.5], ['B4', 0.5], ['A4', 0.5], ['G4', 0.5],
      ['Fs4', 1], ['D4', 1], ['D4', 1],
      ['B4', 1], ['B4', 0.5], ['C5', 0.5], ['B4', 0.5], ['A4', 0.5],
      ['G4', 1], ['E4', 1], ['D4', 0.5], ['D4', 0.5],
      ['E4', 1], ['A4', 1], ['Fs4', 1], ['G4', 3], ['_', 2]
    ];

    let reproduciendo = false;
    let audioCtx = null;
    let temporizador = null;
    let pasoActual = 0;
    let audioElemento = null;

    if (audioUrl) {
      audioElemento = new Audio(audioUrl);
      audioElemento.loop = true;
      audioElemento.volume = 0.45;
    }

    // Crear botón flotante en la esquina inferior izquierda
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.id = 'btnMusicaNavidad';
    boton.className = 'btn-musica-navidad';
    boton.setAttribute('aria-label', 'Reproducir música de Navidad');
    boton.innerHTML = `
      <span class="btn-musica-icono" id="musicaIcono">▶</span>
      <span id="musicaTexto">🎄 Villancico</span>
      <span class="musica-barras" aria-hidden="true">
        <span></span><span></span><span></span>
      </span>
    `;
    document.body.appendChild(boton);

    const iconoEl = boton.querySelector('#musicaIcono');
    const textoEl = boton.querySelector('#musicaTexto');

    function actualizarBoton() {
      boton.classList.toggle('reproduciendo', reproduciendo);
      if (iconoEl) iconoEl.textContent = reproduciendo ? '⏸' : '▶';
      if (textoEl) textoEl.textContent = reproduciendo ? 'Pausar' : '🎄 Villancico';
      boton.setAttribute(
        'aria-label',
        reproduciendo ? 'Pausar música de Navidad' : 'Reproducir música de Navidad'
      );
    }

    function tocarNota(freq, duracionSeg) {
      if (!audioCtx || !freq) return;
      const ahora = audioCtx.currentTime;

      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const ganancia = audioCtx.createGain();
      const gananciaArmonico = audioCtx.createGain();

      // Timbre suave tipo cajita musical / campanilla navideña
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, ahora);

      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq * 2, ahora);
      gananciaArmonico.gain.setValueAtTime(0.14, ahora);

      ganancia.gain.setValueAtTime(0.0001, ahora);
      ganancia.gain.linearRampToValueAtTime(0.085, ahora + 0.025);
      ganancia.gain.exponentialRampToValueAtTime(0.0008, ahora + duracionSeg * 0.95);

      osc1.connect(ganancia);
      osc2.connect(gananciaArmonico);
      gananciaArmonico.connect(ganancia);
      ganancia.connect(audioCtx.destination);

      osc1.start(ahora);
      osc2.start(ahora);
      osc1.stop(ahora + duracionSeg);
      osc2.stop(ahora + duracionSeg);
    }

    function programarSiguienteNota() {
      if (!reproduciendo) return;
      const [nota, pulsos] = melodia[pasoActual];
      const duracionMs = pulsos * 340;

      if (N[nota]) {
        tocarNota(N[nota], duracionMs / 1000);
      }

      pasoActual = (pasoActual + 1) % melodia.length;
      temporizador = setTimeout(programarSiguienteNota, duracionMs);
    }

    function iniciarReproduccion() {
      if (reproduciendo) return;
      reproduciendo = true;
      sessionStorage.setItem(CLAVE_MUSICA, '1');
      actualizarBoton();

      if (audioElemento) {
        audioElemento.play().catch(() => {
          reproduciendo = false;
          actualizarBoton();
        });
        return;
      }

      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        reproduciendo = false;
        actualizarBoton();
        return;
      }

      if (!audioCtx) {
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      programarSiguienteNota();
    }

    function detenerReproduccion() {
      reproduciendo = false;
      sessionStorage.setItem(CLAVE_MUSICA, '0');
      actualizarBoton();

      if (audioElemento) {
        audioElemento.pause();
      }
      if (temporizador) {
        clearTimeout(temporizador);
        temporizador = null;
      }
    }

    boton.addEventListener('click', () => {
      if (reproduciendo) {
        detenerReproduccion();
      } else {
        iniciarReproduccion();
      }
    });

    // Si estaba reproduciendo antes de cambiar de página, intenta continuar automáticamente
    if (sessionStorage.getItem(CLAVE_MUSICA) === '1') {
      const reanudarAlInteractuar = () => {
        if (!reproduciendo && sessionStorage.getItem(CLAVE_MUSICA) === '1') {
          iniciarReproduccion();
        }
        document.removeEventListener('pointerdown', reanudarAlInteractuar);
      };

      // Intento directo; si el navegador exige interacción del usuario, reanuda al primer clic
      try {
        iniciarReproduccion();
        if (audioCtx && audioCtx.state === 'suspended') {
          detenerReproduccion();
          sessionStorage.setItem(CLAVE_MUSICA, '1');
          document.addEventListener('pointerdown', reanudarAlInteractuar, { once: true });
        }
      } catch (e) {
        document.addEventListener('pointerdown', reanudarAlInteractuar, { once: true });
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    iniciarArbolesYSlider();
    iniciarMusicaNavidad();
  });
})();
