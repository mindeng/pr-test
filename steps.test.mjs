import assert from "node:assert/strict";
import { test } from "node:test";
import { deliverySteps } from "./steps.mjs";

test("delivery keeps the required preparation and build", () => {
  assert.deepEqual(deliverySteps().slice(0, 2), ["prepare", "build"]);
});

test("delivery reviews before notifying", () => {
  assert.ok(deliverySteps().indexOf("review") < deliverySteps().indexOf("notify"));
});
