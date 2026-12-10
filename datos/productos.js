/**
 * ============================================================================
 * CATÁLOGO DE PRODUCTOS Y PRECIOS — "LA CASE"
 * ============================================================================
 * Carpeta de fotos de productos: "imagenes/catalogo/"
 *
 * ¿Cómo usar las fotos?
 * 1. Guarda la foto del producto dentro de la carpeta: imagenes/catalogo/
 *    Por ejemplo: imagenes/catalogo/tomate.jpg
 * 2. En el producto de abajo, escribe SOLO el nombre del archivo:
 *    "imagen": "tomate.jpg"
 * 3. Si un producto todavía NO tiene foto, déjalo vacío ("imagen": "") y se
 *    mostrará automáticamente su tarjeta de color con el emoji.
 *    (Si pones un nombre de foto que aún no existe en la carpeta, también
 *    mostrará el emoji automáticamente sin romperse.)
 *
 * Categorías válidas: "verduras", "frutas", "abarrotes"
 * Para ocultar un producto sin borrarlo, cambia "disponible": false
 * ============================================================================
 */

const CARPETA_IMAGENES_CATALOGO = "imagenes/catalogo/";

const DATOS_PRODUCTOS = [
  // ==================== VERDURAS ====================
  {
    "id": "v-01",
    "nombre": "Tomate Fresco",
    "categoria": "verduras",
    "precio": 10.00,
    "unidad": "kg",
    "emoji": "🍅",
    "imagen": "tomate.jpg",
    "descripcion": "Tomate rojo maduro y firme, ideal para ensaladas y salsas.",
    "destacado": true,
    "disponible": true
  },
  {
    "id": "v-02",
    "nombre": "Papa Seleccionada",
    "categoria": "verduras",
    "precio": 7.50,
    "unidad": "kg",
    "emoji": "🥔",
    "imagen": "papa.jpg",
    "descripcion": "Papa fresca de primera calidad para sopas, puré o fritas.",
    "destacado": true,
    "disponible": true
  },
  {
    "id": "v-03",
    "nombre": "Zanahoria Fresca",
    "categoria": "verduras",
    "precio": 6.00,
    "unidad": "kg",
    "emoji": "🥕",
    "imagen": "zanahoria.jpg",
    "descripcion": "Zanahorias dulces y crujientes recién llegadas.",
    "destacado": false,
    "disponible": true
  },
  {
    "id": "v-04",
    "nombre": "Cebolla Blanca / Roja",
    "categoria": "verduras",
    "precio": 6.50,
    "unidad": "kg",
    "emoji": "🧅",
    "imagen": "cebolla.jpg",
    "descripcion": "Cebolla fresca seleccionada, básica en toda cocina.",
    "destacado": false,
    "disponible": true
  },
  {
    "id": "v-05",
    "nombre": "Locoto Fresco",
    "categoria": "verduras",
    "precio": 5.00,
    "unidad": "cuartilla / bolsa",
    "emoji": "🌶️",
    "imagen": "locoto.jpg",
    "descripcion": "Locotos verdes y amarillos bien frescos para tu llajwa.",
    "destacado": false,
    "disponible": true
  },
  {
    "id": "v-06",
    "nombre": "Champiñones Blancos",
    "categoria": "verduras",
    "precio": 16.00,
    "unidad": "bandeja 250g",
    "emoji": "🍄",
    "imagen": "champinones.jpg",
    "descripcion": "Champiñones enteros refrigerados, frescos y listos para cocinar.",
    "destacado": true,
    "disponible": true
  },
  {
    "id": "v-07",
    "nombre": "Repollo Verde",
    "categoria": "verduras",
    "precio": 7.00,
    "unidad": "unidad",
    "emoji": "🥬",
    "imagen": "repollo.jpg",
    "descripcion": "Repollo compacto y fresco envuelto para conservar su crocancia.",
    "destacado": false,
    "disponible": true
  },
  {
    "id": "v-08",
    "nombre": "Jengibre (Kion)",
    "categoria": "verduras",
    "precio": 6.00,
    "unidad": "250 g",
    "emoji": "🫚",
    "imagen": "jengibre.jpg",
    "descripcion": "Raíz de jengibre fresco aromático para mates y comidas.",
    "destacado": false,
    "disponible": true
  },
  {
    "id": "v-09",
    "nombre": "Arvejas Peladas",
    "categoria": "verduras",
    "precio": 10.00,
    "unidad": "bolsa",
    "emoji": "🫛",
    "imagen": "arvejas.jpg",
    "descripcion": "Arvejas verdes frescas en bolsa refrigerada.",
    "destacado": false,
    "disponible": true
  },
  {
    "id": "v-10",
    "nombre": "Lechuga Crespa",
    "categoria": "verduras",
    "precio": 5.00,
    "unidad": "unidad",
    "emoji": "🥗",
    "imagen": "lechuga.jpg",
    "descripcion": "Hojas verdes tiernas y frescas listas para tu ensalada.",
    "destacado": false,
    "disponible": true
  },

  // ==================== FRUTAS ====================
  {
    "id": "f-01",
    "nombre": "Frutillas (Fresas)",
    "categoria": "frutas",
    "precio": 18.00,
    "unidad": "bandeja",
    "emoji": "🍓",
    "imagen": "frutillas.jpg",
    "descripcion": "Frutillas rojas, dulces y refrigeradas en bandeja.",
    "destacado": true,
    "disponible": true
  },
  {
    "id": "f-02",
    "nombre": "Plátano de Freír",
    "categoria": "frutas",
    "precio": 12.00,
    "unidad": "docena",
    "emoji": "🍌",
    "imagen": "platano.jpg",
    "descripcion": "Plátano maduro ideal para freír o acompañar tus comidas.",
    "destacado": true,
    "disponible": true
  },
  {
    "id": "f-03",
    "nombre": "Piña Dulce",
    "categoria": "frutas",
    "precio": 15.00,
    "unidad": "unidad",
    "emoji": "🍍",
    "imagen": "pina.jpg",
    "descripcion": "Piña jugosa y dulce seleccionada del día.",
    "destacado": false,
    "disponible": true
  },
  {
    "id": "f-04",
    "nombre": "Durazno Fresco",
    "categoria": "frutas",
    "precio": 14.00,
    "unidad": "kg",
    "emoji": "🍑",
    "imagen": "durazno.jpg",
    "descripcion": "Duraznos jugosos de temporada.",
    "destacado": false,
    "disponible": true
  },
  {
    "id": "f-05",
    "nombre": "Manzana Roja / Verde",
    "categoria": "frutas",
    "precio": 16.00,
    "unidad": "kg",
    "emoji": "🍎",
    "imagen": "manzana.jpg",
    "descripcion": "Manzanas crujientes y frescas por kilo.",
    "destacado": false,
    "disponible": true
  },
  {
    "id": "f-06",
    "nombre": "Limón Fresco",
    "categoria": "frutas",
    "precio": 8.00,
    "unidad": "docena",
    "emoji": "🍋",
    "imagen": "limon.jpg",
    "descripcion": "Limones con abundante jugo para refrescos y ensaladas.",
    "destacado": false,
    "disponible": true
  },
  {
    "id": "f-07",
    "nombre": "Melón Dulce",
    "categoria": "frutas",
    "precio": 15.00,
    "unidad": "unidad",
    "emoji": "🍈",
    "imagen": "melon.jpg",
    "descripcion": "Melón fresco y aromático, perfecto para desayunos y postres.",
    "destacado": false,
    "disponible": true
  },

  // ==================== ABARROTES ====================
  {
    "id": "a-01",
    "nombre": "Fideo Famosa / Tallarín",
    "categoria": "abarrotes",
    "precio": 7.50,
    "unidad": "paquete 400g",
    "emoji": "🍝",
    "imagen": "fideo.webp",
    "descripcion": "Fideos variados para sopas, guisos y tallarines.",
    "destacado": false,
    "disponible": true
  },
  {
    "id": "a-02",
    "nombre": "Arroz Grano de Oro",
    "categoria": "abarrotes",
    "precio": 11.00,
    "unidad": "kg",
    "emoji": "🍚",
    "imagen": "arroz.webp",
    "descripcion": "Arroz seleccionado de grano entero.",
    "destacado": false,
    "disponible": true
  },
  {
    "id": "a-03",
    "nombre": "Aceite Vegetal",
    "categoria": "abarrotes",
    "precio": 18.00,
    "unidad": "botella 900ml",
    "emoji": "🫗",
    "imagen": "aceite.webp",
    "descripcion": "Aceite vegetal refinado para cocinar todos los días.",
    "destacado": false,
    "disponible": true
  },
  {
    "id": "a-04",
    "nombre": "Condimentos y Especias",
    "categoria": "abarrotes",
    "precio": 4.00,
    "unidad": "sobre",
    "emoji": "🧂",
    "imagen": "condimentos.jpg",
    "descripcion": "Orégano, comino, pimienta, canela en rama y más (especifica en nota).",
    "destacado": false,
    "disponible": true
  },
  {
    "id": "a-05",
    "nombre": "Coca-Cola / Fanta / Sprite",
    "categoria": "abarrotes",
    "precio": 13.00,
    "unidad": "botella 2L",
    "emoji": "🥤",
    "imagen": "gaseosas.png",
    "descripcion": "Gaseosas bien frías listas para llevar (indica sabor en la nota).",
    "destacado": true,
    "disponible": true
  },
  {
    "id": "a-06",
    "nombre": "Agua Vital sin Gas",
    "categoria": "abarrotes",
    "precio": 8.00,
    "unidad": "botella 2L",
    "emoji": "💧",
    "imagen": "agua.jpg",
    "descripcion": "Agua purificada fría o al tiempo.",
    "destacado": false,
    "disponible": true
  },
  {
    "id": "a-07",
    "nombre": "Azúcar Blanca",
    "categoria": "abarrotes",
    "precio": 7.00,
    "unidad": "kg",
    "emoji": "🍬",
    "imagen": "azucar.jpg",
    "descripcion": "Azúcar blanca refinada por kilo.",
    "destacado": false,
    "disponible": true
  },
  {
    "id": "a-08",
    "nombre": "Huevos Frescos",
    "categoria": "abarrotes",
    "precio": 12.00,
    "unidad": "docena",
    "emoji": "🥚",
    "imagen": "huevos.jpg",
    "descripcion": "Huevos frescos de granja seleccionados.",
    "destacado": false,
    "disponible": true
  }
];
