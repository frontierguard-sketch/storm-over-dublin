import test from "node:test";
import assert from "node:assert/strict";
import { MAP_AREAS } from "../data/map-areas.js";

test("numbered map-area index contains Areas 01–58 exactly once", () => {
  assert.equal(MAP_AREAS.length, 58);
  assert.deepEqual(
    MAP_AREAS.map(area => area.id),
    Array.from({ length: 58 }, (_, index) => String(index + 1).padStart(2, "0"))
  );
});

test("every map-area record has a unique two-digit identifier", () => {
  const ids = MAP_AREAS.map(area => area.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^\d{2}$/);
});

test("named areas retain a source reference", () => {
  for (const area of MAP_AREAS) {
    if (area.name !== null) {
      assert.ok(area.source, `Area ${area.id} has a name but no source reference`);
    }
  }
});

test("unnamed areas remain explicitly unresolved", () => {
  for (const area of MAP_AREAS) {
    if (area.name === null) {
      assert.equal(area.source, null, `Area ${area.id} should not have an invented source`);
    }
  }
});

test("the Richmond Barracks source discrepancy is preserved, not silently merged", () => {
  const area33 = MAP_AREAS.find(area => area.id === "33");
  const area34 = MAP_AREAS.find(area => area.id === "34");
  assert.equal(area33.name, "Richmond Barracks");
  assert.equal(area33.source, "Rulebook §12.2.10");
  assert.equal(area34.name, "Richmond Barracks");
  assert.equal(area34.source, "Rulebook §12.3.5");
  assert.ok(area34.note);
});
