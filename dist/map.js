const LONDON_CENTER = [-0.105, 51.515];
const LONDON_BOUNDS = [[-0.260, 51.436], [0.032, 51.586]];
const MAP_PITCH = 27;
const PIN_SPACING = 42;
const SOURCE = "openmaptiles";
const controlsMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 620;
const position = venue => [venue.lng, venue.lat];
const byName = ["coalesce", ["get", "name:en"], ["get", "name_en"], ["get", "name"]];
const stops = (low, mid, high) => ["interpolate", ["linear"], ["zoom"], 10, low, 14, mid, 18, high];
const classes = values => ["match", ["get", "class"], values, true, false];
const vectorLayer = (id, type, sourceLayer, paint, options = {}) => ({
  id,
  type,
  source: SOURCE,
  "source-layer": sourceLayer,
  paint,
  ...options,
});

const streetLayout = { "line-cap": "round", "line-join": "round" };
const labels = {
  "text-field": byName,
  "text-font": ["Noto Sans Regular"],
  "text-padding": 5,
};

function londonStyle() {
  return {
    version: 8,
    light: { anchor: "viewport", color: "#dee0ff", intensity: 0.43, position: [1.4, 205, 37] },
    glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
    sources: {
      [SOURCE]: {
        type: "vector",
        url: "https://tiles.openfreemap.org/planet",
        attribution: '<a href="https://openfreemap.org/">OpenFreeMap</a> · <a href="https://openmaptiles.org/">© OpenMapTiles</a> · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a>',
      },
    },
    layers: [
      { id: "night", type: "background", paint: { "background-color": "#101220" } },
      vectorLayer("green-spaces", "fill", "landuse", {
        "fill-color": "#19282a",
        "fill-outline-color": "#223434",
      }, { filter: classes(["park", "recreation_ground", "cemetery", "grass", "pitch", "garden", "golf_course"]) }),
      vectorLayer("vegetation", "fill", "landcover", {
        "fill-color": "#172428",
        "fill-opacity": 0.8,
      }, { filter: classes(["wood", "grass"]) }),
      vectorLayer("parks", "fill", "park", {
        "fill-color": "#19282a",
        "fill-outline-color": "#223434",
      }),
      vectorLayer("district-lines", "line", "boundary", {
        "line-color": "#687069",
        "line-dasharray": [2, 5],
        "line-opacity": 0.25,
        "line-width": 1,
      }, { filter: [">=", ["get", "admin_level"], 6] }),
      vectorLayer("building-blocks", "fill", "building", {
        "fill-color": "#252238",
        "fill-outline-color": "#3c3045",
        "fill-opacity": 0.82,
      }, { minzoom: 13 }),
      vectorLayer("road-minor", "line", "transportation", {
        "line-color": "#3e3454",
        "line-width": stops(0.28, 0.8, 3.7),
      }, { minzoom: 10, filter: classes(["minor", "service", "track"]), layout: streetLayout }),
      vectorLayer("road-secondary", "line", "transportation", {
        "line-color": "#76476a",
        "line-width": stops(0.45, 1.25, 5),
      }, { minzoom: 10, filter: classes(["secondary", "tertiary"]), layout: streetLayout }),
      vectorLayer("road-primary-casing", "line", "transportation", {
        "line-color": "#d866a5",
        "line-blur": 2,
        "line-opacity": 0.32,
        "line-width": stops(1.8, 3.6, 9),
      }, { filter: classes(["primary", "trunk", "motorway"]), layout: streetLayout }),
      vectorLayer("road-primary", "line", "transportation", {
        "line-color": "#a85a7a",
        "line-width": stops(0.75, 1.65, 5),
      }, { filter: classes(["primary", "trunk", "motorway"]), layout: streetLayout }),
      vectorLayer("waterway", "line", "waterway", {
        "line-color": "#327e93",
        "line-width": stops(0.75, 2, 7),
      }, { filter: classes(["river", "canal"]), layout: streetLayout }),
      vectorLayer("water", "fill", "water", {
        "fill-color": "#143040",
        "fill-outline-color": "#3f8199",
      }),
      vectorLayer("rail", "line", "transportation", {
        "line-color": "#6a6570",
        "line-dasharray": [1, 3],
        "line-width": stops(0.4, 1, 2),
        "line-opacity": 0.5,
      }, { minzoom: 11, filter: classes(["rail"]) }),
      vectorLayer("road-bridges", "line", "transportation", {
        "line-color": "#895463",
        "line-width": stops(0.5, 1.6, 5.5),
      }, {
        minzoom: 10,
        filter: ["all", ["==", ["get", "brunnel"], "bridge"], classes(["motorway", "trunk", "primary", "secondary", "tertiary", "minor"])],
        layout: streetLayout,
      }),
      vectorLayer("street-depth", "fill-extrusion", "building", {
        "fill-extrusion-color": "#513a62",
        "fill-extrusion-height": ["interpolate", ["linear"], ["zoom"], 13.75, 0, 15.3, ["min", 140, ["to-number", ["get", "render_height"], 0]]],
        "fill-extrusion-base": 0,
        "fill-extrusion-opacity": 0.78,
      }, { minzoom: 13.75, filter: [">", ["to-number", ["get", "render_height"], 0], 0] }),
      vectorLayer("road-labels", "symbol", "transportation_name", {
        "text-color": "#9d8c92",
        "text-halo-color": "#15191d",
        "text-halo-width": 1.3,
      }, {
        minzoom: 13,
        filter: classes(["trunk", "primary", "secondary", "tertiary"]),
        layout: { ...labels, "symbol-placement": "line", "text-size": 11 },
      }),
      vectorLayer("water-labels", "symbol", "waterway", {
        "text-color": "#79aab4",
        "text-halo-color": "#132d37",
        "text-halo-width": 1.4,
      }, {
        minzoom: 11,
        filter: ["all", ["has", "name"], classes(["river", "canal"])],
        layout: { ...labels, "symbol-placement": "line", "symbol-spacing": 380, "text-size": 12, "text-letter-spacing": 0.13, "text-transform": "uppercase" },
      }),
      vectorLayer("neighbourhoods", "symbol", "place", {
        "text-color": "#8c9197",
        "text-halo-color": "#13171b",
        "text-halo-width": 1.5,
      }, {
        minzoom: 10,
        maxzoom: 17,
        filter: ["step", ["zoom"], classes(["suburb", "town"]), 12, classes(["suburb", "town", "neighbourhood", "quarter"])],
        layout: { ...labels, "text-size": stops(10, 13, 15), "text-letter-spacing": 0.13, "text-transform": "uppercase" },
      }),
      vectorLayer("city", "symbol", "place", {
        "text-color": "#c7c9c9",
        "text-halo-color": "#13171b",
        "text-halo-width": 1.5,
      }, {
        maxzoom: 11.35,
        filter: classes(["city"]),
        layout: { ...labels, "text-size": 16, "text-letter-spacing": 0.2, "text-transform": "uppercase" },
      }),
    ],
  };
}

