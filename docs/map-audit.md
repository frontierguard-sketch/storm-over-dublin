# Map and bridge audit — working register

**Game:** Storm Over Dublin 3.2  
**Map source:** `Original_Documents/SOD_3.2_Map_hi.jpg` (8280 × 5529)  
**Status:** Bridge links transcribed from user instructions; ordinary adjacency and visual map audit not yet verified.

## 1. Audit rules

- Treat black lines and rivers as area boundaries, as recorded in the project rulings.
- Record ordinary land adjacency separately from bridge links.
- Bridge links are bidirectional and duplicates are deduplicated.
- A bridge straddling a zone permits movement into either zone, per the established user ruling.
- Do not infer an ordinary adjacency merely because two areas are joined by a bridge.
- Every map-derived entry must ultimately be checked against the high-resolution map and cited by area/map feature.
- This register is a working audit aid, not a claim that all map relationships have been visually verified.

## 2. Current bridge-link dataset

**42 unique bridge links** connect **46 distinct endpoints** (including Belfast Entry Point). These are the current entries in `data/bridge-connections.csv`.

| # | Endpoint A | Endpoint B |
|---:|---|---|
| 1 | 10-2 | 11-4 |
| 2 | 10-2 | 12-3 |
| 3 | 09-1 | 12-3 |
| 4 | 08-3 | 34-3 |
| 5 | 35-3 | 36-2 |
| 6 | 07-2 | 36-2 |
| 7 | 33-4 | 34-3 |
| 8 | 34-3 | 52-2 |
| 9 | 35-3 | 52-2 |
| 10 | 35-3 | 53-2 |
| 11 | 51-1 | 52-2 |
| 12 | 32-1 | 51-1 |
| 13 | 51-1 | 54-2 |
| 14 | 32-1 | 50-1 |
| 15 | 31-1 | 50-1 |
| 16 | 31-1 | 48-3 |
| 17 | 48-3 | 50-1 |
| 18 | 49-1 | 50-1 |
| 19 | 50-1 | 54-2 |
| 20 | 49-1 | 51-1 |
| 21 | 36-2 | 6-4 |
| 22 | 05-3 | 37-2 |
| 23 | 05-3 | 38-2 |
| 24 | 38-2 | 04-2 |
| 25 | 39-3 | 04-2 |
| 26 | 39-3 | 03-3 |
| 27 | 40-3 | 03-3 |
| 28 | 40-3 | 02-3 |
| 29 | 15-3 | 17-2 |
| 30 | 20-2 | Belfast Entry Point |
| 31 | 22-2 | Belfast Entry Point |
| 32 | 22-2 | 24-2 |
| 33 | 01-2 | 24-2 |
| 34 | 01-2 | 02-3 |
| 35 | 42-2 | 02-3 |
| 36 | 43-2 | 25-2 |
| 37 | 44-2 | 25-2 |
| 38 | 44-2 | 26-3 |
| 39 | 45-2 | 27-2 |
| 40 | 46-2 | 27-2 |
| 41 | 46-2 | 28-2 |
| 42 | 30-4 | 47-2 |

## 3. Endpoint index

The following is a deduplicated index of endpoints appearing in the bridge dataset. It is not a complete list of map areas.

- `01-2`
- `02-3`
- `03-3`
- `04-2`
- `05-3`
- `6-4`
- `07-2`
- `08-3`
- `09-1`
- `10-2`
- `11-4`
- `12-3`
- `15-3`
- `17-2`
- `20-2`
- `22-2`
- `24-2`
- `25-2`
- `26-3`
- `27-2`
- `28-2`
- `30-4`
- `31-1`
- `32-1`
- `33-4`
- `34-3`
- `35-3`
- `36-2`
- `37-2`
- `38-2`
- `39-3`
- `40-3`
- `42-2`
- `43-2`
- `44-2`
- `45-2`
- `46-2`
- `47-2`
- `48-3`
- `49-1`
- `50-1`
- `51-1`
- `52-2`
- `53-2`
- `54-2`
- `Belfast Entry Point`

## 4. Verification queue

| Task | Status |
|---|---|
| Confirm all bridge endpoints exist on the map | Pending visual check |
| Confirm physical bridge placement and which zones each bridge straddles | Pending visual check |
| Transcribe ordinary land adjacency independently of bridges | Not started |
| Record rivers, boundary lines and other movement barriers | Partial ruling only; full audit pending |
| Check Belfast Entry Point connections and map-edge treatment | Pending rule/map check |
| Cross-check each bridge against movement and capacity rules | Pending rulebook verification |
| Record map page/feature references for all entries | Pending |

