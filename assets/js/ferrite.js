/* Ferrite — shared behaviors. Plain JS, no dependencies, no build.
 * Everything is opt-in through data attributes, so server-rendered HTML works unchanged.
 * Exposes window.Ferrite = { theme(t), toast(opts), openDialog(el), closeDialog(el), copy(text, btn), reducedMotion() }.
 * Events: fe:theme (document, detail "dark"|"light"), fe:change (segmented / tabs, bubbles), fe:done (after data-fe-busy).
 * URL: ?theme=dark|light forces the theme; ?shot sets html[data-shot] (hides demo chrome for screenshots).
 * Chart rendering helpers live in ferrite-charts.js (window.FeLayout); mock data in mock.js (demo only).
 *
 *  data-fe-theme-toggle            button: toggles html[data-theme] dark/light (persisted)
 *  role="tablist" (.fe-tabs)       tabs: click/arrow keys switch aria-selected + aria-controls panels
 *  data-fe-open="#id"              opens a <dialog> (dialog, drawer, cmdk) by selector
 *  data-fe-close                   closes the nearest <dialog>
 *  data-fe-menu                    on a .fe-dropdown: trigger toggles .fe-menu / .fe-popover, Esc/outside closes
 *  .fe-seg                         segmented control: single aria-pressed
 *  data-fe-sortable                on a table: click th[data-sort] to sort (aria-sort)
 *  data-fe-selectable              on a table: header checkbox + row checkboxes + [data-fe-bulkbar]
 *  data-fe-copy="text"             copies text, shows "copied"
 *  data-fe-busy                    button: sets aria-busy for data-fe-busy ms (demo of async action)
 *  data-fe-confirm="phrase"        on a dialog input: enables [data-fe-confirm-target] when value matches
 *  data-fe-cmdk                    on a <dialog class="fe-cmdk">: filter + keyboard nav; Ctrl/Cmd+K opens it
 *  data-fe-toast='{"level","title","body","tag"}'  click: shows a toast (JSON or plain title text)
 *  [data-fe-bulkbar]               bar shown while rows are selected in a data-fe-selectable table (count in .fe-bulkbar__count)
 */