const markerStyles = `
  .quest-map, .quest-map-view .maplibregl-canvas-container, .quest-map-view .maplibregl-canvas { touch-action: none; }
  .quest-map-view, .quest-map-fallback { position: absolute; inset: 0; }
  .quest-map-view { background: #101220; }
  .quest-map-view[data-ready="false"] { visibility: hidden; }
  .quest-map-fallback { overflow: hidden; touch-action: none; cursor: grab; background: linear-gradient(155deg, #141421, #101a28 63%, #111120); }
  .quest-map-fallback:active { cursor: grabbing; }
  .quest-map-fallback canvas { display: block; width: 100%; height: 100%; }
  .quest-pin-layer { position: absolute; z-index: 1; inset: 0; overflow: hidden; pointer-events: none; }
  .quest-pin-layer button { position: absolute; top: 0; left: 0; pointer-events: auto; touch-action: none; }
  .quest-map-fallback .quest-map-credit { position: absolute; right: .45rem; bottom: .25rem; color: #a3b5b8; font-size: .68rem; }
  .quest-map-fallback .quest-map-credit a { color: inherit; }
  .quest-map-view .maplibregl-ctrl-attrib { background-color: #13181ce8; color: #c2cbcb; }
  .quest-map-view .maplibregl-ctrl-attrib a { color: inherit; }
  .quest-map-view .maplibregl-ctrl-attrib-button { filter: invert(.84); }
  .quest-map-view .maplibregl-canvas:focus-visible { outline: 2px solid #dced75; outline-offset: -3px; }
  .quest-pin { --marker: #b7ecec; display: grid; width: 42px; height: 42px; box-sizing: border-box; place-items: center; padding: 0; color: var(--marker); background: transparent; border: 0; cursor: pointer; z-index: 1; filter: drop-shadow(0 2px 2px #000) drop-shadow(0 0 4px color-mix(in srgb, var(--marker) 57%, transparent)); }
  .quest-pin-mark { display: grid; width: 29px; height: 29px; box-sizing: border-box; place-items: center; position: relative; background: linear-gradient(160deg, #fff, var(--marker) 47%, #6b7280); clip-path: polygon(25% 0%,75% 0%,100% 50%,75% 100%,25% 100%,0 50%); }
  .quest-pin-mark::before { content: ""; position: absolute; inset: 1px; background: linear-gradient(155deg, color-mix(in srgb, var(--marker) 24%, #171d2d), #101824); clip-path: inherit; }
  .quest-pin-mark > span { display: grid; place-items: center; position: relative; width: 19px; height: 19px; font-size: 13px; line-height: 1; }
  .quest-pin svg { width: 14px; height: 14px; }
  .quest-pin[aria-pressed="true"], .quest-pin:focus-visible, .quest-pin:hover { z-index: 9; }
  .quest-pin[aria-pressed="true"] .quest-pin-mark, .quest-pin:hover .quest-pin-mark { width: 35px; height: 35px; }
  .quest-pin[aria-pressed="true"] .quest-pin-mark::before, .quest-pin:hover .quest-pin-mark::before { background: linear-gradient(145deg, #fff8, transparent 65%), var(--marker); }
  .quest-pin[aria-pressed="true"] .quest-pin-mark > span, .quest-pin:hover .quest-pin-mark > span { color: #13171b; }
  .quest-pin:focus-visible { outline: 2px solid var(--marker); outline-offset: 0; border-radius: 50%; }
  .quest-pin-index { display: none; position: absolute; top: -3px; right: -3px; width: 17px; height: 17px; place-items: center; border: 1px solid var(--marker); border-radius: 50%; background: #13171b; color: white; font: 700 10px/1 ui-monospace, monospace; }
  .quest-pin[data-number] .quest-pin-index { display: grid; }
  .quest-cluster { --cluster: #aeb8f2; display: grid; place-items: center; min-width: 36px; height: 36px; padding: 0 6px; z-index: 2; border: 1px solid color-mix(in srgb, var(--cluster) 85%, white); border-radius: 9px; color: #f4f4ff; background: radial-gradient(ellipse at 50% 0, color-mix(in srgb, var(--cluster) 40%, #24273e), #20253a 55%, #13192a); box-shadow: inset 0 1px #fff5, 0 3px 0 #0a0c18, 0 0 12px color-mix(in srgb, var(--cluster) 58%, transparent); font: 600 .8rem/1 ui-monospace, monospace; cursor: pointer; }
  .quest-cluster:hover, .quest-cluster:focus-visible { border-color: #e1ff90; color: #e1ff90; z-index: 8; }
`;

