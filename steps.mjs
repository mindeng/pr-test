// Delivery verification fixture.
export function deliverySteps() {
  return ["prepare", "build", "review", "notify", "archive"];
}

export function countDeliverySteps(steps) {
  if (!Array.isArray(steps)) {
    throw new TypeError("Expected an array of steps");
  }
  for (const step of steps) {
    if (typeof step !== "string") {
      throw new TypeError("Each step must be a string");
    }
  }
  return steps.length;
}
