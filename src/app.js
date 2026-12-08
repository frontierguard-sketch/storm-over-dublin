import { BRIDGES } from "../data/bridges.js";
import { UNITS } from "../data/units.js";
import { SCENARIO_SETUP_1916 } from "../data/scenario-1916.js";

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
  heading.innerHTML = "";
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

// Map zoom: resize the image stage so the map frame can scroll in both directions.
const zoomRange = $("map-zoom-range");
const mapStage = $("map-stage");
let mapZoom = 100;
function setMapZoom(value) {
  mapZoom = Math.max(50, Math.min(300, Math.round(value / 10) * 10));
  zoomRange.value = String(mapZoom);
  $("zoom-value").textContent = `${mapZoom}%`;
  mapStage.style.width = `${mapZoom}%`;
}
$("zoom-out").addEventListener("click", () => setMapZoom(mapZoom - 10));
$("zoom-in").addEventListener("click", () => setMapZoom(mapZoom + 10));
$("zoom-reset").addEventListener("click", () => setMapZoom(100));
zoomRange.addEventListener("input", event => setMapZoom(Number(event.target.value)));
setMapZoom(100);