function addMarkerStyles() {
  if (document.getElementById("quest-map-styles")) return;
  const style = document.createElement("style");
  style.id = "quest-map-styles";
  style.textContent = markerStyles;
  document.head.append(style);
}

function makePin(venue, category, onSelect) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "quest-pin";
  button.title = venue.name;
  button.setAttribute("aria-label", venue.name + (category.label ? `, ${category.label}` : ""));
  button.style.setProperty("--marker", category.color || venue.color || "#b7ecec");

  const mark = document.createElement("span");
  mark.className = "quest-pin-mark";
  mark.setAttribute("aria-hidden", "true");
  const icon = document.createElement("span");
  const graphic = category.icon || venue.icon || "•";
  // Category graphics come from the static UI configuration.
  if (typeof graphic === "string" && graphic.startsWith("<svg")) icon.innerHTML = graphic;
  else if (graphic instanceof Node) icon.append(graphic.cloneNode(true));
  else icon.textContent = graphic;
  mark.append(icon);
  const number = document.createElement("span");
  number.className = "quest-pin-index";
  number.setAttribute("aria-hidden", "true");
  button.append(mark, number);
  button.addEventListener("click", event => {
    event.stopPropagation();
    onSelect(venue.id);
  });
  return button;
}

function showSelection(button, stopNumber, stopCount) {
  button.setAttribute("aria-pressed", String(stopNumber !== undefined));
  if (stopNumber === undefined || stopCount < 2) {
    delete button.dataset.number;
    button.removeAttribute("aria-description");
    return;
  }
  button.dataset.number = String(stopNumber);
  button.lastElementChild.textContent = button.dataset.number;
  button.setAttribute("aria-description", `Stop ${stopNumber} of ${stopCount}`);
}

