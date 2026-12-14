#!/usr/bin/env python3
"""Bundle sadowara_natsuyasumi_src.html + assets/ into a single self-contained HTML file."""
import base64, mimetypes, os, re

SRC = "sadowara_natsuyasumi_src.html"
OUT = "sadowara_natsuyasumi_standalone.html"

html = open(SRC, encoding="utf-8").read()
with open('assets/hirose-map.js',encoding='utf-8') as atlas:
    html=html.replace('<script src="assets/hirose-map.js"></script>', '<script>'+atlas.read()+'</script>')
count = 0

def inline(m):
    global count
    path = m.group(2)
    if path.startswith(("http", "data:")) or not os.path.exists(path):
        return m.group(0)
    mime = mimetypes.guess_type(path)[0] or "application/octet-stream"
    b64 = base64.b64encode(open(path, "rb").read()).decode("ascii")
    count += 1
    return m.group(1) + f"data:{mime};base64,{b64}" + m.group(3)

bundled = re.sub(r"""(['"])(assets/[^'"]+)(['"])""", inline, html)
open(OUT, "w", encoding="utf-8").write(bundled)
print(f"Built {OUT} with {count} inlined assets ({os.path.getsize(OUT)/1024/1024:.2f} MB)")
