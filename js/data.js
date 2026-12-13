/* =========================================================
   MÁS QUE PASTELITOS · datos del negocio y catálogo
   Editar este archivo para actualizar precios o productos.
   Precios oficiales tomados de los flyers de Instagram.
   ========================================================= */

const NEGOCIO = {
  nombre: "Más que Pastelitos",
  claim: "Ricas como en casa",
  whatsapp: "18295983387",
  whatsappDisplay: "829-598-3387",
  telefono2: "809-704-0963",
  telefono3: "849-630-3387",
  email: "masquepastelitos89@gmail.com",
  direccion: "Av. Presidente Vásquez #289, casi esq. Av. San Vicente de Paúl, Alma Rosa I, Santo Domingo Este",
  maps: "https://www.google.com/maps/search/?api=1&query=18.4907769,-69.8497381",
  ruta: "https://www.google.com/maps/dir/?api=1&destination=18.4907769,-69.8497381",
  instagram: "https://www.instagram.com/masquepastelitos89/",
  facebook: "https://www.facebook.com/masquepastelitos/",
  ubereats: "https://www.ubereats.com/do/store/mas-que-pastelitos-santo-domingo/EYzp4XvGUd64Yoc1ncZpYA",
  pedidosya: "https://www.pedidosya.com.do/restaurantes/santo-domingo-este/mas-que-pastelitos-0d74df1e-5d9b-448f-bdac-888c3db75bf9-menu",
  horario: [
    { dias: "Lunes a sábado", horas: "7:00 a.m. – 7:00 p.m." },
    { dias: "Domingo", horas: "8:00 a.m. – 5:00 p.m." },
    { dias: "Feriados", horas: "8:00 a.m. – 4:00 p.m." }
  ]
};

const ITEM_LABELS = {
  pastelitos: "pastelitos",
  croquetas: "croquetas",
  quipes: "quipes",
  bolitas_yuca: "bolitas de yuca",
  minisandwich: "minisándwich",
  pizzitas: "pizzitas"
};

const IMAGENES = {
  "10-40": ["assets/producto-bandeja.jpg", "assets/producto-caja.jpg", "assets/producto-antojo.jpg"],
  "50-100": ["assets/producto-caja.jpg", "assets/producto-bandeja.jpg", "assets/producto-antojo.jpg"],
  "150-1000": ["assets/evento-caja.jpg", "assets/producto-caja.jpg", "assets/producto-bandeja.jpg"],
  especiales: ["assets/bizcocho.jpg"]
};

/* [id, personas, unidades, precio, grupo, incluye, etiqueta?, extra?] */
const COMBOS_RAW = [
  ["1595", 10, 40, 787, "10-40", { pastelitos: 10, croquetas: 10, quipes: 10, bolitas_yuca: 10 }, "Más pedido"],
  ["1191", 15, 75, 1472, "10-40", { pastelitos: 15, croquetas: 15, quipes: 15, bolitas_yuca: 15, minisandwich: 15 }],
  ["1190", 20, 80, 1554, "10-40", { pastelitos: 20, croquetas: 20, quipes: 20, pizzitas: 20 }],
  ["1885", 25, 100, 1953, "10-40", { pastelitos: 25, croquetas: 25, bolitas_yuca: 25, minisandwich: 25 }],
  ["1188", 30, 120, 2335, "10-40", { pastelitos: 30, croquetas: 30, quipes: 30, minisandwich: 30 }],
  ["1187", 40, 160, 3107, "10-40", { pastelitos: 40, croquetas: 40, quipes: 40, bolitas_yuca: 40 }],

  ["1156", 50, 200, 3871, "50-100", { pastelitos: 50, croquetas: 50, quipes: 50, minisandwich: 50 }],
  ["1590", 60, 240, 4678, "50-100", { pastelitos: 60, croquetas: 60, quipes: 60, bolitas_yuca: 60 }],
  ["1432", 70, 280, 5442, "50-100", { pastelitos: 70, croquetas: 70, quipes: 70, bolitas_yuca: 70 }],
  ["3781", 75, 300, 3760, "50-100", { pastelitos: 75, croquetas: 75, bolitas_yuca: 75, minisandwich: 75 }, "Mejor precio por pieza"],
  ["3777", 80, 320, 6138, "50-100", { pastelitos: 80, croquetas: 80, quipes: 80, pizzitas: 80 }],
  ["1431", 100, 400, 7522, "50-100", { pastelitos: 100, croquetas: 100, quipes: 100, bolitas_yuca: 100 }],

  ["1593", 150, 600, 11229, "150-1000", { pastelitos: 150, croquetas: 150, quipes: 150, bolitas_yuca: 150 }],
  ["1851", 200, 800, 14804, "150-1000", { pastelitos: 200, croquetas: 200, quipes: 200, minisandwich: 200 }],
  ["3760", 250, 1000, 18505, "150-1000", { pastelitos: 250, croquetas: 250, bolitas_yuca: 250, minisandwich: 250 }],
  ["1594", 300, 1200, 22356, "150-1000", { pastelitos: 300, croquetas: 300, quipes: 300, bolitas_yuca: 300 }],
  ["3773", 400, 1600, 29608, "150-1000", { pastelitos: 400, croquetas: 400, quipes: 400, minisandwich: 400 }],
  ["1869", 500, 2000, 37260, "150-1000", { pastelitos: 500, croquetas: 500, quipes: 500, bolitas_yuca: 500 }],
  ["3815", 600, 2400, 44412, "150-1000", { pastelitos: 600, croquetas: 600, quipes: 600, minisandwich: 600 }],
  ["3811", 600, 2400, 44712, "150-1000", { pastelitos: 600, croquetas: 600, quipes: 600, bolitas_yuca: 600 }],
  ["3819", 1000, 4000, 74112, "150-1000", { pastelitos: 1000, croquetas: 1000, quipes: 1000, bolitas_yuca: 1000 }],
  ["3825", 1000, 4000, 73612, "150-1000", { pastelitos: 1000, croquetas: 1000, bolitas_yuca: 1000, minisandwich: 1000 }],

  ["FIESTA10", 10, 40, 2095, "especiales", { pastelitos: 10, quipes: 10, croquetas: 10, minisandwich: 10 }, "Con bizcocho", "1 libra de pastel con color y mensaje a elección"]
];

