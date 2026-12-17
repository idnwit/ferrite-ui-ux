/* Ferrite — deterministic mock data for previews. window.FeMock.
 * Seeded so screenshots are stable. Never ship in production pages. */
(function () {
  var s = 42; function rnd() { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }
  function pick(a) { return a[Math.floor(rnd() * a.length)]; }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); }
  var regions = ["hn-dc1", "sg-core", "hn-edge", "fra-02"];
  var statuses = [["ok", "Healthy"], ["ok", "Healthy"], ["ok", "Healthy"], ["warn", "High load"], ["err", "Unreachable"], ["off", "Drained"]];
  var nodes = [];
  for (var i = 1; i <= 48; i++) {
    var st = pick(statuses), r = pick(regions);
    nodes.push({
      id: "node-" + String(i).padStart(3, "0"), name: r + "-" + String(i).padStart(2, "0"),
      ip: "10." + (i % 4) + "." + Math.floor(i / 4) + "." + (10 + i), region: r, level: st[0], status: st[1],
      cpu: st[0] === "err" ? null : +(20 + rnd() * 75).toFixed(1), mem: st[0] === "err" ? null : +(4 + rnd() * 28).toFixed(1),
      p99: st[0] === "err" ? null : +(0.6 + rnd() * (st[0] === "warn" ? 9 : 3)).toFixed(2),
      version: pick(["v2.14.0", "v2.14.0", "v2.13.2"]), uptime: Math.floor(rnd() * 60) + "d " + Math.floor(rnd() * 24) + "h"
    });
  }
  var msgs = [
    ["info", "replica sync complete shard=12 lag=0ms"], ["debug", "gc pause 1.2ms heap=412MiB"], ["info", "GET /v1/nodes 200 14ms"],
    ["warn", "p99 above slo target=5ms observed=7.2ms"], ["info", "lease renewed holder=hn-edge-02"], ["error", "health check timeout peer=10.2.0.7:7400"],
    ["info", "deploy v2.14.0 rolled 12/48"], ["debug", "conn pool size=64 idle=51"]
  ];
  function series(n, base, amp) { var out = [], v = base; for (var i = 0; i < n; i++) { v += (rnd() - 0.5) * amp; v = Math.max(0, v); out.push(+v.toFixed(2)); } return out; }
  function logLine(t) { var m = pick(msgs), d = new Date(Date.UTC(2026, 11, 17, 14, 2, 11) + (t || 0) * 1000); return { ts: d.toISOString().substr(11, 12), level: m[0], msg: m[1] }; }
  var events = [
    { ts: "14:02:11", level: "err", title: "sg-core-07 unreachable", meta: "health check failed 3/3" },
    { ts: "13:58:40", level: "warn", title: "hn-edge-02 p99 above SLO", meta: "7.20 ms > 5.00 ms" },
    { ts: "13:41:02", level: "ok", title: "Deploy v2.14.0 completed", meta: "48/48 nodes · by giang" },
    { ts: "13:12:55", level: "info", title: "Node fra-02-31 drained", meta: "maintenance window" },
    { ts: "12:00:00", level: "off", title: "Snapshot snap-0412 created", meta: "12.1 GiB · scheduled" }
  ];
  window.FeMock = { rnd: rnd, pick: pick, fmt: fmt, nodes: nodes, series: series, logLine: logLine, events: events };
})();
