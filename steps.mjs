// Delivery verification fixture.
export function deliverySteps() {
  return ["prepare", "build", "review", "notify", "archive"];
}

export function countDeliverySteps(steps) {
  return steps.length;
}
