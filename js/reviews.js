/* Reusable reviews widget: summary + histogram filter, sorting, helpful votes, write-a-review modal.
   All user text is escaped before rendering (prevents stored XSS). */
(function () {
  const BB = window.BB;
  const palette = ["#2f6b4f", "#c19a6b", "#7a5c99", "#b3412f", "#3f6b8a", "#8a7a2f"];
  const avatarColor = (name) => palette[[...name].reduce((s, c) => s + c.charCodeAt(0), 0) % palette.length];

  function starPicker(name) {
    let h = "";
    for (let i = 5; i >= 1; i--) {
      h += `<input type="radio" id="${name}${i}" name="${name}" value="${i}"><label for="${name}${i}" title="${i} star${i > 1 ? "s" : ""}"><span class="sr-only">${i} star${i > 1 ? "s" : ""}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg></label>`;
    }
    return `<div class="star-input" role="radiogroup" aria-label="Your rating">${h}</div>`;
  }

  /**
   * @param {HTMLElement} root
   * @param {{productId?: string, showProduct?: boolean, pageSize?: number}} opts
   */
  BB.mountReviews = function (root, opts = {}) {
    const st = { star: 0, sort: "recent", shown: opts.pageSize || 6 };
    const lockedProduct = opts.productId || null;

    root.innerHTML = `
      <div class="reviews-wrap">
        <aside class="rating-summary" data-summary></aside>
        <div>
          <div class="reviews-toolbar">
            <strong data-count></strong>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
              <label class="sr-only" for="rvSort">Sort reviews</label>
              <select class="select" id="rvSort" data-sort>
                <option value="recent">Most recent</option>
                <option value="helpful">Most helpful</option>
                <option value="high">Highest rated</option>
                <option value="low">Lowest rated</option>
              </select>
            </div>
          </div>
          <div class="review-list" data-list></div>
          <div style="text-align:center;margin-top:18px"><button class="btn btn-ghost" data-more hidden>Show more reviews</button></div>
        </div>
      </div>
      <div class="modal" data-modal role="dialog" aria-modal="true" aria-labelledby="rvTitle" aria-hidden="true">
        <div class="modal-card">
          <div class="modal-head"><div><h2 id="rvTitle" style="margin:0">Write a review</h2><p class="muted small" data-for></p></div>
            <button class="icon-btn" data-close aria-label="Close">${BB.icon("close")}</button></div>
          <form data-form novalidate>
            ${lockedProduct ? "" : `<div class="field"><label for="rvProduct">Product</label><select id="rvProduct" name="product" required><option value="">Choose a product…</option>${BB.products.map((p) => `<option value="${p.id}">${BB.esc(p.short)}</option>`).join("")}</select><div class="err"></div></div>`}
            <div class="field" data-starfield><label>Overall rating</label>${starPicker("rvStar")}<div class="err"></div></div>
            <div class="field"><label for="rvHead">Headline</label><input id="rvHead" name="title" maxlength="80" placeholder="Sum it up in a few words" required><div class="err"></div></div>
            <div class="field"><label for="rvBody">Your review</label><textarea id="rvBody" name="body" maxlength="1200" placeholder="What did you brew? How did it perform?" required></textarea><span class="hint" data-chars>0 / 1200</span><div class="err"></div></div>
            <div class="field"><label for="rvName">Display name</label><input id="rvName" name="name" maxlength="40" autocomplete="nickname" placeholder="e.g. Amara O." required><div class="err"></div></div>
            <input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
            <button class="btn btn-primary btn-block" type="submit">Submit review</button>
            <p class="small muted" style="margin:10px 0 0">Reviews from customers who ordered the product are marked “Verified purchase”.</p>
          </form>
        </div>
      </div>`;

    const q = (s) => root.querySelector(s);
    const modal = q("[data-modal]");

    function list() {
      let l = lockedProduct ? BB.reviews.forProduct(lockedProduct) : BB.reviews.all();
      if (st.star) l = l.filter((r) => r.rating === st.star);
      const sorters = {
        recent: (a, b) => b.date - a.date,
        helpful: (a, b) => b.helpful + (votes[b.id] ? 1 : 0) - (a.helpful + (votes[a.id] ? 1 : 0)),
        high: (a, b) => b.rating - a.rating || b.date - a.date,
        low: (a, b) => a.rating - b.rating || b.date - a.date
      };
      return l.sort(sorters[st.sort]);
    }
    let votes = BB.reviews.voted();

    function summary() {
      const s = BB.reviews.stats(lockedProduct);
      const max = Math.max(1, ...s.dist);
      q("[data-summary]").innerHTML = `
        <div class="big-rating">${s.avg.toFixed(1)}</div>
        <div style="margin:6px 0">${BB.stars(s.avg, 20)}</div>
        <div class="muted small">Based on ${s.count} review${s.count === 1 ? "" : "s"}</div>
        <div class="bars">${[5, 4, 3, 2, 1].map((n) => `
          <button type="button" class="bar-row" data-star="${n}" aria-pressed="${st.star === n}" aria-label="Show ${n}-star reviews (${s.dist[n - 1]})">
            <span>${n} ★</span><span class="bar"><span style="width:${(s.dist[n - 1] / max) * 100}%"></span></span><span>${s.dist[n - 1]}</span>
          </button>`).join("")}</div>
        ${st.star ? `<button class="link-btn" data-star="0" style="margin-bottom:12px">Show all ratings</button>` : ""}
        <button class="btn btn-primary btn-block" data-write>${BB.icon("star")} Write a review</button>
        <p class="small muted" style="margin:12px 0 0">${Math.round(((s.dist[3] + s.dist[4]) / Math.max(1, s.count)) * 100)}% of reviewers would recommend this to a friend.</p>`;
    }

    function card(r) {
      const p = BB.getProduct(r.productId);
      const initials = r.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
      const voted = !!votes[r.id];
      return `<article class="review">
        <div class="review-head">
          <span class="avatar" style="background:${avatarColor(r.name)}">${BB.esc(initials)}</span>
          <div><strong>${BB.esc(r.name)}</strong><br><span class="small muted">${BB.fmtDate(r.date)}</span></div>
          ${r.verified ? `<span class="verified" style="margin-left:auto">${BB.icon("check", "icon")}Verified purchase</span>` : ""}
        </div>
        ${BB.stars(r.rating)}
        <h4>${BB.esc(r.title)}</h4>
        <p>${BB.esc(r.body)}</p>
        <div class="review-foot">
          ${opts.showProduct && p ? `<a class="review-product" href="product.html?id=${p.id}">${BB.esc(p.short)} →</a>` : ""}
          <button type="button" class="helpful" data-helpful="${BB.esc(r.id)}" aria-pressed="${voted}">👍 Helpful (${r.helpful + (voted ? 1 : 0)})</button>
        </div>
      </article>`;
    }

    function draw() {
      summary();
      const l = list();
      q("[data-count]").textContent = `${l.length} review${l.length === 1 ? "" : "s"}${st.star ? ` · ${st.star}★` : ""}`;
      q("[data-list]").innerHTML = l.length ? l.slice(0, st.shown).map(card).join("") : `<div class="empty-state"><p>No reviews yet. Be the first to share your brew!</p></div>`;
      q("[data-more]").hidden = l.length <= st.shown;
    }

    root.addEventListener("click", (e) => {
      const s = e.target.closest("[data-star]");
      if (s) { const n = +s.dataset.star; st.star = st.star === n ? 0 : n; st.shown = opts.pageSize || 6; draw(); return; }
      const h = e.target.closest("[data-helpful]");
      if (h) { BB.reviews.toggleHelpful(h.dataset.helpful); votes = BB.reviews.voted(); draw(); return; }
      if (e.target.closest("[data-more]")) { st.shown += 6; draw(); return; }
      if (e.target.closest("[data-write]")) open();
      if (e.target.closest("[data-close]") || e.target === modal) close();
    });
    q("[data-sort]").addEventListener("change", (e) => { st.sort = e.target.value; draw(); });

    /* ---------- modal + form ---------- */
    let prevFocus;
    function open() {
      prevFocus = document.activeElement;
      const p = lockedProduct && BB.getProduct(lockedProduct);
      q("[data-for]").textContent = p ? p.name : "Tell other tea lovers what you think.";
      modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      setTimeout(() => modal.querySelector("input:not(.hp), select").focus(), 50);
    }
    function close() {
      modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (prevFocus) prevFocus.focus();
    }
    BB.openReviewForm = open;
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("open")) close(); });

    const form = q("[data-form]");
    const body = form.querySelector("#rvBody");
    body.addEventListener("input", () => { q("[data-chars]").textContent = `${body.value.length} / 1200`; });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      if (fd.get("website")) return; // honeypot: bots fill hidden fields
      let ok = true;
      const need = (el, cond, msg) => { BB.setFieldError(el, cond ? "" : msg); if (!cond) ok = false; };
      const pSel = form.querySelector("#rvProduct");
      if (pSel) need(pSel, !!pSel.value, "Please choose a product.");
      const rating = +fd.get("rvStar");
      const sf = q("[data-starfield]");
      sf.classList.toggle("invalid", !rating);
      sf.querySelector(".err").textContent = rating ? "" : "Please choose a star rating.";
      if (!rating) ok = false;
      need(form.querySelector("#rvHead"), fd.get("title").trim().length >= 3, "Add a short headline (3+ characters).");
      need(body, fd.get("body").trim().length >= 15, "Tell us a little more (15+ characters).");
      need(form.querySelector("#rvName"), fd.get("name").trim().length >= 2, "Please add a display name.");
      if (!ok) { const bad = form.querySelector(".invalid input, .invalid select, .invalid textarea"); if (bad) bad.focus(); return; }

      BB.reviews.add({ productId: lockedProduct || pSel.value, rating, title: fd.get("title"), body: fd.get("body"), name: fd.get("name") });
      form.reset();
      q("[data-chars]").textContent = "0 / 1200";
      BB.$$(".field", form).forEach((f) => f.classList.remove("valid", "invalid"));
      close();
      st.sort = "recent"; st.star = 0; q("[data-sort]").value = "recent";
      draw();
      BB.toast("Thanks! Your review is live.");
      if (opts.onChange) opts.onChange();
    });

    draw();
  };
})();
