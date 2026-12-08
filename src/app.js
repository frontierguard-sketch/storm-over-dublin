import { BRIDGES } from "../data/bridges.js";
import { UNITS } from "../data/units.js";
import { SCENARIO_SETUP_1916 } from "../data/scenario-1916.js";
import { MAP_AREAS } from "../data/map-areas.js";

const $ = (id) => document.getElementById(id);

// Bridge endpoints are zone identifiers (e.g. 10-2), not whole-area numbers.
const zones = [...new Set(BRIDGES.flatMap(([a,b]) => [a,b]))]
  .sort((a,b) => a.localeCompare(b, undefined, { numeric: true }));
const areaSelect = $("area-select");
for (const zone of zones) {
  const option = document.createElement("option");
  option.value = zone;
  option.textContent = zone;
  areaSelect.append(option);
}
function renderArea() {
  const zone = areaSelect.value;
  $("area-name").textContent = zone;
  $("area-kind").textContent = zone.includes("Entry") || zone.includes("Box") ? "Entry point / box" : "Map zone";
  const matches = BRIDGES.filter(([a,b]) => a === zone || b === zone);
  const list = $("bridge-list");
  list.replaceChildren();
  if (!matches.length) {
    const li = document.createElement("li");
    li.textContent = "No recorded bridge connection for this zone.";
    list.append(li);
    return;
  }
  for (const [a,b,note] of matches) {
    const destination = a === zone ? b : a;
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "bridge-destination secondary";
    button.textContent = destination;
    button.setAttribute("aria-label", `Inspect connected zone ${destination}`);
    button.addEventListener("click", () => {
      areaSelect.value = destination;
      renderArea();
      areaSelect.focus();
    });
    const small = document.createElement("small");
    small.textContent = note || "Recorded bridge";
    li.append(button, small);
    list.append(li);
  }
}
// Named area index: only places explicitly named in the 1916 set-up are included.
const namedAreaSelect = $("named-area-select");
const mapMarkSelect = $("map-mark-select");
const namedAreaDetail = $("named-area-detail");
const areaGrid = $("area-grid");
for (const area of MAP_AREAS) {
  const option = document.createElement("option");
  option.value = area.id;
  option.textContent = `${area.id} · ${area.name ?? "Name pending"}`;
  namedAreaSelect.append(option);
}
function renderAreaGrid() {
  areaGrid.replaceChildren();
  for (const area of MAP_AREAS) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "area-chip";
    button.textContent = area.id;
    button.title = `${area.id} · ${area.name ?? "Name pending"}`;
    button.setAttribute("aria-pressed", String(area.id === namedAreaSelect.value));
    button.addEventListener("click", () => {
      namedAreaSelect.value = area.id;
      renderNamedArea();
    });
    areaGrid.append(button);
  }
}
function renderNamedArea() {
  const area = MAP_AREAS.find(item => item.id === namedAreaSelect.value);
  namedAreaDetail.replaceChildren();
  if (!area) return;
  const title = document.createElement("strong");
  title.textContent = `${area.id} · ${area.name ?? "Name not yet transcribed"}`;
  const source = document.createElement("span");
  source.className = "face-tag";
  source.textContent = area.source ? area.source : "Map label pending";
  const endpoints = zones.filter(zone => zone.split("-")[0].replace(/^0+/, "") === area.id.replace(/^0+/, ""));
  const note = document.createElement("p");
  note.className = "hint";
  const bridgeText = endpoints.length
    ? `Recorded bridge endpoint${endpoints.length > 1 ? "s" : ""}: ${endpoints.join(", ")}. Select one to inspect its bridge links.`
    : "No bridge endpoint for this area appears in the current bridge register.";
  note.textContent = [area.note, bridgeText].filter(Boolean).join(" ");
  namedAreaDetail.append(title, source, note);
  if (mapMarkSelect) mapMarkSelect.value = area.id;
  renderAreaGrid();
  if (endpoints.length) {
    const links = document.createElement("div");
    links.className = "area-endpoints";
    for (const endpoint of endpoints) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "secondary";
      button.textContent = endpoint;
      button.addEventListener("click", () => {
        areaSelect.value = endpoint;
        renderArea();
        areaSelect.focus();
      });
      links.append(button);
    }
    namedAreaDetail.append(links);
  }
}
namedAreaSelect.addEventListener("change", renderNamedArea);
namedAreaSelect.value = MAP_AREAS[0]?.id ?? "";
renderNamedArea();

areaSelect.addEventListener("change", renderArea);
areaSelect.value = zones.includes("10-2") ? "10-2" : zones[0];
renderArea();

