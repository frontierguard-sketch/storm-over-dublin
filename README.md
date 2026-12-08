# Storm Over Dublin

A digital implementation and rules reference for the *Storm Over Dublin* board game.

## Project status

**Current stage:** Early implementation — Prototype 0.6. Source transcription and verification continue alongside development.

The first scenario is **The Proclamation of the Republic (1916)**. The browser prototype includes the original map, turn/impulse/weather controls, map zoom and pan, a 58-area numbered index with rulebook-cited names, a map calibration tool for recording and exporting approximate area centre-points, bridge-zone inspection, one source-verified unit face flip, and a formation-level scenario setup reference. Unverified mechanics remain explicitly unimplemented; this is not yet a complete playable rules engine.

### Map controls

- Use the slider or **+ / −** buttons to change map scale (50%–300%).
- Use the mouse wheel over the map to zoom towards the pointer.
- Hold **Shift** while using the wheel to pan horizontally.
- Drag the map with the mouse when zoomed in.
- Select **Reset** to return to the original scale and starting view.
- Use **Area to position** and **Mark on map** to record an approximate centre-point for an area; markers are saved in this browser.
- Use **Export positions** to download the recorded centre-points as JSON. These points are not area boundaries and do not imply adjacency.

## Repository structure

| Directory | Purpose |
|---|---|
| `docs/` | Source inventory, transcriptions, rules references and rulings |
| `data/` | Bridge connections, verified unit example and scenario setup reference |
| `src/` | Browser prototype and user interface |
| `tests/` | Rules tests, movement validation and simulation tests (not started) |
| `assets/` | Map and counter artwork |
| `releases/` | Stable playable versions |

## Source-of-truth policy

The supplied rulebook, playbook, player aid, counter sheets and map are authoritative. Do not invent rules or silently resolve discrepancies. Record unresolved points as `(?)` and seek a ruling before implementation.

Original game materials and artwork should remain in this private repository unless redistribution rights are confirmed.

## Workflow

1. Inventory all supplied materials.
2. Transcribe and verify the materials.
3. Build a thin playable interface and data model from verified facts.
4. Add rules incrementally, with tests and source references for each mechanic.
5. Test and inspect many random games as the rules engine grows.
6. Re-check the implementation against the rules and correct it.
7. Add later scenarios and campaign features only after Stage 1 is sound.

## Current decisions

- Stage 1 scenario: **The Proclamation of the Republic (1916)**.
- Bridge connections are recorded separately from ordinary area adjacency.
- Duplicate bridge entries are deduplicated; bridge links are bidirectional.
- The turn-end free-rally threshold for British Artillery and Combat Units is **5 or fewer Fatigued DF**, following the Player Aid Card ruling.
- The Turn 2 Convoy instruction to assault Area 05 is a scenario-specific exception, not a general exception to the normal assault rules.

## Contributions and changes

Changes to rules data should be traceable to a source page, chart, map feature or explicit user ruling. Keep source-derived facts distinct from assumptions and implementation choices.

## Run the prototype locally

The prototype is a browser app using JavaScript modules. From the repository root, run:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000/src/](http://localhost:8000/src/) in your browser. Keep the `Original_Documents/` folder in place so the map image can load.

## Browser preview

Once GitHub Pages has finished publishing, open the [Storm Over Dublin browser prototype](https://frontierguard-sketch.github.io/storm-over-dublin/). The root page redirects to `src/`.
