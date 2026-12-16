import { createServer } from "node:http";
import { pathToFileURL } from "node:url";

const port = Number(process.env.PORT ?? 3000);

export function createRequestHandler(now = () => new Date()) {
  return function handleRequest(request, response) {
    if (request.url === "/health") {
      response.writeHead(200, { "content-type": "application/json" });
      response.end(JSON.stringify({ status: "ok" }));
      return;
    }
    if (request.url === "/") {
      const timestamp = now().toISOString();
      response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      response.end(
        `<h1>Facility test app</h1><p>It works.</p><p>Current UTC time: <time datetime="${timestamp}">${timestamp}</time></p>`,
      );
      return;
    }
    response.writeHead(404, { "content-type": "application/json" });
    response.end(JSON.stringify({ error: "not found" }));
  };
}

export const handleRequest = createRequestHandler();

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  createServer(handleRequest).listen(port, () => {
    console.log(`Listening on http://localhost:${port}`);
  });
}
