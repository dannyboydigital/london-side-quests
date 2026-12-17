import { venues } from "./venues.js";
import { categories } from "./categories.js";
import { createQuestMap } from "./map.js";
import { findFollowUp, rollQuest } from "./quest.js";
import { liveEnabled, showLivePlace } from "./live.js";

const byId = id => document.getElementById(id);
const form = byId("quest-form");
const result = byId("result");
const status = byId("status");
const areaSearch = byId("area-search");
const filterInputs = [...document.querySelectorAll('input[name="category"]')];
const venueById = new Map(venues.map(venue => [venue.id, venue]));
const mobile = matchMedia("(max-width: 760px)");
const lessMotion = matchMedia("(prefers-reduced-motion: reduce)");
let current = null;
let lastRollId = null;
let showFallback = false;

function normalisePlace(text) {
  return text.normalize("NFKD").replace(/\p{M}/gu, "").replace(/['’]/g, "").toLowerCase();
}

const placeIndex = new Map(venues.map(venue => [
  venue.id,
  normalisePlace(`${venue.name} ${venue.area} ${venue.mapQuery}`)
]));

const map = createQuestMap({
  container: byId("map"),
  categories,
  onSelect: selectPin,
  onGroup: nearby => {
    current = { grouped: nearby };
    renderResult({ focus: true });
    renderPins();
  },
  onAvailability(available) {
    showFallback = !available;
    const mapStatus = byId("map-status");
    mapStatus.hidden = available;
    if (!available) mapStatus.textContent = "Map unavailable. Browse the places in the list.";
    renderFallback(visibleVenues());
  }
});

function getCriteria() {
  const words = normalisePlace(areaSearch.value.trim()).split(/\s+/).filter(Boolean);
  return {
    categories: new Set(filterInputs.filter(input => input.checked).map(input => input.value)),
    matchesPlace: venue => words.every(word => placeIndex.get(venue.id).includes(word)),
    mood: byId("mood").value,
    budget: Number(byId("budget").value),
    time: Number(byId("time").value),
    stops: Number(byId("stop-count").value)
  };
}

function visibleVenues() {
  const criteria = getCriteria();
  return venues.filter(venue => (criteria.categories.has(venue.category) && criteria.matchesPlace(venue)) ||
    venue.id === current?.second?.id);
}

function encode(value) {
  const replacements = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value).replace(/[&<>"']/g, character => replacements[character]);
}

function liveMapsUrl(venue) {
  const query = new URLSearchParams({ api: "1", query: venue.mapQuery });
  return "https://www.google.com/maps/search/?" + query;
}

function walkingRoute(first, second) {
  const query = new URLSearchParams({
    api: "1",
    origin: first.mapQuery,
    destination: second.mapQuery,
    travelmode: "walking"
  });
  return "https://www.google.com/maps/dir/?" + query;
}

function money(minimum, maximum) {
  const low = Math.round(minimum * 100) / 100;
  const high = Math.round(maximum * 100) / 100;
  const amount = value => Number.isInteger(value) ? String(value) : value.toFixed(2);
  if (high === 0) return "Free";
  if (low === high) return `£${amount(high)} pp`;
  return `£${amount(low)}–${amount(high)} pp`;
}

function minutes(value) {
  const hours = Math.floor(value / 60);
  const rest = value % 60;
  return [hours && `${hours} hr`, rest && `${rest} min`].filter(Boolean).join(" ");
}

function placeList(visible) {
  return `<ul class="place-list">${visible.map(venue => `<li><button type="button" data-pin="${encode(venue.id)}"
      style="--pin-color:${categories[venue.category].color}">${categories[venue.category].icon}
      <span>${encode(venue.name)}<small>${encode(venue.area)}</small></span></button></li>`).join("")}</ul>`;
}

function renderFallback(visible) {
  const fallback = byId("locations");
  fallback.hidden = !showFallback;
  if (!showFallback) return;
  fallback.innerHTML = visible.length ? placeList(visible) : "<p>No places match these filters.</p>";
}

function renderPins() {
  const visible = visibleVenues();
  map.setVenues(visible, { selectedId: current?.first?.id, followUpId: current?.second?.id });
  byId("pin-count").textContent = `${visible.length} ${visible.length === 1 ? "place" : "places"}`;
  renderFallback(visible);
}

function placeLinks(venue) {
  return `<div class="result-actions">
    <a class="button button--primary" href="${encode(liveMapsUrl(venue))}" target="_blank" rel="noopener">Google Maps</a>
    <a class="button button--quiet" href="${encode(venue.url)}" target="_blank" rel="noopener">Venue website</a>
  </div>
  ${liveEnabled ? `<div class="result-live"><button type="button" class="button button--quiet" data-live="${encode(venue.id)}">Refresh live details</button><div role="status" data-live-output></div></div>` : ""}`;
}

function placeContent(venue, isFollowUp = false) {
  const category = categories[venue.category];
  const title = isFollowUp ? "h3" : "h2";
  return `<p class="eyebrow" style="color:${category.color}">${category.icon} ${encode(category.label)} <span>·</span> ${encode(venue.area)}</p>
    <${title} class="result-title"${isFollowUp ? "" : ' id="result-title" tabindex="-1"'}>${encode(venue.name)}</${title}>
    <p class="result-meta"><span>${money(venue.priceMin, venue.priceMax)}</span><span>${minutes(venue.duration)}</span></p>
    <p class="result-description">${encode(venue.description)}</p>
    ${venue.timing ? `<p class="result-timing">${encode(venue.timing)}</p>` : ""}
    ${placeLinks(venue)}`;
}

function renderResult({ focus = false } = {}) {
  result.hidden = !current;
  result.classList.toggle("is-preview", Boolean(current?.preview));
  if (!current) {
    result.replaceChildren();
    return;
  }

  if (current.grouped) {
    result.style.removeProperty("--category");
    result.innerHTML = `<div class="result-head">
      <h2 class="result-title" id="result-title" tabindex="-1">Nearby places</h2>
      <button class="result-close" type="button" data-close aria-label="Close nearby places">×</button>
    </div>${placeList(current.grouped)}`;
    if (focus) focusResult();
    return;
  }

  const { first, second, walk } = current;
  result.style.setProperty("--category", categories[first.category].color);
  const followUp = second ? `<section class="result-followup">
    <p class="result-walk">About ${walk} min walk</p>
    ${placeContent(second, true)}
    <p class="result-total">${money(first.priceMin + second.priceMin, first.priceMax + second.priceMax)}
      <span>·</span> ${minutes(first.duration + second.duration + walk)} total</p>
    <a class="button button--quiet" href="${encode(walkingRoute(first, second))}" target="_blank" rel="noopener">Walking directions</a>
  </section>` : `<div class="result-followup">
    <button type="button" class="button button--quiet" data-add-stop>Add a nearby stop</button>
    <p class="result-timing" role="status" data-followup-status></p>
  </div>`;

  result.innerHTML = `<div class="result-head">
    <p class="eyebrow">${current.rolled ? "YOUR QUEST" : "PLACE DETAILS"}</p>
    <button class="result-close" type="button" data-close aria-label="Close place details">×</button>
  </div>
  ${placeContent(first)}
  ${followUp}`;
  if (focus) focusResult();
}

function focusResult() {
  byId("result-title").focus({ preventScroll: true });
  if (mobile.matches) result.scrollIntoView({ behavior: lessMotion.matches ? "instant" : "smooth", block: "start" });
}

function selectPin(id) {
  const first = venueById.get(id);
  if (!first) return;
  if (id === current?.second?.id) {
    const heading = result.querySelector(".result-followup h3");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      heading.scrollIntoView({ behavior: lessMotion.matches ? "instant" : "smooth", block: "nearest" });
    }
    return;
  }
  current = { first };
  status.textContent = "";
  renderResult({ focus: true });
  renderPins();
  map.focus(first);
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const criteria = getCriteria();
  const quest = rollQuest(venues, criteria, lastRollId);
  if (!quest) {
    status.textContent = criteria.categories.size
      ? "No quest matches these filters. Try widening the search."
      : "Turn on a map category to find a quest.";
    return;
  }

  lastRollId = quest.first.id;
  current = { ...quest, rolled: true };
  status.textContent = quest.wantedPair ? "One stop fits these settings. Try more time for two." : "";
  renderResult({ focus: true });
  renderPins();
  if (quest.second) map.fit([quest.first, quest.second]);
  else map.focus(quest.first);
});

function filtersChanged() {
  const criteria = getCriteria();
  if (current?.grouped || (current?.first &&
    (!criteria.categories.has(current.first.category) || !criteria.matchesPlace(current.first)))) {
    current = null;
    renderResult();
  }
  status.textContent = "";
  renderPins();
}

areaSearch.addEventListener("input", filtersChanged);
areaSearch.addEventListener("change", () => {
  const matches = visibleVenues();
  if (areaSearch.value.trim() && matches.length > 0 && matches.length <= 16) map.fit(matches);
});
for (const input of filterInputs) {
  const category = categories[input.value];
  if (category) {
    const symbol = document.createElement("span");
    symbol.className = "legend-icon";
    symbol.setAttribute("aria-hidden", "true");
    symbol.innerHTML = category.icon;
    input.after(symbol);
  }
  input.addEventListener("change", filtersChanged);
}

result.addEventListener("click", async event => {
  const button = event.target.closest("button");
  if (!button || !current) return;

  if (button.dataset.pin) {
    selectPin(button.dataset.pin);
  } else if (button.matches("[data-close]")) {
    current = null;
    renderResult();
    renderPins();
    form.querySelector('[type="submit"]').focus({ preventScroll: true });
  } else if (button.matches("[data-add-stop]")) {
    const followUp = findFollowUp(current.first, venues, getCriteria());
    if (!followUp) {
      result.querySelector("[data-followup-status]").textContent = "No nearby stop fits this budget and time.";
      return;
    }
    current = { ...current, ...followUp, preview: false };
    renderResult();
    renderPins();
    map.fit([current.first, current.second]);
    const heading = result.querySelector(".result-followup h3");
    heading.tabIndex = -1;
    heading.focus();
  } else if (button.dataset.live) {
    const output = button.nextElementSibling;
    const venue = venueById.get(button.dataset.live);
    button.disabled = true;
    output.textContent = "Checking Google Maps…";
    try {
      await showLivePlace(venue, output);
    } catch {
      output.textContent = "Live details unavailable. Open Google Maps to check.";
    } finally {
      button.disabled = false;
    }
  }
});

byId("locations").addEventListener("click", event => {
  const pin = event.target.closest("[data-pin]");
  if (pin) selectPin(pin.dataset.pin);
});
byId("reset-map").addEventListener("click", () => map.reset());
byId("zoom-in").addEventListener("click", () => map.zoomIn());
byId("zoom-out").addEventListener("click", () => map.zoomOut());

const featured = venues.find(venue => /soane/i.test(venue.name)) ?? venues[0];
if (featured) {
  current = { first: featured, preview: true };
  renderResult();
}
renderPins();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
