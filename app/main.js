// Black Friday Deal Finder 2026 — plain client-side filtering, no network.
(function () {
  var deals = window.DEALS || [];
  var stores = window.STORES || {};
  var checkedAt = window.CHECKED_AT || "";

  function discount(d) { return Math.round((1 - d.price / d.usual) * 100); }
  function saving(d) { return d.usual - d.price; }
  function verdict(d) {
    var p = discount(d);
    if (p >= 50) return ["deep", "DEEP CUT"];
    if (p >= 25) return ["real", "REAL DEAL"];
    if (p >= 15) return ["solid", "SOLID"];
    return ["small", "SMALL CUT"];
  }
  function money(n) {
    return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  var state = { q: "", category: "", store: "", minDiscount: 0, sort: "discount" };

  // Deep-linkable state, so a screenshot can open one filtered view.
  try {
    var hash = new URLSearchParams((location.hash || "").slice(1));
    if (hash.get("q")) state.q = hash.get("q");
    if (hash.get("category")) state.category = hash.get("category");
    if (hash.get("store")) state.store = hash.get("store");
    if (hash.get("min")) state.minDiscount = parseInt(hash.get("min"), 10) || 0;
    if (hash.get("sort")) state.sort = hash.get("sort");
  } catch (e) { /* hash is optional */ }

  var grid = document.getElementById("grid");
  var countEl = document.getElementById("count");
  var emptyEl = document.getElementById("empty");
  var searchEl = document.getElementById("search");
  var chipsEl = document.getElementById("category-chips");
  var storeEl = document.getElementById("store-filter");
  var discountEl = document.getElementById("discount-filter");
  var sortEl = document.getElementById("sort");

  var categories = [];
  deals.forEach(function (d) { if (categories.indexOf(d.category) < 0) categories.push(d.category); });
  categories.sort();

  function renderChips() {
    chipsEl.innerHTML = "";
    var all = document.createElement("button");
    all.className = "chip";
    all.textContent = "All categories";
    all.setAttribute("aria-pressed", state.category === "" ? "true" : "false");
    all.addEventListener("click", function () { state.category = ""; render(); });
    chipsEl.appendChild(all);
    categories.forEach(function (c) {
      var b = document.createElement("button");
      b.className = "chip";
      b.textContent = c;
      b.setAttribute("aria-pressed", state.category === c ? "true" : "false");
      b.addEventListener("click", function () { state.category = (state.category === c) ? "" : c; render(); });
      chipsEl.appendChild(b);
    });
  }

  function filtered() {
    var q = state.q.trim().toLowerCase();
    var list = deals.filter(function (d) {
      if (state.category && d.category !== state.category) return false;
      if (state.store && d.store !== state.store) return false;
      if (discount(d) < state.minDiscount) return false;
      if (q && (d.product + " " + d.store + " " + d.category).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    var by = {
      "discount": function (a, b) { return discount(b) - discount(a) || saving(b) - saving(a); },
      "saving": function (a, b) { return saving(b) - saving(a); },
      "price-asc": function (a, b) { return a.price - b.price; },
      "price-desc": function (a, b) { return b.price - a.price; }
    }[state.sort] || function () { return 0; };
    return list.slice().sort(by);
  }

  function card(d) {
    var v = verdict(d);
    var el = document.createElement("article");
    el.className = "card";
    var store = stores[d.store] || { url: "#", ends: "" };
    el.innerHTML =
      '<div class="top"><span class="cat"></span><span class="badge ' + v[0] + '">' + v[1] + '</span></div>' +
      '<h3></h3>' +
      '<p class="store">at <b></b> &middot; ' + store.ends + '</p>' +
      '<div class="prices"><span class="now"></span><span class="was"></span><span class="save"></span></div>' +
      (d.note ? '<p class="note"></p>' : '') +
      '<p class="meta">Checked ' + checkedAt + ' &middot; Sources: <span class="src"></span></p>' +
      '<p class="meta">Usual price is the store\u2019s own list price.</p>' +
      '<div class="cta"><a>View at ' + d.store + ' \u2197</a></div>';
    el.querySelector(".cat").textContent = d.category;
    el.querySelector("h3").textContent = d.product;
    el.querySelector(".store b").textContent = d.store;
    el.querySelector(".now").textContent = money(d.price);
    el.querySelector(".was").textContent = money(d.usual);
    el.querySelector(".save").textContent = "Save " + money(saving(d)) + " (\u2212" + discount(d) + "%)";
    if (d.note) el.querySelector(".note").textContent = d.note;
    el.querySelector(".src").textContent = d.sources;
    var a = el.querySelector(".cta a");
    a.href = store.url;
    a.target = "_blank";
    a.rel = "noopener";
    return el;
  }

  function render() {
    renderChips();
    var list = filtered();
    grid.innerHTML = "";
    list.forEach(function (d) { grid.appendChild(card(d)); });
    emptyEl.hidden = list.length > 0;
    countEl.textContent = list.length === deals.length
      ? "Showing all " + deals.length + " checked deals."
      : "Showing " + list.length + " of " + deals.length + " deals.";
    searchEl.value = state.q;
    storeEl.value = state.store;
    discountEl.value = String(state.minDiscount);
    sortEl.value = state.sort;
  }

  function renderStats() {
    var totalSaved = deals.reduce(function (s, d) { return s + saving(d); }, 0);
    var best = Math.max.apply(null, deals.map(discount));
    var storeCount = Object.keys(stores).length;
    document.getElementById("stats").innerHTML =
      "<span class='stat'><b>" + deals.length + "</b> deals checked</span>" +
      "<span class='stat'><b>" + storeCount + "</b> stores</span>" +
      "<span class='stat'>up to <b>\u2212" + best + "%</b> off</span>" +
      "<span class='stat'><b>" + money(totalSaved) + "</b> total savings</span>";
    var saleList = document.getElementById("sale-list");
    Object.keys(stores).forEach(function (name) {
      var li = document.createElement("li");
      var b = document.createElement("b");
      b.textContent = name;
      li.appendChild(b);
      li.appendChild(document.createTextNode(" — " + stores[name].ends + ". Sale page: "));
      var a = document.createElement("a");
      a.href = stores[name].url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = stores[name].url;
      li.appendChild(a);
      saleList.appendChild(li);
    });
  }

  searchEl.addEventListener("input", function () { state.q = searchEl.value; render(); });
  storeEl.addEventListener("change", function () { state.store = storeEl.value; render(); });
  discountEl.addEventListener("change", function () { state.minDiscount = parseInt(discountEl.value, 10) || 0; render(); });
  sortEl.addEventListener("change", function () { state.sort = sortEl.value; render(); });

  renderStats();
  render();
})();
