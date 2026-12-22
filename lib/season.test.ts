import assert from "node:assert/strict";
import test from "node:test";

import { randomLayout, seasonKey } from "./season";

const on = (m: number, d: number) => seasonKey(new Date(2026, m - 1, d));

test("holidays override the calendar season", () => {
  assert.equal(on(3, 17), "stpatricks");
  assert.equal(on(7, 4), "july4");
  assert.equal(on(9, 20), "oktoberfest");
  assert.equal(on(10, 31), "halloween");
  assert.equal(on(12, 22), "christmas");
});

test("calendar seasons and the year wrap", () => {
  assert.equal(on(12, 27), "winter");
  assert.equal(on(1, 15), "winter");
  assert.equal(on(4, 15), "spring");
  assert.equal(on(8, 1), "summer");
  assert.equal(on(11, 10), "fall");
});

test("every day of a leap year maps to a known season", () => {
  const known = new Set(["winter", "spring", "summer", "fall", "stpatricks",
    "july4", "oktoberfest", "halloween", "christmas"]);
  for (let day = 0; day < 366; day++) {
    assert.ok(known.has(seasonKey(new Date(2028, 0, 1 + day))));
  }
});

test("random layout keeps each layer in its own corner", () => {
  for (let i = 0; i < 200; i++) {
    const v: Record<string, string> = {};
    randomLayout({ setProperty: (k, val) => (v[k] = val) });
    for (const n of [1, 2]) {
      const first = n === 1;
      // Mirrored on an axis exactly when anchored to the opposite edge.
      assert.equal(v[`--a${n}x`] === (first ? "left" : "right"), v[`--f${n}x`] === "1");
      assert.equal(v[`--a${n}y`] === (first ? "top" : "bottom"), v[`--f${n}y`] === "1");
      const shift = parseInt(v[`--s${n}`], 10);
      assert.ok(shift >= -80 && shift <= 200);
    }
  }
});
