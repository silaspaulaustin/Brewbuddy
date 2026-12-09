/* Secure checkout — multi-step with field validation.
 *
 * SECURITY NOTES
 * - Card data lives only in this page's memory and the form inputs; it is never written to storage,
 *   URLs, or logs, and the inputs are wiped after submission and when the page is hidden.
 * - Only {brand, last4} are kept on the order record.
 * - This is a static demo: payment is simulated. In production, replace `chargeCard()` with a
 *   PCI-compliant provider's hosted fields (e.g. Stripe Elements / Payment Element), so raw card
 *   numbers never touch your page or server, and serve the site over HTTPS only.
 */
BB.page = function () {
  const $ = BB.$;
  const form = $("#checkoutForm");
  let step = 0;
  let shipping = "standard";
  const gift = { wrap: false, message: "", hidePrices: false };
  const totalsNow = (items) => BB.cart.totals(shipping, items, { giftWrap: gift.wrap });

  if (!BB.cart.items().length) {
    $("#checkoutRoot").innerHTML = `<div class="confirm">${BB.emptyCup}<h1>Nothing to check out yet</h1><p class="muted">Your cart is empty.</p><a class="btn btn-primary" href="shop.html">Browse the shop</a></div>`;
    return;
  }

  if (BB.DEMO) {
    $("#checkoutRoot").insertAdjacentHTML("afterbegin", `<div class="secure-note" style="background:#fff4e0;color:#7a4e0e;margin-top:20px">ℹ️ <div><strong>Demo checkout.</strong> Payment is simulated — please don't enter a real card. Use the test card 4242 4242 4242 4242 with any future expiry date and any 3-digit security code.</div></div>`);
  }

  // Warn if served over plain HTTP from a real host (never send card data over HTTP)
  if (location.protocol === "http:" && !/^(localhost|127\.|\[::1\])/.test(location.hostname)) {
    $("#checkoutRoot").insertAdjacentHTML("afterbegin", `<div class="secure-note" style="background:#fde8e4;color:var(--danger);margin-top:20px">⚠️ This page is not served over HTTPS. Do not enter real card details.</div>`);
  }

  /* ---------- restore saved shipping details (never payment) ---------- */
  const saved = BB.store.get("shipTo", null);
  if (saved) ["email", "fname", "lname", "address", "city", "state", "zip", "country", "phone"].forEach((k) => { if (saved[k] && form[k]) form[k].value = saved[k]; });

  /* ---------- validators ---------- */
  const digits = (v) => v.replace(/\D/g, "");
  function luhn(num) {
    let sum = 0, dbl = false;
    for (let i = num.length - 1; i >= 0; i--) {
      let d = +num[i];
      if (dbl) { d *= 2; if (d > 9) d -= 9; }
      sum += d; dbl = !dbl;
    }
    return num.length >= 12 && sum % 10 === 0;
  }
  const BRANDS = [
    { name: "Visa", re: /^4/, len: [13, 16, 19], cvc: 3, gaps: [4, 8, 12] },
    { name: "Mastercard", re: /^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]|720))/, len: [16], cvc: 3, gaps: [4, 8, 12] },
    { name: "Amex", re: /^3[47]/, len: [15], cvc: 4, gaps: [4, 10] },
    { name: "Discover", re: /^(6011|65|64[4-9])/, len: [16, 19], cvc: 3, gaps: [4, 8, 12] }
  ];
  const brandOf = (n) => BRANDS.find((b) => b.re.test(n)) || null;
  const zipOk = (v, c) => c === "CA" ? /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/.test(v.trim()) : /^\d{5}(-\d{4})?$/.test(v.trim());

  const rules = {
    email: (v) => BB.isEmail(v) ? "" : "Enter a valid email address.",
    fname: (v) => v.trim() ? "" : "First name is required.",
    lname: (v) => v.trim() ? "" : "Last name is required.",
    address: (v) => v.trim().length >= 5 ? "" : "Enter your street address.",
    city: (v) => v.trim() ? "" : "City is required.",
    state: (v) => v.trim() ? "" : "Required.",
    zip: (v) => zipOk(v, form.country.value) ? "" : form.country.value === "CA" ? "Use format A1A 1A1." : "Use a 5-digit ZIP.",
    phone: (v) => !v.trim() || digits(v).length >= 10 ? "" : "Enter a 10-digit phone number or leave blank.",
    ccname: (v) => v.trim().length >= 2 ? "" : "Enter the name on your card.",
    ccnum: (v) => {
      const n = digits(v), b = brandOf(n);
      if (!n) return "Card number is required.";
      if (!b) return "We accept Visa, Mastercard, Amex and Discover.";
      if (!b.len.includes(n.length) || !luhn(n)) return "That card number doesn't look right.";
      return "";
    },
    ccexp: (v) => {
      const m = v.match(/^(\d{2})\/(\d{2})$/);
      if (!m) return "Use MM/YY.";
      const mo = +m[1], yr = 2000 + +m[2];
      if (mo < 1 || mo > 12) return "Invalid month.";
      const now = new Date();
      if (yr < now.getFullYear() || (yr === now.getFullYear() && mo < now.getMonth() + 1)) return "This card has expired.";
      if (yr > now.getFullYear() + 20) return "Check the expiry year.";
      return "";
    },
    cccvc: (v) => {
      const b = brandOf(digits(form.ccnum.value));
      const need = b ? b.cvc : 3;
      return new RegExp(`^\\d{${need}}$`).test(v) ? "" : `Enter the ${need}-digit security code.`;
    },
    billzip: (v) => $("#billSame").checked || v.trim().length >= 3 ? "" : "Billing postal code is required."
  };

  const stepFields = [["email", "fname", "lname", "address", "city", "state", "zip", "phone"], [], ["ccname", "ccnum", "ccexp", "cccvc", "billzip"]];

  function check(name, show = true) {
    const el = form[name] || $("#" + name);
    const msg = rules[name](el.value);
    if (show) BB.setFieldError(el, msg);
    return !msg;
  }
  function validateStep(s) {
    let firstBad = null;
    stepFields[s].forEach((n) => { if (!check(n) && !firstBad) firstBad = form[n] || $("#" + n); });
    if (firstBad) { firstBad.focus(); firstBad.scrollIntoView({ block: "center", behavior: "smooth" }); }
    return !firstBad;
  }

  // Validate on blur, re-validate live once a field has been marked invalid
  Object.keys(rules).forEach((n) => {
    const el = form[n] || $("#" + n);
    if (!el) return;
    el.addEventListener("blur", () => { if (el.value) check(n); });
    el.addEventListener("input", () => { if (el.closest(".field").classList.contains("invalid")) check(n); });
  });
  form.country.addEventListener("change", () => { if (form.zip.value) check("zip"); });

  /* ---------- card input formatting + live preview ---------- */
  const num = form.ccnum, exp = form.ccexp, cvc = form.cccvc;
  num.addEventListener("input", () => {
    const n = digits(num.value).slice(0, 19);
    const b = brandOf(n);
    const gaps = b ? b.gaps : [4, 8, 12];
    let out = "";
    [...n].forEach((d, i) => { if (gaps.includes(i)) out += " "; out += d; });
    num.value = out;
    $("#ccBrand").hidden = !b;
    $("#ccBrand").textContent = b ? b.name.toUpperCase() : "";
    $("#pvBrand").textContent = b ? b.name.toUpperCase() : "CARD";
    cvc.maxLength = b ? b.cvc : 4;
    const masked = n.length > 4 ? "•".repeat(n.length - 4) + n.slice(-4) : n;
    let pv = "";
    [...masked.padEnd(b && b.name === "Amex" ? 15 : 16, "•")].forEach((d, i) => { if (gaps.includes(i)) pv += " "; pv += d; });
    $("#pvNum").textContent = pv;
  });
  exp.addEventListener("input", (e) => {
    let d = digits(exp.value).slice(0, 4);
    if (d.length === 1 && +d > 1) d = "0" + d;
    exp.value = d.length > 2 || (d.length === 2 && e.inputType !== "deleteContentBackward") ? d.slice(0, 2) + "/" + d.slice(2) : d;
    $("#pvExp").textContent = exp.value || "MM/YY";
  });
  cvc.addEventListener("input", () => { cvc.value = digits(cvc.value); });
  form.ccname.addEventListener("input", () => { $("#pvName").textContent = form.ccname.value.trim() || "Your name"; });
  $("#billSame").addEventListener("change", (e) => { $("#billZipWrap").hidden = e.target.checked; });

  /* ---------- steps ---------- */
  function go(s) {
    step = s;
    BB.$$(".step-panel").forEach((p) => p.classList.toggle("active", +p.dataset.step === s));
    BB.$$("#steps li").forEach((li) => {
      const i = +li.dataset.s;
      li.classList.toggle("active", i === s);
      li.classList.toggle("done", i < s);
      if (i === s) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
    });
    if (s === 3) drawReview();
    const h = $(`.step-panel[data-step="${s}"] h2`);
    h.setAttribute("tabindex", "-1");
    h.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  form.addEventListener("click", (e) => {
    if (e.target.closest("[data-next]")) {
      if (!validateStep(step)) return;
      if (step === 0) {
        if ($("#remember").checked) {
          const keep = {};
          ["email", "fname", "lname", "address", "city", "state", "zip", "country", "phone"].forEach((k) => (keep[k] = form[k].value.trim()));
          BB.store.set("shipTo", keep);
        } else BB.store.set("shipTo", null);
      }
      go(step + 1);
    }
    if (e.target.closest("[data-prev]")) go(step - 1);
  });
  // Pressing Enter in a field advances instead of submitting early
  form.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.tagName === "INPUT" && step < 3) {
      e.preventDefault();
      $(`.step-panel[data-step="${step}"] [data-next]`).click();
    }
  });

  /* ---------- delivery + summary ---------- */
  function drawShipOpts() {
    const t = BB.cart.totals("standard");
    const fmt = (d) => BB.fmtDate(Date.now() + d * 864e5, { weekday: "short", month: "short", day: "numeric" });
    $("#shipOpts").innerHTML = `
      <label class="ship-opt"><input type="radio" name="ship" value="standard" ${shipping === "standard" ? "checked" : ""}>
        <span class="grow"><strong>Standard</strong><span class="small muted">3–5 business days · arrives by ${fmt(5)}</span></span>
        <strong>${t.freeShip ? "Free" : BB.money(BB.rules.standardShip)}</strong></label>
      <label class="ship-opt"><input type="radio" name="ship" value="express" ${shipping === "express" ? "checked" : ""}>
        <span class="grow"><strong>Express</strong><span class="small muted">1–2 business days · arrives by ${fmt(2)}</span></span>
        <strong>${BB.money(BB.rules.expressShip)}</strong></label>`;
  }
  $("#shipOpts").addEventListener("change", (e) => { shipping = e.target.value; drawSummary(); });

  /* ---------- gift options ---------- */
  $("#giftWrapPrice").textContent = "+" + BB.money(BB.rules.giftWrap);
  $("#giftWrap").addEventListener("change", (e) => { gift.wrap = e.target.checked; drawSummary(); });
  $("#giftHide").addEventListener("change", (e) => { gift.hidePrices = e.target.checked; });
  $("#giftMsg").addEventListener("input", (e) => {
    gift.message = e.target.value;
    $("#giftCount").textContent = `${e.target.value.length} / ${BB.rules.giftMsgMax} · printed on a card inside the box`;
  });

  function drawSummary() {
    const items = BB.cart.items();
    const t = totalsNow();
    $("#summary").innerHTML = `
      <h2 style="font-size:1.25rem">Order summary</h2>
      ${items.map((i) => BB.lineItem(i, { readonly: true })).join("")}
      <div style="margin-top:10px">
        <div class="sum-row"><span>Subtotal</span><span>${BB.money(t.subtotal)}</span></div>
        ${BB.bundleRow(t)}
        ${t.discount ? `<div class="sum-row"><span>Discount (${t.code})</span><span class="discount">−${BB.money(t.discount)}</span></div>` : ""}
        ${t.gift ? `<div class="sum-row"><span>Gift wrap</span><span>${BB.money(t.gift)}</span></div>` : ""}
        <div class="sum-row"><span>Shipping (${shipping})</span><span>${t.ship ? BB.money(t.ship) : "Free"}</span></div>
        <div class="sum-row"><span>Tax</span><span>${BB.money(t.tax)}</span></div>
        <div class="sum-row total"><span>Total</span><span>${BB.money(t.total)}</span></div>
      </div>
      ${promoBlock()}
      <div class="trust">${BB.icon("lock")} SSL-encrypted · We never store card numbers</div>`;
  }

  /* ---------- promo code (same codes as the cart page) ---------- */
  let promoErr = "";
  function promoBlock() {
    const code = BB.cart.promo();
    if (code && BB.rules.promos[code]) {
      return `<p class="small promo-applied" aria-live="polite">✓ <strong>${BB.esc(code)}</strong>: ${BB.esc(BB.rules.promos[code].label)}
        <button class="link-btn" type="button" id="coPromoRm">Remove</button></p>`;
    }
    return `<form class="promo-form" id="coPromoForm" novalidate>
        <label class="sr-only" for="coPromo">Promo code</label>
        <input id="coPromo" placeholder="Promo code" autocomplete="off" autocapitalize="characters" maxlength="20">
        <button class="btn btn-ghost btn-sm" type="submit">Apply</button>
      </form>
      <p class="small" aria-live="polite" style="margin:-6px 0 12px">${promoErr ? `<span style="color:var(--danger)">${BB.esc(promoErr)}</span>` : `<span class="muted">Have a code? Try BREW10</span>`}</p>`;
  }
  $("#summary").addEventListener("submit", (e) => {
    if (e.target.id !== "coPromoForm") return;
    e.preventDefault();
    const input = $("#coPromo");
    if (!input.value.trim()) { promoErr = "Enter a code first."; drawSummary(); return; }
    const r = BB.cart.setPromo(input.value);
    promoErr = r.ok ? "" : r.msg;
    drawSummary();
    if (r.ok) BB.toast(`Code applied: ${r.msg}`);
    else { const again = $("#coPromo"); again.value = input.value; again.focus(); }
  });
  $("#summary").addEventListener("click", (e) => {
    if (!e.target.closest("#coPromoRm")) return;
    BB.cart.setPromo("");
    promoErr = "";
    drawSummary();
  });

  function drawReview() {
    const b = brandOf(digits(num.value));
    const L = (v) => BB.esc(v.trim());
    $("#reviewBlock").innerHTML = `
      <dt>Contact</dt><dd>${L(form.email.value)}${form.phone.value ? " · " + L(form.phone.value) : ""} <button class="link-btn" type="button" data-goto="0">Edit</button></dd>
      <dt>Ship to</dt><dd>${L(form.fname.value)} ${L(form.lname.value)}, ${L(form.address.value)}, ${L(form.city.value)}, ${L(form.state.value)} ${L(form.zip.value)}, ${L(form.country.value)} <button class="link-btn" type="button" data-goto="0">Edit</button></dd>
      <dt>Delivery</dt><dd>${shipping === "express" ? "Express (1–2 days)" : "Standard (3–5 days)"} <button class="link-btn" type="button" data-goto="1">Edit</button></dd>
      ${gift.wrap || gift.message.trim() || gift.hidePrices ? `<dt>Gift</dt><dd>${[gift.wrap ? "Gift wrapped" : "", gift.hidePrices ? "no prices on slip" : "", gift.message.trim() ? `message: “${L(gift.message)}”` : ""].filter(Boolean).join(" · ")} <button class="link-btn" type="button" data-goto="1">Edit</button></dd>` : ""}
      <dt>Payment</dt><dd>${b ? b.name : "Card"} ending in ${digits(num.value).slice(-4)} <button class="link-btn" type="button" data-goto="2">Edit</button></dd>`;
    $("#reviewItems").innerHTML = "";
    $("#placeBtn").textContent = `Place order · ${BB.money(totalsNow().total)}`;
  }
  $("#reviewBlock").addEventListener("click", (e) => { const b = e.target.closest("[data-goto]"); if (b) go(+b.dataset.goto); });

  /* ---------- payment (simulated) ---------- */
  function chargeCard(card, amount) {
    // Stand-in for a payment provider call. Resolves with a result after a short delay.
    return new Promise((resolve) => setTimeout(() => {
      if (card.number === "4000000000000002") resolve({ ok: false, message: "Your card was declined. Please try a different card." });
      else resolve({ ok: true, id: "ch_" + Math.random().toString(36).slice(2, 12), amount });
    }, 1800));
  }

  function wipeCard() { [num, exp, cvc, form.ccname].forEach((el) => (el.value = "")); }
  window.addEventListener("pagehide", wipeCard);

  let submitting = false;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (submitting) return; // prevent double charges
    $("#payErr").textContent = "";
    for (let s = 0; s < 3; s++) if (!validateStep(s)) { go(s); validateStep(s); return; }
    if (!$("#terms").checked) { $("#termsErr").textContent = "Please accept the terms to continue."; $("#termsErr").style.display = "block"; $("#terms").focus(); return; }
    $("#termsErr").style.display = "none";

    submitting = true;
    $("#placeBtn").disabled = true;
    $("#processing").classList.add("show");

    const items = BB.cart.items();
    const totals = totalsNow(items);
    const n = digits(num.value);
    const brand = (brandOf(n) || {}).name || "Card";
    const res = await chargeCard({ number: n, exp: exp.value, cvc: cvc.value }, totals.total);

    $("#processing").classList.remove("show");
    if (!res.ok) {
      submitting = false;
      $("#placeBtn").disabled = false;
      cvc.value = "";
      $("#payErr").textContent = res.message;
      return;
    }

    const order = BB.orders.create({
      items, totals, shipping,
      customer: { name: `${form.fname.value.trim()} ${form.lname.value.trim()}`, email: form.email.value.trim(), address: form.address.value.trim(), city: form.city.value.trim(), state: form.state.value.trim(), zip: form.zip.value.trim(), country: form.country.value },
      payment: { brand, last4: n.slice(-4) },
      gift: { wrap: gift.wrap, message: gift.message.trim(), hidePrices: gift.hidePrices }
    });
    wipeCard();
    BB.cart.clear();
    BB.cart.setPromo("");
    showConfirmation(order);
  });

  function showConfirmation(o) {
    const p = BB.orders.progress(o);
    document.title = "Order confirmed — BrewBuddy";
    $("#checkoutRoot").innerHTML = `
      <div class="confirm">
        <svg class="check-anim" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="none" stroke="#2f6b4f" stroke-width="6"/><path d="M30 52l14 14 26-30" fill="none" stroke="#2f6b4f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <span class="eyebrow">Order confirmed</span>
        <h1>Thank you, ${BB.esc(o.customer.name.split(" ")[0])}!</h1>
        <p class="muted">${BB.DEMO
          ? `This was a demo order: no payment was taken and nothing will ship. You can still follow it on the tracking page.`
          : `Your brew gear is on its way. We've sent a receipt to <strong>${BB.esc(o.customer.email)}</strong>.`}</p>
        <div class="order-id"><span>${o.id}</span><button class="icon-btn" id="copyId" aria-label="Copy order number" style="width:34px;height:34px">${BB.icon("copy")}</button></div>
        <div class="panel" style="text-align:left">
          ${o.items.map((i) => BB.lineItem(i, { readonly: true })).join("")}
          <div class="sum-row total"><span>Paid with ${BB.esc(o.payment.brand)} •••• ${BB.esc(o.payment.last4)}</span><span>${BB.money(o.totals.total)}</span></div>
          <p class="small muted" style="margin:8px 0 0">Estimated delivery: <strong>${BB.fmtDate(p.eta, { weekday: "long", month: "long", day: "numeric" })}</strong></p>
          ${o.gift ? `<p class="small" style="margin:8px 0 0">🎁 ${o.gift.wrap ? "Gift wrapped" : "Gift order"}${o.gift.hidePrices ? " · no prices on the packing slip" : ""}${o.gift.message ? ` · card reads: “${BB.esc(o.gift.message)}”` : ""}</p>` : ""}
        </div>
        <div class="hero-cta" style="justify-content:center">
          <a class="btn btn-primary btn-lg" href="track.html?order=${o.id}">${BB.icon("truck")} Track your order</a>
          <a class="btn btn-ghost btn-lg" href="shop.html">Keep shopping</a>
        </div>
        <p class="small muted">Loved it? You can <a href="product.html?id=${o.items[0].id}#reviews">leave a verified review</a> any time.</p>
      </div>`;
    $("#copyId").addEventListener("click", () => {
      (navigator.clipboard ? navigator.clipboard.writeText(o.id) : Promise.reject()).then(() => BB.toast("Order number copied"), () => BB.toast("Order number: " + o.id));
    });
    window.scrollTo({ top: 0 });
  }

  window.addEventListener("bb:cart", () => { if (!submitting) drawSummary(); });
  drawShipOpts();
  drawSummary();
  go(0);
};