## 5. Important boundary on current confidence

The bridge CSV preserves the user's supplied connections, including the two named Viceregal Lodge links and the user's correction for the 48-3 / 50-1 connection. The file does **not** establish that the full area adjacency graph is complete. That requires a visual pass over the original high-resolution map and a separate transcription of the ordinary area boundaries.


## 6. Numbered map-area index — rulebook cross-reference

Rulebook §2.1 (printed page 1) states that the map is divided into 64 Areas and that Areas 01–58 carry numbered TEM boxes. The browser area index now lists all 58 IDs. Names below are only those explicitly supplied in scenario setup text; a missing name is not a claim that the map area is unnamed.

The source labels were collected from Rulebook §§12.2–12.5 (printed pages 6–8). The index is not yet a visual map transcription and does not establish polygon boundaries or adjacency.

| Area | Source label |
|---:|---|
| 01 | Name not yet transcribed |
| 02 | Liberty Hall |
| 03 | GPO |
| 04 | Medical Mission |
| 05 | Four Courts |
| 06 | Royal Barracks |
| 07 | Parkgate |
| 08 | Magazine Fort |
| 09 | Name not yet transcribed |
| 10 | Viceregal Lodge |
| 11 | Marlborough Barracks |
| 12 | Constabulary Barracks |
| 13 | Name not yet transcribed |
| 14 | Richmond Lunatic Asylum |
| 15 | Broadstone Station |
| 16 | Linenhall Barracks |
| 17 | Name not yet transcribed |
| 18 | Rotunda |
| 19 | Name not yet transcribed |
| 20 | Name not yet transcribed |
| 21 | St Mary’s Pro-Cathedral |
| 22 | Amiens St Station |
| 23 | Name not yet transcribed |
| 24 | North Wall Station |
| 25 | Boland’s Mill |
| 26 | Beggars Bush Barracks |
| 27 | 25 Northumberland Road |
| 28 | Name not yet transcribed |
| 29 | Name not yet transcribed |
| 30 | Portobello Barracks |
| 31 | Name not yet transcribed |
| 32 | Name not yet transcribed |
| 33 | Richmond Barracks |
| 34 | Richmond Barracks |
| 35 | Royal Hospital |
| 36 | Guinness Brewery |
| 37 | Mendicity Institute |
| 38 | Christ Church Cathedral |
| 39 | Dublin Castle |
| 40 | Bank of Ireland |
| 41 | Trinity College |
| 42 | Tara St Station |
| 43 | Name not yet transcribed |
| 44 | Boland’s Bakery |
| 45 | Clanwilliam House |
| 46 | Name not yet transcribed |
| 47 | Harcourt St Station |
| 48 | Wellington Barracks |
| 49 | Name not yet transcribed |
| 50 | Name not yet transcribed |
| 51 | Name not yet transcribed |
| 52 | Auxiliary Workhouse |
| 53 | South Union Workhouse |
| 54 | W Jameson’s Distillery |
| 55 | Watkin’s Brewery |
| 56 | Jacob’s Biscuit Factory |
| 57 | St Stephen’s Green |
| 58 | Mansion House |

**Source discrepancy retained:** Rulebook §12.2.10 labels Area 33 “Richmond Barracks”, while §12.3.5 labels Area 34 “Richmond Barracks”. Both references are preserved in the data with their scenario citations. Do not reconcile this from assumption; verify against the printed map.

## 7. Map structure confirmed by Rulebook §2.1–2.3 (printed pages 1–2)

- 64 Areas in total; Areas 01–58 have numbered TEM boxes.
- Five named British Entry Areas are Athlone (A), Belfast (B), Curragh (C), Docks (D), and Kingstown (K).
- RAF Baldonnel is a separate box treated as an Entry Area for RAF Units only (§2.4.2).
- Land boundaries are black and crossable; water boundaries are blue and require a Bridge, except British Leaders moving to or from the Docks Entry Area (§2.3.1–2.3.2).
- Bridges are grey circles. Movement and retreat capacities are stated in §2.3.3; these are not a substitute for the full area adjacency audit.

## 8. Next visual audit tasks

1. Read every numbered area label directly from the high-resolution map.
2. Trace the 58 area boundaries and store normalized polygon coordinates.
3. Verify every grey-circle bridge against its endpoint zones.
4. Transcribe ordinary land adjacency independently from bridge links.
5. Add separate map features: rivers/water boundaries, railway lines, stations, buildings, entry areas and special boxes.
