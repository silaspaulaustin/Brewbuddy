/* BrewBuddy — shared layout: header, nav, search, cart drawer, toasts, components */
(function () {
  const BB = (window.BB = window.BB || {});
  const $ = (s, el = document) => el.querySelector(s);
  BB.$ = $;
  BB.$$ = (s, el = document) => Array.from(el.querySelectorAll(s));

  /* ---------- icons ---------- */
  const P = {
    bag: '<path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    truck: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3z"/><path d="m9 12 2 2 4-4"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    leaf: '<path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15"/><path d="M5 19 14 10"/>',
    return: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    box: '<path d="m3 7 9-4 9 4-9 4-9-4z"/><path d="M3 7v10l9 4 9-4V7M12 11v10"/>',
    route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
    pin: '<path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    home: '<path d="m3 11 9-7 9 7"/><path d="M5 10v10h14V10"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    gift: '<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8S10 3 7.5 4.5 9 8 12 8zM12 8s2-5 4.5-3.5S15 8 12 8z"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/>',
    thumb: '<path d="M7 11v9H4v-9zM7 11l4-8a2 2 0 0 1 2.5 2.4L12.6 10H19a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 17.8 20H7"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    cup: '<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 3v2M12 3v2"/>'
  };
  BB.icon = (n, cls = "icon") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ""}</svg>`;

  BB.stars = (rating, size) => {
    let s = "";
    for (let i = 1; i <= 5; i++) {
      const fill = Math.max(0, Math.min(1, rating - (i - 1)));
      const id = "sg" + Math.random().toString(36).slice(2, 8);
      s += `<svg viewBox="0 0 24 24" ${size ? `style="width:${size}px;height:${size}px"` : ""} aria-hidden="true"><defs><linearGradient id="${id}"><stop offset="${fill * 100}%" stop-color="currentColor"/><stop offset="${fill * 100}%" stop-color="#e7dfcf"/></linearGradient></defs><path fill="url(#${id})" d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>`;
    }
    return `<span class="stars" role="img" aria-label="${rating.toFixed(1)} out of 5 stars">${s}</span>`;
  };

  const logo = `<svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#1f4d3a"/><path d="M11 17h15v4a7 7 0 0 1-7 7h-1a7 7 0 0 1-7-7z" fill="#f7f2e7"/><path d="M26 18.5h1.8a2.6 2.6 0 0 1 0 5.2H26" stroke="#f7f2e7" stroke-width="1.8" fill="none"/><path d="M19 9c4 0 6 2.5 5.5 6-3.6.2-6-1.8-5.5-6z" fill="#9cc27a"/></svg>`;

  const NAV = [
    ["index.html", "Home", "home"],
    ["shop.html", "Shop", "shop"],
    ["brew.html", "Brew Timer", "brew"],
    ["infusergallery.html", "Gallery", "gallery"],
    ["review.html", "Reviews", "reviews"],
    ["track.html", "Track order", "track"],
    ["about.html", "About", "about"],
    ["contacts.html", "Contact", "contact"]
  ];

  function renderChrome() {
    const page = document.body.dataset.page;
    const navLinks = NAV.map(([href, label, key]) => `<a href="${href}" ${key === page ? 'aria-current="page"' : ""}>${label}</a>`).join("");

    const head = document.getElementById("site-header");
    if (head) {
      head.outerHTML = `
      <a class="skip-link" href="#main">Skip to content</a>
      ${BB.DEMO ? `<div class="demo-bar" role="note"><strong>Demo store</strong> · This is a showcase site: no real payments are taken and no orders are shipped.</div>` : ""}
      <div class="announce">🎉 <strong>Buy 2, get free shipping</strong> · 30-day happy-brew returns · Use code <strong>BREW10</strong> for 10% off</div>
      <header class="site-header">
        <div class="wrap header-inner">
          <button class="icon-btn menu-toggle" id="menuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="mobileNav">${BB.icon("menu")}</button>
          <a class="brand" href="index.html">${logo}<span>BrewBuddy</span></a>
          <nav class="main-nav" aria-label="Main">${navLinks}</nav>
          <div class="header-actions">
            <button class="icon-btn" id="searchBtn" aria-label="Search products">${BB.icon("search")}</button>
            <a class="icon-btn" id="wishBtn" href="wishlist.html" aria-label="Wishlist">${BB.icon("heart")}<span class="badge-count" id="wishCount">0</span></a>
            <button class="icon-btn" id="cartBtn" aria-label="Open cart" aria-controls="cartDrawer">${BB.icon("bag")}<span class="badge-count" id="cartCount">0</span></button>
          </div>
        </div>
      </header>
      <nav class="mobile-nav" id="mobileNav" aria-label="Mobile" aria-hidden="true">
        <button class="icon-btn close" id="menuClose" aria-label="Close menu">${BB.icon("close")}</button>
        ${navLinks}
        <a href="wishlist.html" ${page === "wishlist" ? 'aria-current="page"' : ""}>Saved items</a>
        <a href="cart.html">Cart</a>
      </nav>
      <div class="scrim" id="scrim"></div>
      <div class="search-pop" id="searchPop" role="dialog" aria-label="Search">
        <label class="sr-only" for="searchInput">Search products</label>
        <input id="searchInput" type="search" placeholder="Search infusers, presses, kettles…" autocomplete="off">
        <div class="search-results" id="searchResults" role="listbox"></div>
      </div>
      <aside class="drawer" id="cartDrawer" aria-label="Shopping cart" aria-hidden="true">
        <div class="drawer-head"><h2>Your cart</h2><button class="icon-btn" id="cartClose" aria-label="Close cart">${BB.icon("close")}</button></div>
        <div class="drawer-body" id="drawerBody"></div>
        <div class="drawer-foot" id="drawerFoot"></div>
      </aside>
      <div class="modal" id="qv" role="dialog" aria-modal="true" aria-labelledby="qvTitle" aria-hidden="true"><div class="modal-card qv-card" id="qvCard"></div></div>
      <div class="toasts" id="toasts" aria-live="polite"></div>`;
    }

    const foot = document.getElementById("site-footer");
    if (foot) {
      foot.outerHTML = `
      <footer class="site-footer">
        <div class="wrap footer-grid">
          <div>
            <a class="brand" href="index.html">${logo}<span>BrewBuddy</span></a>
            <p class="small">Exquisitely crafted, environmentally responsible tea infusers that combine style and function — one steep at a time.</p>
            <form class="newsletter" id="newsForm" novalidate>
              <label class="sr-only" for="newsEmail">Email</label>
              <input id="newsEmail" type="email" placeholder="Your email for brew tips" required>
              <button class="btn btn-tan btn-sm" type="submit">Join</button>
            </form>
          </div>
          <div><h4>Shop</h4><a href="shop.html">All products</a>${BB.categories.map((c) => `<a href="shop.html?cat=${c.id}">${c.name}</a>`).join("")}</div>
          <div><h4>Help</h4><a href="brew.html">Brew Timer</a><a href="track.html">Track your order</a><a href="contacts.html">Contact support</a><a href="contacts.html#faq">FAQ</a><a href="cart.html">Your cart</a><a data-email></a></div>
          <div><h4>BrewBuddy</h4><a href="about.html">Our story</a><a href="review.html">Customer reviews</a><a href="infusergallery.html">Gallery</a></div>
        </div>
        <div class="wrap footer-bottom">
          <span>© ${new Date().getFullYear()} Silas Iribhogbe · BrewBuddy. All rights reserved.</span>
          <span class="pay-logos" style="margin:0"><span>VISA</span><span>MASTERCARD</span><span>AMEX</span><span>DISCOVER</span></span>
        </div>
      </footer>`;
    }
  }

  /* ---------- overlay management ---------- */
  let openEl = null, lastFocus = null;
  function openPanel(el) {
    closePanel();
    lastFocus = document.activeElement;
    openEl = el;
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
    $("#scrim").classList.add("show");
    document.body.style.overflow = "hidden";
    const f = el.querySelector("input, button, a");
    if (f) setTimeout(() => f.focus(), 60);
  }
  function closePanel() {
    if (!openEl) return;
    openEl.classList.remove("open");
    openEl.setAttribute("aria-hidden", "true");
    $("#scrim").classList.remove("show");
    document.body.style.overflow = "";
    if (openEl.id === "mobileNav") $("#menuBtn").setAttribute("aria-expanded", "false");
    openEl = null;
    if (lastFocus) lastFocus.focus();
  }
  BB.openPanel = openPanel;
  BB.closePanel = closePanel;
  BB.openCart = () => { renderDrawer(); openPanel($("#cartDrawer")); };

  /* ---------- toast ---------- */
  BB.toast = (msg, link) => {
    const t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = `${BB.icon("check")}<span>${msg}</span>${link ? `<a href="${link.href}">${link.label}</a>` : ""}`;
    $("#toasts").appendChild(t);
    setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 300); }, 3200);
  };

  /* ---------- cart UI ---------- */
  BB.lineItem = (i, opts = {}) => {
    const p = BB.getProduct(i.id);
    const col = p.colors[i.ci] || p.colors[0];
    const k = BB.cart.key(i.id, i.ci);
    const max = Math.min(BB.rules.maxQty, p.stock);
    return `<div class="line-item" data-key="${k}">
      <a class="thumb" href="product.html?id=${p.id}&c=${i.ci}">${BB.art(p, i.ci)}</a>
      <div>
        <h4><a href="product.html?id=${p.id}&c=${i.ci}">${BB.esc(opts.full ? p.name : p.short)}</a></h4>
        <div class="variant">${BB.esc(col.name)} · ${BB.money(p.price)}</div>
        ${opts.readonly ? `<div class="variant">Qty ${i.qty}</div>` : `
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
          <div class="qty" role="group" aria-label="Quantity for ${BB.esc(p.short)}">
            <button type="button" data-act="dec" aria-label="Decrease">−</button>
            <input type="number" min="1" max="${max}" value="${i.qty}" aria-label="Quantity" data-act="set">
            <button type="button" data-act="inc" aria-label="Increase" ${i.qty >= max ? "disabled" : ""}>+</button>
          </div>
          <button class="link-btn" type="button" data-act="remove">Remove</button>
        </div>`}
      </div>
      <div class="price">${BB.money(p.price * i.qty)}</div>
    </div>`;
  };

  BB.bindLineItems = (root) => {
    root.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-act]");
      if (!btn || btn.tagName === "INPUT") return;
      const row = btn.closest(".line-item");
      const k = row.dataset.key;
      const it = BB.cart.items().find((x) => BB.cart.key(x.id, x.ci) === k);
      if (!it) return;
      if (btn.dataset.act === "inc") BB.cart.setQty(k, it.qty + 1);
      if (btn.dataset.act === "dec") BB.cart.setQty(k, it.qty - 1);
      if (btn.dataset.act === "remove") {
        row.style.transition = "opacity .25s, transform .25s";
        row.style.opacity = "0"; row.style.transform = "translateX(20px)";
        setTimeout(() => BB.cart.remove(k), 220);
      }
    });
    root.addEventListener("change", (e) => {
      if (e.target.dataset.act !== "set") return;
      BB.cart.setQty(e.target.closest(".line-item").dataset.key, +e.target.value);
    });
  };

  BB.shipMeter = (t) => {
    const R = BB.rules;
    if (t.freeShip) return `<div class="ship-meter">🎉 <strong>You've unlocked free shipping!</strong><div class="meter"><span style="width:100%"></span></div></div>`;
    const pct = Math.max(t.qty / R.freeShipQty, t.subtotal / R.freeShipAmount) * 100;
    const needQty = R.freeShipQty - t.qty;
    const needAmt = R.freeShipAmount - t.subtotal;
    return `<div class="ship-meter">Add <strong>${needQty} more item${needQty > 1 ? "s" : ""}</strong> or <strong>${BB.money(needAmt)}</strong> for free shipping<div class="meter"><span style="width:${Math.min(100, pct)}%"></span></div></div>`;
  };

  BB.bundleRow = (t) => t.bundle
    ? `<div class="sum-row"><span>${BB.rules.bundle.name} saving <span class="tag">−${BB.rules.bundle.pct}%</span></span><span class="discount">−${BB.money(t.bundle)}</span></div>`
    : "";
  /** Nudge toward the bundle when the cart has one half of it */
  BB.bundleHint = () => {
    const items = BB.cart.items();
    if (!items.length || BB.cart.bundleSaving(items)) return "";
    const hasKettle = items.some((i) => BB.getProduct(i.id).category === "kettles");
    const kettle = BB.products.find((p) => p.category === "kettles");
    const msg = hasKettle
      ? `Add any infuser and save ${BB.rules.bundle.pct}% on both with the ${BB.rules.bundle.name}.`
      : `Add the <a href="product.html?id=${kettle.id}">${BB.esc(kettle.short)}</a> and save ${BB.rules.bundle.pct}% on both.`;
    return `<p class="small" style="margin:6px 0;padding:8px 12px;border-radius:10px;background:var(--leaf-3);color:var(--leaf)">🫖 ${msg}</p>`;
  };

  BB.emptyCup =`<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56" fill="#e3eee4"/><path d="M30 50h48v14a20 20 0 0 1-20 20h-8a20 20 0 0 1-20-20z" fill="#fffdf8" stroke="#2f6b4f" stroke-width="3"/><path d="M78 56h6a8 8 0 0 1 0 16h-6" fill="none" stroke="#2f6b4f" stroke-width="3"/><path d="M46 40q4-8 0-14M58 40q4-8 0-14" stroke="#9cc27a" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;

  function renderDrawer() {
    const body = $("#drawerBody"), foot = $("#drawerFoot");
    if (!body) return;
    const items = BB.cart.items();
    if (!items.length) {
      body.innerHTML = `<div class="empty-state">${BB.emptyCup}<p><strong>Your cart is empty</strong></p><p class="small">Find your new favourite brewing companion.</p><a class="btn btn-primary" href="shop.html">Start shopping</a></div>`;
      foot.innerHTML = "";
      return;
    }
    const t = BB.cart.totals();
    body.innerHTML = items.map((i) => BB.lineItem(i)).join("");
    foot.innerHTML = `${BB.shipMeter(t)}
      <div class="sum-row"><span>Subtotal (${t.qty} item${t.qty > 1 ? "s" : ""})</span><strong>${BB.money(t.subtotal)}</strong></div>
      ${BB.bundleRow(t)}
      ${t.discount ? `<div class="sum-row"><span>Discount (${t.code})</span><span class="discount">−${BB.money(t.discount)}</span></div>` : ""}
      ${BB.bundleHint()}
      <p class="small muted" style="margin:4px 0 12px">Taxes and shipping calculated at checkout.</p>
      <div style="display:grid;gap:8px">
        <a class="btn btn-primary btn-block" href="checkout.html">${BB.icon("lock")} Secure checkout</a>
        <a class="btn btn-ghost btn-block" href="cart.html">View cart</a>
      </div>`;
  }

  let lastCount = null;
  function updateCount() {
    const el = $("#cartCount");
    if (!el) return;
    const n = BB.cart.count();
    el.textContent = n > 99 ? "99+" : n;
    el.classList.toggle("show", n > 0);
    if (lastCount !== null && n > lastCount) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }
    lastCount = n;
    $("#cartBtn").setAttribute("aria-label", `Open cart, ${n} item${n === 1 ? "" : "s"}`);
  }

  function updateWish() {
    const el = $("#wishCount");
    if (!el) return;
    const n = BB.wishlist.ids().length;
    el.textContent = n;
    el.classList.toggle("show", n > 0);
    $("#wishBtn").setAttribute("aria-label", `Saved items, ${n}`);
  }

  BB.addToCart = (id, ci = 0, qty = 1, { silent } = {}) => {
    const p = BB.getProduct(id);
    BB.cart.add(id, ci, qty);
    if (!silent) BB.toast(`Added <strong>${BB.esc(p.short)}</strong> to cart`, { href: "#", label: "View cart" });
    const last = $("#toasts").lastElementChild;
    if (last) { const a = last.querySelector("a"); if (a) a.addEventListener("click", (e) => { e.preventDefault(); BB.openCart(); }); }
  };

  /* ---------- product card ---------- */
  BB.productCard = (p) => {
    const st = BB.reviews.stats(p.id);
    const tags = [];
    if (p.compareAt) tags.push(`<span class="tag sale">Save ${Math.round((1 - p.price / p.compareAt) * 100)}%</span>`);
    p.badges.forEach((b) => tags.push(`<span class="tag ${b === "New" ? "new" : ""}">${BB.esc(b)}</span>`));
    if (p.stock < 10) tags.push(`<span class="tag low">Only ${p.stock} left</span>`);
    return `<article class="card reveal">
      <div class="card-top">
      <a class="card-media" href="product.html?id=${p.id}" tabindex="-1" aria-hidden="true">${BB.art(p, 0)}</a>
      <button type="button" class="wish-btn" data-wish="${p.id}" aria-pressed="${BB.wishlist.has(p.id)}" aria-label="Save ${BB.esc(p.short)} to wishlist">${BB.icon("heart")}</button>
      <div class="card-tags">${tags.join("")}</div>
      <div class="card-quick">
        <button class="btn btn-light btn-sm" data-qv="${p.id}" aria-label="Quick view ${BB.esc(p.short)}">${BB.icon("eye")}<span class="label">Quick view</span></button>
        <button class="btn btn-primary btn-sm" data-quick="${p.id}" aria-label="Add ${BB.esc(p.short)} to cart">${BB.icon("plus")}<span class="label">Add</span></button>
      </div>
      </div>
      <div class="card-body">
        <span class="card-cat">${BB.esc(BB.categoryName(p.category))}</span>
        <h3 class="card-title"><a href="product.html?id=${p.id}">${BB.esc(p.short)}</a></h3>
        <div class="rating-line">${BB.stars(st.avg)} <span>${st.avg.toFixed(1)} (${st.count})</span></div>
        <div class="card-foot">
          <span class="price">${p.compareAt ? `<span class="now-sale">${BB.money(p.price)}</span><s>${BB.money(p.compareAt)}</s>` : BB.money(p.price)}</span>
          ${p.colors.length > 1 ? `<span class="swatches">${p.colors.map((c) => `<span class="swatch" style="background:${c.hex}" title="${BB.esc(c.name)}"></span>`).join("")}</span>` : ""}
        </div>
      </div>
    </article>`;
  };

  /* ---------- quick view ---------- */
  let qvPrev = null;
  BB.openQuickView = (id) => {
    const p = BB.getProduct(id);
    if (!p) return;
    const st = BB.reviews.stats(p.id);
    const max = Math.min(BB.rules.maxQty, p.stock);
    const card = $("#qvCard");
    card.innerHTML = `
      <div class="qv-media">${BB.art(p, 0)}</div>
      <div class="qv-body">
        <button class="icon-btn qv-close" data-qvclose aria-label="Close quick view">${BB.icon("close")}</button>
        <span class="eyebrow">${BB.esc(BB.categoryName(p.category))}</span>
        <h2 id="qvTitle" style="margin:0 0 8px">${BB.esc(p.name)}</h2>
        <div class="rating-line">${BB.stars(st.avg, 16)} <span>${st.avg.toFixed(1)} · ${st.count} reviews</span></div>
        <div class="pdp-price" style="font-size:1.35rem">${BB.money(p.price)}${p.compareAt ? `<s class="muted" style="font-weight:400;font-size:.95rem">${BB.money(p.compareAt)}</s>` : ""}</div>
        <p class="muted" style="font-size:.95rem">${BB.esc(p.description)}</p>
        <p class="small" style="margin:0 0 4px"><strong>Finish:</strong> ${BB.esc(p.colors[0].name)}</p>
        <div class="stock-line" style="margin:0 0 16px"><span class="dot ${p.stock < 10 ? "warn" : ""}"></span>${p.stock < 10 ? `Only ${p.stock} left` : "In stock — ships in 1 business day"}</div>
        <div class="buy-row" style="margin:0;align-items:center">
          <div class="qty lg" role="group" aria-label="Quantity">
            <button type="button" data-qvq="-1" aria-label="Decrease quantity">−</button>
            <input type="number" id="qvQty" value="1" min="1" max="${max}" aria-label="Quantity">
            <button type="button" data-qvq="1" aria-label="Increase quantity">+</button>
          </div>
          <button class="btn btn-primary btn-lg" data-qvadd="${p.id}" style="flex:1">${BB.icon("bag")} Add to cart</button>
        </div>
        <p style="margin:16px 0 0"><a href="product.html?id=${p.id}">View full details & reviews →</a></p>
      </div>`;
    qvPrev = document.activeElement;
    const m = $("#qv");
    m.classList.add("open");
    m.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(() => card.querySelector("[data-qvclose]").focus(), 50);
  };
  function closeQuickView() {
    const m = $("#qv");
    if (!m || !m.classList.contains("open")) return;
    m.classList.remove("open");
    m.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (qvPrev) qvPrev.focus();
  }
  function bindQuickView() {
    const m = $("#qv");
    m.addEventListener("click", (e) => {
      if (e.target === m || e.target.closest("[data-qvclose]")) return closeQuickView();
      const q = $("#qvQty");
      const step = e.target.closest("[data-qvq]");
      if (step) q.value = Math.max(1, Math.min(+q.max, (+q.value || 1) + +step.dataset.qvq));
      const add = e.target.closest("[data-qvadd]");
      if (add) {
        const n = Math.max(1, Math.min(+q.max, Math.floor(+q.value) || 1));
        closeQuickView();
        BB.addToCart(add.dataset.qvadd, 0, n);
      }
    });
    // keep keyboard focus inside the dialog
    m.addEventListener("keydown", (e) => {
      if (e.key !== "Tab") return;
      const f = BB.$$("button, a, input", m);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
  }

  /* ---------- search ---------- */
  function searchProducts(q) {
    q = q.trim().toLowerCase();
    if (!q) return BB.products.slice(0, 5);
    return BB.products.filter((p) => (p.name + " " + p.category + " " + p.description + " " + p.features.join(" ")).toLowerCase().includes(q));
  }
  BB.searchProducts = searchProducts;

  function bindSearch() {
    const input = $("#searchInput"), out = $("#searchResults");
    let active = -1;
    const draw = () => {
      const res = searchProducts(input.value);
      active = -1;
      out.innerHTML = res.length
        ? res.map((p) => `<a href="product.html?id=${p.id}" role="option"><span class="thumb">${BB.art(p)}</span><span><strong>${BB.esc(p.short)}</strong><br><span class="small muted">${BB.esc(BB.categoryName(p.category))} · ${BB.money(p.price)}</span></span></a>`).join("")
        : `<p class="muted small" style="padding:12px">No matches for “${BB.esc(input.value)}”. <a href="shop.html">Browse everything</a></p>`;
    };
    input.addEventListener("input", draw);
    input.addEventListener("keydown", (e) => {
      const links = BB.$$("a", out);
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        active = (active + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
        links.forEach((l, i) => l.classList.toggle("active", i === active));
      } else if (e.key === "Enter") {
        if (links[active]) location.href = links[active].href;
        else if (input.value.trim()) location.href = "shop.html?q=" + encodeURIComponent(input.value.trim());
      }
    });
    $("#searchBtn").addEventListener("click", () => { draw(); openPanel($("#searchPop")); });
  }

  /* ---------- reveal on scroll ---------- */
  BB.reveal = (root = document) => {
    const els = BB.$$(".reveal:not(.in)", root);
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -40px 0px" });
    els.forEach((e, i) => { e.style.transitionDelay = Math.min(i % 4, 3) * 70 + "ms"; io.observe(e); });
  };

  /* ---------- form helpers ---------- */
  BB.setFieldError = (input, msg) => {
    const f = input.closest(".field");
    if (!f) return;
    let err = f.querySelector(".err");
    if (!err) { err = document.createElement("div"); err.className = "err"; f.appendChild(err); }
    err.id = err.id || input.id + "-err";
    err.textContent = msg || "";
    f.classList.toggle("invalid", !!msg);
    f.classList.toggle("valid", !msg && !!input.value);
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    if (msg) input.setAttribute("aria-describedby", err.id);
  };
  BB.isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderChrome();
    // Fill every email placeholder: <a data-email></a>
    BB.$$("[data-email]").forEach((a) => {
      a.href = "mailto:" + BB.email();
      a.textContent = BB.email();
      a.style.overflowWrap = "anywhere";
    });
    updateCount();
    bindSearch();
    BB.bindLineItems($("#drawerBody"));

    $("#menuBtn").addEventListener("click", () => { openPanel($("#mobileNav")); $("#menuBtn").setAttribute("aria-expanded", "true"); });
    $("#menuClose").addEventListener("click", closePanel);
    $("#cartBtn").addEventListener("click", BB.openCart);
    $("#cartClose").addEventListener("click", closePanel);
    $("#scrim").addEventListener("click", closePanel);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeQuickView(); closePanel(); } });
    bindQuickView();

    document.addEventListener("click", (e) => {
      const q = e.target.closest("[data-quick]");
      if (q) { e.preventDefault(); BB.addToCart(q.dataset.quick, 0, 1); }
      const qv = e.target.closest("[data-qv]");
      if (qv) { e.preventDefault(); BB.openQuickView(qv.dataset.qv); }
      const w = e.target.closest("[data-wish]");
      if (w) {
        e.preventDefault();
        const p = BB.getProduct(w.dataset.wish);
        const on = BB.wishlist.toggle(w.dataset.wish);
        BB.toast(on ? `Saved <strong>${BB.esc(p.short)}</strong>` : `Removed <strong>${BB.esc(p.short)}</strong> from saved items`, on ? { href: "wishlist.html", label: "View saved" } : null);
      }
    });

    window.addEventListener("bb:cart", () => { updateCount(); renderDrawer(); });
    window.addEventListener("bb:wish", () => {
      updateWish();
      // keep every heart on the page in sync
      BB.$$("[data-wish]").forEach((b) => b.setAttribute("aria-pressed", BB.wishlist.has(b.dataset.wish)));
    });
    window.addEventListener("storage", (e) => { if (e.key === "bb.wishlist") BB.emit("bb:wish", {}); });
    updateWish();
    window.addEventListener("storage", (e) => { if (e.key === "bb.cart") { updateCount(); renderDrawer(); BB.emit("bb:cart", {}); } });

    const nf = $("#newsForm");
    if (nf) nf.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = $("#newsEmail").value;
      if (!BB.isEmail(v)) { BB.toast("Please enter a valid email address"); return; }
      nf.reset();
      BB.toast(BB.DEMO
        ? "Demo store: you weren't subscribed, but here's a code anyway: <strong>WELCOME15</strong> for 15% off."
        : "Welcome to the BrewBuddy circle! Use <strong>WELCOME15</strong> for 15% off.");
    });

    if (typeof BB.page === "function") BB.page();
    BB.reveal();
  });
})();
