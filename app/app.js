// VERDICT app: renders the deal grid, search + filters + sort, the top
// picks, the deal detail view (hash routing) and the Cyber Monday countdown.
// All data is local (deals.js); this file makes no network request.

import { DEALS, CATEGORIES, STORES, CHECKED_ON, CHECKED_NOTE } from "./deals.js";
import { discountPercent, dollarsSaved, money, verdictFor, meterWidth } from "./verdict.js";

const grid = document.getElementById("grid");
const emptyBox = document.getElementById("empty");
const countLine = document.getElementById("count");
const chipsBox = document.getElementById("chips");
const searchBox = document.getElementById("search");
const storeSelect = document.getElementById("store-filter");
const discountSelect = document.getElementById("discount-filter");
const sortSelect = document.getElementById("sort-filter");
const realOnlyBox = document.getElementById("real-only");
const listView = document.getElementById("view-list");
const detailView = document.getElementById("view-detail");
const pickRow = document.getElementById("pick-row");

const state = { query: "", category: "All", store: "All stores", minDiscount: 0, sort: "pct", realOnly: false };

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function cardHtml(deal) {
  const v = verdictFor(deal);
  const pct = discountPercent(deal);
  return (
    '<article class="card">' +
    '<div class="card-top"><span class="card-cat">' + escapeHtml(deal.category) + '</span>' +
    '<span class="card-store">' + escapeHtml(deal.store) + '</span></div>' +
    '<h3>' + escapeHtml(deal.product) + '</h3>' +
    '<span class="badge ' + v.tier + '">' + v.label + ' &middot; ' + pct + '% OFF</span>' +
    '<div class="meter" aria-hidden="true"><i style="width:' + meterWidth(deal) + '%"></i></div>' +
    '<div class="price-row"><span class="sale">' + money(deal.sale) + '</span>' +
    '<span class="usual">' + money(deal.usual) + '</span>' +
    '<span class="save">Save ' + money(dollarsSaved(deal)) + '</span></div>' +
    '<p class="evidence">' + escapeHtml(deal.evidence) + '</p>' +
    '<p class="checked">Checked ' + CHECKED_ON + ' &middot; Source: ' + escapeHtml(deal.source) + '</p>' +
    '<div class="card-actions">' +
    '<a class="btn" href="' + escapeHtml(deal.link) + '" target="_blank" rel="noopener">View at ' + escapeHtml(deal.store) + '</a>' +
    '<a class="btn ghost" href="#/deal/' + deal.id + '">Details</a>' +
    '</div></article>'
  );
}

function applyFilters() {
  const q = state.query.trim().toLowerCase();
  let list = DEALS.filter((deal) => {
    if (state.category !== "All" && deal.category !== state.category) return false;
    if (state.store !== "All stores" && deal.store !== state.store) return false;
    if (discountPercent(deal) < state.minDiscount) return false;
    if (state.realOnly && verdictFor(deal).tier !== "real") return false;
    if (q && !(deal.product.toLowerCase().includes(q) || deal.store.toLowerCase().includes(q) || deal.category.toLowerCase().includes(q))) return false;
    return true;
  });
  if (state.sort === "pct") list.sort((a, b) => discountPercent(b) - discountPercent(a));
  else if (state.sort === "saved") list.sort((a, b) => dollarsSaved(b) - dollarsSaved(a));
  else if (state.sort === "price") list.sort((a, b) => a.sale - b.sale);
  else list.sort((a, b) => a.product.localeCompare(b.product));
  return list;
}

function renderList() {
  const list = applyFilters();
  grid.innerHTML = list.map(cardHtml).join("");
  emptyBox.hidden = list.length > 0;
  countLine.textContent =
    "Showing " + list.length + " of " + DEALS.length + " deals" +
    (state.minDiscount ? " · " + state.minDiscount + "% off or more" : "") +
    (state.category !== "All" ? " · " + state.category : "") +
    (state.store !== "All stores" ? " · " + state.store : "");
}

function renderPicks() {
  const top = [...DEALS]
    .sort((a, b) => discountPercent(b) - discountPercent(a))
    .slice(0, 5);
  pickRow.innerHTML = top
    .map(
      (deal) =>
        '<a class="pick" href="#/deal/' + deal.id + '">' +
        '<span class="pick-pct">' + discountPercent(deal) + '% off</span>' +
        '<span class="pick-name">' + escapeHtml(deal.product) + '</span>' +
        '<span class="pick-price"><b>' + money(deal.sale) + '</b> was ' + money(deal.usual) + ' &middot; ' + escapeHtml(deal.store) + '</span>' +
        "</a>",
    )
    .join("");
}

