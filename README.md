# BrewBuddy — demo tea store

A static online store for BrewBuddy tea infusers: catalog, product pages, cart, a simulated secure checkout, reviews, order tracking, wishlist, a Brew Timer, and mobile-friendly layouts.

It's plain HTML, CSS and JavaScript, with no build step and nothing to install. Open `index.html` in a browser to run it.

> **Demo mode is on.** No real payments are taken and no orders ship. Everything a visitor does (cart, orders, reviews, saved items) is stored only in their own browser. To switch the demo notices off, set `BB.DEMO = false` in `js/store.js`, but only once real payments are connected.

---

## 1. Test before going live

Work through this list in **Chrome on a computer** and again **on your phone**. Note anything that looks wrong or doesn't work.

**Browsing**
- [ ] Home page: photos load, hero, categories, best sellers, Brew Timer button
- [ ] Shop: search box, category buttons, price slider, rating and sale filters, sorting
- [ ] Product page: 3 photo views, hover/tap zoom, swipe on phone, Features / Specifications / Shipping sections
- [ ] Quick View: opens from a product card, adds to cart, closes with Esc or by clicking outside
- [ ] Gallery page and the search icon in the header

**Buying**
- [ ] Add to cart from a card, from Quick View and from the product page; the cart count goes up
- [ ] Cart drawer and cart page: change quantity, remove, free-shipping bar (fills at 2 items)
- [ ] Promo code `BREW10`; a wrong code shows an error
- [ ] Brew Set: kettle + any infuser shows a 10% saving
- [ ] Checkout with `4242 4242 4242 4242`, any future expiry date, any 3-digit security code
- [ ] Checkout with `4000 0000 0000 0002` shows "declined"
- [ ] Wrong email, short ZIP or expired card show clear error messages
- [ ] Gift wrap adds $4.99; the gift message shows on the Review step
- [ ] Confirmation page, then **Track your order** shows the timeline

**Everything else**
- [ ] Write a review; it appears at the top. Click the star bars to filter
- [ ] ♡ save items; the Saved items page; "Add all to cart"
- [ ] Brew Timer: pick a tea, start, pause, +30 s; it chimes at the end
- [ ] Track page: "See a demo shipment"
- [ ] Contact form validation
- [ ] On the phone: menu button, filters panel, sticky "Add to cart" bar on product pages

---

## 2. Put it online (free)

Any static host works. Two easy options:

### Netlify Drop (fastest, no account needed to try)
1. Go to **app.netlify.com/drop**
2. Drag the whole `Brewbuddy-main` folder (the one containing `index.html`) onto the page
3. You get a live HTTPS link in under a minute. Create a free account to keep it.

### GitHub Pages
1. Create a GitHub repository and upload all the files (keep the folder structure: `images/`, `js/`, etc.)
2. Repository **Settings → Pages → Branch: main / root → Save**
3. Your site appears at `https://<your-username>.github.io/<repo-name>/` after a minute or two

Both serve `404.html` automatically for broken links.

### Connect your domain (silaseromosele.com)
The site is set up for **`https://www.silaseromosele.com`** (sitemap, link previews, canonical links). The bare `silaseromosele.com` should forward to the www address.
1. In Netlify: **Domain management → Add a domain** and enter `www.silaseromosele.com`. Netlify also adds `silaseromosele.com` and forwards it to www automatically.
2. Netlify shows the DNS records to add at the company you bought the domain from (your registrar), usually:
   - a **CNAME** record: name `www` → your Netlify address (e.g. `your-site.netlify.app`)
   - an **A** record (or ALIAS) for the bare domain `@`: the IP Netlify gives you
3. Wait for DNS to update (minutes to a few hours). Netlify then issues a free HTTPS certificate automatically.
4. **Careful with email:** only add or change the records Netlify asks for. **Don't touch the MX or TXT records** your email provider uses, or email to `hello@silaseromosele.com` will stop arriving.
5. Once live, submit `https://www.silaseromosele.com/sitemap.xml` in [Google Search Console](https://search.google.com/search-console) so Google indexes your pages.

### Contact email
The site shows `hello@silaseromosele.com` (Contact page, footer, 404 page). To change it, edit `mailbox` in `BB.SITE` in `js/store.js`.

---

## Project layout

| Path | What it is |
|---|---|
| `index.html` | Home |
| `shop.html`, `product.html` | Catalog and product details |
| `cart.html`, `checkout.html` | Cart and 4-step checkout |
| `track.html` | Order tracking |
| `review.html`, `wishlist.html`, `brew.html` | Reviews, saved items, Brew Timer |
| `about.html`, `contacts.html`, `infusergallery.html` | Content pages |
| `404.html` | Page not found |
| `service.html`, `startpage.html` | Redirects from the old site's URLs |
| `drawings.html` | Internal preview of the fallback product drawings (safe to delete) |
| `styles.css` | All styling |
| `js/data.js` | **Products**: names, prices, descriptions, photos |
| `js/store.js` | Cart, pricing rules (shipping, tax, promo codes, gift wrap, bundle), reviews, orders, demo mode |
| `js/layout.js` | Header, footer, cart drawer, Quick View, product cards |
| `js/*.js` | One script per page |
| `images/` | Product photos |

**Common edits**
- Change a price or description: `js/data.js`
- Change shipping, tax, promo codes, gift-wrap price or bundle discount: `BB.rules` in `js/store.js`
- Add a product: copy one product block in `js/data.js`, give it a new `id`, and point `photo` at its image in `images/`
