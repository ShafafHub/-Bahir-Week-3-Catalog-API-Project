const test = require("node:test");
const assert = require("node:assert");

test("Check Health Endpoint", async (t) => {
  const response = await fetch("http://localhost:3000/health");
  const data = await response.json();

  assert.strictEqual(response.status, 200);
  assert.strictEqual(data.status, "ok");
});

test("Check Products List", async (t) => {
  const response = await fetch("http://localhost:3000/products");
  const data = await response.json();

  assert.strictEqual(response.status, 200);
  assert.ok(Array.isArray(data)); // check for
});
