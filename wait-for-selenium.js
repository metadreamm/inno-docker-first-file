const http = require("http");

const url = new URL(process.env.SELENIUM_URL || "http://selenium:4444");
const statusPath = "/status";

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitReady(timeoutMs = 60000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      await new Promise((resolve, reject) => {
        const req = http.get({ hostname: url.hostname, port: url.port, path: statusPath, timeout: 2000 }, (res) =>
          res.statusCode === 200 ? resolve() : reject(new Error("Not ready")),
        );
        req.on("error", reject);
        req.on("timeout", () => req.destroy(new Error("timeout")));
      });
      return;
    } catch (_) {
      await sleep(1000);
    }
  }
  throw new Error("Selenium not ready in time");
}

waitReady()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
