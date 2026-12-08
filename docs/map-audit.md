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
