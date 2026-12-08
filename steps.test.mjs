import assert from "node:assert/strict";
import { test } from "node:test";
import { deliverySteps } from "./steps.mjs";

test("delivery keeps the required preparation and build", () => {
  assert.deepEqual(deliverySteps().slice(0, 2), ["prepare", "build"]);
});

// OpenCode delivery fixture.