function renderDetail(id) {
  const deal = DEALS.find((d) => d.id === id);
  if (!deal) {
    location.hash = "#/";
    return;
  }
  const v = verdictFor(deal);
  const pct = discountPercent(deal);
  const related = DEALS.filter((d) => d.category === deal.category && d.id !== deal.id).slice(0, 3);
  detailView.innerHTML =
    '<div class="detail"><div class="detail-card">' +
    '<a class="back-link" href="#/">&larr; Back to all deals</a>' +
    '<div class="card-top" style="margin-top:14px"><span class="card-cat">' + escapeHtml(deal.category) + '</span>' +
    '<span class="card-store">' + escapeHtml(deal.store) + '</span></div>' +
    "<h2>" + escapeHtml(deal.product) + "</h2>" +
    '<span class="badge ' + v.tier + '">' + v.label + " &middot; " + pct + "% OFF</span>" +
    '<div class="detail-grid"><div class="detail-price"><h3>Price breakdown</h3><table>' +
    "<tr><td>Sale price</td><td>" + money(deal.sale) + "</td></tr>" +
    "<tr><td>Usual price</td><td>" + money(deal.usual) + "</td></tr>" +
    "<tr><td>You save</td><td>" + money(dollarsSaved(deal)) + " (" + pct + "%)</td></tr>" +
    "</table>" +
    '<a class="btn" href="' + escapeHtml(deal.link) + '" target="_blank" rel="noopener">View at ' + escapeHtml(deal.store) + "</a>" +
    "</div><div><h3>Why this verdict</h3><p>" + escapeHtml(v.blurb) + " " + escapeHtml(deal.evidence) + "</p>" +
    "<h3>Before you buy</h3><p>Checked " + CHECKED_ON + ". Source: " + escapeHtml(deal.source) +
    ". Prices move hourly on Black Friday week — confirm the live price and the return policy at the store before you pay.</p></div></div>" +
    "</div>" +
    (related.length
      ? '<div class="related"><h3>More in ' + escapeHtml(deal.category) + '</h3><div class="grid">' + related.map(cardHtml).join("") + "</div></div>"
      : "") +
    "</div>";
  listView.hidden = true;
  detailView.hidden = false;
  document.getElementById("hero").hidden = true;
  document.getElementById("picks").hidden = true;
  document.getElementById("controls").hidden = true;
  window.scrollTo(0, 0);
}

function renderRoute() {
  const match = location.hash.match(/^#\/deal\/([a-z0-9-]+)$/);
  if (match) {
    renderDetail(match[1]);
  } else {
    detailView.hidden = true;
    listView.hidden = false;
    document.getElementById("hero").hidden = false;
    document.getElementById("picks").hidden = false;
    document.getElementById("controls").hidden = false;
    renderList();
  }
}

function buildControls() {
  chipsBox.innerHTML = CATEGORIES.map(
    (cat) =>
      '<button type="button" class="chip" data-cat="' + escapeHtml(cat) + '" aria-pressed="' + (cat === state.category) + '">' + escapeHtml(cat) + "</button>",
  ).join("");
  chipsBox.addEventListener("click", (event) => {
    const button = event.target.closest(".chip");
    if (!button) return;
    state.category = button.dataset.cat;
    chipsBox.querySelectorAll(".chip").forEach((chip) => chip.setAttribute("aria-pressed", String(chip.dataset.cat === state.category)));
    renderList();
  });
  storeSelect.innerHTML = STORES.map((s) => "<option>" + escapeHtml(s) + "</option>").join("");
  searchBox.addEventListener("input", () => {
    state.query = searchBox.value;
    renderList();
  });
  storeSelect.addEventListener("change", () => {
    state.store = storeSelect.value;
    renderList();
  });
  discountSelect.addEventListener("change", () => {
    state.minDiscount = Number(discountSelect.value);
    renderList();
  });
  sortSelect.addEventListener("change", () => {
    state.sort = sortSelect.value;
    renderList();
  });
  realOnlyBox.addEventListener("change", () => {
    state.realOnly = realOnlyBox.checked;
    renderList();
  });
  document.getElementById("clear-filters").addEventListener("click", () => {
    state.query = "";
    state.category = "All";
    state.store = "All stores";
    state.minDiscount = 0;
    state.realOnly = false;
    searchBox.value = "";
    storeSelect.value = "All stores";
    discountSelect.value = "0";
    realOnlyBox.checked = false;
    chipsBox.querySelectorAll(".chip").forEach((chip) => chip.setAttribute("aria-pressed", String(chip.dataset.cat === "All")));
    renderList();
  });
}

function renderStats() {
  const realCount = DEALS.filter((d) => verdictFor(d).tier === "real").length;
  const totalSaved = DEALS.reduce((sum, d) => sum + dollarsSaved(d), 0);
  document.getElementById("stat-deals").textContent = String(DEALS.length);
  document.getElementById("stat-real").textContent = String(realCount);
  document.getElementById("stat-saved").textContent = money(totalSaved);
  document.getElementById("checked-note").textContent = CHECKED_NOTE;
}

function startCountdown() {
  // Cyber Monday ends 30 Nov 2026, 23:59 WIB (UTC+7) = 16:59 UTC.
  const end = new Date("2026-11-30T16:59:00Z").getTime();
  const el = document.getElementById("countdown");
  function tick() {
    const left = Math.max(0, end - Date.now());
    const days = Math.floor(left / 86400000);
    const hours = Math.floor((left % 86400000) / 3600000);
    const mins = Math.floor((left % 3600000) / 60000);
    const secs = Math.floor((left % 60000) / 1000);
    el.textContent =
      String(days).padStart(2, "0") + ":" + String(hours).padStart(2, "0") + ":" +
      String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
  }
  tick();
  setInterval(tick, 1000);
}

buildControls();
renderStats();
renderPicks();
renderRoute();
window.addEventListener("hashchange", renderRoute);
startCountdown();