// Approximate Thames centreline through published crossing coordinates.
// https://en.wikipedia.org/wiki/List_of_crossings_of_the_River_Thames
const THAMES = [
  [-0.3194, 51.4622], [-0.2875, 51.4869], [-0.2794, 51.4839], [-0.2697, 51.4731],
  [-0.2539, 51.4728], [-0.2297, 51.4889], [-0.2133, 51.4667], [-0.2097, 51.4658],
  [-0.1881, 51.465], [-0.1800, 51.4733], [-0.1725, 51.4811], [-0.1667, 51.4825],
  [-0.1500, 51.4847], [-0.1475, 51.4847], [-0.1281, 51.4875], [-0.1239, 51.4947],
  [-0.1219, 51.5008], [-0.1203, 51.5061], [-0.1164, 51.5083], [-0.1039, 51.5094],
  [-0.0983, 51.5098], [-0.0942, 51.5089], [-0.0875, 51.5078], [-0.0753, 51.5056],
  [-0.0544, 51.5031], [-0.0486, 51.5064], [-0.0319, 51.5047], [-0.0300, 51.5006],
  [-0.0217, 51.4864], [-0.0103, 51.4833], [-0.0053, 51.5003], [-0.0019, 51.5053],
  [0.0081, 51.5047], [0.0117, 51.5028], [0.0367, 51.4978], [0.0619, 51.4989],
  [0.1092, 51.5119],
];

const DISTRICTS = [
  ["HAMPSTEAD", -0.180, 51.555], ["HIGHGATE", -0.145, 51.570],
  ["KENTISH TOWN", -0.143, 51.549], ["ISLINGTON", -0.104, 51.545],
  ["DALSTON", -0.072, 51.552], ["HACKNEY", -0.052, 51.544],
  ["MARYLEBONE", -0.154, 51.522], ["SOHO", -0.137, 51.513],
  ["CLERKENWELL", -0.107, 51.525], ["SHOREDITCH", -0.075, 51.527],
  ["NOTTING HILL", -0.199, 51.514], ["HYDE PARK", -0.169, 51.507],
  ["WESTMINSTER", -0.139, 51.496], ["SOUTH BANK", -0.110, 51.504],
  ["CITY OF LONDON", -0.095, 51.515], ["WHITECHAPEL", -0.053, 51.519],
  ["CANNING TOWN", 0.010, 51.517], ["SOUTHWARK", -0.088, 51.498],
  ["VAUXHALL", -0.123, 51.481], ["BRIXTON", -0.116, 51.458],
  ["CAMBERWELL", -0.087, 51.472], ["PECKHAM", -0.059, 51.469],
  ["BATTERSEA", -0.166, 51.474], ["GREENWICH", -0.003, 51.477],
];

const worldX = lng => (lng + 180) / 360;
const worldY = lat => (1 - Math.asinh(Math.tan(lat * Math.PI / 180)) / Math.PI) / 2;
const projected = ([lng, lat]) => [worldX(lng), worldY(lat)];
const clamp = (value, minimum, maximum) => Math.max(minimum, Math.min(maximum, value));

function fitCamera(points, width, height, padding, maxZoom) {
  const coordinates = points.map(projected);
  const xs = coordinates.map(point => point[0]);
  const ys = coordinates.map(point => point[1]);
  const center = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
  const widthZoom = (width - padding.left - padding.right) / (512 * (Math.max(...xs) - Math.min(...xs)));
  const heightZoom = (height - padding.top - padding.bottom) / (512 * (Math.max(...ys) - Math.min(...ys)));
  return { center, zoom: clamp(Math.log2(Math.min(widthZoom, heightZoom)), 8.6, maxZoom), padding };
}

