/* =========================================================
   MÁS QUE PASTELITOS · lógica de la demo
   Carrito + generación del pedido para WhatsApp
   ========================================================= */

(function () {
  "use strict";

  const CART_KEY = "mq_pedido_v1";
  const CART_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 días

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const els = {
    grid: $("#comboGrid"),
    filters: $$(".filter-tab"),
    cartButton: $("#cartButton"),
    cartCount: $("#cartCount"),
    drawer: $("#cartDrawer"),
    overlay: $("#cartOverlay"),
    cartClose: $("#cartClose"),
    cartEmpty: $("#cartEmpty"),
    cartEmptyCta: $("#cartEmptyCta"),
    cartItems: $("#cartItems"),
    cartSummary: $("#cartSummary"),
    cartSubtotal: $("#cartSubtotal"),
    cartTotalBox: $("#cartTotalBox"),
    cartTotal: $("#cartTotal"),
    extrasGrid: $("#extrasGrid"),
    orderForm: $("#orderForm"),
    deliveryFields: $("#deliveryFields"),
    address: $("#address"),
    send: $("#sendWhatsapp"),
    copy: $("#copyOrder"),
    mobileBar: $("#mobileCartBar"),
    mobileQty: $("#mobileCartQty"),
    mobileTotal: $("#mobileCartTotal"),
    mobileOpen: $("#mobileCartOpen"),
    toast: $("#toast"),
    header: $("#siteHeader"),
    nav: $("#nav"),
    menuToggle: $("#menuToggle"),
    year: $("#year")
  };

  let cart = loadCart();
  let activeFilter = "all";
  let toastTimer = null;
  let currentOrderId = null;

  /* ------------------------- UTILIDADES ------------------------- */
  const nfInt = new Intl.NumberFormat("es-DO", { maximumFractionDigits: 0 });
  const nf2 = new Intl.NumberFormat("es-DO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  function money(n) {
    return "RD$" + nfInt.format(Math.round(n));
  }
  function money2(n) {
    return "RD$" + nf2.format(n);
  }
  function moneyAuto(n) {
    return Number.isInteger(n) ? money(n) : money2(n);
  }
  function itemById(id) {
    return COMBOS.find((c) => c.id === id) || PRODUCTOS.find((p) => p.id === id);
  }
  function cartSubtotal() {
    return cart.reduce((sum, line) => {
      const item = itemById(line.id);
      return item ? sum + item.precio * line.qty : sum;
    }, 0);
  }
  function cartQty() {
    return cart.reduce((n, line) => n + line.qty, 0);
  }
  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify({ ts: Date.now(), items: cart }));
    } catch (e) { /* modo privado */ }
  }
  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (!raw) return [];
      const data = JSON.parse(raw);
      if (!data || !Array.isArray(data.items)) return [];
      if (data.ts && Date.now() - data.ts > CART_TTL_MS) {
        localStorage.removeItem(CART_KEY);
        return [];
      }
      return data.items.filter((l) => l && itemById(l.id) && l.qty > 0);
    } catch (e) {
      return [];
    }
  }

  function toast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove("is-visible"), 2600);
  }

  function formatDateLong(value) {
    if (!value) return "A coordinar";
    const d = new Date(value + "T12:00:00");
    if (isNaN(d)) return value;
    const txt = d.toLocaleDateString("es-DO", {
      weekday: "long",
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    });
    return txt.charAt(0).toUpperCase() + txt.slice(1);
  }

  function formatTime(value) {
    if (!value) return "A coordinar";
    const [h, m] = value.split(":").map(Number);
    if (isNaN(h)) return value;
    const suffix = h >= 12 ? "p.m." : "a.m.";
    const hour = h % 12 || 12;
    return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
  }

  /* ------------------------- RENDER COMBOS ------------------------- */
  function comboCard(c) {
    const title = c.nombre;
    const idLabel = c.grupo === "especiales" ? "Especial" : "#" + c.id;
    const tag = c.etiqueta ? `<span class="combo-tag">${c.etiqueta}</span>` : "";
    const items = Object.entries(c.incluye)
      .map(([key, qty]) => `<li><strong>${nfInt.format(qty)}</strong> ${ITEM_LABELS[key]}</li>`)
      .join("");
    const alt = `Combo de picaderas Más que Pastelitos para ${nfInt.format(c.personas)} personas`;

    return `
      <article class="combo-card" data-id="${c.id}">
        <div class="combo-media">
          <img src="${c.img}" alt="${alt}" loading="lazy" width="640" height="640">
          <span class="combo-badge">${nfInt.format(c.personas)} personas</span>
          ${tag}
        </div>
        <div class="combo-body">
          <div class="combo-title-row">
            <h3 class="combo-title">${title}</h3>
            <span class="combo-id">${idLabel}</span>
          </div>
          <p class="combo-sub">${c.subtitulo}</p>
          <ul class="combo-items">${items}</ul>
          ${c.extra ? `<p class="combo-sub" style="margin-top:8px;color:#a50e14;font-weight:600">+ ${c.extra}</p>` : ""}
          <div class="combo-footer">
            <div class="combo-price">
              <span class="combo-amount"><span class="currency">RD$</span>${nfInt.format(c.precio)}</span>
              <small>${c.grupo === "especiales" ? "Incluye pastel de 1 lb" : `${money2(c.porPersona)} por persona`}</small>
            </div>
            <div class="combo-actions">
              <div class="stepper" data-stepper>
                <button type="button" class="step-btn" data-step="-1" aria-label="Quitar una unidad de ${title}">−</button>
                <span data-qty>1</span>
                <button type="button" class="step-btn" data-step="1" aria-label="Agregar una unidad de ${title}">+</button>
              </div>
              <button type="button" class="btn-add" data-add="${c.id}">Agregar</button>
            </div>
          </div>
        </div>
      </article>`;
  }

  function renderCombos(filter = "all") {
    const list = filter === "all" ? COMBOS : COMBOS.filter((c) => c.grupo === filter);
    els.grid.innerHTML = list.map(comboCard).join("");
  }

  function renderProducts() {
    if (!els.extrasGrid) return;
    els.extrasGrid.innerHTML = CATEGORIAS_PRODUCTOS.map((cat) => {
      const list = PRODUCTOS.filter((p) => p.cat === cat);
      const rows = list.map((p) => `
        <li>
          <div>
            <strong>${p.nombre}</strong>
            <small>${moneyAuto(p.precio)} c/u</small>
          </div>
          <button type="button" class="extra-add" data-product="${p.id}" aria-label="Agregar ${p.nombre} al pedido">+</button>
        </li>`).join("");
      return `
        <article class="extra-card">
          <div class="extra-head">
            <h3>${cat}</h3>
            <span>${list.length} opciones</span>
          </div>
          <ul class="extra-list">${rows}</ul>
        </article>`;
    }).join("");
  }

  /* ------------------------- CARRITO ------------------------- */
  function addToCart(id, qty = 1) {
    const item = itemById(id);
    if (!item) return;
    const line = cart.find((l) => l.id === id);
    if (line) {
      line.qty = Math.min(99, line.qty + qty);
    } else {
      cart.push({ id, qty: Math.min(99, qty) });
    }
    saveCart();
    renderCart();
    bumpBadge();
    currentOrderId = null;
    toast(`${item.nombre} agregado a tu pedido`);
  }

  function setQty(id, qty) {
    const line = cart.find((l) => l.id === id);
    if (!line) return;
    if (qty <= 0) {
      cart = cart.filter((l) => l.id !== id);
    } else {
      line.qty = Math.min(99, qty);
    }
    saveCart();
    renderCart();
    currentOrderId = null;
  }

  function bumpBadge() {
    els.cartCount.classList.remove("is-bump");
    void els.cartCount.offsetWidth;
    els.cartCount.classList.add("is-bump");
  }

  function renderCart() {
    const count = cartQty();
    const subtotal = cartSubtotal();
    const empty = cart.length === 0;

    els.cartCount.textContent = count;
    els.cartEmpty.hidden = !empty;
    els.cartItems.hidden = empty;
    els.cartSummary.hidden = empty;
    els.orderForm.hidden = empty;
    els.cartTotalBox.hidden = empty;
    els.send.disabled = empty;
    els.copy.disabled = empty;

    if (empty) {
      els.mobileBar.hidden = true;
      document.body.classList.remove("has-mobile-bar");
      els.cartItems.innerHTML = "";
      return;
    }

    els.cartItems.innerHTML = cart.map((line) => {
      const c = itemById(line.id);
      if (!c) return "";
      const lineTotal = c.precio * line.qty;
      return `
        <div class="cart-line" data-id="${c.id}">
          <div class="cart-line-img"><img src="${c.img}" alt="" width="60" height="60"></div>
          <div class="cart-line-info">
            <strong>${c.nombre}</strong>
            <span>${c.subtitulo}</span>
          </div>
          <div class="cart-line-right">
            <span class="cart-line-price">${moneyAuto(lineTotal)}</span>
            <div class="stepper" data-stepper>
              <button type="button" class="step-btn" data-step="-1" aria-label="Quitar una unidad">−</button>
              <span data-qty>${line.qty}</span>
              <button type="button" class="step-btn" data-step="1" aria-label="Agregar una unidad">+</button>
            </div>
          </div>
          <button type="button" class="cart-line-remove" data-remove="${c.id}" aria-label="Eliminar ${c.nombre}">×</button>
        </div>`;
    }).join("");

    els.cartSubtotal.textContent = moneyAuto(subtotal);
    els.cartTotal.textContent = moneyAuto(subtotal);
    els.mobileQty.textContent = `${count} ${count === 1 ? "producto" : "productos"}`;
    els.mobileTotal.textContent = moneyAuto(subtotal);
    els.mobileBar.hidden = false;
    document.body.classList.add("has-mobile-bar");
  }

  /* ------------------------- DRAWER ------------------------- */
  function openCart() {
    els.toast.classList.remove("is-visible");
    els.overlay.hidden = false;
    requestAnimationFrame(() => els.overlay.classList.add("is-open"));
    els.drawer.classList.add("is-open");
    els.drawer.setAttribute("aria-hidden", "false");
    els.cartButton.setAttribute("aria-expanded", "true");
    document.body.classList.add("cart-open");
    setTimeout(() => els.cartClose.focus({ preventScroll: true }), 320);
  }

  function closeCart() {
    els.overlay.classList.remove("is-open");
    els.drawer.classList.remove("is-open");
    els.drawer.setAttribute("aria-hidden", "true");
    els.cartButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("cart-open");
    setTimeout(() => {
      if (!els.drawer.classList.contains("is-open")) els.overlay.hidden = true;
    }, 300);
    els.cartButton.focus({ preventScroll: true });
  }

  /* ------------------------- FORM ------------------------- */
  function isDelivery() {
    const checked = $('input[name="delivery"]:checked', els.orderForm);
    return checked && checked.value === "Delivery";
  }

  function syncDeliveryFields() {
    const delivery = isDelivery();
    els.deliveryFields.hidden = !delivery;
    els.address.required = delivery;
    if (!delivery) clearError(els.address);
  }

  function fieldWrap(input) {
    return input.closest(".field");
  }

  function setError(input) {
    const wrap = fieldWrap(input);
    if (wrap) wrap.classList.add("has-error");
  }

  function clearError(input) {
    const wrap = fieldWrap(input);
    if (wrap) wrap.classList.remove("has-error");
  }

  function clearAllErrors() {
    $$(".field.has-error", els.orderForm).forEach((f) => f.classList.remove("has-error"));
  }

  function validate() {
    clearAllErrors();
    const name = $("#name");
    const phone = $("#phone");
    let firstBad = null;

    if (name.value.trim().length < 2) { setError(name); firstBad = firstBad || name; }
    if (phone.value.replace(/\D/g, "").length < 7) { setError(phone); firstBad = firstBad || phone; }

    if (isDelivery()) {
      if (els.address.value.trim().length < 5) {
        setError(els.address);
        firstBad = firstBad || els.address;
      }
      if (els.address.value.trim().length === 0) {
        const wrap = fieldWrap(els.address);
        if (wrap) wrap.classList.add("has-error");
      }
    }

    if (firstBad) {
      firstBad.focus({ preventScroll: true });
      firstBad.scrollIntoView({ behavior: "smooth", block: "center" });
      toast("Completa los datos marcados para enviar tu pedido");
      return false;
    }
    return true;
  }

  function orderId() {
    const d = new Date();
    const yy = String(d.getFullYear()).slice(-2);
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    const rand = String(Math.floor(1000 + Math.random() * 9000));
    return `MP-${yy}${mm}${dd}-${rand}`;
  }

  function buildMessage() {
    const name = $("#name").value.trim();
    const phone = $("#phone").value.trim();
    const delivery = isDelivery();
    const address = els.address.value.trim();
    const date = $("#date").value;
    const time = $("#time").value;
    const notes = $("#notes").value.trim();

    const now = new Date();
    const nowDate = now.toLocaleDateString("es-DO", { day: "2-digit", month: "2-digit", year: "numeric" });
    const nowTime = now.toLocaleTimeString("es-DO", { hour: "2-digit", minute: "2-digit" });
    const subtotal = cartSubtotal();

    const lines = cart.map((line) => {
      const item = itemById(line.id);
      const total = item.precio * line.qty;

      if (item.tipo === "producto") {
        return `${line.qty}× ${item.nombre} (${moneyAuto(item.precio)} c/u) — ${moneyAuto(total)}`;
      }

      const nombre = item.grupo === "especiales"
        ? `${item.nombre} (${item.personas} personas)`
        : `Combo #${item.id} · ${item.personas} personas`;
      const detalle = item.contenido + (item.extra ? ` + ${item.extra}` : "");
      return `${line.qty}× ${nombre} — ${moneyAuto(total)}\n   ${detalle}`;
    }).join("\n");

    const entregaLine = delivery
      ? `*Entrega:* Delivery\n*Dirección:* ${address}`
      : `*Entrega:* Retiro en tienda`;

    return [
      "*NUEVO PEDIDO — Más que Pastelitos* 🥟",
      `*Pedido:* ${currentOrderId || (currentOrderId = orderId())}`,
      `*Fecha:* ${nowDate}, ${nowTime}`,
      "",
      "*DATOS DEL CLIENTE*",
      `*Nombre:* ${name}`,
      `*Teléfono:* ${phone}`,
      entregaLine,
      `*Fecha de entrega:* ${formatDateLong(date)}`,
      `*Hora:* ${formatTime(time)}`,
      "",
      "*ORDEN*",
      lines,
      "",
      `*Subtotal:* ${moneyAuto(subtotal)}`,
      delivery ? "*Delivery:* A confirmar según zona" : "*Delivery:* No aplica (retiro)",
      `*TOTAL ESTIMADO:* ${moneyAuto(subtotal)}`,
      notes ? `\n*Notas:* ${notes}` : "",
      "",
      "¡Gracias! Quedo atento(a) a la confirmación. ❤️"
    ].filter(Boolean).join("\n");
  }

  function sendToWhatsapp() {
    if (cart.length === 0) return;
    if (!validate()) return;
    const msg = buildMessage();
    const url = `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener");
    toast("Pedido listo: confirma el envío en WhatsApp");
  }

  async function copyOrder() {
    if (cart.length === 0) return;
    if (!validate()) return;
    const msg = buildMessage();
    try {
      await navigator.clipboard.writeText(msg);
      toast("Pedido copiado al portapapeles");
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = msg;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        toast("Pedido copiado al portapapeles");
      } catch (err) {
        toast("No se pudo copiar. Selecciona el texto manualmente.");
      }
      ta.remove();
    }
  }

  /* ------------------------- EVENTOS ------------------------- */
  els.grid.addEventListener("click", (e) => {
    const stepBtn = e.target.closest(".step-btn");
    if (stepBtn) {
      const card = stepBtn.closest(".combo-card");
      const qtyEl = $("[data-qty]", card);
      let qty = parseInt(qtyEl.textContent, 10) || 1;
      qty += parseInt(stepBtn.dataset.step, 10);
      qty = Math.max(1, Math.min(99, qty));
      qtyEl.textContent = qty;
      return;
    }
    const addBtn = e.target.closest(".btn-add");
    if (addBtn) {
      const card = addBtn.closest(".combo-card");
      const qty = parseInt($("[data-qty]", card).textContent, 10) || 1;
      addToCart(addBtn.dataset.add, qty);
      $("[data-qty]", card).textContent = "1";
    }
  });

  // Botones "Agregar" fuera del grid (ej. combo fiesta)
  $$("[data-add]").forEach((btn) => {
    if (btn.closest("#comboGrid")) return;
    btn.addEventListener("click", () => addToCart(btn.dataset.add, 1));
  });

  // Extras / menú individual
  if (els.extrasGrid) {
    els.extrasGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-product]");
      if (btn) addToCart(btn.dataset.product, 1);
    });
  }

  els.filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      els.filters.forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      renderCombos(activeFilter);
    });
  });

  els.cartItems.addEventListener("click", (e) => {
    const line = e.target.closest(".cart-line");
    if (!line) return;
    const id = line.dataset.id;
    const current = cart.find((l) => l.id === id);
    if (!current) return;

    const stepBtn = e.target.closest(".step-btn");
    if (stepBtn) {
      setQty(id, current.qty + parseInt(stepBtn.dataset.step, 10));
      return;
    }
    const remove = e.target.closest("[data-remove]");
    if (remove) {
      setQty(id, 0);
      toast("Producto eliminado");
    }
  });

  els.cartButton.addEventListener("click", openCart);
  els.cartClose.addEventListener("click", closeCart);
  els.overlay.addEventListener("click", closeCart);
  els.mobileOpen.addEventListener("click", openCart);
  els.cartEmptyCta.addEventListener("click", (e) => {
    e.preventDefault();
    closeCart();
    document.getElementById("combos").scrollIntoView({ behavior: "smooth" });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && els.drawer.classList.contains("is-open")) closeCart();
  });

  $$('input[name="delivery"]', els.orderForm).forEach((r) => r.addEventListener("change", syncDeliveryFields));

  els.orderForm.addEventListener("input", (e) => {
    if (e.target.matches("input, textarea")) clearError(e.target);
  });

  els.send.addEventListener("click", sendToWhatsapp);
  els.copy.addEventListener("click", copyOrder);

  /* ------------------------- HEADER / NAV ------------------------- */
  els.menuToggle.addEventListener("click", () => {
    const open = els.nav.classList.toggle("is-open");
    els.menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  $$("a", els.nav).forEach((a) => {
    a.addEventListener("click", () => {
      els.nav.classList.remove("is-open");
      els.menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  window.addEventListener("scroll", () => {
    els.header.classList.toggle("is-scrolled", window.scrollY > 8);
  }, { passive: true });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1024) {
      els.nav.classList.remove("is-open");
      els.menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  /* ------------------------- INIT ------------------------- */
  function init() {
    els.year.textContent = new Date().getFullYear();

    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    const iso = `${yyyy}-${mm}-${dd}`;
    const dateInput = $("#date");
    dateInput.min = iso;
    dateInput.value = iso;

    renderCombos("all");
    renderProducts();
    renderCart();
    syncDeliveryFields();

    // Año en footer
    const yearEl = $("#year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  init();
})();
