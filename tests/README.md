# Tests

Executable tests use Node's built-in test runner; no third-party test dependencies are required.

Run the suite from the repository root:

```bash
npm test
```

## Current coverage

- `map-areas.test.js` — checks the 58 numbered IDs, uniqueness, source references for transcribed names, unresolved unnamed areas, and the retained Richmond Barracks discrepancy.

## Planned coverage

- movement and area/bridge connectivity validation
- scenario setup and turn sequence checks
- combat, rally, fire, stacking and victory calculations
- deterministic edge cases before large random-game simulations

Every test should trace back to a source rule, chart, map feature or explicit project ruling. Do not turn unverified map relationships into expected test results.
