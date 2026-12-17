#!/usr/bin/env python3
"""Regenerate assets/css/tokens.css from tokens/tokens.json. Run: python3 scripts/build-tokens.py"""
import json, os
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
t = json.load(open(os.path.join(D, "tokens/tokens.json")))
def block(theme):
    out = [f"  --{c['name']}: {c['value'][theme]};" for c in t["color"]["tokens"]]
    out += [f"  --{s['name']}: {s['value'][theme]};" for s in t["shadow"]["tokens"]]
    return "\n".join(out)
common = [f"  --{x['name']}: {x['value']};" for fam in ("spacing", "radius", "size") for x in t[fam]["tokens"]]
common += [f"  --font-{k}: {v};" for k, v in t["type"]["families"].items()]
common += [f"  --{x['name']}: {x['value']};" for x in t.get("motion", {}).get("tokens", [])]
common += [f"  --{x['name']}: {x['value']};" for x in t.get("z", {}).get("tokens", [])]
fonts = "".join(
    f'@font-face {{ font-family: "IBM Plex {f}"; src: url("../fonts/IBMPlex{f}-{w}.woff2") format("woff2"); font-weight: {w}; font-style: normal; font-display: swap; }}\n'
    for f, w in [("Sans", 400), ("Sans", 500), ("Sans", 600), ("Mono", 400), ("Mono", 500)])
css = f"""/* Ferrite — generated from tokens/tokens.json. Do not hand-edit values; edit tokens.json and run scripts/build-tokens.py. */
{fonts}
:root {{
{chr(10).join(common)}
}}
:root, [data-theme="dark"] {{
  color-scheme: dark;
{block('dark')}
}}
[data-theme="light"] {{
  color-scheme: light;
{block('light')}
}}
"""
open(os.path.join(D, "assets/css/tokens.css"), "w").write(css)
print("wrote assets/css/tokens.css")
