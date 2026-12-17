import { venues } from "./venues.js";
import { categories } from "./categories.js";
import { createQuestMap } from "./map.js";
import { extendQuest, MAX_STOPS, rollQuest, startQuest } from "./quest.js";
import { liveEnabled, showLivePlace } from "./live.js";

const byId = id => document.getElementById(id);
const form = byId("quest-form");
const result = byId("result");
const status = byId("status");
const areaSelect = byId("area");
const filterInputs = Object.entries(categories).map(([category, details]) => {
  const label = document.createElement("label");
  label.style.setProperty("--category", details.color);
  const input = document.createElement("input");
  input.type = "checkbox";
  input.name = "category";
  input.value = category;
  input.checked = true;
  input.addEventListener("change", filtersChanged);
  const symbol = document.createElement("span");
  symbol.className = "legend-icon";
  symbol.setAttribute("aria-hidden", "true");
  symbol.innerHTML = details.icon;
  const name = document.createElement("span");
  name.textContent = details.label;
  label.append(input, symbol, name);
  byId("category-filters").append(label);
  return input;
});
const venueById = new Map(venues.map(venue => [venue.id, venue]));
const mobile = matchMedia("(max-width: 760px)");
const lessMotion = matchMedia("(prefers-reduced-motion: reduce)");
const areas = {
  "east-south-east": new Set([
    "Dalston", "Hackney", "Hackney Central", "Hackney Road", "Hackney Wick", "London Fields", "Broadway Market",
    "De Beauvoir", "Clapton", "Stoke Newington", "Well Street", "Haggerston", "Hoxton", "Shoreditch",
    "Bethnal Green", "Mile End", "Bow", "Stepney", "Canning Town", "Leamouth", "Stratford", "Homerton",
    "Forest Gate", "Leyton", "Leytonstone", "Walthamstow", "Whitechapel", "Spitalfields", "Brick Lane",
    "Columbia Road", "Victoria Park", "Bermondsey", "South Bermondsey", "Deptford", "New Cross", "Peckham"
  ]),
  hampstead: new Set(["Hampstead", "Hampstead Heath", "South End Green", "South Hampstead", "West Hampstead", "Belsize Park"]),
  "highbury-islington": new Set(["Highbury", "Islington", "Angel", "Canonbury", "Barnsbury"]),
  "camden-kentish-town": new Set(["Camden Town", "Kentish Town", "Kentish Town West", "Primrose Hill", "Chalk Farm"]),
  "soho-west-end": new Set(["Soho", "West End", "Chinatown", "Charing Cross", "Fitzrovia", "St James’s"])
};
let current = null;
let lastRollId = null;
let showFallback = false;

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
  const neighbourhoods = areas[areaSelect.value];
  return {
    categories: new Set(filterInputs.filter(input => input.checked).map(input => input.value)),
    matchesPlace: venue => !neighbourhoods || neighbourhoods.has(venue.area),
    mood: byId("mood").value,
    budget: Number(byId("budget").value),
    time: Number(byId("time").value),
    stops: Number(byId("stop-count").value)
  };
}

function visibleVenues() {
  const criteria = getCriteria();
  const nextStops = new Set(current?.stops?.slice(1).map(({ venue }) => venue.id));
  return venues.filter(venue => criteria.matchesPlace(venue) &&
    (criteria.categories.has(venue.category) || nextStops.has(venue.id)));
}

