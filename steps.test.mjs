// Shared delivery fixture.
import assert from "node:assert/strict";
import { test } from "node:test";
import { countDeliverySteps, deliverySteps, isFirstDeliveryStep } from "./steps.mjs";

test("delivery keeps the required preparation and build", () => {
  assert.deepEqual(deliverySteps().slice(0, 2), ["prepare", "build"]);
});

test("delivery reviews before notifying", () => {
  const steps = deliverySteps();
  const reviewIndex = steps.indexOf("review");
  const notifyIndex = steps.indexOf("notify");

  assert.notEqual(reviewIndex, -1, "delivery must include a review step");
  assert.notEqual(notifyIndex, -1, "delivery must include a notify step");
  assert.ok(reviewIndex < notifyIndex, "review must come before notify");
});

test("delivery has exactly one review step", () => {
  assert.equal(deliverySteps().filter(step => step === "review").length, 1);
});

test("delivery notifies exactly once", () => {
  assert.equal(deliverySteps().filter(step => step === "notify").length, 1);
});

test("countDeliverySteps counts every step including repeats", () => {
  assert.equal(countDeliverySteps(["prepare", "build", "build"]), 3);
});

test("countDeliverySteps returns zero for an empty array", () => {
  assert.equal(countDeliverySteps([]), 0);
});

test("countDeliverySteps rejects non-array inputs", () => {
  assert.throws(() => countDeliverySteps("build"), TypeError);
  assert.throws(() => countDeliverySteps({ length: 0 }), TypeError);
});

test("countDeliverySteps rejects arrays with non-string elements", () => {
  assert.throws(() => countDeliverySteps(["build", 42]), TypeError);
  assert.throws(() => countDeliverySteps([null]), TypeError);

  const steps = [42];
  steps[Symbol.iterator] = function* () {};
  assert.throws(() => countDeliverySteps(steps), TypeError);
});

test("isFirstDeliveryStep accepts both signs of numeric zero", () => {
  assert.equal(isFirstDeliveryStep(0), true);
  assert.equal(isFirstDeliveryStep(-0), true);
});

test("isFirstDeliveryStep rejects nonzero numbers and other types without coercion", () => {
  for (const index of [1, -1, "0", "", null, undefined, false, 0n, Object.create(null)]) {
    assert.equal(isFirstDeliveryStep(index), false);
  }
});
