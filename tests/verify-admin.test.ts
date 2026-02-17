import { verifyAdmin } from "../app/actions";
import { describe, it } from "node:test";
import assert from "node:assert";

describe("verifyAdmin", () => {
  it("should return false for incorrect email", async () => {
    // Ensure clean state
    delete process.env.ADMIN_EMAIL;

    const result = await verifyAdmin("wrong@email.com");
    assert.strictEqual(result.success, false);
  });

  it("should return true for correct hardcoded email (fallback)", async () => {
    delete process.env.ADMIN_EMAIL;

    const result = await verifyAdmin("marjourieraleman@gmail.com");
    assert.strictEqual(result.success, true);
  });

  it("should respect ADMIN_EMAIL env var", async () => {
    process.env.ADMIN_EMAIL = "testadmin@example.com";

    const result = await verifyAdmin("testadmin@example.com");
    assert.strictEqual(result.success, true);

    // If env var is set, fallback is ignored
    const result2 = await verifyAdmin("marjourieraleman@gmail.com");
    assert.strictEqual(result2.success, false);

    // Clean up
    delete process.env.ADMIN_EMAIL;
  });
});