function encode(value) {
  const replacements = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value).replace(/[&<>"']/g, character => replacements[character]);
}

function liveMapsUrl(venue) {
  const query = new URLSearchParams({ api: "1", query: venue.mapQuery });
  return "https://www.google.com/maps/search/?" + query;
}

function walkingRoute(stops) {
  const query = new URLSearchParams({
    api: "1",
    origin: stops[0].venue.mapQuery,
    destination: stops.at(-1).venue.mapQuery,
    travelmode: "walking"
  });
  const waypoints = stops.slice(1, -1).map(({ venue }) => venue.mapQuery);
  if (waypoints.length) query.set("waypoints", waypoints.join("|"));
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
  map.setVenues(visible, { selectedIds: current?.stops?.map(({ venue }) => venue.id) ?? [] });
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

function placeContent(venue, index, count) {
  const category = categories[venue.category];
  const title = index ? "h3" : "h2";
  const headingId = index ? `stop-${venue.id}` : "result-title";
  const marker = count > 1 ? `<span class="stop-number" aria-label="Stop ${index + 1}">${index + 1}</span>` : "";
  return `<p class="eyebrow" style="color:${category.color}">${marker}${category.icon} ${encode(venue.kind ?? category.label)} <span>·</span> ${encode(venue.area)}</p>
    <${title} id="${encode(headingId)}" tabindex="-1" class="result-title">${encode(venue.name)}</${title}>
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

  const { stops, priceMin, priceMax, duration, requestedStops } = current;
  const count = stops.length;
  result.style.setProperty("--category", categories[stops[0].venue.category].color);
  const summary = count > 1 ? `<div class="result-route">
    <p class="result-total">${count} stops · ${money(priceMin, priceMax)} · ${minutes(duration)} total</p>
    <a class="button button--quiet" href="${encode(walkingRoute(stops))}" target="_blank" rel="noopener">Walking directions</a>
  </div>` : "";
  const timeline = stops.map(({ venue, walk }, index) => `<section class="${index ? "result-followup" : "result-stop"}">
    ${index ? `<p class="result-walk">About ${walk} min walk from stop ${index}</p>` : ""}
    ${placeContent(venue, index, count)}
  </section>`).join("");
  const addStop = count < MAX_STOPS ? `<div class="result-followup">
    <button type="button" class="button button--quiet" data-add-stop>Add a nearby stop</button>
    <p class="result-timing" role="status" data-followup-status></p>
  </div>` : "";
  const shortNotice = count < requestedStops
    ? `<p class="result-timing">Found ${count} of ${requestedStops} stops within your budget and time.</p>` : "";

  result.innerHTML = `<div class="result-head">
    <p class="eyebrow">${current.rolled ? "YOUR QUEST" : "PLACE DETAILS"}</p>
    <button class="result-close" type="button" data-close aria-label="Close place details">×</button>
  </div>
  ${shortNotice}
  ${summary}
  ${timeline}
  ${addStop}`;
  if (focus) focusResult();
}

function focusResult(id = "result-title") {
  const heading = byId(id);
  heading?.focus({ preventScroll: true });
  const behavior = lessMotion.matches ? "instant" : "smooth";
  if (id !== "result-title") heading?.scrollIntoView({ behavior, block: "nearest" });
  else {
    result.scrollTop = 0;
    if (mobile.matches) result.scrollIntoView({ behavior, block: "start" });
  }
}

function fitQuest() {
  const places = current.stops.map(({ venue }) => venue);
  if (places.length > 1) map.fit(places);
  else map.focus(places[0]);
}

function selectPin(id) {
  const venue = venueById.get(id);
  if (!venue) return;
  const index = current?.stops?.findIndex(stop => stop.venue.id === id) ?? -1;
  if (index >= 0 && !current.preview) {
    focusResult(index ? `stop-${id}` : "result-title");
    return;
  }
  current = startQuest(venue);
  status.textContent = "";
  renderResult({ focus: true });
  renderPins();
  fitQuest();
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const criteria = getCriteria();
  const quest = rollQuest(venues.filter(criteria.matchesPlace), criteria, lastRollId);
  if (!quest) {
    status.textContent = criteria.categories.size
      ? "No quest fits these settings. Try another area, more time or a higher budget."
      : "Turn on a map category to find a quest.";
    return;
  }

  lastRollId = quest.stops[0].venue.id;
  current = { ...quest, rolled: true, requestedStops: criteria.stops };
  status.textContent = "";
  renderResult({ focus: true });
  renderPins();
  fitQuest();
});

function filtersChanged() {
  const criteria = getCriteria();
  const first = current?.stops?.[0]?.venue;
  const outsideArea = current?.stops?.some(({ venue }) => !criteria.matchesPlace(venue));
  if (current?.grouped || outsideArea || (first && !criteria.categories.has(first.category))) {
    current = null;
    renderResult();
  }
  status.textContent = "";
  renderPins();
}

areaSelect.addEventListener("change", () => {
  filtersChanged();
  if (!areaSelect.value) {
    map.reset();
    return;
  }
  const matches = visibleVenues();
  if (matches.length) map.fit(matches);
});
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
    const criteria = getCriteria();
    const extended = extendQuest(current, venues.filter(criteria.matchesPlace), criteria);
    if (!extended) {
      result.querySelector("[data-followup-status]").textContent = "No nearby stop fits this budget and time.";
      return;
    }
    current = { ...current, ...extended, preview: false };
    renderResult();
    renderPins();
    fitQuest();
    focusResult(`stop-${extended.stops.at(-1).venue.id}`);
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
  current = { ...startQuest(featured), preview: true };
  renderResult();
}
renderPins();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
