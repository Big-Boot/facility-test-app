import assert from "node:assert/strict";
import { createServer } from "node:http";
import test from "node:test";
import { handleRequest } from "../server.js";

async function startTestServer() {
  const server = createServer(handleRequest);
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();
  return { server, baseUrl: `http://127.0.0.1:${port}` };
}

test("health endpoint reports ok", async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const response = await fetch(`${baseUrl}/health`);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { status: "ok" });
  } finally {
    server.close();
  }
});

test("unknown paths return 404", async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const response = await fetch(`${baseUrl}/missing`);
    assert.equal(response.status, 404);
  } finally {
    server.close();
  }
});
