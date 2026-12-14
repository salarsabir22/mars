// A stand-in for the MARS dashboard during end-to-end tests. The website has no
// plant data of its own, so the build and the server under test read the
// catalogue from here: the dashboard's seed file, served as /api/catalogue.
// Enquiries and messages are accepted and thrown away, so a test run never
// writes to a real dashboard.
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const seed = readFileSync(
  join(here, "..", "..", "..", "dashboard", "database", "data", "plants.raw.json"),
  "utf8",
);
const port = Number(process.env.MOCK_DASHBOARD_PORT ?? 8787);
const key = process.env.MOCK_DASHBOARD_KEY ?? "e2e-key";

createServer((request, response) => {
  const path = new URL(request.url ?? "/", "http://localhost").pathname;
  const send = (status, body) => {
    response.writeHead(status, { "Content-Type": "application/json" });
    response.end(typeof body === "string" ? body : JSON.stringify(body));
  };

  if (path === "/up") return send(200, { ok: true });
  if (request.headers["x-api-key"] !== key) return send(401, { message: "Unauthorised" });

  if (request.method === "GET" && path === "/api/catalogue") return send(200, seed);
  if (
    request.method === "POST" &&
    (path === "/api/enquiries" || path === "/api/messages")
  ) {
    request.resume();
    return request.on("end", () => send(201, { id: 1 }));
  }
  return send(404, { message: "Not found" });
}).listen(port, "127.0.0.1", () => {
  console.log(`mock dashboard on http://127.0.0.1:${port}`);
});
