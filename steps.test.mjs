import assert from "node:assert/strict";
import { test } from "node:test";
import { deliverySteps } from "./steps.mjs";

test("delivery keeps the required preparation and build", () => {
  assert.deepEqual(deliverySteps().slice(0, 2), ["prepare", "build"]);
});

test("delivery runs each fixture step once", () => {
  const steps = deliverySteps();
  assert.equal(new Set(steps).size, steps.length);
});
