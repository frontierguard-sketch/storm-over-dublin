# Rules transcription and verification — working document

**Game:** Storm Over Dublin 3.2  
**Scenario scope:** The Proclamation of the Republic (1916)  
**Status:** In progress — NOT approved for implementation  
**Authority:** Original_Documents source files in this repository. This document records only facts and rulings already established in the project conversation; it is not a substitute for a page-by-page transcription.

## 1. Source and verification policy

- The Rulebook, Playbook, Player Aid Card, counter sheets and map are authoritative.
- Preserve original terminology, values, exceptions and sequence.
- Every transcribed rule must carry a source reference (document and page/chart/map feature).
- Distinguish source text from an explicit user ruling and from an unresolved interpretation.
- Mark uncertain or unreadable items `(?)`; do not infer missing values.
- No game code until the user has reviewed and approved the complete transcription.

## 2. Scenario identity and initial state

| Item | Recorded value | Verification status |
|---|---|---|
| Scenario | The Proclamation of the Republic (1916) | User-approved scenario |
| Starting turn | Turn 2 | Recorded from prior source review; page-level citation still to be added |
| Starting impulse | 0 | Recorded from prior source review; page-level citation still to be added |
| Weather | Fair | Recorded from prior source review; page-level citation still to be added |
| Initiative | Rebel | Recorded from prior source review; page-level citation still to be added |
| Starting VP | -31 | Recorded from prior source review; page-level citation still to be added |
| Government activations | Scripted activations apply | Exact sequence and source references still to be transcribed |

## 3. Established rules rulings

These are project rulings captured from the user's earlier instructions and approved discussion. They must be checked against the source text and cited before implementation.

### 3.1 Map areas, rivers and bridges

- Black lines and rivers define area boundaries.
- A bridge straddling a zone permits movement into either zone.
- Water may only be crossed at bridges, except for the stated British Leader exception. The exact wording and scope of that exception must be transcribed from the source.
- Bridge links are separate from ordinary area adjacency.
- Bridge links are bidirectional.
- Duplicate bridge entries are deduplicated.
- The bridge list is maintained in `data/bridge-connections.csv`; do not treat that file as a complete ordinary-adjacency map.

### 3.2 Bridge capacity and retreat

- Bridge capacity: 5 units.
- Unit size: Large = 2; Leader = ½ (rounding up as previously agreed).
- Five units may retreat across a bridge.
- The precise counting procedure, treatment of mixed stacks, and whether capacity is per impulse/phase or per crossing event require source-page verification and are not to be inferred.

### 3.3 Bridge assault

- A defender bonus applies to an assault involving a bridge, following the Player Aid Card ruling.
- Exact modifier, eligibility conditions and application point in the combat procedure must be transcribed from the Player Aid Card and Rulebook before implementation.

### 3.4 Rally

- At turn end, British Artillery and Combat Units with 5 or fewer Fatigued DF rally for free.
- Use the Player Aid Card wording; threshold is `≤ 5`.
- This is the accepted project ruling where earlier wording was in dispute.

### 3.5 Turn 2 Convoy instruction

- The Turn 2 Convoy instruction to activate Area 24 and assault Area 05 is a scenario-specific exception.
- It does not create a general permission for AF 0 units to lead assaults.

## 4. Transcription work remaining

| Section | Required work | Status |
|---|---|---|
| Rulebook — sequence and phases | Transcribe all steps in order, including timing windows | Pending page-by-page source extraction |
| Rulebook — movement | Movement allowances, stacking, terrain, zones, water and bridges | Partial rulings only; full transcription pending |
| Rulebook — combat and assault | Eligibility, procedure, tables, modifiers, results and exceptions | Pending |
| Rulebook — fatigue and rally | Fatigue creation/removal, rally procedure and restrictions | Partial ruling only; full transcription pending |
| Rulebook — communications | Full rule, modifiers, timing and exceptions | Pending |
| Rulebook — victory points | Scoring, thresholds, timing and adjustments | Partial scenario start value only; full transcription pending |
| Playbook — scenario | Setup, turn/impulse sequence, scripted activations, events and victory conditions | Partial start state only; full transcription pending |
| Player Aid Card | Every chart, table, modifier and reminder | Partial rally/bridge rulings only; full transcription pending |
| Government counters | Front/reverse identities and all printed values | Pending |
| Rebel counters | Front/reverse identities and all printed values | Pending |
| Map | Area labels, boundaries, terrain, river crossings and all non-bridge adjacency | Bridge links separately recorded; full map audit pending |

## 5. Open questions — do not resolve without source evidence

1. Communications rules and modifiers: `(?)`
2. Full VP rules and scoring schedule: `(?)`
3. Attack and defence procedures, tables and modifiers: `(?)`
4. Escape modifiers and their conditions: `(?)`
5. Complete counter identities, strengths, movement factors and reverse-side values: `(?)`
6. Exact scope of the British Leader water-crossing exception: `(?)`
7. Exact bridge assault defender bonus and conditions: `(?)`
8. Exact bridge capacity counting method and timing: `(?)`
9. Complete map adjacency and area feature audit: `(?)`

## 6. Approval gate

This is a working index of established project knowledge, not the finished transcription. The user must review and approve the full source-backed transcription, including charts, counter data and map data, before any game-engine or interface coding begins.