let turn = 2;
$("prev-turn").addEventListener("click", () => {
  turn = Math.max(1, turn - 1);
  $("turn-value").textContent = turn;
});
$("next-turn").addEventListener("click", () => {
  turn = Math.min(21, turn + 1);
  $("turn-value").textContent = turn;
});
$("impulse-select").addEventListener("change", e => $("impulse-value").textContent = e.target.value);
$("weather-select").addEventListener("change", e => $("weather-value").textContent = e.target.value.toUpperCase());

// Scenario setup reference: formation-level entries only, transcribed from Rulebook §12.2.
const setupSide = $("setup-side");
function renderSetup() {
  const entries = SCENARIO_SETUP_1916[setupSide.value];
  const list = $("setup-list");
  list.replaceChildren();
  for (const entry of entries) {
    const section = document.createElement("section");
    section.className = "setup-entry";
    const heading = document.createElement("strong");
    heading.textContent = `${entry.area} · ${entry.name}`;
    const items = document.createElement("ul");
    for (const option of entry.options) {
      const li = document.createElement("li");
      li.textContent = option;
      items.append(li);
    }
    section.append(heading, items);
    list.append(section);
  }
  const notes = $("setup-notes");
  notes.replaceChildren();
  for (const note of SCENARIO_SETUP_1916.notes) {
    const li = document.createElement("li");
    li.textContent = note;
    notes.append(li);
  }
}
setupSide.addEventListener("change", renderSetup);
renderSetup();

// Counter detail is deliberately data-driven; no unverified sheet pairing is assumed.
const unitSelect = $("unit-select");
for (const unit of UNITS) {
  const option = document.createElement("option");
  option.value = unit.id;
  option.textContent = unit.name;
  unitSelect.append(option);
}
let fatigued = false;
function renderUnit() {
  const unit = UNITS.find(item => item.id === unitSelect.value);
  const detail = $("unit-detail");
  detail.replaceChildren();
  if (!unit) return;
  const stats = fatigued ? unit.fatigued : unit.fresh;
  const heading = document.createElement("div");
  heading.className = "unit-face";
  const name = document.createElement("strong");
  name.textContent = unit.name;
  const side = document.createElement("span");
  side.className = "face-tag";
  side.textContent = fatigued ? "FATIGUED" : "FRESH";
  heading.append(name, side);
  const facts = document.createElement("dl");
  facts.className = "unit-facts";
  const rows = [
    ["Side", unit.side], ["Formation", unit.formation], ["Type", unit.size],
    ...(stats.attack !== undefined ? [["Attack Factor", stats.attack]] : []),
    ["Defence Factor", stats.defence],
    ...(stats.movement !== undefined ? [["Movement Factor", stats.movement]] : []),
    ["Arrival", unit.arrival], ["Source", unit.source]
  ];
  for (const [label,value] of rows) {
    const wrap = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = label;
    dd.textContent = value;
    wrap.append(dt,dd);
    facts.append(wrap);
  }
  detail.append(heading,facts);
  $("flip-unit").textContent = fatigued ? "Flip to fresh side" : "Flip to fatigued side";
}
unitSelect.addEventListener("change", () => { fatigued = false; renderUnit(); });
$("flip-unit").addEventListener("click", () => { fatigued = !fatigued; renderUnit(); });
unitSelect.value = UNITS[0]?.id ?? "";
renderUnit();

// Map calibration: approximate area centre-points, not inferred boundaries.
const mapMarkToggle = $("map-mark-toggle");
const mapMarkStatus = $("map-mark-status");
const mapMarkers = $("map-markers");
const MAP_POINTS_KEY = "storm-over-dublin-map-points-v1";
let mapPoints = {};
try { mapPoints = JSON.parse(localStorage.getItem(MAP_POINTS_KEY) || "{}"); } catch { mapPoints = {}; }
for (const area of MAP_AREAS) {
  const option = document.createElement("option");
  option.value = area.id;
  option.textContent = area.id + " · " + (area.name || "Name pending");
  mapMarkSelect.append(option);
}
let mapMarkMode = false;
function renderMapMarkers() {
  mapMarkers.replaceChildren();
  for (const area of MAP_AREAS) {
    const point = mapPoints[area.id];
    if (!point) continue;
    const marker = document.createElement("button");
    marker.type = "button";
    marker.className = "map-point";
    marker.style.left = (point.x * 100) + "%";
    marker.style.top = (point.y * 100) + "%";
    marker.textContent = area.id;
    marker.title = area.id + " · " + (area.name || "Name pending");
    marker.addEventListener("click", event => {
      event.stopPropagation();
      namedAreaSelect.value = area.id;
      renderNamedArea();
      mapMarkSelect.value = area.id;
    });
    mapMarkers.append(marker);
  }
  mapMarkStatus.textContent = Object.keys(mapPoints).length + " of " + MAP_AREAS.length + " area positions recorded.";
}
function saveMapPoints() {
  try { localStorage.setItem(MAP_POINTS_KEY, JSON.stringify(mapPoints)); } catch {}
}
mapMarkToggle.addEventListener("click", () => {
  mapMarkMode = !mapMarkMode;
  mapMarkToggle.textContent = mapMarkMode ? "Cancel marking" : "Mark on map";
  mapFrame.classList.toggle("is-marking", mapMarkMode);
  mapMarkStatus.textContent = mapMarkMode ? "Click the map to position Area " + mapMarkSelect.value + "." : Object.keys(mapPoints).length + " of " + MAP_AREAS.length + " area positions recorded.";
});
mapStage.addEventListener("click", event => {
  if (!mapMarkMode || event.target.closest(".map-point")) return;
  const rect = mapStage.getBoundingClientRect();
  const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
  mapPoints[mapMarkSelect.value] = { x: Number(x.toFixed(5)), y: Number(y.toFixed(5)) };
  saveMapPoints();
  renderMapMarkers();
  mapMarkMode = false;
  mapMarkToggle.textContent = "Mark on map";
  mapFrame.classList.remove("is-marking");
});
$("map-export-points").addEventListener("click", () => {
  const payload = { source: "SOD_3.2_Map_hi.jpg", coordinateSystem: "normalised-image-0-to-1", points: mapPoints };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "storm-over-dublin-map-points.json";
  link.click();
  URL.revokeObjectURL(url);
});
renderMapMarkers();
// Map zoom and pan. Zoom preserves the map point beneath the cursor.
const zoomRange = $("map-zoom-range");
const mapFrame = document.querySelector(".map-frame");
const mapStage = $("map-stage");
let mapZoom = 100;

