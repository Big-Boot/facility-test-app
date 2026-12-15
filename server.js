import { createServer } from "node:http";
import { pathToFileURL } from "node:url";

const port = Number(process.env.PORT ?? 3000);

export function handleRequest(request, response) {
  if (request.url === "/health") {
    response.writeHead(200, { "content-type": "application/json" });
    response.end(JSON.stringify({ status: "ok" }));
    return;
  }
  if (request.url === "/") {
    response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    response.end("<h1>Facility test app</h1><p>It works.</p>");
    return;
  }
  response.writeHead(404, { "content-type": "application/json" });
  response.end(JSON.stringify({ error: "not found" }));
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  createServer(handleRequest).listen(port, () => {
    console.log(`Listening on http://localhost:${port}`);
  });
}
