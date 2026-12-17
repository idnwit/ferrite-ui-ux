#!/usr/bin/env python3
"""Report broken relative links in *.md and *.html (excluding _source/). Exit 1 if any."""
import os, re, sys
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
pat = {".md": re.compile(r"\]\(([^)\s]+)\)"), ".html": re.compile(r"""(?:href|src)=["']([^"'#]+)""")}
bad = 0
for root, dirs, files in os.walk(D):
    dirs[:] = [d for d in dirs if d not in ("_source", "node_modules", ".git")]
    for f in files:
        ext = os.path.splitext(f)[1]
        if ext not in pat: continue
        p = os.path.join(root, f); text = open(p, encoding="utf-8").read()
        if ext == ".md": text = re.sub(r"```.*?```", "", text, flags=re.S)
        for m in pat[ext].finditer(text):
            u = m.group(1).split("#")[0].split("?")[0]
            if not u or re.match(r"^[a-z]+:", u) or "{" in u or "+" in u: continue
            if not os.path.exists(os.path.normpath(os.path.join(root, u))):
                bad += 1; print(f"{os.path.relpath(p, D)}: {m.group(1)}")
print(f"{bad} broken link(s)"); sys.exit(1 if bad else 0)
