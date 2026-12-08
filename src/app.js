import { BRIDGES } from "../data/bridges.js";

const $ = (id) => document.getElementById(id);
const areas = Array.from({length:58}, (_,i) => String(i+1).padStart(2,"0"));
const entryPoints = ["Athlone Entry Area","Belfast Entry Point","Curragh Entry Area","Docks Entry Area","Kingstown Entry Area","RAF Baldonnel Box"];
const select = $("area-select");
const nodes = [...areas, ...entryPoints];
for (const value of nodes) {
  const option = document.createElement("option");
  option.value = value;
  option.textContent = value;
  select.append(option);
}
const normalize = (value) => value.replace(/\\s+Entry Area$/," Entry Area");
const bridgesFor = (area) => BRIDGES.filter(([a,b]) => a.startsWith(area) || b.startsWith(area) || a===area || b===area);
function renderArea() {
  const area = select.value;
  $("area-name").textContent = area;
  $("area-kind").textContent = area.includes("Entry") || area.includes("Box") || area.includes("Point") ? "Entry area / box" : "Map area";
  const matches = bridgesFor(area);
  const list = $("bridge-list");
  list.replaceChildren();
  if (!matches.length) {
    const li=document.createElement("li"); li.textContent="No recorded bridge connection for this selection."; list.append(li); return;
  }
  for (const [a,b,note] of matches) {
    const li=document.createElement("li");
    const other = a===area ? b : b===area ? a : a.startsWith(area) ? b : a;
    const strong=document.createElement("strong"); strong.textContent=other;
    const small=document.createElement("small"); small.textContent=note || "Recorded bridge";
    li.append(strong,small); list.append(li);
  }
}
select.addEventListener("change",renderArea);
select.value="10"; renderArea();

let turn=2;
$("prev-turn").addEventListener("click",()=>{turn=Math.max(1,turn-1);$("turn-value").textContent=turn;});
$("next-turn").addEventListener("click",()=>{turn=Math.min(21,turn+1);$("turn-value").textContent=turn;});
$("impulse-select").addEventListener("change",e=>$("impulse-value").textContent=e.target.value);
$("weather-select").addEventListener("change",e=>$("weather-value").textContent=e.target.value.toUpperCase());
