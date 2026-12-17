#!/usr/bin/env python3
"""Build fleet.html, fleet.json and docs/components.md (gallery of all components and layouts) from components/*/index.md and layouts/*/index.md."""
import os, re, html, json
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
items = []
for kind in ("components", "layouts"):
    base = os.path.join(D, kind)
    if not os.path.isdir(base): continue
    for slug in sorted(os.listdir(base)):
        md = os.path.join(base, slug, "index.md")
        if not os.path.exists(md): continue
        text = open(md, encoding="utf-8").read()
        title = (re.search(r"^#\s+(.+)$", text, re.M) or [None, slug])[1].strip()
        body = text.split("\n", 1)[1] if "\n" in text else ""
        summary = next((l.strip() for l in body.split("\n") if l.strip() and not l.startswith(("#", "-", "|", ">", "`"))), "")
        cat = re.search(r"\*\*Category:\*\*\s*([^·\n]+)", text)
        cat = cat.group(1).strip() if cat else ("Layout" if kind == "layouts" else "Other")
        items.append({"kind": kind, "slug": slug, "title": title, "summary": re.sub(r"[*`]", "", summary), "cat": cat})
cats = []
for it in items:
    if it["cat"] not in cats: cats.append(it["cat"])
def card(it):
    p = f'{it["kind"]}/{it["slug"]}/'
    return f'''<article class="fl-card" data-kind="{it["kind"]}" data-cat="{html.escape(it["cat"])}" data-q="{html.escape((it["title"]+" "+it["summary"]+" "+it["cat"]).lower())}">
  <a class="fl-thumb" href="{p}index.html" aria-label="Open {html.escape(it["title"])}"><img loading="lazy" alt="" data-dark="{p}index.dark.png" data-light="{p}index.light.png" src="{p}index.dark.png"></a>
  <div class="fl-meta"><div class="fl-row"><h3>{html.escape(it["title"])}</h3><span class="fe-badge">{html.escape(it["cat"])}</span></div>
  <p>{html.escape(it["summary"])}</p>
  <div class="fl-links"><a href="{p}index.html">Live</a><a href="{p}index.md">index.md</a><a href="{p}index.dark.png">dark.png</a><a href="{p}index.light.png">light.png</a></div></div>
</article>'''
nc = sum(1 for i in items if i["kind"] == "components"); nl = len(items) - nc
seg = "".join(f'<button aria-pressed="false" value="{html.escape(c)}">{html.escape(c)}</button>' for c in cats)
page = f'''<!doctype html>
<html lang="en" data-theme="dark">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ferrite — fleet</title>
<link rel="stylesheet" href="assets/css/tokens.css"><link rel="stylesheet" href="assets/css/ferrite.css">
<style>
.fl-head {{ display:flex; align-items:flex-end; justify-content:space-between; gap:var(--space-4); flex-wrap:wrap; }}
.fl-grid {{ display:grid; grid-template-columns:repeat(auto-fill, minmax(320px, 1fr)); gap:var(--space-4); }}
.fl-card {{ background:var(--surface); border:1px solid var(--line); border-radius:var(--radius-lg); overflow:hidden; display:grid; grid-template-rows:auto 1fr; }}
.fl-card[hidden] {{ display:none; }}
.fl-thumb {{ display:block; aspect-ratio:16/10; overflow:hidden; background:var(--bg); border-bottom:1px solid var(--line); }}
.fl-thumb img {{ width:100%; height:100%; object-fit:cover; object-position:top left; display:block; }}
.fl-thumb:hover img {{ opacity:.85; }}
.fl-meta {{ padding:var(--space-3) var(--space-4); display:grid; gap:var(--space-2); align-content:start; }}
.fl-row {{ display:flex; justify-content:space-between; gap:var(--space-2); align-items:center; }}
.fl-meta h3 {{ margin:0; font-size:14px; line-height:20px; font-weight:600; }}
.fl-meta p {{ margin:0; font-size:12px; line-height:16px; color:var(--ink-muted); }}
.fl-links {{ display:flex; gap:var(--space-3); font:400 12px/16px var(--font-mono); }}
.fl-docs {{ display:flex; gap:var(--space-4); font-size:13px; }}
.fl-section > h2 {{ margin:0 0 var(--space-3); }}
</style></head>
<body class="fe-root">
<main class="fe-main" style="max-width:1600px;margin:0 auto">
  <div class="fl-head">
    <div><div class="fe-pagehead__crumb">design system / fleet</div>
      <h1 class="fe-pagehead__title"><span class="fe-mark" style="width:10px;height:10px;background:var(--accent);border-radius:var(--radius-sm);display:inline-block"></span>ferrite</h1>
      <div class="fl-docs" style="margin-top:var(--space-2)"><a href="README.md">README</a><a href="docs/principles.md">Principles</a><a href="docs/design-system.md">How it works</a><a href="docs/tokens.md">Tokens</a><a href="docs/components.md">Index</a><a href="tokens/tokens.json">tokens.json</a></div></div>
    <div class="fe-toolbar">
      <span class="fe-muted fe-num" id="count" style="font-size:12px">{nc} components · {nl} layouts</span>
      <div class="fe-search"><input class="fe-input" id="q" type="search" placeholder="Filter" aria-label="Filter components"><kbd class="fe-kbd">/</kbd></div>
      <button class="fe-btn" data-fe-theme-toggle>Light theme</button>
    </div>
  </div>
  <div class="fe-seg" id="cats" role="group" aria-label="Category"><button aria-pressed="true" value="">All</button>{seg}</div>
  <section class="fl-section"><h2 class="fe-label-text">Components</h2><div class="fl-grid">{"".join(card(i) for i in items if i["kind"]=="components")}</div></section>
  <section class="fl-section"><h2 class="fe-label-text">Layouts</h2><div class="fl-grid">{"".join(card(i) for i in items if i["kind"]=="layouts")}</div></section>
  <p class="fe-empty__body" id="none" hidden>No match. Clear the filter.</p>
</main>
<script src="assets/js/ferrite.js"></script>
<script>
(function(){{
  var q=document.getElementById("q"), cat="";
  function apply(){{ var v=q.value.trim().toLowerCase(), n=0;
    document.querySelectorAll(".fl-card").forEach(function(c){{ var ok=(!v||c.dataset.q.indexOf(v)>=0)&&(!cat||c.dataset.cat===cat); c.hidden=!ok; if(ok)n++; }});
    document.querySelectorAll(".fl-section").forEach(function(s){{ s.hidden=!s.querySelector(".fl-card:not([hidden])"); }});
    document.getElementById("none").hidden=n>0; }}
  q.addEventListener("input",apply);
  document.getElementById("cats").addEventListener("fe:change",function(e){{ cat=e.target.querySelector('[aria-pressed="true"]').value; apply(); }});
  document.addEventListener("keydown",function(e){{ if(e.key==="/"&&document.activeElement!==q){{e.preventDefault();q.focus();}} }});
  function thumbs(t){{ document.querySelectorAll(".fl-thumb img").forEach(function(i){{ i.src=i.dataset[t]; }}); }}
  document.addEventListener("fe:theme",function(e){{ thumbs(e.detail); }});
  thumbs(document.documentElement.getAttribute("data-theme"));
}})();
</script>
</body></html>'''
open(os.path.join(D, "fleet.html"), "w", encoding="utf-8").write(page)
open(os.path.join(D, "fleet.json"), "w").write(json.dumps(items, indent=2))
order = ["Actions", "Inputs", "Navigation", "Structure", "Overlays", "Feedback", "Data display", "Visualization", "Layout"]
rank = lambda it: (order.index(it["cat"]) if it["cat"] in order else len(order), it["title"].lower())
md = ["# Component index", "", "Generated by `scripts/build-fleet.py` from each `index.md`. Do not edit by hand.", "",
      f"{nc} components · {nl} layouts. Visual gallery: [fleet.html](../fleet.html).", ""]
for kind, head in (("components", "Components"), ("layouts", "Layouts")):
    md += [f"## {head}", "", "| Name | Category | Summary | Doc |", "|---|---|---|---|"]
    for it in sorted((i for i in items if i["kind"] == kind), key=rank):
        md.append(f'| {it["title"]} | {it["cat"]} | {it["summary"].replace("|", "/")} | [{kind}/{it["slug"]}](../{kind}/{it["slug"]}/index.md) |')
    md.append("")
open(os.path.join(D, "docs", "components.md"), "w", encoding="utf-8").write("\n".join(md))
print(f"fleet.html: {nc} components, {nl} layouts")