function createSchematic(container, padding, onDraw) {
  const element = document.createElement("div");
  element.className = "quest-map-fallback";
  element.setAttribute("role", "region");
  element.setAttribute("aria-label", "London location map");
  element.tabIndex = 0;
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  const credit = document.createElement("small");
  credit.className = "quest-map-credit";
  const link = document.createElement("a");
  link.textContent = "Map overview";
  link.href = "https://en.wikipedia.org/wiki/List_of_crossings_of_the_River_Thames";
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  credit.append(link);
  element.append(canvas, credit);
  container.append(element);

  let camera;
  let project;
  let route = [];
  const pointers = new Map();
  const context = canvas.getContext("2d");

  function draw() {
    if (element.hidden || !camera) return;
    const { width, height } = element.getBoundingClientRect();
    if (!width || !height) return;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
    }

    const scale = 512 * 2 ** camera.zoom;
    const xCenter = (width + camera.padding.left - camera.padding.right) / 2;
    const yCenter = (height + camera.padding.top - camera.padding.bottom) / 2;
    const locate = project = coordinate => {
      const [x, y] = projected(coordinate);
      return [xCenter + (x - camera.center[0]) * scale, yCenter + (y - camera.center[1]) * scale];
    };

    if (context) {
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);
      context.strokeStyle = "#333353";
      context.lineWidth = 1;
      context.beginPath();
      for (let x = xCenter % 48; x < width; x += 48) {
        context.moveTo(x, 0);
        context.lineTo(x, height);
      }
      for (let y = yCenter % 48; y < height; y += 48) {
        context.moveTo(0, y);
        context.lineTo(width, y);
      }
      context.stroke();
      const river = THAMES.map(locate);
      context.beginPath();
      context.moveTo(...river[0]);
      for (let index = 1; index < river.length - 1; index++) {
        const [x, y] = river[index];
        const [nextX, nextY] = river[index + 1];
        context.quadraticCurveTo(x, y, (x + nextX) / 2, (y + nextY) / 2);
      }
      context.lineTo(...river.at(-1));
      context.lineWidth = clamp(scale * 0.000036, 3, 55) + 2;
      context.strokeStyle = "#4a829b";
      context.stroke();
      context.lineWidth -= 2;
      context.strokeStyle = "#173346";
      context.stroke();
      context.textAlign = "center";
      context.font = "11px ui-monospace, monospace";
      context.fillStyle = "#899498";
      for (const [name, lng, lat] of DISTRICTS) context.fillText(name, ...locate([lng, lat]));
      if (route.length > 1) {
        context.strokeStyle = "#e9ed92";
        context.lineWidth = 2;
        context.setLineDash([3, 5]);
        context.beginPath();
        context.moveTo(...locate(route[0]));
        for (const coordinate of route.slice(1)) context.lineTo(...locate(coordinate));
        context.stroke();
        context.setLineDash([]);
      }
    }

    onDraw();
  }

  function fit(points, focused = true) {
    const { width, height } = element.getBoundingClientRect();
    if (!width || !height) return;
    camera = fitCamera(points, width, height, padding(focused), focused ? (points.length === 1 ? 13 : 14) : 11.5);
    draw();
  }

  function move(x, y) {
    if (!camera) return;
    const scale = 512 * 2 ** camera.zoom;
    camera.center[0] -= x / scale;
    camera.center[1] -= y / scale;
    draw();
  }

  function zoom(delta) {
    if (!camera) return;
    camera.zoom = clamp(camera.zoom + delta, 8.6, 15.5);
    draw();
  }

  function gesture() {
    const [first, second] = pointers.values();
    if (first?.type !== "touch" || second?.type !== "touch") return null;
    return {
      x: (first.x + second.x) / 2,
      y: (first.y + second.y) / 2,
      span: Math.hypot(first.x - second.x, first.y - second.y),
    };
  }

  function pinch(before, after) {
    if (!camera || !before.span || !after.span) return;
    const { left, top, width, height } = element.getBoundingClientRect();
    const { padding: inset } = camera;
    const xOrigin = left + (width + inset.left - inset.right) / 2;
    const yOrigin = top + (height + inset.top - inset.bottom) / 2;
    const previousScale = 512 * 2 ** camera.zoom;
    camera.zoom = clamp(camera.zoom + Math.log2(after.span / before.span), 8.6, 15.5);
    const nextScale = 512 * 2 ** camera.zoom;
    camera.center[0] += (before.x - xOrigin) / previousScale - (after.x - xOrigin) / nextScale;
    camera.center[1] += (before.y - yOrigin) / previousScale - (after.y - yOrigin) / nextScale;
    draw();
  }

  element.addEventListener("pointerdown", event => {
    if (event.button !== 0) return;
    const canDrag = !event.target.closest("button, a");
    if (!canDrag && event.pointerType !== "touch") return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY, type: event.pointerType, canDrag });
    if (gesture()) {
      for (const pointerId of pointers.keys()) element.setPointerCapture(pointerId);
    } else if (canDrag) {
      element.setPointerCapture(event.pointerId);
    }
  });
  element.addEventListener("pointermove", event => {
    const previous = pointers.get(event.pointerId);
    if (!previous) return;
    const before = gesture();
    pointers.set(event.pointerId, { ...previous, x: event.clientX, y: event.clientY });
    if (before) pinch(before, gesture());
    else if (previous.canDrag) move(event.clientX - previous.x, event.clientY - previous.y);
  });
  const finishPointer = event => pointers.delete(event.pointerId);
  element.addEventListener("pointerup", finishPointer);
  element.addEventListener("pointercancel", finishPointer);
  element.addEventListener("lostpointercapture", event => {
    if (event.target === element) finishPointer(event);
  });
  element.addEventListener("wheel", event => {
    event.preventDefault();
    zoom(event.deltaY < 0 ? 0.24 : -0.24);
  }, { passive: false });
  element.addEventListener("keydown", event => {
    if (event.target !== element) return;
    const actions = {
      ArrowLeft: () => move(40, 0), ArrowRight: () => move(-40, 0),
      ArrowUp: () => move(0, 40), ArrowDown: () => move(0, -40),
      "+": () => zoom(0.75), "-": () => zoom(-0.75),
    };
    const action = actions[event.key];
    if (action) {
      event.preventDefault();
      action();
    }
  });
  fit(LONDON_BOUNDS, false);
  return {
    element,
    draw,
    fit,
    zoom,
    project(coordinate) { return project?.(coordinate); },
    setRoute(coordinates) {
      route = coordinates;
      draw();
    },
  };
}

