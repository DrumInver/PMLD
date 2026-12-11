"""Builds PictureBoard_Offline.html: a single page with the face-tracking code and model built in.

Run this ONCE on a computer with internet, in the folder containing PictureBoard.html:
    python make_offline.py
or, if your page has a different name:
    python make_offline.py MyPage.html
The result is named after the page, e.g. PictureBoard_Offline.html (your older HeadMove_Offline.html is left alone).
"""
import base64, os, sys, urllib.request

SRC = sys.argv[1] if len(sys.argv) > 1 else "PictureBoard.html"
OUT = os.path.splitext(SRC)[0] + "_Offline.html"
V = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14"
FILES = {
    "bundle": V + "/vision_bundle.mjs",
    "loader": V + "/wasm/vision_wasm_internal.js",
    "wasm": V + "/wasm/vision_wasm_internal.wasm",
    "model": "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
}

def get(url):
    print("Downloading", url)
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    return urllib.request.urlopen(req, timeout=180).read()

try:
    html = open(SRC, encoding="utf-8").read()
except FileNotFoundError:
    sys.exit("Cannot find " + SRC + ". Put this script in the same folder as the page, or give the page name: python make_offline.py YourPage.html")

marker = '</main><script type="module">'
if marker not in html:
    sys.exit("This page is not the expected version. Use the newest PictureBoard.html.")

data = {k: base64.b64encode(get(u)).decode() for k, u in FILES.items()}
js = "<script>window.HM_OFFLINE={" + ",".join('%s:"%s"' % (k, v) for k, v in data.items()) + "};</script>"
with open(OUT, "w", encoding="utf-8") as f:
    f.write(html.replace(marker, "</main>" + js + '<script type="module">', 1))
print("Done. Created", OUT, "- keep it in the same folder as items.js, the pictures and the sound files.")