function contenidoTexto(incluye) {
  return Object.entries(incluye)
    .map(([k, v]) => `${v} ${ITEM_LABELS[k]}`)
    .join(" · ");
}

const COMBOS = COMBOS_RAW.map((row, i) => {
  const [id, personas, unidades, precio, grupo, incluye, etiqueta, extra] = row;
  const imgs = IMAGENES[grupo] || IMAGENES["10-40"];
  return {
    id,
    personas,
    unidades,
    precio,
    grupo,
    incluye,
    etiqueta: etiqueta || null,
    extra: extra || null,
    contenido: contenidoTexto(incluye),
    porPersona: precio / personas,
    porPieza: precio / unidades,
    img: imgs[i % imgs.length],
    tipo: "combo",
    nombre: extra ? `Combo fiesta + bizcocho` : `Combo ${personas >= 1000 ? "1,000" : personas} personas`,
    subtitulo: extra
      ? `${personas} personas · ${unidades} piezas + pastel de 1 lb`
      : `${unidades.toLocaleString("es-DO")} piezas · ${Object.keys(incluye).length} tipos de picadera`
  };
});

/* Menú individual oficial (flyer "MENÚ" del Instagram) */
const PRODUCTOS = [
  // Pastelitos
  { id: "p-pastelito-pollo", nombre: "Pastelitos de pollo", precio: 25, cat: "Pastelitos" },
  { id: "p-pastelito-queso", nombre: "Pastelitos de queso", precio: 25, cat: "Pastelitos" },
  { id: "p-pastelito-res", nombre: "Pastelitos de res", precio: 25, cat: "Pastelitos" },
  { id: "p-pastelito-puerro", nombre: "Pastelitos de queso y puerro", precio: 25, cat: "Pastelitos" },
  { id: "p-pastelito-jamon", nombre: "Pastelitos de jamón y queso", precio: 25, cat: "Pastelitos" },
  { id: "p-pastelito-pizza", nombre: "Pastelitos de salsa pizza", precio: 25, cat: "Pastelitos" },

  // Picaduras variadas
  { id: "p-bolita-yuca", nombre: "Bolita de yuca con queso", precio: 25, cat: "Picaduras" },
  { id: "p-croqueta", nombre: "Croquetas de pollo", precio: 25, cat: "Picaduras" },
  { id: "p-quipe", nombre: "Quipes de res", precio: 25, cat: "Picaduras" },
  { id: "p-tartico-pizza", nombre: "Tartico de pizza y mozzarella", precio: 21.5, cat: "Picaduras" },
  { id: "p-mini-sandwich", nombre: "Mini sándwich de jamón y queso danés", precio: 21.5, cat: "Picaduras" },
  { id: "p-mini-wrap", nombre: "Mini wrap de jamón y queso / lechuga", precio: 35, cat: "Picaduras" },
  { id: "p-muelitas", nombre: "Muelitas de cangrejo", precio: 30, cat: "Picaduras" },

  // Snacks y picaderas
  { id: "p-rollos-jamon", nombre: "Rollos de jamón y queso (snack pequeño)", precio: 35, cat: "Snacks" },
  { id: "p-pinchos-pollo", nombre: "Pinchos de pollo (6 unidades)", precio: 60, cat: "Snacks" },
  { id: "p-albondigas-pollo", nombre: "Albóndigas de pollo", precio: 35, cat: "Snacks" },
  { id: "p-albondigas-res", nombre: "Albóndigas de res", precio: 35, cat: "Snacks" },
  { id: "p-bollitos-yuca", nombre: "Bollitos de yuca con queso grandes", precio: 35, cat: "Snacks" },
  { id: "p-croqueta-grande", nombre: "Croquetas de pollo grandes", precio: 35, cat: "Snacks" },

  // Extras
  { id: "p-quipe-grande", nombre: "Quipes de res grandes", precio: 35, cat: "Extras" },
  { id: "p-mini-salchipapan", nombre: "Mini salchipapán", precio: 20, cat: "Extras" },
  { id: "p-rollitos-jamon", nombre: "Rollitos de jamón y queso", precio: 30, cat: "Extras" },
  { id: "p-rollitos-queso", nombre: "Rollitos de queso", precio: 20, cat: "Extras" }
].map((p) => ({
  ...p,
  tipo: "producto",
  img: "assets/producto-bandeja.jpg",
  subtitulo: `${p.cat} · RD$${p.precio.toFixed(2).replace(/\.00$/, "")} c/u`
}));

const CATEGORIAS_PRODUCTOS = ["Pastelitos", "Picaduras", "Snacks", "Extras"];

function itemById(id) {
  return COMBOS.find((c) => c.id === id) || PRODUCTOS.find((p) => p.id === id);
}
