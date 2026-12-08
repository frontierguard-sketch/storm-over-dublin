# Storm Over Dublin

A digital implementation and rules reference for the *Storm Over Dublin* board game.

## Project status

**Current stage:** Source inventory, transcription and rules verification.

The first playable scenario is planned to be **The Proclamation of the Republic (1916)**. Game implementation must not begin until the source transcription has been checked against the physical game materials and approved.

## Repository structure

| Directory | Purpose |
|---|---|
| `docs/` | Source inventory, transcriptions, rules references and rulings |
| `data/` | Areas, bridge connections, units, formations, events and scenario setup |
| `src/` | Game engine, rules logic and user interface (not started) |
| `tests/` | Rules tests, movement validation and simulation tests (not started) |
| `assets/` | Map and counter artwork |
| `releases/` | Stable playable versions |

## Source-of-truth policy

The supplied rulebook, playbook, player aid, counter sheets and map are authoritative. Do not invent rules or silently resolve discrepancies. Record unresolved points as `(?)` and seek a ruling before implementation.

Original game materials and artwork should remain in this private repository unless redistribution rights are confirmed.

## Workflow

1. Inventory all supplied materials.
2. Transcribe and verify the materials.
3. Obtain approval of the transcription.
4. Build the Stage 1 playable web page.
5. Test and inspect many random games.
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
