/* BrewBuddy — state: cart, reviews, orders (persisted in localStorage) */
(function () {
  const BB = (window.BB = window.BB || {});

  /* ---------- utilities ---------- */
  BB.money = (n) => "$" + (Math.round(n * 100) / 100).toFixed(2);
  BB.esc = (s) => String(s == null ? "" : s).replace(/[&<>"'`]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;", "`": "&#96;" }[c]));
  BB.qs = (k) => new URLSearchParams(location.search).get(k);
  BB.fmtDate = (d, opts) => new Date(d).toLocaleDateString(undefined, opts || { month: "short", day: "numeric", year: "numeric" });
  BB.emit = (name, detail) => window.dispatchEvent(new CustomEvent(name, { detail }));

  const store = {
    get(key, fallback) {
      try { const v = JSON.parse(localStorage.getItem("bb." + key)); return v == null ? fallback : v; } catch (e) { return fallback; }
    },
    set(key, val) {
      try { localStorage.setItem("bb." + key, JSON.stringify(val)); } catch (e) { /* storage full / private mode */ }
    }
  };
  BB.store = store;

  /* ---------- demo mode ----------
     true  = show "demo store" notices; payments are simulated and no real orders are placed.
     Set to false only once real payments (e.g. Stripe) are connected. */
  BB.DEMO = true;

  /* ---------- site / contact details ----------
     The email is assembled at runtime (never written whole in the HTML) to cut down on spam-bot scraping.
     Change `mailbox` if your inbox is info@, support@, etc. */
  BB.SITE = { domain: "silaseromosele.com", url: "https://www.silaseromosele.com", mailbox: "hello" };
  BB.email = () => BB.SITE.mailbox + "@" + BB.SITE.domain;

  /* ---------- pricing rules ---------- */
  BB.rules = {
    freeShipQty: 2,          // "Buy 2, get free shipping"
    freeShipAmount: 50,
    standardShip: 5.99,
    expressShip: 12.99,
    taxRate: 0.08,
    maxQty: 10,
    giftWrap: 4.99,
    giftMsgMax: 200,
    bundle: { name: "Brew Set", pct: 10, label: "Kettle + infuser: 10% off both" },
    promos: {
      BREW10: { type: "pct", value: 10, label: "10% off your order" },
      STEEP5: { type: "amt", value: 5, label: "$5 off orders over $30", min: 30 },
      WELCOME15: { type: "pct", value: 15, label: "15% welcome discount" }
    }
  };

  /* ---------- cart ---------- */
  const cart = {
    items() {
      // Drop anything that no longer exists in the catalog
      // Normalise old product ids / colour choices from earlier catalog versions
      return store.get("cart", []).filter((i) => BB.getProduct(i.id)).map((i) => {
        const p = BB.getProduct(i.id);
        return { id: p.id, ci: i.ci < p.colors.length ? i.ci : 0, qty: i.qty };
      });
    },
    save(items) { store.set("cart", items); BB.emit("bb:cart", { items }); },
    key: (id, ci) => id + "::" + ci,
    count() { return cart.items().reduce((n, i) => n + i.qty, 0); },
    add(id, ci = 0, qty = 1) {
      const p = BB.getProduct(id);
      if (!p) return;
      const items = cart.items();
      const k = cart.key(id, ci);
      const found = items.find((i) => cart.key(i.id, i.ci) === k);
      const max = Math.min(BB.rules.maxQty, p.stock);
      if (found) found.qty = Math.min(max, found.qty + qty);
      else items.push({ id, ci, qty: Math.min(max, qty) });
      cart.save(items);
    },
    setQty(k, qty) {
      let items = cart.items();
      const it = items.find((i) => cart.key(i.id, i.ci) === k);
      if (!it) return;
      const p = BB.getProduct(it.id);
      qty = Math.max(0, Math.min(Math.min(BB.rules.maxQty, p.stock), Math.floor(qty) || 0));
      if (qty === 0) items = items.filter((i) => i !== it);
      else it.qty = qty;
      cart.save(items);
    },
    remove(k) { cart.save(cart.items().filter((i) => cart.key(i.id, i.ci) !== k)); },
    clear() { cart.save([]); },
    promo() { return store.get("promo", null); },
    setPromo(code) {
      code = (code || "").trim().toUpperCase();
      if (!code) { store.set("promo", null); return { ok: true }; }
      const p = BB.rules.promos[code];
      if (!p) return { ok: false, msg: "That code isn't valid." };
      const sub = cart.subtotal();
      if (p.min && sub < p.min) return { ok: false, msg: `Spend ${BB.money(p.min)} to use ${code}.` };
      store.set("promo", code);
      BB.emit("bb:cart", {});
      return { ok: true, msg: p.label };
    },
    subtotal(items) {
      return (items || cart.items()).reduce((s, i) => s + BB.getProduct(i.id).price * i.qty, 0);
    },
    /** Full price breakdown. shipping: "standard" | "express" */
    /** extras.giftWrap: add the (taxable) gift-wrap fee */
    totals(shipping = "standard", items, extras = {}) {
      items = items || cart.items();
      const R = BB.rules;
      const subtotal = cart.subtotal(items);
      const qty = items.reduce((n, i) => n + i.qty, 0);
      // Brew Set bundle: kettle + an infuser → % off one kettle and the priciest infuser
      const bundle = cart.bundleSaving(items);
      const afterBundle = subtotal - bundle;
      const code = cart.promo();
      const promo = code && R.promos[code];
      let discount = 0;
      if (promo && (!promo.min || afterBundle >= promo.min)) {
        discount = promo.type === "pct" ? afterBundle * (promo.value / 100) : Math.min(promo.value, afterBundle);
      }
      const freeShip = qty >= R.freeShipQty || subtotal >= R.freeShipAmount;
      let ship = 0;
      if (qty > 0) ship = shipping === "express" ? R.expressShip : freeShip ? 0 : R.standardShip;
      const gift = qty > 0 && extras.giftWrap ? R.giftWrap : 0;
      const net = Math.max(0, afterBundle - discount) + gift;
      const tax = net * R.taxRate;
      const total = net + ship + tax;
      const r2 = (n) => Math.round(n * 100) / 100;
      return { subtotal: r2(subtotal), bundle: r2(bundle), discount: r2(discount), code: discount ? code : null, gift: r2(gift), ship: r2(ship), freeShip, tax: r2(tax), total: r2(total), qty };
    },
    bundleSaving(items) {
      const B = BB.rules.bundle;
      items = items || cart.items();
      const kettle = items.find((i) => BB.getProduct(i.id).category === "kettles");
      const infusers = items.filter((i) => BB.getProduct(i.id).category !== "kettles").map((i) => BB.getProduct(i.id).price);
      if (!kettle || !infusers.length) return 0;
      return (BB.getProduct(kettle.id).price + Math.max(...infusers)) * (B.pct / 100);
    }
  };
  BB.cart = cart;

  /* ---------- wishlist ---------- */
  const wishlist = {
    ids() {
      // keep only products that exist, mapped to current ids, without duplicates
      const out = [];
      store.get("wishlist", []).forEach((id) => { const p = BB.getProduct(id); if (p && !out.includes(p.id)) out.push(p.id); });
      return out;
    },
    has(id) { const p = BB.getProduct(id); return !!p && wishlist.ids().includes(p.id); },
    toggle(id) {
      const p = BB.getProduct(id);
      if (!p) return false;
      let ids = wishlist.ids();
      const on = !ids.includes(p.id);
      ids = on ? [p.id].concat(ids) : ids.filter((x) => x !== p.id);
      store.set("wishlist", ids);
      BB.emit("bb:wish", { id: p.id, on });
      return on;
    }
  };
  BB.wishlist = wishlist;

  /* ---------- recently viewed ---------- */
  BB.recent = {
    ids() {
      const out = [];
      store.get("recent", []).forEach((id) => { const p = BB.getProduct(id); if (p && !out.includes(p.id)) out.push(p.id); });
      return out;
    },
    add(id) { store.set("recent", [id].concat(BB.recent.ids().filter((x) => x !== id)).slice(0, 8)); }
  };

  /* ---------- reviews ---------- */
  const seedText = [
    ["Morning ritual upgrade", "I absolutely adore how effortlessly this infuser enhances my morning routine!", 5],
    ["Chic and functional", "Chic and functional — it has become my preferred tea accessory.", 5],
    ["No more floaters", "The mesh is exceptionally fine, eliminating any loose leaves in my cup!", 5],
    ["Perfect gift", "An ideal gift for my tea-loving friend. She uses it daily.", 5],
    ["Undoubtedly the best", "I have experimented with numerous infusers — this one is undoubtedly the best!", 5],
    ["Easy to clean", "Easy to clean and compatible with every mug I own. I love it!", 4],
    ["Eco-friendly quality", "Excellent quality and environmentally friendly as well — what more could I want?", 5],
    ["Tea tastes better", "My tea has never tasted as good. This truly makes a significant difference!", 5],
    ["Fast delivery", "Wonderfully packaged and prompt delivery. I highly recommend it!", 4],
    ["Tea on the go", "It fits seamlessly in my travel mug — making tea on the go a breeze!", 5],
    ["Elegant brewing", "Brews evenly and looks elegant in my glass teacup.", 4],
    ["Great support", "Customer service was incredibly helpful when I had a question — thank you!", 5],
    ["Goodbye soggy bags", "At last — no more soggy tea bags! This is a game changer.", 5],
    ["Sturdy & stylish", "Sturdy, stylish, and consistently brews the perfect cup.", 5],
    ["Bought two more", "It's so charming and practical — I purchased two more as gifts!", 5],
    ["Feels premium", "It has a nice weight and feel. It doesn't feel cheap like others I've tried.", 4],
    ["Office favourite", "I use this daily at work — my coworkers keep asking where I found it!", 5],
    ["Small joy", "Such a small item, yet it brings immense joy to my tea breaks.", 5],
    ["Lovely finish", "The finish is gorgeous in person — it looks great left out on the counter.", 4],
    ["Tea time, improved", "This makes me look forward to tea time even more.", 5],
    ["Good, but small", "Works well, but I wish it were a touch bigger for my large teapot.", 3],
    ["Solid value", "Does exactly what it should. Slight metallic smell at first that washed off.", 4]
  ];
  const names = ["Amara O.", "Jordan P.", "Priya K.", "Tomás R.", "Hannah L.", "Kwame A.", "Mei T.", "Sofia G.", "Daniel E.", "Chidi N.", "Grace W.", "Leo M.", "Fatima B.", "Ines V.", "Sam H.", "Ruth D.", "Oliver C.", "Nkechi I.", "Ava S.", "Marcus J.", "Yuki F.", "Zara Q."];

  function seeded() {
    // Deterministic seed reviews spread across the catalog
    const out = [];
    const base = new Date("2025-11-20").getTime();
    seedText.forEach((t, i) => {
      const p = BB.products[(i * 3) % BB.products.length];
      out.push({ id: "s" + i, productId: p.id, name: names[i], rating: t[2], title: t[0], body: t[1], date: base - i * 4.3 * 864e5, verified: i % 4 !== 3, helpful: (i * 7) % 23, seed: true });
      if (i % 2 === 0) {
        const p2 = BB.products[(i * 5 + 1) % BB.products.length];
        out.push({ id: "t" + i, productId: p2.id, name: names[(i + 7) % names.length], rating: Math.max(3, t[2] - (i % 3 === 0 ? 1 : 0)), title: t[0], body: t[1], date: base - i * 6.1 * 864e5 - 3e7, verified: true, helpful: (i * 5) % 17, seed: true });
      }
    });
    return out;
  }

  const reviews = {
    all() {
      // Map reviews saved under old product ids onto the current catalog
      return seeded().concat(store.get("reviews", [])).filter((r) => BB.getProduct(r.productId)).map((r) => Object.assign({}, r, { productId: BB.getProduct(r.productId).id }));
    },
    forProduct(pid) { return reviews.all().filter((r) => r.productId === pid); },
    add(r) {
      const list = store.get("reviews", []);
      const clean = {
        id: "u" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        productId: String(r.productId),
        name: String(r.name).trim().slice(0, 40),
        rating: Math.max(1, Math.min(5, Math.round(+r.rating))),
        title: String(r.title).trim().slice(0, 80),
        body: String(r.body).trim().slice(0, 1200),
        date: Date.now(),
        verified: !!BB.orders.all().find((o) => o.items.some((i) => i.id === r.productId)),
        helpful: 0
      };
      list.push(clean);
      store.set("reviews", list);
      BB.emit("bb:reviews", clean);
      return clean;
    },
    stats(pid) {
      const list = pid ? reviews.forProduct(pid) : reviews.all();
      const dist = [0, 0, 0, 0, 0];
      list.forEach((r) => dist[r.rating - 1]++);
      const avg = list.length ? list.reduce((s, r) => s + r.rating, 0) / list.length : 0;
      return { count: list.length, avg, dist };
    },
    voted() { return store.get("helpful", {}); },
    toggleHelpful(id) {
      const v = reviews.voted();
      v[id] = !v[id];
      store.set("helpful", v);
      return v[id];
    }
  };
  BB.reviews = reviews;

  /* ---------- orders ---------- */
  const STAGES = [
    { key: "placed", label: "Order placed", note: "We've received your order.", icon: "receipt", at: 0 },
    { key: "packed", label: "Packed with care", note: "Your items are wrapped and ready.", icon: "box", at: 2 },
    { key: "shipped", label: "Shipped", note: "Handed to our carrier.", icon: "truck", at: 10 },
    { key: "transit", label: "In transit", note: "On the way to your city.", icon: "route", at: 30 },
    { key: "out", label: "Out for delivery", note: "Arriving today.", icon: "pin", at: 60 },
    { key: "delivered", label: "Delivered", note: "Enjoy your brew!", icon: "home", at: 90 }
  ];
  BB.STAGES = STAGES;

  function newOrderId() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const buf = new Uint32Array(6);
    (window.crypto || window.msCrypto).getRandomValues(buf);
    return "BB-" + Array.from(buf, (n) => chars[n % chars.length]).join("");
  }

  const orders = {
    all() { return store.get("orders", []); },
    create({ items, totals, customer, shipping, payment, gift }) {
      const order = {
        id: newOrderId(),
        created: Date.now(),
        items: items.map((i) => ({ id: i.id, ci: i.ci, qty: i.qty, price: BB.getProduct(i.id).price })),
        totals, shipping,
        customer: { name: customer.name, email: customer.email.toLowerCase(), address: customer.address, city: customer.city, state: customer.state, zip: customer.zip, country: customer.country },
        // Only non-sensitive payment metadata is ever stored.
        payment: { brand: payment.brand, last4: payment.last4 },
        gift: gift && (gift.wrap || gift.message || gift.hidePrices)
          ? { wrap: !!gift.wrap, message: String(gift.message || "").slice(0, BB.rules.giftMsgMax), hidePrices: !!gift.hidePrices }
          : null
      };
      const list = orders.all();
      list.unshift(order);
      store.set("orders", list.slice(0, 50));
      return order;
    },
    find(id, email) {
      id = (id || "").trim().toUpperCase();
      if (id === "BB-DEMO42") return orders.demo();
      const o = orders.all().find((x) => x.id === id);
      if (!o) return null;
      if (email && o.customer.email !== email.trim().toLowerCase()) return null;
      return o;
    },
    demo() {
      return {
        id: "BB-DEMO42", demo: true, created: Date.now() - 35 * 60 * 1000,
        items: [{ id: "clear-view-kettle", ci: 0, qty: 1, price: 59.99 }, { id: "brass-teapot-infuser", ci: 0, qty: 2, price: 24.99 }],
        totals: { subtotal: 109.97, discount: 0, ship: 0, tax: 8.80, total: 118.77 }, shipping: "standard",
        customer: { name: "Demo Customer", email: "demo@brewbuddy.shop", city: "Portland", state: "OR", country: "US" },
        payment: { brand: "Visa", last4: "4242" }
      };
    },
    /**
     * Simulated fulfilment: progress is driven by minutes since order time
     * (a real store would read this from the carrier's tracking API).
     */
    progress(o) {
      const mins = (Date.now() - o.created) / 60000 * (o.shipping === "express" ? 2 : 1);
      let idx = 0;
      STAGES.forEach((s, i) => { if (mins >= s.at) idx = i; });
      const next = STAGES[idx + 1];
      const pct = next ? (idx + (mins - STAGES[idx].at) / (next.at - STAGES[idx].at)) / (STAGES.length - 1) : 1;
      const eta = new Date(o.created + (o.shipping === "express" ? 2 : 5) * 864e5);
      return { idx, stage: STAGES[idx], pct: Math.min(1, pct), eta, stamps: STAGES.map((s) => o.created + s.at * 60000 / (o.shipping === "express" ? 2 : 1)) };
    }
  };
  BB.orders = orders;
})();
