import { describe, test } from "node:test";
import assert from "node:assert";
import { updateWorkingHours, validateWorkingHours } from "./working-hours.js"; // Note: .js extension for ES modules in Node

describe("Working Hours Logic", () => {
  describe("updateWorkingHours", () => {
    test("updates start time correctly", () => {
      const initial = { start: "09:00", end: "18:00" };
      const updated = updateWorkingHours(initial, { start: "10:00" });
      assert.strictEqual(updated.start, "10:00");
      assert.strictEqual(updated.end, "18:00");
    });

    test("updates end time correctly", () => {
      const initial = { start: "09:00", end: "18:00" };
      const updated = updateWorkingHours(initial, { end: "17:00" });
      assert.strictEqual(updated.start, "09:00");
      assert.strictEqual(updated.end, "17:00");
    });
  });

  describe("validateWorkingHours", () => {
    test("validates correct hours", () => {
      assert.strictEqual(validateWorkingHours({ start: "09:00", end: "18:00" }), true);
    });

    test("invalidates when start is after end", () => {
      assert.strictEqual(validateWorkingHours({ start: "19:00", end: "18:00" }), false);
    });

    test("invalidates when start equals end", () => {
      assert.strictEqual(validateWorkingHours({ start: "18:00", end: "18:00" }), false);
    });

    test("invalidates empty start time", () => {
      assert.strictEqual(validateWorkingHours({ start: "", end: "18:00" }), false);
    });

    test("invalidates empty end time", () => {
      assert.strictEqual(validateWorkingHours({ start: "09:00", end: "" }), false);
    });
  });
});
