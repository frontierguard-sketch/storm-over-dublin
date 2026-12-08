# Source inventory

The project source bundle supplied for *Storm Over Dublin* contains. The four counter sheets have since also been rendered as PNGs in `Original_Documents/` for visual inspection:

| Source file | Format | Status |
|---|---|---|
| SOD 3.2 Rulebook.pdf | PDF, 10 pages | Core rule extraction recorded; user-supplied transcription of 3.0–3.2.2 (printed p. 2) cross-referenced in the Unit/faction summary; direct visual comparison of the supplied passage and full diplomatic transcription still pending |
| SOD 3.2 Playbook.pdf | PDF, 20 pages | Identified; historical/background only — excluded from rules transcription |
| SOD 3.2 Player Aid Card.pdf | PDF, 2 pages | User-supplied text transcription recorded in `docs/player-aid-transcription.md`; visual verification pending |
| SOD 3.2 Counters Government Front.pdf / PNG | PDF/PNG, 1 page | PNG visually inspected; first-pass transcription in `docs/counter-transcription.md`; close verification pending |
| SOD 3.2 Counters Government Reverse.pdf / PNG | PDF/PNG, 1 page | PNG visually inspected; first-pass transcription in `docs/counter-transcription.md`; close verification pending |
| SOD 3.2 Counters Rebel Front.pdf / PNG | PDF/PNG, 1 page | PNG visually inspected; first-pass transcription in `docs/counter-transcription.md`; close verification pending |
| SOD 3.2 Counters Rebel Reverse.pdf / PNG | PDF/PNG, 1 page | PNG visually inspected; first-pass transcription in `docs/counter-transcription.md`; close verification pending |
| SOD_3.2_Map_hi.jpg | JPEG, 8280 × 5529 | Identified; full area/adjacency extraction pending |

## Handling policy

- The supplied game materials are the authoritative rules source.
- Preserve original terminology, charts, exceptions and scenario wording.
- Record page/chart/map references for each transcription entry.
- Do not silently reconcile discrepancies. Mark source-reading uncertainty `[unclear in source]` or `[verification pending]`; use `[user clarification required]` when a ruling is needed. Preserve printed game-variable symbols such as `?` as game notation, not editorial uncertainty.
- Do not begin game implementation until the transcription has been checked and approved.

## Repository copy status

This first repository setup commit records the inventory only. The original PDFs and map image have **not** been uploaded in this commit. Keep the repository private and confirm redistribution rights before making original publisher materials public.

## Repository source verification

On 8 December 2026, the eight source files in `Original_Documents/` were checked against the supplied archive. The local source-file Git blob hashes matched the repository's blob SHAs exactly:

| Source | Git blob SHA |
|---|---|
| SOD 3.2 Rulebook.pdf | `9c5614659ea8e6de9d5b9508ef8089d10f2a569f` |
| SOD 3.2 Playbook.pdf | `f88b4903760b24ca5736ac7238fed43be2f2771e` |
| SOD 3.2 Player Aid Card.pdf | `e88cd4ba5065e960ad55c2785e570104bd913539` |
| SOD 3.2 Counters Government Front.pdf | `9941b4170c3cfd45edf60ab07d077bcf985146b0` |
| SOD 3.2 Counters Government Reverse.pdf | `ea0a209bb48b9ad5bce00005a40949c3af7d1f34` |
| SOD 3.2 Counters Rebel Front.pdf | `0e153a5cf3ea6523da696e742695544ee77aa4c5` |
| SOD 3.2 Counters Rebel Reverse.pdf | `0dfdaa8d778136fbe4937876a0c4480f86764173` |
| SOD_3.2_Map_hi.jpg | `31b681ed6b304129026d7d21fb7d52c505b88648` |

This confirms the reviewed archive files are byte-for-byte the same source objects committed in `Original_Documents/`. The full transcription and line-by-line verification are still pending; the original files remain authoritative. The Playbook is deliberately excluded from rules extraction as historical/background material.


## Counter image verification

The four counter PNGs were retrieved directly from GitHub and visually inspected on 8 December 2026. A first-pass visual transcription is recorded in `docs/counter-transcription.md`. This is not yet a high-magnification proofread; front/reverse pairings, small text, coloured number codes and marker counts remain subject to verification. The original PDFs and consolidated `Counters.pdf` remain authoritative.


## Scenario/counter reconciliation update

A first-pass label reconciliation has now been added to Section 9 of `docs/counter-transcription.md`, using Rulebook 12.2.8–12.2.11 (printed pp. 6–7). The principal Government and Rebel formation, Leader and Company labels are represented somewhere on the counter sheets. This does **not** prove physical front/reverse pairings or a complete counter-by-counter inventory. In particular, the Rebel 5th Dublin formation is visible on a reverse face but has no front face explicitly labelled “5th Dublin”; its front pairing remains unresolved. Counter-sheet counts and small reverse-side codes remain provisional pending close proofing.
