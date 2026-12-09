/* Catalog page: search, filter, sort — state mirrored in the URL so results are shareable */
BB.page = function () {
  const $ = BB.$;
  const maxPrice = Math.ceil(Math.max(...BB.products.map((p) => p.price)));
  const st = {
    cat: BB.qs("cat") || "all",
    q: BB.qs("q") || "",
    sort: BB.qs("sort") || "featured",
    max: +BB.qs("max") || maxPrice,
    rating: +BB.qs("rating") || 0,
    sale: BB.qs("sale") === "1",
    stock: BB.qs("stock") === "1"
  };

  $("#priceRange").max = maxPrice;
  $("#q").value = st.q;
  $("#sort").value = st.sort;
  $("#priceRange").value = st.max;
  $("#onSale").checked = st.sale;
  $("#inStock").checked = st.stock;
  const rr = document.querySelector(`input[name=rating][value="${st.rating}"]`);
  if (rr) rr.checked = true;

  const cats = [{ id: "all", name: "All" }].concat(BB.categories);
  $("#catChips").innerHTML = cats.map((c) => `<button type="button" class="chip" data-cat="${c.id}">${c.name}</button>`).join("");

  function syncUrl() {
    const p = new URLSearchParams();
    if (st.cat !== "all") p.set("cat", st.cat);
    if (st.q) p.set("q", st.q);
    if (st.sort !== "featured") p.set("sort", st.sort);
    if (st.max < maxPrice) p.set("max", st.max);
    if (st.rating) p.set("rating", st.rating);
    if (st.sale) p.set("sale", "1");
    if (st.stock) p.set("stock", "1");
    const s = p.toString();
    history.replaceState(null, "", location.pathname + (s ? "?" + s : ""));
  }

  function render() {
    BB.$$(".chip", $("#catChips")).forEach((b) => b.setAttribute("aria-pressed", b.dataset.cat === st.cat));
    $("#priceOut").textContent = "up to " + BB.money(st.max);
    const catName = st.cat === "all" ? "Shop all" : BB.categoryName(st.cat);
    $("#shopTitle").textContent = catName;
    $("#crumbCat").textContent = catName;
    document.title = catName + " — BrewBuddy";

    let list = st.q ? BB.searchProducts(st.q) : BB.products.slice();
    list = list.filter((p) =>
      (st.cat === "all" || p.category === st.cat) &&
      p.price <= st.max &&
      BB.reviews.stats(p.id).avg >= st.rating &&
      (!st.sale || p.compareAt) &&
      (!st.stock || p.stock >= 10));

    const by = {
      rating: (a, b) => BB.reviews.stats(b.id).avg - BB.reviews.stats(a.id).avg,
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      new: (a, b) => new Date(b.added) - new Date(a.added)
    }[st.sort];
    if (by) list.sort(by);

    $("#count").textContent = `${list.length} product${list.length === 1 ? "" : "s"}`;
    $("#grid").innerHTML = list.length
      ? list.map(BB.productCard).join("")
      : `<div class="empty-state" style="grid-column:1/-1">${BB.emptyCup}<p><strong>No products match those filters.</strong></p><button class="btn btn-primary" id="resetEmpty">Reset filters</button></div>`;
    const re = $("#resetEmpty");
    if (re) re.addEventListener("click", reset);
    BB.reveal($("#grid"));
    syncUrl();
  }

  function reset() {
    Object.assign(st, { cat: "all", q: "", max: maxPrice, rating: 0, sale: false, stock: false });
    $("#q").value = ""; $("#priceRange").value = maxPrice; $("#onSale").checked = false; $("#inStock").checked = false;
    document.querySelector("input[name=rating][value='0']").checked = true;
    render();
  }

  $("#catChips").addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (b) { st.cat = b.dataset.cat; render(); } });
  let t;
  $("#q").addEventListener("input", (e) => { clearTimeout(t); t = setTimeout(() => { st.q = e.target.value.trim(); render(); }, 160); });
  $("#sort").addEventListener("change", (e) => { st.sort = e.target.value; render(); });
  $("#priceRange").addEventListener("input", (e) => { st.max = +e.target.value; render(); });
  BB.$$("input[name=rating]").forEach((r) => r.addEventListener("change", () => { st.rating = +r.value; render(); }));
  $("#onSale").addEventListener("change", (e) => { st.sale = e.target.checked; render(); });
  $("#inStock").addEventListener("change", (e) => { st.stock = e.target.checked; render(); });
  $("#clearFilters").addEventListener("click", reset);
  $("#openFilters").addEventListener("click", () => BB.openPanel($("#filters")));
  $("#applyFilters").addEventListener("click", BB.closePanel);

  render();
};