function setMapZoom(value, anchorX = mapFrame.clientWidth / 2, anchorY = mapFrame.clientHeight / 2) {
  const nextZoom = Math.max(50, Math.min(300, Math.round(value / 10) * 10));
  if (nextZoom === mapZoom) return;
  const ratio = nextZoom / mapZoom;
  const frameRect = mapFrame.getBoundingClientRect();
  const x = anchorX;
  const y = anchorY;
  const contentX = mapFrame.scrollLeft + x;
  const contentY = mapFrame.scrollTop + y;
  mapZoom = nextZoom;
  mapStage.style.width = `${mapZoom}%`;
  mapFrame.scrollLeft = contentX * ratio - x;
  mapFrame.scrollTop = contentY * ratio - y;
  zoomRange.value = String(mapZoom);
  $("zoom-value").textContent = `${mapZoom}%`;
  $("zoom-out").disabled = mapZoom <= 50;
  $("zoom-in").disabled = mapZoom >= 300;
}

$("zoom-out").addEventListener("click", () => setMapZoom(mapZoom - 10));
$("zoom-in").addEventListener("click", () => setMapZoom(mapZoom + 10));
$("zoom-reset").addEventListener("click", () => {
  setMapZoom(100);
  mapFrame.scrollTo({ left: 0, top: 0, behavior: "smooth" });
});
zoomRange.addEventListener("input", event => setMapZoom(Number(event.target.value)));

// Mouse wheel zooms while the pointer is over the map; Shift+wheel pans horizontally.
mapFrame.addEventListener("wheel", event => {
  if (event.shiftKey) {
    mapFrame.scrollLeft += event.deltaY;
    return;
  }
  event.preventDefault();
  const rect = mapFrame.getBoundingClientRect();
  const factor = event.deltaY < 0 ? 1.1 : 1 / 1.1;
  setMapZoom(mapZoom * factor, event.clientX - rect.left, event.clientY - rect.top);
}, { passive: false });

// Drag the map with the mouse when zoomed in.
let dragStart = null;
mapFrame.addEventListener("pointerdown", event => {
  if (mapMarkMode || event.pointerType !== "mouse" || event.button !== 0 || mapZoom <= 100) return;
  dragStart = {
    x: event.clientX, y: event.clientY,
    left: mapFrame.scrollLeft, top: mapFrame.scrollTop,
    pointerId: event.pointerId
  };
  mapFrame.setPointerCapture(event.pointerId);
  mapFrame.classList.add("is-dragging");
});
mapFrame.addEventListener("pointermove", event => {
  if (!dragStart || event.pointerId !== dragStart.pointerId) return;
  mapFrame.scrollLeft = dragStart.left - (event.clientX - dragStart.x);
  mapFrame.scrollTop = dragStart.top - (event.clientY - dragStart.y);
});
function stopMapDrag(event) {
  if (!dragStart || event.pointerId !== dragStart.pointerId) return;
  dragStart = null;
  mapFrame.classList.remove("is-dragging");
}
mapFrame.addEventListener("pointerup", stopMapDrag);
mapFrame.addEventListener("pointercancel", stopMapDrag);
mapFrame.addEventListener("lostpointercapture", () => {
  dragStart = null;
  mapFrame.classList.remove("is-dragging");
});
setMapZoom(100);
