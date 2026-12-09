/* BrewBuddy — product catalog + generated product artwork */
(function () {
  const BB = (window.BB = window.BB || {});

  BB.categories = [
    { id: "mesh", name: "Mesh Infusers", blurb: "Fine mesh, full flavour" },
    { id: "cast-iron", name: "Cast Iron", blurb: "Built to be handed down" },
    { id: "heirloom", name: "Brass & Gifts", blurb: "Little treasures for tea lovers" },
    { id: "kettles", name: "Kettles", blurb: "Hot water, beautifully" }
  ];

  /* `photo` is the product's picture in the images/ folder (the file names are the
     owner's own, spaces included). `art` is the drawing used if a photo is missing. */
  BB.products = [
    {
      id: "classic-brew-orb", name: "Classic Brew Orb", short: "Classic Brew Orb",
      photo: "images/steel ball-finium basket classic brew orb-.jpg",
      category: "mesh", price: 16.99, compareAt: null, art: "ball", badges: ["Best seller"], stock: 120, added: "2025-03-14",
      colors: [{ name: "Brushed Steel", hex: "#c5ccce", bg: "#e8eee7" }],
      description: "The everyday essential. A fine stainless mesh sphere with a hinged clasp that snaps shut, and a chain with a hook that hangs over the rim of any mug or teapot. Fill, drop, steep, lift. Perfect for a single, unhurried cup.",
      features: ["Fine woven stainless steel mesh", "Hinged clasp closes securely", "Chain with rim hook, so it never falls in", "BrewBuddy engraved band", "Dishwasher safe"],
      specs: { Material: "304 stainless steel", Diameter: "2.1 in", Chain: "6 in with hook", Brews: "1 cup (8–12 oz)", Care: "Dishwasher safe", Warranty: "1 year" }
    },
    {
      id: "drop-in-basket", name: "Drop-In Brewing Basket", short: "Drop-In Basket",
      photo: "images/trail-tumbler-Drop in basket.jpg",
      category: "mesh", price: 36.99, compareAt: null, art: "basket", badges: ["Best overall"], stock: 42, added: "2025-02-01",
      colors: [{ name: "Brushed Steel", hex: "#b9c2c4", bg: "#e7efe6" }],
      description: "Our best all-rounder sits deep in your mug or teapot so leaves have room to unfurl. Stay-cool handles rest on the rim, and the perforated base lets tea flow freely while keeping leaves in the basket.",
      features: ["Brushed stainless steel body", "Stay-cool silicone handles rest on the rim", "Perforated base for full flavour", "Roomy enough for leaves to fully expand", "Dishwasher safe"],
      specs: { Material: "18/8 stainless steel, food-grade silicone", Dimensions: "3.5 × 3.5 × 2.75 in", Fits: "Mugs & teapots 2.75–4 in wide", Brews: "Up to 16 oz", Care: "Dishwasher safe", Warranty: "2 years" }
    },
    {
      id: "steeping-tower", name: "Steeping Tower", short: "Steeping Tower",
      photo: "images/leaf silicone-steeping tower.jpg",
      category: "mesh", price: 29.99, compareAt: null, art: "tumbler", badges: ["New"], stock: 6, added: "2025-06-02",
      colors: [{ name: "Aged Iron", hex: "#4a3f38", bg: "#ece6da" }],
      description: "A tall mesh column for big brews. Fill it with a generous measure of leaves, screw on the lid and lower it into a teapot, pitcher or cold-brew jar by its chain. Its height lets water circulate through every leaf.",
      features: ["Tall cylinder for teapots, pitchers & cold brew", "Fine mesh on all sides", "Screw-on lid with lifting ring", "Long chain to lift it out", "Aged iron finish"],
      specs: { Material: "Stainless mesh, iron frame", Height: "6 in", Diameter: "2.4 in", Brews: "Up to 1.5 L", Care: "Hand wash, dry thoroughly", Warranty: "1 year" }
    },
    {
      id: "tetsubin-strainer", name: "Tetsubin-Style Tea Strainer", short: "Tetsubin Strainer",
      photo: "images/tetsubinkettle-tetsubin-style Tea strainer.jpg",
      category: "cast-iron", price: 54.0, compareAt: null, art: "kettle", badges: ["Heirloom"], stock: 9, added: "2024-11-05",
      colors: [{ name: "Iron Black", hex: "#2e3330", bg: "#ece6da" }],
      description: "Inspired by Japanese tetsubin, this strainer pairs a hobnail cast-iron body with a stainless mesh window. Its bar handles rest across your cup, and the matching saucer catches drips when you lift it out.",
      features: ["Traditional hobnail (arare) cast-iron body", "Stainless steel mesh basket inside", "Bar handles rest across cups & teapots", "Fitted lid keeps heat in", "Matching drip saucer included"],
      specs: { Material: "Cast iron, stainless steel mesh", Width: "4.8 in across handles", Includes: "Strainer, lid, drip saucer", Care: "Hand wash, dry immediately", Warranty: "2 years" }
    },
    {
      id: "fluted-cylinder-press", name: "Fluted Cast Iron Cylinder Press", short: "Fluted Cylinder Press",
      photo: "images/brass iron -fluted cast iron cylinder  press.jpg",
      category: "cast-iron", price: 68.0, compareAt: null, art: "tumbler", badges: [], stock: 27, added: "2025-05-11",
      colors: [{ name: "Aged Iron", hex: "#4a3f38", bg: "#ece6da" }],
      description: "Steep, then press. A fluted cast-iron cage holds a fine mesh core, and turning the ring handle drives a screw plate down to press every last drop of flavour from the leaves. Industrial good looks, built to last.",
      features: ["Fluted cast-iron cage with riveted detailing", "Fine stainless mesh core", "Screw press squeezes out full flavour", "Ring handle for lifting and turning", "BrewBuddy cast into the base"],
      specs: { Material: "Cast iron, stainless steel mesh", Height: "5.5 in (handle up)", Diameter: "3 in", Brews: "Up to 1 L", Care: "Hand wash, dry immediately", Warranty: "2 years" }
    },
    {
      id: "press-iron-infuser", name: "Press Iron Infuser", short: "Press Iron Infuser",
      photo: "images/steel strainer - press iron infuser.jpg",
      category: "cast-iron", price: 72.0, compareAt: null, art: "kettle", badges: ["Statement piece"], stock: 33, added: "2025-07-01",
      colors: [{ name: "Aged Iron", hex: "#4a3f38", bg: "#ece6da" }],
      description: "Our boldest brewer. A domed cast-iron press with a twisted T-handle: steep your leaves inside the mesh chamber, then turn the handle to press them for a rich, full-bodied cup. A centrepiece for any tea table.",
      features: ["Domed cast-iron body", "Twisted T-handle screw press", "Wide stainless mesh chamber", "Heavy base sits steady in a teapot or pitcher", "BrewBuddy cast into the base"],
      specs: { Material: "Cast iron, stainless steel mesh", Height: "6 in", Diameter: "3.5 in", Brews: "Up to 1.2 L", Care: "Hand wash, dry immediately", Warranty: "2 years" }
    },
    {
      id: "brass-teapot-infuser", name: "Brass Teapot Tea Infuser with Drip Tray", short: "Brass Teapot Infuser",
      photo: "images/gooseneck-kettle-Brass Teapot  Tea Infuser With Drip Tray.jpg",
      category: "heirloom", price: 24.99, compareAt: 29.99, art: "teapot", badges: ["Gift pick"], stock: 64, added: "2025-04-20",
      colors: [{ name: "Antique Brass", hex: "#b08d4a", bg: "#f2ead9" }],
      description: "A tiny teapot for your teacup. The perforated brass body opens at the lid for loose leaves, the chain and hook keep it within reach, and the matching drip tray catches drips. The gift tea lovers keep forever.",
      features: ["Charming miniature teapot design", "Perforated body for even steeping", "Chain with rim hook", "Matching brass drip tray included", "Develops a lovely patina over time"],
      specs: { Material: "Food-safe brass", Size: "2.2 in tall", Includes: "Infuser, chain, drip tray", Brews: "1 cup", Care: "Hand wash, dry well", Warranty: "1 year" }
    },
    {
      id: "clear-view-kettle", name: "Clear View Electric Kettle", short: "Clear View Kettle",
      photo: "images/hiware teapot- clear view electric kettle.jpg",
      category: "kettles", price: 59.99, compareAt: 69.99, art: "teapot", badges: ["Fan favourite"], stock: 18, added: "2025-01-10",
      colors: [{ name: "Sage Green", hex: "#8fae8b", bg: "#e8efe4" }],
      description: "Watch your water come to the boil. A clear borosilicate glass body with easy-read fill marks, a sage green BrewBuddy base and a comfortable cool-touch handle. Brew straight in it, or pour over your favourite infuser.",
      features: ["Borosilicate glass body", "1.7 L capacity with clear fill marks", "Cool-touch handle", "Auto shut-off & boil-dry protection", "Sage green stainless base"],
      specs: { Material: "Borosilicate glass, stainless steel", Capacity: "1.7 L", Power: "1500 W, 120 V", Base: "360° cordless swivel", Care: "Wipe clean, descale monthly", Warranty: "2 years" }
    }
  ];

  // Old product ids (from earlier versions of the site) still resolve, so saved carts,
  // past orders, reviews and old links keep working.
  const LEGACY = {
    "finum-basket": "classic-brew-orb",
    "steel-ball": "press-iron-infuser",
    "trail-tumbler": "drop-in-basket",
    "leaf-silicone": "steeping-tower",
    "hiware-teapot": "clear-view-kettle",
    "tetsubin-kettle": "tetsubin-strainer",
    "gooseneck-kettle": "brass-teapot-infuser",
    "bamboo-set": "fluted-cylinder-press"
  };
  BB.getProduct = (id) => BB.products.find((p) => p.id === id) || BB.products.find((p) => p.id === LEGACY[id]);
  BB.categoryName = (id) => (BB.categories.find((c) => c.id === id) || {}).name || id;

  /* ---------------- Artwork ---------------- */
  let uid = 0;
  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) + amt, g = ((n >> 8) & 255) + amt, b = (n & 255) + amt;
    r = Math.max(0, Math.min(255, r)); g = Math.max(0, Math.min(255, g)); b = Math.max(0, Math.min(255, b));
    return "#" + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
  }

  const shapes = {
    basket(c, id) {
      return `
      <defs><pattern id="m${id}" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="${shade(c, 10)}"/><path d="M0 0L6 6M6 0L0 6" stroke="${shade(c, -45)}" stroke-width=".7" opacity=".55"/></pattern>
      <linearGradient id="s${id}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".25"/><stop offset=".45" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient></defs>
      <path d="M128 168 L140 296 Q200 322 260 296 L272 168 Z" fill="url(#m${id})"/>
      <path d="M128 168 L140 296 Q200 322 260 296 L272 168 Z" fill="url(#s${id})"/>
      <ellipse cx="200" cy="168" rx="104" ry="20" fill="${shade(c, -30)}"/>
      <ellipse cx="200" cy="164" rx="104" ry="20" fill="${c}"/>
      <ellipse cx="200" cy="166" rx="72" ry="12" fill="${shade(c, -60)}" opacity=".55"/>
      <rect x="70" y="158" width="40" height="12" rx="6" fill="${c}"/><rect x="290" y="158" width="40" height="12" rx="6" fill="${c}"/>
      <path d="M150 120q10-26 0-44M196 118q12-30 0-52M240 122q10-24 0-42" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7" class="steamline"/>`;
    },
    teapot(c, id) {
      return `
      <defs><radialGradient id="g${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".5" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity=".45"/></radialGradient>
      <clipPath id="c${id}"><circle cx="196" cy="232" r="92"/></clipPath></defs>
      <path d="M282 220 C330 200 330 280 280 270" stroke="#fff" stroke-width="14" fill="none" opacity=".8"/>
      <path d="M112 236 C80 230 70 190 62 172 L74 168 C86 196 98 214 118 214Z" fill="#fff" opacity=".65"/>
      <circle cx="196" cy="232" r="92" fill="#fff" opacity=".35"/>
      <g clip-path="url(#c${id})"><rect x="90" y="236" width="220" height="100" fill="${c}" opacity=".85"/>
        <path d="M100 238 Q150 228 196 238 T300 236" fill="${shade(c, 30)}" opacity=".7"/>
        <circle cx="160" cy="270" r="5" fill="${shade(c, -50)}"/><circle cx="215" cy="290" r="4" fill="${shade(c, -50)}"/><circle cx="240" cy="262" r="3" fill="${shade(c, -40)}"/></g>
      <rect x="176" y="150" width="40" height="140" rx="8" fill="#cfd5d6" opacity=".55"/>
      <circle cx="196" cy="232" r="92" fill="url(#g${id})" stroke="#fff" stroke-width="3" opacity=".9"/>
      <ellipse cx="196" cy="142" rx="54" ry="12" fill="#fff" opacity=".85"/>
      <circle cx="196" cy="124" r="10" fill="#fff"/><rect x="190" y="126" width="12" height="16" fill="#fff"/>`;
    },
    ball(c, id) {
      return `
      <defs><radialGradient id="g${id}" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="${shade(c, 50)}"/><stop offset=".7" stop-color="${c}"/><stop offset="1" stop-color="${shade(c, -55)}"/></radialGradient>
      <pattern id="h${id}" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="2.2" fill="${shade(c, -70)}" opacity=".55"/></pattern></defs>
      <path d="M200 60 C 230 90, 170 110, 200 150" stroke="${shade(c, -20)}" stroke-width="4" fill="none" stroke-dasharray="7 4" stroke-linecap="round"/>
      <circle cx="200" cy="56" r="8" fill="none" stroke="${shade(c, -20)}" stroke-width="4"/>
      <circle cx="200" cy="236" r="86" fill="url(#g${id})"/>
      <circle cx="200" cy="236" r="86" fill="url(#h${id})"/>
      <path d="M114 236 Q200 256 286 236" stroke="${shade(c, -60)}" stroke-width="4" fill="none"/>
      <ellipse cx="168" cy="196" rx="26" ry="14" fill="#fff" opacity=".45" transform="rotate(-30 168 196)"/>
      <rect x="190" y="142" width="20" height="14" rx="4" fill="${shade(c, -25)}"/>`;
    },
    tumbler(c, id) {
      return `
      <defs><linearGradient id="g${id}" x1="0" x2="1"><stop offset="0" stop-color="${shade(c, -35)}"/><stop offset=".35" stop-color="${shade(c, 25)}"/><stop offset="1" stop-color="${shade(c, -40)}"/></linearGradient></defs>
      <rect x="150" y="96" width="100" height="32" rx="10" fill="#2b2f2d"/>
      <rect x="160" y="86" width="56" height="14" rx="6" fill="#3a3f3c"/>
      <path d="M146 128 H254 L246 318 Q200 330 154 318Z" fill="url(#g${id})"/>
      <rect x="146" y="200" width="108" height="26" fill="#000" opacity=".08"/>
      <text x="200" y="272" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="20" fill="#fff" opacity=".85">brewbuddy</text>
      <rect x="162" y="140" width="10" height="160" rx="5" fill="#fff" opacity=".25"/>`;
    },
    leaf(c, id) {
      const leaf = (x, y, r, col) => `<g transform="translate(${x} ${y}) rotate(${r})">
        <path d="M0 -70 C 42 -40, 42 30, 0 60 C -42 30, -42 -40, 0 -70Z" fill="${col}"/>
        <path d="M0 -60 V 56" stroke="${shade(col, -40)}" stroke-width="3"/>
        <path d="M0 -20 L 20 -36 M0 0 L 24 -14 M0 20 L 22 8 M0 -20 L -20 -36 M0 0 L -24 -14 M0 20 L -22 8" stroke="${shade(col, -30)}" stroke-width="2"/>
        <path d="M0 60 Q 4 96 -14 112" stroke="${shade(col, -20)}" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
      return leaf(140, 210, -28, shade(c, 25)) + leaf(262, 204, 26, shade(c, -15)) + leaf(200, 180, 0, c);
    },
    kettle(c, id) {
      let dots = "";
      for (let row = 0; row < 5; row++) for (let i = 0; i < 11; i++) {
        const x = 118 + i * 16 + (row % 2) * 8, y = 214 + row * 16;
        if (Math.hypot((x - 200) / 92, (y - 250) / 66) < 0.92) dots += `<circle cx="${x}" cy="${y}" r="4.2" fill="${shade(c, 26)}"/>`;
      }
      return `
      <path d="M128 196 C 120 110, 280 110, 272 196" stroke="${shade(c, -10)}" stroke-width="10" fill="none"/>
      <path d="M290 238 C 318 230, 334 210, 340 190 L 348 194 C 344 230, 320 256, 292 268Z" fill="${shade(c, -10)}"/>
      <ellipse cx="200" cy="250" rx="96" ry="72" fill="${c}"/>${dots}
      <ellipse cx="200" cy="190" rx="54" ry="12" fill="${shade(c, -20)}"/>
      <circle cx="200" cy="176" r="9" fill="${shade(c, 15)}"/>
      <ellipse cx="160" cy="224" rx="24" ry="12" fill="#fff" opacity=".12" transform="rotate(-25 160 224)"/>`;
    },
    gooseneck(c, id) {
      return `
      <defs><linearGradient id="g${id}" x1="0" x2="1"><stop offset="0" stop-color="${shade(c, -30)}"/><stop offset=".4" stop-color="${shade(c, 20)}"/><stop offset="1" stop-color="${shade(c, -35)}"/></linearGradient></defs>
      <path d="M150 300 C 120 300, 80 260, 82 220 C 84 180, 66 140, 46 128" stroke="${shade(c, -15)}" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M140 160 H260 L280 310 H120Z" fill="url(#g${id})"/>
      <path d="M262 176 C 320 180, 320 290, 270 296" stroke="#2a2a2a" stroke-width="14" fill="none" stroke-linecap="round"/>
      <ellipse cx="200" cy="160" rx="60" ry="10" fill="${shade(c, -25)}"/>
      <circle cx="200" cy="146" r="16" fill="#f5f5f2" stroke="#2a2a2a" stroke-width="3"/>
      <path d="M200 146 L 208 138" stroke="#b3412f" stroke-width="2.5"/>
      <rect x="120" y="306" width="160" height="8" rx="4" fill="#2a2a2a"/>`;
    },
    tray(c, id) {
      let slats = "";
      for (let i = 0; i < 9; i++) slats += `<rect x="${92 + i * 24}" y="208" width="16" height="96" rx="3" fill="${shade(c, i % 2 ? -12 : 6)}"/>`;
      return `
      <rect x="76" y="196" width="248" height="120" rx="14" fill="${shade(c, -35)}"/>
      ${slats}
      <g transform="rotate(-18 220 170)"><rect x="150" y="160" width="150" height="16" rx="8" fill="${shade(c, 10)}"/>
      <path d="M140 150 Q 100 168 140 186 L 168 186 L 168 150Z" fill="${shade(c, 0)}"/>
      <path d="M142 162 Q 120 168 142 176" fill="#4a6b3a" opacity=".85"/></g>
      <circle cx="292" cy="252" r="18" fill="#f5efe2"/><circle cx="292" cy="252" r="12" fill="#c08a3e" opacity=".75"/>`;
    }
  };

  /**
   * Render product artwork as an SVG string.
   * @param {object} p product
   * @param {number} ci color index
   * @param {number} angle 0..3 — alternate compositions used as "gallery" shots
   * @param {{drawing?: boolean}} opts  drawing: always return the illustration
   *
   * With a photo: views 0–2 are the photo (full, close-up, detail) and view 3 is the
   * drawing in the selected colour, so picking a colour still shows something.
   */
  BB.art = function (p, ci = 0, angle = 0, opts = {}) {
    const col = p.colors[ci] || p.colors[0];
    if (p.photo && !opts.drawing && (angle % 4 !== 3 || p.colors.length === 1)) {
      const v = angle % 3;
      const alt = (p.short + (v ? (v === 1 ? " close-up" : " detail") : "")).replace(/"/g, "&quot;");
      // encodeURI: the photo file names contain spaces
      return `<img class="art v${v}" src="${encodeURI(p.photo)}" alt="${alt}" width="800" height="800" loading="lazy" decoding="async">`;
    }
    const id = "a" + ++uid;
    const draw = shapes[p.art] || shapes.ball;
    const bgs = [col.bg, shade(col.bg, -10), "#f8f4ec", shade(col.bg, 6)];
    const bg = bgs[angle % 4];
    const transform = ["", "translate(200 210) scale(1.35) translate(-200 -210)", "translate(-30 10) rotate(-8 200 220)", "translate(200 220) scale(.82) translate(-200 -220)"][angle % 4];
    const leaves = `<g opacity=".5"><path d="M320 70 c 18 -6 30 4 28 20 c -18 4 -30 -4 -28 -20z" fill="#7fa05f"/><path d="M58 330 c 14 -14 32 -10 36 6 c -14 12 -32 10 -36 -6z" fill="#7fa05f"/><circle cx="74" cy="92" r="4" fill="#a57d4f"/><circle cx="330" cy="320" r="3" fill="#a57d4f"/></g>`;
    return `<svg class="art" viewBox="0 0 400 400" role="img" aria-label="${p.short} in ${col.name}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="bg${id}" cx=".5" cy=".4" r=".75"><stop offset="0" stop-color="${shade(bg, 14)}"/><stop offset="1" stop-color="${shade(bg, -8)}"/></radialGradient></defs>
      <rect width="400" height="400" fill="url(#bg${id})"/>${angle === 2 ? "" : leaves}
      <ellipse cx="200" cy="330" rx="${angle === 1 ? 150 : 120}" ry="16" fill="#1d2420" opacity=".12"/>
      <g transform="${transform}">${draw(col.hex, id)}</g>
    </svg>`;
  };
})();