export function createQuestMap({ container, categories = {}, onSelect, onGroup, onAvailability }) {
  addMarkerStyles();
  container.classList.add("quest-map");
  const view = document.createElement("div");
  view.className = "quest-map-view";
  view.dataset.ready = "false";
  container.append(view);

  function padding(focused) {
    const { width, height } = container.getBoundingClientRect();
    if (width <= 760) return { top: Math.min(45, height / 8), bottom: 36, left: 28, right: 28 };
    if (!focused) return { top: 36, bottom: 38, left: Math.min(220, width / 5), right: 38 };
    const plannerWidth = document.querySelector(".planner")?.getBoundingClientRect().width || 0;
    const resultWidth = document.getElementById("result")?.getBoundingClientRect().width || 0;
    return {
      top: 45,
      bottom: 45,
      left: Math.min(plannerWidth + 38, width / 3),
      right: Math.min(resultWidth + 38, width / 3),
    };
  }

  const pins = new Map();
  const clusterButtons = new Map();
  let touchedClusters = new Set();
  let touchCount = 0;
  let trackpadScale;
  const overlay = document.createElement("div");
  overlay.className = "quest-pin-layer";
  overlay.setAttribute("role", "region");
  overlay.setAttribute("aria-label", "Places on the map");
  let markerFrame = 0;
  let map;
  let ready = false;
  let activePins = [];
  let route = [];
  let cameraTargets;
  let reported;
  let wasFocused = false;
  const schematic = createSchematic(container, padding, scheduleMarkers);
  schematic.element.append(overlay);

  // Keep a cluster that received a touch attached until that finger is lifted.
  const mapTouches = event => Array.from(event.touches).filter(touch => container.contains(touch.target));
  function recordTouches(event) {
    const touches = mapTouches(event);
    touchCount = touches.length;
    touchedClusters = new Set(touches.map(touch => touch.target.closest?.(".quest-cluster")).filter(Boolean));
    if (event.type !== "touchstart") scheduleMarkers();
  }
  for (const type of ["touchstart", "touchend", "touchcancel"]) {
    container.addEventListener(type, recordTouches, { capture: true, passive: true });
  }
  container.addEventListener("touchmove", event => {
    if (mapTouches(event).length > 1 && event.cancelable) event.preventDefault();
  }, { passive: false });

  // WebKit supplies scale events for trackpads. Phone pinches already arrive as touches.
  container.addEventListener("gesturestart", event => {
    event.preventDefault();
    trackpadScale = 1;
  }, { passive: false });
  container.addEventListener("gesturechange", event => {
    event.preventDefault();
    if (!trackpadScale || !Number.isFinite(event.scale) || event.scale <= 0) return;
    const delta = Math.log2(event.scale / trackpadScale);
    trackpadScale = event.scale;
    if (touchCount || !delta) return;
    if (ready) map.zoomTo(map.getZoom() + delta, { duration: 0 });
    else schematic.zoom(delta);
  }, { passive: false });
  container.addEventListener("gestureend", () => { trackpadScale = undefined; });
  container.addEventListener("wheel", event => {
    if (trackpadScale && !touchCount && event.ctrlKey) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, { capture: true, passive: false });

  function availability(available, detail) {
    if (reported === detail) return;
    reported = detail;
    onAvailability?.(available, detail);
  }

  function updateRoute() {
    const source = map?.getSource("quest-route");
    source?.setData({
      type: "FeatureCollection",
      features: route.length > 1 ? [{
        type: "Feature",
        geometry: { type: "LineString", coordinates: route },
        properties: {},
      }] : [],
    });
  }

  function scheduleMarkers() {
    if (!markerFrame) markerFrame = requestAnimationFrame(renderMarkers);
  }

  function renderMarkers() {
    markerFrame = 0;
    const { width, height } = container.getBoundingClientRect();
    const cells = new Map();
    const visible = new Set();
    const activeClusters = new Set();

    function show(button, x, y) {
      visible.add(button);
      button.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px) translate(-50%, -50%)`;
      if (button.parentElement !== overlay) overlay.append(button);
    }

    for (const entry of activePins) {
      const coordinate = position(entry.venue);
      const point = ready ? map.project(coordinate) : schematic.project(coordinate);
      if (!point) continue;
      const [x, y] = ready ? [point.x, point.y] : point;
      if (x < -15 || x > width + 15 || y < -15 || y > height + 15) continue;
      if (!onGroup || entry.button.getAttribute("aria-pressed") === "true") {
        show(entry.button, x, y);
        continue;
      }

      const cell = `${Math.round(x / PIN_SPACING)},${Math.round(y / PIN_SPACING)}`;
      if (!cells.has(cell)) cells.set(cell, []);
      cells.get(cell).push({ entry, x, y });
    }

    for (const [cell, group] of cells) {
      if (group.length === 1) {
        const [{ entry, x, y }] = group;
        show(entry.button, x, y);
        continue;
      }
      const venues = group.map(({ entry }) => entry.venue);
      const key = venues.map(({ id }) => id).join("|");
      if (!clusterButtons.has(key)) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "quest-cluster";
        button.textContent = String(venues.length);
        button.setAttribute("aria-label", `${venues.length} nearby places`);
        const counts = new Map();
        let dominant = venues[0].category;
        for (const { category } of venues) {
          const count = (counts.get(category) ?? 0) + 1;
          counts.set(category, count);
          if (count > counts.get(dominant)) dominant = category;
        }
        button.style.setProperty("--cluster", categories[dominant]?.color || "#aeb8f2");
        button.addEventListener("click", () => {
          onGroup(venues);
          focusPoints(venues.map(position), true, true);
        });
        clusterButtons.set(key, button);
      }
      activeClusters.add(key);
      const [x, y] = cell.split(",").map(component => Number(component) * PIN_SPACING);
      show(clusterButtons.get(key), x, y);
    }

    for (const element of overlay.children) element.hidden = !visible.has(element);
    for (const [key, button] of clusterButtons) {
      if (!activeClusters.has(key) && !touchedClusters.has(button)) {
        button.remove();
        clusterButtons.delete(key);
      }
    }
  }

  function fitLive(points, focused, animate) {
    if (!map) return;
    const inset = padding(focused);
    const duration = animate ? controlsMotion() : 0;
    if (points.length === 1) {
      map.easeTo({
        center: points[0],
        zoom: Math.max(14.4, Math.min(map.getZoom(), 16)),
        pitch: MAP_PITCH,
        offset: [(inset.left - inset.right) / 2, (inset.top - inset.bottom) / 2],
        duration,
      });
      return;
    }
    const bounds = new window.maplibregl.LngLatBounds(points[0], points[0]);
    for (const point of points.slice(1)) bounds.extend(point);
    map.fitBounds(bounds, { padding: inset, maxZoom: focused ? 15 : 11.5, pitch: MAP_PITCH, duration });
  }

  function focusPoints(points, focused, animate) {
    const uniquePoints = [...new Map(points.map(point => [point.join(","), point])).values()];
    if (!uniquePoints.length) return;
    wasFocused = focused;
    cameraTargets = uniquePoints;
    schematic.fit(uniquePoints, focused);
    if (ready) fitLive(uniquePoints, focused, animate);
  }

  queueMicrotask(() => {
    if (!ready) availability(true, "overview");
  });
  try {
    if (window.maplibregl?.Map) {
      map = new window.maplibregl.Map({
        container: view,
        style: londonStyle(),
        center: LONDON_CENTER,
        zoom: 10.85,
        pitch: MAP_PITCH,
        minZoom: 8.6,
        maxZoom: 18,
        maxBounds: [[-0.88, 51.05], [0.75, 51.95]],
        renderWorldCopies: false,
        dragRotate: false,
        touchPitch: false,
        touchZoomRotate: true,
        cooperativeGestures: false,
        pitchWithRotate: false,
        attributionControl: { compact: true },
      });
      map.touchZoomRotate.disableRotation();
      map.getCanvas().setAttribute("aria-label", "Interactive London street map");
      fitLive(LONDON_BOUNDS, false, false);

      // A styled WebGL canvas can load before the first vector tiles arrive.
      // Keep the schematic visible until the street map actually has data.
      const showLive = () => {
        if (ready || !map.isStyleLoaded() || !map.queryRenderedFeatures({ layers: ["road-primary", "water"] }).length) return;
        ready = true;
        if (!map.getSource("quest-route")) {
          map.addSource("quest-route", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
          map.addLayer({
            id: "quest-route",
            source: "quest-route",
            type: "line",
            paint: { "line-width": 2.5, "line-color": "#e9ed92", "line-dasharray": [1.2, 2.4], "line-opacity": 0.9 },
          });
        }
        updateRoute();
        map.getCanvasContainer().append(overlay);
        view.dataset.ready = "true";
        schematic.element.hidden = true;
        if (cameraTargets) fitLive(cameraTargets, wasFocused, false);
        scheduleMarkers();
        availability(true, "streets");
      };
      map.on("idle", showLive);
      map.on("sourcedata", showLive);
      map.on("move", scheduleMarkers);

      map.on("webglcontextlost", () => {
        ready = false;
        view.dataset.ready = "false";
        schematic.element.hidden = false;
        schematic.element.append(overlay);
        schematic.fit(cameraTargets || LONDON_BOUNDS, wasFocused);
        schematic.setRoute(route);
        availability(true, "overview");
      });
    }
  } catch {
    map?.remove();
    map = undefined;
  }

  function resize() {
    map?.resize();
    if (cameraTargets) {
      const { width } = container.getBoundingClientRect();
      if (width !== lastWidth) focusPoints(cameraTargets, wasFocused, false);
    } else if (!ready) {
      schematic.fit(LONDON_BOUNDS, false);
    }
    lastWidth = container.getBoundingClientRect().width;
    schematic.draw();
    scheduleMarkers();
  }
  let lastWidth = container.getBoundingClientRect().width;
  new ResizeObserver(resize).observe(container);

  return {
    setVenues(venues, { selectedIds, selectedId, followUpId } = {}) {
      const valid = venues.filter(venue => Number.isFinite(venue.lng) && Number.isFinite(venue.lat));
      const byId = new Map(valid.map(venue => [venue.id, venue]));
      const stops = [...new Set(selectedIds ?? [selectedId, followUpId])].map(id => byId.get(id)).filter(Boolean);
      const stopNumbers = new Map(stops.map((venue, index) => [venue.id, index + 1]));
      activePins = valid.map(venue => {
        if (!pins.has(venue.id)) {
          const category = categories[venue.category] || {};
          pins.set(venue.id, { venue, button: makePin(venue, category, onSelect) });
        }
        const entry = pins.get(venue.id);
        showSelection(entry.button, stopNumbers.get(venue.id), stops.length);
        return entry;
      });
      route = stops.map(position);
      schematic.setRoute(route);
      if (ready) updateRoute();
      scheduleMarkers();
    },
    focus(venue) {
      if (Number.isFinite(venue?.lng) && Number.isFinite(venue?.lat)) focusPoints([position(venue)], true, true);
    },
    fit(venues) {
      const points = (venues ?? []).filter(venue => Number.isFinite(venue?.lng) && Number.isFinite(venue?.lat)).map(position);
      focusPoints(points, true, true);
    },
    reset() {
      focusPoints(LONDON_BOUNDS, false, true);
    },
    zoomIn() {
      if (ready) map.zoomIn({ duration: controlsMotion() });
      else schematic.zoom(0.75);
    },
    zoomOut() {
      if (ready) map.zoomOut({ duration: controlsMotion() });
      else schematic.zoom(-0.75);
    },
    resize,
  };
}
