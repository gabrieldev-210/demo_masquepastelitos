# Más que Pastelitos — Demo web

Sitio de pedidos para **Más que Pastelitos** (picaderas, pastelitos, quipes, croquetas y bizcochos) en Alma Rosa I, Santo Domingo Este.

[![Demo en vivo](https://img.shields.io/badge/Demo%20en%20vivo-Ver%20sitio-E30613?style=for-the-badge)](https://gabrieldev-210.github.io/demo_masquepastelitos/)

**Demo:** https://gabrieldev-210.github.io/demo_masquepastelitos/

![Vista previa de la demo](assets/hero-producto.jpg)

---

## Qué es

Una demo funcional de la página web que se propone al negocio. El cliente arma su pedido, ve el total y lo envía por WhatsApp con toda la orden formateada: productos, cantidades, precios y datos de entrega.

No tiene backend ni pagos en línea. El pedido se cierra por WhatsApp, igual que hoy, pero llega listo para confirmar.

## Qué incluye

- **23 combos** (22 oficiales + combo fiesta con bizcocho).
- **23 productos individuales** con precios del menú oficial: pastelitos, quipes, croquetas, bolitas de yuca, minisándwich, snacks y extras.
- **Carrito mixto:** combos + productos por unidad.
- **Filtros por cantidad de personas:** 10–40, 50–100, 150–1,000 y especiales.
- **Cálculo automático** de subtotal, precio por persona y total estimado.
- **Formulario de entrega:** delivery o retiro, dirección, fecha, hora y notas.
- **Mensaje de WhatsApp formateado** con número de pedido, cliente, orden y precios.
- **Secciones de marca:** hero, bizcochos, eventos grandes, testimonios, ubicación, horarios, FAQ y footer.
- **Diseño responsive** con la paleta roja, amarilla y crema de la marca.
- **Sin dependencias de JavaScript** ni proceso de build.

## Cómo funciona la página

```
Elige combos o extras → Ajusta cantidades → Abre "Mi pedido"
        → Completa tus datos → Envía por WhatsApp
```

1. El cliente navega los combos o el menú individual y usa los botones **Agregar** / **+**.
2. El carrito guarda el pedido en el navegador y calcula el subtotal.
3. Al pulsar **Enviar pedido por WhatsApp**, se abre `wa.me/18295983387` con un mensaje como este:

```text
*NUEVO PEDIDO — Más que Pastelitos* 🥟
*Pedido:* MP-261213-4821
*Nombre:* María Pérez
*Teléfono:* 809-555-1234
*Entrega:* Delivery
*Dirección:* Calle 5 #12, Alma Rosa I, SDE
*Fecha de entrega:* Domingo 14/12/2026
*Hora:* 12:00 p.m.

*ORDEN*
1× Combo #1595 · 10 personas — RD$787
   10 pastelitos · 10 croquetas · 10 quipes · 10 bolitas de yuca
4× Pastelitos de pollo (RD$25 c/u) — RD$100

*Subtotal:* RD$887
*Delivery:* A confirmar según zona
*TOTAL ESTIMADO:* RD$887
```

4. El negocio recibe el mensaje, confirma disponibilidad, costo de delivery y forma de pago.

## Cómo editar la página

| Qué quieres cambiar | Archivo |
|---|---|
| Precios, combos, productos y datos del negocio | `js/data.js` |
| Número de WhatsApp | `js/data.js` → `NEGOCIO.whatsapp` |
| Dirección, horarios, redes | `js/data.js` → `NEGOCIO` |
| Colores y tipografías | `css/styles.css` → variables `:root` |
| Fotos y menús | `assets/` |
| Textos de secciones | `index.html` |

Después de editar, haz commit y push a `main`. GitHub Pages actualiza la demo automáticamente.

## Estructura

```text
/
├── index.html          # Página completa
├── css/
│   └── styles.css      # Estilos y paleta de marca
├── js/
│   ├── data.js         # Negocio, combos y productos
│   └── app.js          # Carrito y mensaje de WhatsApp
├── assets/             # Logo, fotos y menús
├── robots.txt
└── .nojekyll           # Evita el procesamiento de Jekyll en Pages
```

## Ejecutar en local

Abrir `index.html` directamente o levantar un servidor estático:

```bash
python -m http.server 8080
```

Luego abrir `http://localhost:8080`.

También funciona con:

```bash
npx serve .
```

## GitHub Pages

La demo está publicada con **GitHub Pages** desde la rama `main`, carpeta raíz (`/`).

- URL: **https://gabrieldev-210.github.io/demo_masquepastelitos/**
- Cada push a `main` publica los cambios.
- La primera vez que se activa Pages puede tardar 1–2 minutos.

## Notas para la versión final

- **Confirmar precios** de combos y menú individual con la dueña antes de publicar.
- Confirmar **costo y zonas de delivery**.
- Confirmar **tiempo de anticipación** para eventos grandes y bizcochos.
- Confirmar **métodos de pago**.
- Reemplazar las fotos por originales en alta resolución y pedir permiso de uso.
- Cambiar el número de WhatsApp si el negocio usa otro para pedidos.
- Añadir el dominio real cuando exista.

## Calidad

- HTML + CSS + JavaScript vanilla, sin build.
- Responsive desde 320 px.
- Respeta `prefers-reduced-motion`.
- Lighthouse: **100 accesibilidad · 100 buenas prácticas · 100 SEO** (servido por HTTP).
- Formulario con validación y mensaje de pedido con ID único.

## Créditos

Demo y contenido preparados para **Más que Pastelitos** a partir de su Instagram público,
sus menús oficiales y la información del negocio.
