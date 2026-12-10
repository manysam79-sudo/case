/**
 * ============================================================================
 * DATOS DE CONTACTO, WHATSAPP, REDES Y MAPA — "LA CASE"
 * ============================================================================
 * Edita aquí el número de WhatsApp para pedidos, tus redes sociales,
 * dirección, horarios, mapa y las diapositivas del slider principal.
 *
 * IMPORTANTE PARA WHATSAPP:
 * Escribe el número con código de país, SIN el signo "+" y SIN espacios.
 * Ejemplo Bolivia: "59171234567"
 * ============================================================================
 */

const DATOS_CONTACTO = {
  "nombre": "La Case",
  "eslogan": "Frutas, Verduras Frescas y Abarrotes",
  "moneda": "Bs.",

  // Efectos navideños (cambia a false cuando terminen las fiestas)
  "efectoNieve": true,
  "arbolesNavidad": true,
  "musicaNavidad": true,
  // Opcional: si algún día quieres usar tu propio MP3 pon ej. "audio/navidad.mp3"
  // Si lo dejas vacío "", reproduce automáticamente la melodía navideña integrada.
  "audioNavidadUrl": "",

  // Número de WhatsApp al que llegarán los pedidos del carrito y consultas
  "whatsapp": "59175288300",
  "telefonoVisible": "+591 7528-8300",

  // Ubicación y horarios
  "direccion": "Av. Principal #123, Zona Central (Edita tu dirección aquí)",
  "referencia": "A media cuadra de la plaza principal",
  "horarios": "Lunes a Sábado: 7:30 a 20:30 | Domingos: 8:00 a 14:00",
  "pagos": "Efectivo, QR y Yape",

  // Enlace directo a Google Maps (puedes pegar el link de "Compartir" de Google Maps)
  "mapaUrl": "https://maps.app.goo.gl/1DdHfWJkbBgLJtiw8",

  // Redes sociales
  "redes": {
    "facebook": "https://www.facebook.com/whilly.edgar",
    "facebookUsuario": "@LaCaseFrutasyVerduras",
    "instagram": "https://www.instagram.com/",
    "instagramUsuario": "@lacase.verduras"
  },

  // Fotos y textos del slider de la página principal (usan la carpeta imagenes/)
  "slides": [
    {
      "imagen": "imagenes/foto1.jpeg",
      "etiqueta": "Bienvenidos a La Case",
      "titulo": "Frutas y Verduras Frescas Todos los Días",
      "descripcion": "Productos seleccionados del día, abarrotes de primera calidad y atención cercana para tu hogar.",
      "botonTexto": "Ver Catálogo",
      "botonUrl": "catalogo.html"
    },
    {
      "imagen": "imagenes/foto2.jpeg",
      "etiqueta": "Cadena de frío y frescura",
      "titulo": "Frutillas, Champiñones y Verduras Seleccionadas",
      "descripcion": "Conservamos nuestros productos delicados en refrigeración para que lleguen impecables a tu mesa.",
      "botonTexto": "Explorar Frutas",
      "botonUrl": "catalogo.html?categoria=frutas"
    },
    {
      "imagen": "imagenes/foto3.jpeg",
      "etiqueta": "Directo a tu cocina",
      "titulo": "Tomates, Locotos, Zanahorias y Raíces Frescas",
      "descripcion": "Arma tu lista de compras desde tu celular y envíanos tu pedido directo por WhatsApp.",
      "botonTexto": "Explorar Verduras",
      "botonUrl": "catalogo.html?categoria=verduras"
    },
    {
      "imagen": "imagenes/foto4.jpeg",
      "etiqueta": "Todo en un solo lugar",
      "titulo": "Abarrotes, Condimentos y Bebidas",
      "descripcion": "Completa tu despensa con condimentos, fideos, bebidas frías y abarrotes esenciales. ¡Aceptamos QR y Yape!",
      "botonTexto": "Ver Abarrotes",
      "botonUrl": "catalogo.html?categoria=abarrotes"
    }
  ]
};
