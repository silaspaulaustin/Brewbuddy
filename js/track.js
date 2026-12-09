/* Order tracking — looks up an order by number + email and renders a live timeline */
BB.page = function () {
  const $ = BB.$;
  const idIn = $("#orderId"), emIn = $("#orderEmail");
  let timer = null;

  function render(o) {
    clearInterval(timer);
    const draw = () => {
      const p = BB.orders.progress(o);
      const delivered = p.idx === BB.STAGES.length - 1;
      const t = (ms) => new Date(ms).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
      $("#result").innerHTML = `
        <div class="panel" style="margin-top:24px">
          <div class="track-hero">
            <div>
              <span class="eyebrow">Order ${BB.esc(o.id)}${o.demo ? " · demo" : ""}</span>
              <h2 style="margin:0">${delivered ? "Delivered — enjoy!" : p.stage.label}</h2>
              <p class="muted" style="margin:4px 0 0">${delivered ? "Delivered" : "Estimated delivery"}: <strong>${BB.fmtDate(p.eta, { weekday: "long", month: "long", day: "numeric" })}</strong></p>
            </div>
            <span class="status-pill">${Math.round(p.pct * 100)}% complete</span>
          </div>

          <div class="route" aria-hidden="true">
            <div class="road"></div>
            <div class="road-done" style="width:${p.pct * 100}%"></div>
            <span class="pin" style="left:0"></span><span class="pin" style="left:100%"></span>
            <div class="truck" style="left:${Math.max(4, Math.min(96, p.pct * 100))}%">${BB.icon(delivered ? "home" : "truck")}</div>
          </div>
          <div class="route-labels"><span>BrewBuddy Studio, Portland OR</span><span>${BB.esc(o.customer.city || "")}${o.customer.state ? ", " + BB.esc(o.customer.state) : ""}</span></div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:28px;margin-top:20px">
            <ol class="timeline">
              ${BB.STAGES.map((s, i) => `<li class="${i < p.idx || delivered ? "done" : i === p.idx ? "current" : ""}">
                <span class="node">${BB.icon(i <= p.idx ? (i < p.idx || delivered ? "check" : s.icon) : s.icon)}</span>
                <strong>${s.label}</strong>
                <span>${i <= p.idx ? t(p.stamps[i]) + " · " + s.note : "Pending"}</span>
              </li>`).join("")}
            </ol>
            <div>
              <h3>Items</h3>
              ${o.items.map((i) => BB.lineItem(i, { readonly: true })).join("")}
              <div class="sum-row total"><span>Total</span><span>${BB.money(o.totals.total)}</span></div>
              <p class="small muted">${o.shipping === "express" ? "Express" : "Standard"} shipping · Paid with ${BB.esc(o.payment.brand)} •••• ${BB.esc(o.payment.last4)}</p>
              ${delivered ? `<a class="btn btn-tan btn-block" href="product.html?id=${o.items[0].id}#reviews">${BB.icon("star")} Review your purchase</a>` : `<a class="btn btn-ghost btn-block" href="contacts.html">Need help with this order?</a>`}
            </div>
          </div>
        </div>`;
      if (delivered) clearInterval(timer);
    };
    draw();
    timer = setInterval(draw, 15000); // keep the timeline live while the page is open
    $("#result").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function lookup(id, email) {
    let ok = true;
    if (!/^BB-[A-Z0-9]{6}$/i.test(id.trim())) { BB.setFieldError(idIn, "Order numbers look like BB-7KQ2M9."); ok = false; } else BB.setFieldError(idIn, "");
    if (id.trim().toUpperCase() !== "BB-DEMO42" && !BB.isEmail(email)) { BB.setFieldError(emIn, "Enter the email used at checkout."); ok = false; } else BB.setFieldError(emIn, "");
    if (!ok) return;
    const o = BB.orders.find(id, email);
    if (!o) {
      clearInterval(timer);
      // Deliberately vague: don't reveal whether the order number or the email was wrong.
      $("#result").innerHTML = `<div class="panel" style="margin-top:24px;text-align:center"><h3>We couldn't find that order</h3><p class="muted">Double-check the order number and email address. Orders appear here a few seconds after checkout.</p><a href="contacts.html">Contact support →</a></div>`;
      return;
    }
    history.replaceState(null, "", "?order=" + encodeURIComponent(o.id));
    render(o);
  }

  $("#trackForm").addEventListener("submit", (e) => { e.preventDefault(); lookup(idIn.value, emIn.value); });
  $("#demoBtn").addEventListener("click", () => { idIn.value = "BB-DEMO42"; emIn.value = "demo@brewbuddy.shop"; lookup(idIn.value, emIn.value); });

  // Orders placed on this device
  const mine = BB.orders.all();
  if (mine.length) {
    $("#myOrders").hidden = false;
    $("#ordersList").innerHTML = mine.map((o) => {
      const p = BB.orders.progress(o);
      return `<button type="button" class="order-row" data-id="${o.id}" data-email="${BB.esc(o.customer.email)}">
        <div class="mini-thumbs">${o.items.slice(0, 3).map((i) => `<div>${BB.art(BB.getProduct(i.id), i.ci)}</div>`).join("")}</div>
        <span class="grow"><strong>${o.id}</strong><br><span class="small muted">${BB.fmtDate(o.created)} · ${o.items.reduce((n, i) => n + i.qty, 0)} items · ${BB.money(o.totals.total)}</span></span>
        <span class="status-pill">${p.stage.label}</span>
      </button>`;
    }).join("");
    $("#ordersList").addEventListener("click", (e) => {
      const b = e.target.closest("[data-id]");
      if (!b) return;
      idIn.value = b.dataset.id; emIn.value = b.dataset.email;
      lookup(b.dataset.id, b.dataset.email);
    });
  }

  // Deep link from the confirmation page
  // (only orders placed on this device are auto-filled; the email is never put in the URL)
  const qid = BB.qs("order");
  if (qid) {
    idIn.value = qid;
    const known = BB.orders.find(qid);
    emIn.value = known ? known.customer.email : "";
    if (known) lookup(idIn.value, emIn.value);
    else emIn.focus();
  }
};
