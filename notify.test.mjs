import assert from "node:assert/strict";
import { test } from "node:test";
import { deliverySteps } from "./steps.mjs";

test("delivery notifies subscribers", () => assert(deliverySteps().includes("notify")));
