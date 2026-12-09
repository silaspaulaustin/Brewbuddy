/* Product detail page */
BB.page = function () {
  const $ = BB.$;
  const p = BB.getProduct(BB.qs("id"));

  if (!p) {
    $("#pdp").innerHTML = `<div class="empty-state">${BB.emptyCup}<h2>We couldn't find that product</h2><p>It may have steeped a little too long.</p><a class="btn btn-primary" href="shop.html">Back to the shop</a></div>`;
    $("#reviews").remove();
    $("#related").closest("section").remove();
    return;
  }

  let ci = Math.min(p.colors.length - 1, Math.max(0, +BB.qs("c") || 0));
  let angle = 0;
  let qty = 1;
  const maxQty = Math.min(BB.rules.maxQty, p.stock);

  document.title = `${p.short} — BrewBuddy`;
  $("#crumbs").innerHTML = `<a href="index.html">Home</a> / <a href="shop.html">Shop</a> / <a href="shop.html?cat=${p.category}">${BB.categoryName(p.category)}</a> / <span>${BB.esc(p.short)}</span>`;

  const st = BB.reviews.stats(p.id);
  const saving = p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;

  $("#pdp").innerHTML = `
  <div class="pdp">
    <div class="gallery">
      <div class="gallery-main" id="mainArt" role="img" aria-label="${BB.esc(p.name)}. Hover or tap to zoom."></div>
      <div class="gallery-thumbs" id="thumbs" role="group" aria-label="Product views"></div>
    </div>
    <div class="pdp-info">
      <span class="eyebrow">${BB.categoryName(p.category)}</span>
      <h1>${BB.esc(p.name)}</h1>
      <a href="#reviews" class="rating-line" style="text-decoration:none">${BB.stars(st.avg, 18)} <span><strong>${st.avg.toFixed(1)}</strong> · ${st.count} reviews</span></a>
      <div class="pdp-price">${BB.money(p.price)}${p.compareAt ? `<s class="muted" style="font-weight:400;font-size:1.05rem">${BB.money(p.compareAt)}</s><span class="save">Save ${saving}%</span>` : ""}</div>
      <p>${BB.esc(p.description)}</p>

      <div class="opt-label">${p.colors.length > 1 ? "Colour" : "Finish"}: <span id="colorName"></span></div>
      <div class="color-opts" id="colors" role="radiogroup" aria-label="Colour" ${p.colors.length > 1 ? "" : "hidden"}>
        ${p.colors.map((c, i) => `<button type="button" class="color-opt" role="radio" data-ci="${i}" aria-label="${BB.esc(c.name)}" title="${BB.esc(c.name)}" style="background:${c.hex}"></button>`).join("")}
      </div>

      <div class="opt-label">Quantity</div>
      <div class="qty lg" role="group" aria-label="Quantity">
        <button type="button" id="qDec" aria-label="Decrease quantity">−</button>
        <input type="number" id="qIn" value="1" min="1" max="${maxQty}" aria-label="Quantity">
        <button type="button" id="qInc" aria-label="Increase quantity">+</button>
      </div>

      <div class="buy-row">
        <button class="btn btn-primary btn-lg" id="addBtn">${BB.icon("bag")} Add to cart</button>
        <button class="btn btn-tan btn-lg" id="buyNow">Buy it now</button>
        <button class="btn btn-ghost btn-lg wish-inline" data-wish="${p.id}" aria-pressed="${BB.wishlist.has(p.id)}" aria-label="Save ${BB.esc(p.short)} to wishlist" style="flex:0 0 auto;min-width:0">${BB.icon("heart")}</button>
      </div>
      <div class="stock-line"><span class="dot ${p.stock < 10 ? "warn" : ""}"></span>${p.stock < 10 ? `Only <strong>${p.stock}</strong> left — order soon` : "In stock — ships within 1 business day"}</div>

      <div class="perks">
        <div>${BB.icon("truck")}<span><strong>Free shipping</strong> when you buy 2 or more items</span></div>
        <div>${BB.icon("return")}<span>30-day happy-brew returns</span></div>
        <div>${BB.icon("shield")}<span>Secure checkout · ${p.specs.Warranty || "1 year"} warranty</span></div>
      </div>

      <div class="tabs">
        <details open><summary>Features</summary><div class="tab-body"><ul>${p.features.map((f) => `<li>${BB.esc(f)}</li>`).join("")}</ul></div></details>
        <details><summary>Specifications</summary><div class="tab-body"><table class="spec-table">${Object.entries(p.specs).map(([k, v]) => `<tr><th>${BB.esc(k)}</th><td>${BB.esc(v)}</td></tr>`).join("")}</table></div></details>
        <details><summary>Shipping & returns</summary><div class="tab-body"><p>Standard shipping (3–5 business days) is ${BB.money(BB.rules.standardShip)}, free when you buy 2+ items or spend ${BB.money(BB.rules.freeShipAmount)}. Express (1–2 days) is ${BB.money(BB.rules.expressShip)}.</p><p>Every order gets a tracking number. <a href="track.html">Track an order →</a></p><p>Unused items can be returned within 30 days for a full refund.</p></div></details>
      </div>
    </div>
  </div>`;

  /* ---------- gallery ---------- */
  const main = $("#mainArt");
  // Photo + one finish: 3 photo views. Photo + several colours: 3 photo views + a colour preview.
  const nViews = p.photo && p.colors.length === 1 ? 3 : 4;
  $("#thumbs").style.gridTemplateColumns = `repeat(${nViews}, 1fr)`;
  function drawGallery() {
    main.innerHTML = BB.art(p, ci, angle);
    $("#thumbs").innerHTML = [0, 1, 2, 3].slice(0, nViews).map((a) => `<button type="button" data-a="${a}" aria-label="${p.photo ? ["Photo", "Close-up", "Detail", p.colors[ci].name + " colour preview"][a] : "View " + (a + 1)}" aria-current="${a === angle}">${BB.art(p, ci, a)}</button>`).join("");
    $("#colorName").textContent = p.colors[ci].name;
    BB.$$(".color-opt").forEach((b) => b.setAttribute("aria-checked", +b.dataset.ci === ci));
    $("#sbName").textContent = p.short;
    $("#sbPrice").textContent = `${BB.money(p.price)} · ${p.colors[ci].name}`;
  }
  $("#thumbs").addEventListener("click", (e) => { const b = e.target.closest("[data-a]"); if (b) { angle = +b.dataset.a; drawGallery(); } });
  $("#colors").addEventListener("click", (e) => {
    const b = e.target.closest("[data-ci]");
    if (!b) return;
    ci = +b.dataset.ci;
    if (p.photo) angle = 3; // the photo is one finish; show the colour preview drawing
    history.replaceState(null, "", `?id=${p.id}&c=${ci}`);
    drawGallery();
  });
  $("#colors").addEventListener("keydown", (e) => {
    if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
    ci = (ci + (e.key === "ArrowRight" ? 1 : -1) + p.colors.length) % p.colors.length;
    if (p.photo) angle = 3;
    drawGallery();
    $(`.color-opt[data-ci="${ci}"]`).focus();
  });

  // Hover-zoom (desktop) and tap-to-zoom (touch)
  const setOrigin = (x, y) => {
    const r = main.getBoundingClientRect();
    main.style.setProperty("--zx", ((x - r.left) / r.width) * 100 + "%");
    main.style.setProperty("--zy", ((y - r.top) / r.height) * 100 + "%");
  };
  main.addEventListener("mousemove", (e) => { main.classList.add("zoom"); setOrigin(e.clientX, e.clientY); });
  main.addEventListener("mouseleave", () => main.classList.remove("zoom"));
  main.addEventListener("click", (e) => { if (matchMedia("(hover: none)").matches) { setOrigin(e.clientX, e.clientY); main.classList.toggle("zoom"); } });

  // Swipe between views on touch
  let sx = null;
  main.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
  main.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 40) { angle = (angle + (dx < 0 ? 1 : nViews - 1)) % nViews; main.classList.remove("zoom"); drawGallery(); }
    sx = null;
  });

  /* ---------- quantity + buy ---------- */
  const qIn = $("#qIn");
  const setQty = (n) => { qty = Math.max(1, Math.min(maxQty, Math.floor(n) || 1)); qIn.value = qty; };
  $("#qDec").addEventListener("click", () => setQty(qty - 1));
  $("#qInc").addEventListener("click", () => setQty(qty + 1));
  qIn.addEventListener("change", () => setQty(+qIn.value));

  const add = () => BB.addToCart(p.id, ci, qty);
  $("#addBtn").addEventListener("click", add);
  $("#sbAdd").addEventListener("click", add);
  $("#buyNow").addEventListener("click", () => { BB.addToCart(p.id, ci, qty, { silent: true }); location.href = "checkout.html"; });

  // Sticky mobile buy bar appears once the main button scrolls away
  const sticky = $("#stickyBuy");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([en]) => {
      const show = !en.isIntersecting && en.boundingClientRect.top < 0;
      sticky.classList.toggle("show", show);
      sticky.setAttribute("aria-hidden", !show);
    }).observe($("#addBtn"));
  }

  drawGallery();

  /* ---------- Brew Set bundle: "Complete the brew" ---------- */
  const isKettle = p.category === "kettles";
  const partners = isKettle
    ? BB.products.filter((x) => x.category !== "kettles").sort((a, b) => BB.reviews.stats(b.id).count - BB.reviews.stats(a.id).count).slice(0, 2)
    : BB.products.filter((x) => x.category === "kettles").slice(0, 1);
  if (partners.length) {
    const set = [p].concat(partners);
    $(".perks").insertAdjacentHTML("afterend", `
      <div class="panel bundle" id="bundle" style="padding:18px;margin-bottom:18px">
        <h3 style="margin:0 0 4px">Complete the brew</h3>
        <p class="small muted" style="margin:0 0 12px">${BB.rules.bundle.label}.</p>
        <div class="bundle-items">
          ${set.map((x, i) => `
            <label class="bundle-item">
              <input type="checkbox" data-bid="${x.id}" checked ${i === 0 ? "disabled" : ""}>
              <span class="thumb">${BB.art(x, 0)}</span>
              <span class="grow"><strong>${i === 0 ? "This item: " : ""}${BB.esc(x.short)}</strong><br><span class="small muted">${BB.money(x.price)}</span></span>
            </label>`).join("")}
        </div>
        <div class="bundle-foot">
          <div><span class="small muted">Set price</span><br><strong id="bTotal" style="font-size:1.25rem"></strong> <s class="muted small" id="bWas"></s> <span class="save" id="bSave"></span></div>
          <button class="btn btn-primary" id="bAdd" type="button">Add set to cart</button>
        </div>
      </div>`);
    const chosen = () => BB.$$("#bundle [data-bid]").filter((c) => c.checked).map((c) => ({ id: c.dataset.bid, ci: c.dataset.bid === p.id ? ci : 0, qty: 1 }));
    const drawBundle = () => {
      const items = chosen();
      const full = BB.cart.subtotal(items);
      const save = BB.cart.bundleSaving(items);
      $("#bTotal").textContent = BB.money(full - save);
      $("#bWas").textContent = save ? BB.money(full) : "";
      $("#bSave").textContent = save ? `Save ${BB.money(save)}` : "";
      $("#bSave").hidden = !save;
      $("#bAdd").textContent = items.length > 1 ? `Add ${items.length} items to cart` : "Add to cart";
    };
    $("#bundle").addEventListener("change", drawBundle);
    $("#bAdd").addEventListener("click", () => {
      const items = chosen();
      items.forEach((i) => BB.cart.add(i.id, i.ci, 1));
      BB.toast(items.length > 1 ? `Brew Set added — you're saving ${BB.money(BB.cart.bundleSaving(items))}` : "Added to cart");
      BB.openCart();
    });
    drawBundle();
  }

  /* ---------- reviews + related ---------- */
  BB.mountReviews($("#reviewsRoot"), { productId: p.id, pageSize: 4 });

  const related = BB.products.filter((x) => x.id !== p.id).sort((a, b) => (b.category === p.category) - (a.category === p.category)).slice(0, 4);
  $("#related").innerHTML = related.map(BB.productCard).join("");

  /* ---------- recently viewed ---------- */
  const seen = BB.recent.ids().filter((id) => id !== p.id && !related.some((r) => r.id === id)).slice(0, 4);
  if (seen.length) {
    $("#related").closest("section").insertAdjacentHTML("afterend", `
      <section class="section section-alt" style="padding-top:48px">
        <div class="wrap">
          <div class="section-head"><div><span class="eyebrow">Pick up where you left off</span><h2>Recently viewed</h2></div></div>
          <div class="product-grid">${seen.map((id) => BB.productCard(BB.getProduct(id))).join("")}</div>
        </div>
      </section>`);
  }
  BB.recent.add(p.id);

  /* ---------- search-engine product data (schema.org) ---------- */
  const desc = document.querySelector('meta[name="description"]') || document.head.appendChild(Object.assign(document.createElement("meta"), { name: "description" }));
  desc.content = `${p.name} — ${p.description}`.slice(0, 160);
  const ld = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    sku: p.id,
    brand: { "@type": "Brand", name: "BrewBuddy" },
    category: BB.categoryName(p.category),
    offers: {
      "@type": "Offer",
      price: p.price.toFixed(2),
      priceCurrency: "USD",
      availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: location.href.split("#")[0]
    }
  };
  if (p.photo) ld.image = new URL(encodeURI(p.photo), location.href).href;
  if (st.count) ld.aggregateRating = { "@type": "AggregateRating", ratingValue: st.avg.toFixed(1), reviewCount: st.count };
  const s = document.createElement("script");
  s.type = "application/ld+json";
  s.textContent = JSON.stringify(ld).replace(/</g, "\\u003c");
  document.head.appendChild(s);
};
