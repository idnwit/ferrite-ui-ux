// Renders every components/*/index.html and layouts/*/index.html to index.dark.png + index.light.png
// using a local headless Chrome over the DevTools protocol (no npm deps; Node >= 22).
// Usage: node scripts/screenshot.mjs [filter]      e.g. node scripts/screenshot.mjs button
import { spawn } from "node:child_process";
import { readdirSync, existsSync, writeFileSync, mkdtempSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";

const ROOT = resolve(import.meta.dirname, "..");
const CHROME = process.env.CHROME || ["google-chrome", "chromium", "chromium-browser"].find(Boolean);
const filter = process.argv[2] || "";
const pages = [];
for (const kind of ["components", "layouts"]) {
  const dir = join(ROOT, kind);
  if (!existsSync(dir)) continue;
  for (const name of readdirSync(dir)) {
    const f = join(dir, name, "index.html");
    if (existsSync(f) && name.includes(filter)) pages.push({ dir: join(dir, name), file: f, kind });
  }
}
const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${port}`, "--hide-scrollbars", "--no-first-run",
  `--user-data-dir=${mkdtempSync(join(tmpdir(), "fe-shot-"))}`, "--allow-file-access-from-files", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let wsUrl;
for (let i = 0; i < 50 && !wsUrl; i++) { await sleep(200); try { const t = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); wsUrl = t.find((x) => x.type === "page")?.webSocketDebuggerUrl; } catch {} }
if (!wsUrl) { console.error("chrome did not start"); chrome.kill(); process.exit(1); }
const ws = new WebSocket(wsUrl); await new Promise((r) => (ws.onopen = r));
let id = 0; const pending = new Map(); const waiters = [];
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); } else if (d.method) waiters.forEach((w) => w(d)); };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const once = (ev) => new Promise((r) => { const w = (d) => { if (d.method === ev) { waiters.splice(waiters.indexOf(w), 1); r(d); } }; waiters.push(w); });
await send("Page.enable");
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
for (const p of pages) {
  for (const theme of ["dark", "light"]) {
    const width = p.kind === "layouts" ? 1440 : 1200;
    await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: false });
    const loaded = once("Page.loadEventFired");
    await send("Page.navigate", { url: "file://" + p.file + `?theme=${theme}&shot=1` });
    await loaded; await sleep(400);
    const { result } = await send("Runtime.evaluate", { expression: "Math.ceil(Math.max(document.documentElement.scrollHeight, document.body.scrollHeight))", returnByValue: true }).then((r) => r.result);
    const h = p.kind === "layouts" ? 900 : Math.min(result.value, 6000);
    await send("Emulation.setDeviceMetricsOverride", { width, height: h, deviceScaleFactor: 1, mobile: false });
    await sleep(150);
    const shot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
    writeFileSync(join(p.dir, `index.${theme}.png`), Buffer.from(shot.result.data, "base64"));
  }
  console.log("shot", p.dir.replace(ROOT + "/", ""));
}
ws.close(); chrome.kill();
