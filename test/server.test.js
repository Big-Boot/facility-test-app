import assert from "node:assert/strict";
import { createServer } from "node:http";
import test from "node:test";
import { createRequestHandler, handleRequest } from "../server.js";

async function startTestServer(handler = handleRequest) {
  const server = createServer(handler);
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();
  return { server, baseUrl: `http://127.0.0.1:${port}` };
}

test("home page shows the injected current UTC time as ISO 8601", async () => {
  const fixedNow = new Date("2026-12-15T21:50:00.000Z");
  const { server, baseUrl } = await startTestServer(createRequestHandler(() => fixedNow));
  try {
    const response = await fetch(`${baseUrl}/`);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type"), /^text\/html/);
    const body = await response.text();
    assert.match(body, /Facility test app/);
    assert.match(body, /<time datetime="2026-12-15T21:50:00\.000Z">2026-12-15T21:50:00\.000Z<\/time>/);
  } finally {
    server.close();
  }
});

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