(function () {
  "use strict";
  var KEY = "ferrite-theme";
  var root = document.documentElement;
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- theme ---------- */
  function setTheme(t) {
    root.setAttribute("data-theme", t);
    try { localStorage.setItem(KEY, t); } catch (e) {}
    document.querySelectorAll("[data-fe-theme-toggle]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(t === "light"));
      b.textContent = t === "dark" ? "Light theme" : "Dark theme";
    });
    document.dispatchEvent(new CustomEvent("fe:theme", { detail: t }));
  }
  var saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  var q = new URLSearchParams(location.search).get("theme");
  if (q === "dark" || q === "light") saved = q;
  if (saved) root.setAttribute("data-theme", saved);
  if (new URLSearchParams(location.search).has("shot")) root.setAttribute("data-shot", "");
  if (!root.getAttribute("data-theme")) root.setAttribute("data-theme", "dark");

  /* ---------- toast ---------- */
  function toast(opts) {
    opts = typeof opts === "string" ? { title: opts } : opts || {};
    var host = document.querySelector(".fe-toasts");
    if (!host) { host = document.createElement("div"); host.className = "fe-toasts"; host.setAttribute("role", "region"); host.setAttribute("aria-label", "Notifications"); document.body.appendChild(host); }
    var el = document.createElement("div");
    el.className = "fe-toast"; el.dataset.level = opts.level || "info";
    el.setAttribute("role", opts.level === "err" ? "alert" : "status");
    el.innerHTML = '<span class="fe-toast__tag"></span><div><div class="fe-toast__title"></div><div class="fe-toast__body"></div></div><button class="fe-close" aria-label="Dismiss">×</button>';
    el.querySelector(".fe-toast__tag").textContent = opts.tag || el.dataset.level;
    el.querySelector(".fe-toast__title").textContent = opts.title || "";
    var body = el.querySelector(".fe-toast__body");
    if (opts.body) body.textContent = opts.body; else body.remove();
    if (opts.action) {
      var a = document.createElement("button"); a.className = "fe-btn fe-btn--sm fe-toast__action"; a.textContent = opts.action.label;
      a.onclick = function () { opts.action.run && opts.action.run(); el.remove(); };
      el.children[1].appendChild(a);
    }
    el.querySelector(".fe-close").onclick = function () { el.remove(); };
    host.appendChild(el);
    var ms = opts.duration === 0 ? 0 : (opts.duration || (opts.level === "err" ? 0 : 5000));
    if (ms) { var t = setTimeout(function () { el.remove(); }, ms); el.addEventListener("mouseenter", function () { clearTimeout(t); }); }
    return el;
  }

  /* ---------- dialogs ---------- */
  var lastFocus = null;
  function openDialog(sel) {
    var d = typeof sel === "string" ? document.querySelector(sel) : sel;
    if (!d) return; lastFocus = document.activeElement;
    d.showModal();
    var f = d.querySelector("[autofocus], .fe-cmdk__input, input, select, textarea") ; if (f) f.focus();
  }
  function closeDialog(d) { if (d && d.open) d.close(); }

  /* ---------- copy ---------- */
  function copy(text, btn) {
    var done = function () { if (!btn) return; var o = btn.textContent; btn.dataset.state = "copied"; btn.textContent = "copied"; setTimeout(function () { btn.textContent = o; delete btn.dataset.state; }, 1200); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, done); else done();
  }

  /* ---------- delegated clicks ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target;
    var el;
    if ((el = t.closest("[data-fe-theme-toggle]"))) { setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark"); return; }
    if ((el = t.closest("[data-fe-open]"))) { e.preventDefault(); closeMenus(); openDialog(el.getAttribute("data-fe-open")); return; }
    if ((el = t.closest("[data-fe-close]"))) { closeDialog(el.closest("dialog")); return; }
    if ((el = t.closest("[data-fe-copy]"))) { copy(el.getAttribute("data-fe-copy"), el); return; }
    if ((el = t.closest("[data-fe-toast]"))) { var p = {}; try { p = JSON.parse(el.getAttribute("data-fe-toast")); } catch (x) { p = { title: el.getAttribute("data-fe-toast") }; } toast(p); }
    if ((el = t.closest("button[data-fe-busy]"))) {
      el.setAttribute("aria-busy", "true");
      setTimeout(function () { el.removeAttribute("aria-busy"); el.dispatchEvent(new CustomEvent("fe:done", { bubbles: true })); }, +el.getAttribute("data-fe-busy") || 1200);
    }
    /* dropdown / popover */
    var dd = t.closest("[data-fe-menu]");
    document.querySelectorAll("[data-fe-menu]").forEach(function (m) {
      if (m === dd) return;
      var pane = m.querySelector(".fe-menu, .fe-popover"); if (pane && !pane.hidden) { pane.hidden = true; var tr = m.querySelector("[aria-expanded]"); if (tr) tr.setAttribute("aria-expanded", "false"); }
    });
    if (dd) {
      var trig = dd.querySelector("[aria-haspopup]");
      var pane = dd.querySelector(".fe-menu, .fe-popover");
      if (trig && trig.contains(t)) {
        pane.hidden = !pane.hidden; trig.setAttribute("aria-expanded", String(!pane.hidden));
        if (!pane.hidden) { var first = pane.querySelector(".fe-menu__item:not([aria-disabled=true]), input, button"); if (first) first.focus(); }
      } else if (t.closest(".fe-menu__item")) { pane.hidden = true; trig && trig.setAttribute("aria-expanded", "false"); trig && trig.focus(); }
    }
    /* segmented */
    if ((el = t.closest(".fe-seg button"))) {
      el.parentNode.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b === el)); });
      el.parentNode.dispatchEvent(new CustomEvent("fe:change", { bubbles: true, detail: el.value || el.textContent }));
    }
    /* tabs */
    if ((el = t.closest('[role="tab"]'))) selectTab(el);
    /* sort */
    if ((el = t.closest("table[data-fe-sortable] th[data-sort]"))) sortBy(el);
  });

  function closeMenus() {
    document.querySelectorAll("[data-fe-menu]").forEach(function (m) { var p = m.querySelector(".fe-menu, .fe-popover"); if (p && !p.hidden) { p.hidden = true; var tr = m.querySelector("[aria-expanded]"); if (tr) tr.setAttribute("aria-expanded", "false"); } });
  }
  /* backdrop click closes dialogs */
  document.addEventListener("mousedown", function (e) {
    var d = e.target;
    if (d.tagName === "DIALOG" && d.open) {
      var r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
    }
  });
  document.addEventListener("close", function (e) { if (e.target.tagName === "DIALOG" && lastFocus) { try { lastFocus.focus(); } catch (x) {} } }, true);

  /* ---------- keyboard ---------- */
  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      var c = document.querySelector("dialog[data-fe-cmdk]"); if (c) { e.preventDefault(); c.open ? c.close() : openDialog(c); }
    }
    if (e.key === "Escape") {
      document.querySelectorAll("[data-fe-menu]").forEach(function (m) { var p = m.querySelector(".fe-menu, .fe-popover"); if (p && !p.hidden) { p.hidden = true; var tr = m.querySelector("[aria-haspopup]"); tr && tr.setAttribute("aria-expanded", "false"); tr && tr.focus(); } });
    }
    var menu = e.target.closest && e.target.closest(".fe-menu");
    if (menu && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault();
      var items = [].slice.call(menu.querySelectorAll(".fe-menu__item:not([aria-disabled=true])"));
      var i = items.indexOf(document.activeElement); i = (i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length; items[i].focus();
    }
    var sth = e.target.closest && e.target.closest("table[data-fe-sortable] th[data-sort]");
    if (sth && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); sortBy(sth); }
    var tab = e.target.closest && e.target.closest('[role="tab"]');
    if (tab && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      var tabs = [].slice.call(tab.parentNode.querySelectorAll('[role="tab"]'));
      var j = (tabs.indexOf(tab) + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
      tabs[j].focus(); selectTab(tabs[j]);
    }
  });

  function selectTab(tab) {
    var list = tab.closest('[role="tablist"]'); if (!list) return;
    list.querySelectorAll('[role="tab"]').forEach(function (t) {
      var on = t === tab; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1;
      var id = t.getAttribute("aria-controls"); var p = id && document.getElementById(id); if (p) p.hidden = !on;
    });
    list.dispatchEvent(new CustomEvent("fe:change", { bubbles: true, detail: tab.textContent.trim() }));
  }

  /* ---------- table sort ---------- */
  function sortBy(th) {
    var table = th.closest("table"), idx = [].indexOf.call(th.parentNode.children, th);
    var dir = th.getAttribute("aria-sort") === "ascending" ? "descending" : "ascending";
    th.parentNode.querySelectorAll("th").forEach(function (h) { if (h !== th && h.hasAttribute("data-sort")) h.setAttribute("aria-sort", "none"); });
    th.setAttribute("aria-sort", dir);
    var num = th.getAttribute("data-sort") === "num";
    var tb = table.tBodies[0], rows = [].slice.call(tb.rows);
    rows.sort(function (a, b) {
      var x = a.cells[idx].getAttribute("data-value") || a.cells[idx].textContent.trim();
      var y = b.cells[idx].getAttribute("data-value") || b.cells[idx].textContent.trim();
      var r = num ? (parseFloat(x.replace(/[^\d.-]/g, "")) || -Infinity) - (parseFloat(y.replace(/[^\d.-]/g, "")) || -Infinity) : x.localeCompare(y, undefined, { numeric: true });
      return dir === "ascending" ? r : -r;
    });
    rows.forEach(function (r) { tb.appendChild(r); });
  }

  /* ---------- selectable tables ---------- */
  document.addEventListener("change", function (e) {
    var t = e.target, table = t.closest && t.closest("table[data-fe-selectable]");
    if (table && t.matches(".fe-check")) {
      var all = table.querySelector("thead .fe-check");
      var boxes = [].slice.call(table.querySelectorAll("tbody .fe-check"));
      if (t === all) boxes.forEach(function (b) { b.checked = all.checked; });
      boxes.forEach(function (b) { var tr = b.closest("tr"); if (b.checked) tr.setAttribute("aria-selected", "true"); else tr.removeAttribute("aria-selected"); });
      var n = boxes.filter(function (b) { return b.checked; }).length;
      if (all) { all.checked = n === boxes.length && n > 0; all.indeterminate = n > 0 && n < boxes.length; }
      var bar = document.querySelector(table.getAttribute("data-fe-bulkbar") || "[data-fe-bulkbar]");
      if (bar) { bar.hidden = n === 0; var c = bar.querySelector(".fe-bulkbar__count"); if (c) c.textContent = n + " selected"; }
    }
  });

  /* ---------- confirm-by-typing ---------- */
  document.addEventListener("input", function (e) {
    var t = e.target;
    if (t.hasAttribute && t.hasAttribute("data-fe-confirm")) {
      var ok = t.value === t.getAttribute("data-fe-confirm");
      var btn = t.closest("dialog, form").querySelector("[data-fe-confirm-target]");
      if (btn) btn.disabled = !ok;
    }
    var cm = t.closest && t.closest("dialog[data-fe-cmdk]");
    if (cm && t.classList.contains("fe-cmdk__input")) filterCmdk(cm, t.value);
  });
  function filterCmdk(cm, v) {
    v = v.toLowerCase(); var first = null;
    cm.querySelectorAll(".fe-cmdk__item").forEach(function (it) {
      var show = it.textContent.toLowerCase().indexOf(v) >= 0; it.hidden = !show; it.setAttribute("aria-selected", "false");
      if (show && !first) first = it;
    });
    cm.querySelectorAll(".fe-cmdk__group").forEach(function (g) {
      var n = g.nextElementSibling, any = false; while (n && !n.classList.contains("fe-cmdk__group")) { if (!n.hidden) any = true; n = n.nextElementSibling; } g.hidden = !any;
    });
    if (first) first.setAttribute("aria-selected", "true");
    var empty = cm.querySelector(".fe-cmdk__empty"); if (empty) empty.hidden = !!first;
  }
  document.addEventListener("keydown", function (e) {
    var cm = e.target.closest && e.target.closest("dialog[data-fe-cmdk]"); if (!cm) return;
    var items = [].slice.call(cm.querySelectorAll(".fe-cmdk__item:not([hidden])"));
    var cur = items.findIndex(function (i) { return i.getAttribute("aria-selected") === "true"; });
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault(); if (!items.length) return;
      cur = (cur + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
      items.forEach(function (i, k) { i.setAttribute("aria-selected", String(k === cur)); }); items[cur].scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && items[cur]) { e.preventDefault(); items[cur].click(); }
  });
  document.addEventListener("click", function (e) {
    var it = e.target.closest(".fe-cmdk__item"); if (!it) return;
    var cm = it.closest("dialog"); if (cm) cm.close(); toast({ level: "info", tag: "run", title: it.querySelector("span") ? it.querySelector("span").textContent : it.textContent.trim() });
  });

  document.addEventListener("DOMContentLoaded", function () {
    setTheme(root.getAttribute("data-theme"));
    document.querySelectorAll("table[data-fe-sortable] th[data-sort]").forEach(function (h) { if (!h.hasAttribute("tabindex")) h.tabIndex = 0; if (!h.hasAttribute("aria-sort")) h.setAttribute("aria-sort", "none"); });
    document.querySelectorAll('[role="tablist"]').forEach(function (l) { var s = l.querySelector('[aria-selected="true"]') || l.querySelector('[role="tab"]'); if (s) selectTab(s); });
  });

  window.Ferrite = { theme: setTheme, toast: toast, openDialog: openDialog, closeDialog: closeDialog, copy: copy, reducedMotion: function () { return !!(reduced && reduced.matches); } };
})();
