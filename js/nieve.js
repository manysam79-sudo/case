/**
 * ============================================================================
 * EFECTO DE NIEVE NAVIDEÑA — "LA CASE"
 * ============================================================================
 * Se activa o desactiva fácilmente cambiando "efectoNieve": true / false
 * dentro del archivo datos/contacto.js
 */

(function () {
  document.addEventListener('DOMContentLoaded', () => {
    // Revisar si el efecto está activado en datos/contacto.js
    if (typeof DATOS_CONTACTO !== 'undefined' && DATOS_CONTACTO.efectoNieve === false) {
      return;
    }

    // Respetar preferencia de accesibilidad del sistema si el usuario reduce animaciones
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const canvas = document.createElement('canvas');
    canvas.id = 'canvasNieve';
    canvas.setAttribute('aria-hidden', 'true');
    Object.assign(canvas.style, {
      position: 'fixed',
      inset: '0',
      width: '100vw',
      height: '100vh',
      pointerEvents: 'none',
      zIndex: '9999'
    });
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let ancho = (canvas.width = window.innerWidth);
    let alto = (canvas.height = window.innerHeight);

    const cantidadCopos = ancho < 720 ? 45 : 80;
    const copos = [];

    function crearCopo(aleatorioY) {
      const radio = Math.random() * 3.4 + 1.8;
      return {
        x: Math.random() * ancho,
        y: aleatorioY ? Math.random() * alto : -10,
        radio,
        velocidadY: Math.random() * 1.1 + 0.55,
        velocidadX: Math.random() * 0.6 - 0.3,
        angulo: Math.random() * Math.PI * 2,
        vaiven: Math.random() * 0.02 + 0.01,
        opacidad: Math.random() * 0.4 + 0.55
      };
    }

    for (let i = 0; i < cantidadCopos; i++) {
      copos.push(crearCopo(true));
    }

    window.addEventListener('resize', () => {
      ancho = canvas.width = window.innerWidth;
      alto = canvas.height = window.innerHeight;
    });

    function animar() {
      ctx.clearRect(0, 0, ancho, alto);

      for (let i = 0; i < copos.length; i++) {
        const c = copos[i];
        c.angulo += c.vaiven;
        c.y += c.velocidadY;
        c.x += Math.sin(c.angulo) * 0.6 + c.velocidadX;

        if (c.y > alto + 10) {
          copos[i] = crearCopo(false);
          continue;
        }
        if (c.x > ancho + 10) c.x = -10;
        if (c.x < -10) c.x = ancho + 10;

        // Halo celeste muy sutil para que se vea bien sobre fondos claros y oscuros
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.radio + 0.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(145, 195, 235, ${c.opacidad * 0.45})`;
        ctx.fill();

        // Núcleo blanco del copo
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.radio, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${c.opacidad})`;
        ctx.fill();
      }

      requestAnimationFrame(animar);
    }

    requestAnimationFrame(animar);
  });
})();
