/* Ferrite — layout helpers for reference pages (layouts/*). Plain JS, no deps.
 * Renders the same markup a server would emit, so it doubles as the spec for server-side chart rendering.
 * window.FeLayout = { lineChart, bars, spark, nf }
 *
 *  FeLayout.lineChart(el, { series: [{ name, data:[..] }], labels:[..], unit:"Gbps", limit:{ value, label } })
 *     -> writes .fe-legend + <svg> with .grid/.tick/.ln/.area/.end/.hit tooltips into el (a .fe-chart)
 *  FeLayout.bars(el, values, { tips:[..], tone:function(v,i){}, h:120, axis:["a","b"] })
 *     -> writes .fe-bars__plot (+ axis) into el (a .fe-bars)
 *  FeLayout.spark(values, level) -> "<svg class=fe-spark>" string
 *  FeLayout.nf(n, digits) -> number with thin-space thousands
 */
(function () {
  "use strict";
  function nf(n, d) {
    if (n == null || isNaN(n)) return "\u2014";
    var s = (+n).toFixed(d == null ? 0 : d).split(".");
    s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f");
    return s.join(".");
  }
  function niceMax(v) {
    if (v <= 0) return 1;
    var p = Math.pow(10, Math.floor(Math.log10(v))), m = v / p;
    var step = m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10;
    return step * p;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function lineChart(el, o) {
    var W = Math.max(360, Math.round(el.clientWidth || 460)), H = o.height || 220, L = 44, R = W - 64, T = 10, B = H - 22;
    var ser = o.series, n = ser[0].data.length, unit = o.unit ? " " + o.unit : "";
    var maxV = 0; ser.forEach(function (s) { s.data.forEach(function (v) { if (v > maxV) maxV = v; }); });
    if (o.limit && o.limit.value > maxV) maxV = o.limit.value;
    var top = o.max || niceMax(maxV * 1.08), d = o.digits == null ? (top < 10 ? 1 : 0) : o.digits;
    var x = function (i) { return L + (R - L) * (n === 1 ? 0 : i / (n - 1)); };
    var y = function (v) { return B - (B - T) * (v / top); };
    var out = [];
    out.push('<line class="base" x1="' + L + '" x2="' + R + '" y1="' + B + '" y2="' + B + '"/>');
    for (var g = 0; g <= 4; g++) {
      var gv = top * g / 4, gy = y(gv).toFixed(1);
      if (g) out.push('<line class="grid" x1="' + L + '" x2="' + R + '" y1="' + gy + '" y2="' + gy + '"/>');
      out.push('<text class="tick" x="' + (L - 6) + '" y="' + (+gy + 3) + '" text-anchor="end">' + nf(gv, top < 3 ? 1 : 0) + "</text>");
    }
    var every = Math.max(1, Math.round(n / Math.max(3, Math.floor((R - L) / 80))));
    (o.labels || []).forEach(function (lb, i) { if (i % every === 0) out.push('<text class="tick" x="' + x(i).toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle">' + esc(lb) + "</text>"); });
    if (o.limit) {
      var ly = y(o.limit.value).toFixed(1);
      out.push('<line class="limit" x1="' + L + '" x2="' + R + '" y1="' + ly + '" y2="' + ly + '"/><text class="limit-lbl" x="' + (L + 4) + '" y="' + (ly - 4) + '">' + esc(o.limit.label) + "</text>");
    }
    ser.forEach(function (s, k) {
      var cls = "s" + (k + 1), pts = s.data.map(function (v, i) { return x(i).toFixed(1) + "," + y(v).toFixed(1); }).join(" ");
      if (k === 0 && o.area !== false) out.push('<polygon class="area ' + cls + '" points="' + L + "," + B + " " + pts + " " + R + "," + B + '"/>');
      out.push('<polyline class="ln ' + cls + '" points="' + pts + '"/>');
    });
    ser.forEach(function (s, k) {
      var v = s.data[n - 1], cy = y(v);
      out.push('<circle class="end s' + (k + 1) + '" cx="' + R + '" cy="' + cy.toFixed(1) + '" r="4"/><text class="lbl-strong" x="' + (R + 8) + '" y="' + (cy + 4).toFixed(1) + '">' + nf(v, d) + "</text>");
    });
    var zw = (R - L) / Math.max(1, n - 1);
    for (var i = 0; i < n; i++) {
      var xi = x(i), tw = 118, tx = xi + 8 > R - tw + 40 ? xi - tw - 8 : xi + 8, th = 18 + ser.length * 14;
      var tip = '<g class="tip"><rect x="' + tx.toFixed(1) + '" y="12" width="' + tw + '" height="' + th + '" rx="4"/><text class="t" x="' + (tx + 8).toFixed(1) + '" y="25">' + esc((o.labels || [])[i] || "") + "</text>";
      ser.forEach(function (s, k) {
        var yy = 36 + k * 14;
        tip += '<line class="key s' + (k + 1) + '" x1="' + (tx + 8).toFixed(1) + '" x2="' + (tx + 18).toFixed(1) + '" y1="' + yy + '" y2="' + yy + '"/><text class="v" x="' + (tx + 24).toFixed(1) + '" y="' + (yy + 4) + '">' + nf(s.data[i], d) + unit + "</text>";
      });
      out.push('<g class="hit" tabindex="-1"><rect class="zone" x="' + (xi - zw / 2).toFixed(1) + '" y="' + T + '" width="' + zw.toFixed(1) + '" height="' + (B - T) + '"/><line class="xh" x1="' + xi.toFixed(1) + '" x2="' + xi.toFixed(1) + '" y1="' + T + '" y2="' + B + '"/>' + tip + "</g></g>");
    }
    var legend = o.legend === false ? "" : '<div class="fe-legend">' + ser.map(function (s, k) { return '<span><i class="s' + (k + 1) + '"></i>' + esc(s.name) + "</span>"; }).join("") + "</div>";
    el.innerHTML = legend + '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(ser.map(function (s) { return s.name; }).join(", ")) + '">' + out.join("") + "</svg>";
  }

  function bars(el, vals, o) {
    o = o || {};
    var max = Math.max.apply(null, vals.concat([1e-9]));
    var html = '<div class="fe-bars__plot" style="--h:' + (o.h || 120) + 'px">';
    vals.forEach(function (v, i) {
      var tone = o.tone ? o.tone(v, i) : "", tip = o.tips ? o.tips[i] : nf(v);
      html += '<span class="fe-bar"' + (tone ? ' data-tone="' + tone + '"' : "") + ' style="--v:' + (v / max * 100).toFixed(1) + '%" tabindex="0" data-tip="' + esc(tip) + '" aria-label="' + esc(tip) + '"' + (o.clickable ? ' data-i="' + i + '" role="button"' : "") + "></span>";
    });
    html += "</div>";
    if (o.axis) html += '<div class="fe-bars__axis">' + o.axis.map(function (a) { return "<span>" + esc(a) + "</span>"; }).join("") + "</div>";
    el.innerHTML = html;
  }

  function spark(vals, level) {
    var max = Math.max.apply(null, vals), min = Math.min.apply(null, vals), n = vals.length;
    var pts = vals.map(function (v, i) { return (i * 80 / (n - 1)).toFixed(1) + "," + (18 - (v - min) / ((max - min) || 1) * 16).toFixed(1); });
    var last = pts[n - 1].split(",");
    return '<svg class="fe-spark" viewBox="0 0 80 20"' + (level ? ' data-level="' + level + '"' : "") + ' aria-hidden="true"><polyline points="' + pts.join(" ") + '"/><circle cx="' + last[0] + '" cy="' + last[1] + '" r="2"/></svg>';
  }

  window.FeLayout = { lineChart: lineChart, bars: bars, spark: spark, nf: nf, esc: esc };
})();
