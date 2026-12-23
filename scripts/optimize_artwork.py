"""Generate web-sized WebP copies of the artwork (requires Pillow).

Originals live in src/assets/artwork and are never shipped to the browser.
Run from the repo root after adding a piece: python3 scripts/optimize_artwork.py
"""
from pathlib import Path
from PIL import Image

SRC = Path("src/assets/artwork")
OUT = Path("src/assets/artwork-web")

# original filename -> name used by the site
PIECES = {
    "passion.png": "passion",
    "papaya_tree.png": "papaya-tree",
    "papaya_tree_black&white.png": "papaya-tree-bw",
    "Purple.png": "purple",
    "clump.png": "clump",
    "jupitar_final.png": "jupiter",
    "white_flower_edit_1.png": "white-flower",
    "purlpe_spike_2.png": "purple-spike",
    "bliss_final_4.png": "bliss",
}

# variant -> (longest edge in px, WebP quality)
VARIANTS = {"thumb": (640, 70), "bg": (1280, 45), "full": (2048, 80)}

OUT.mkdir(exist_ok=True)
for filename, name in PIECES.items():
    original = Image.open(SRC / filename).convert("RGB")
    for variant, (edge, quality) in VARIANTS.items():
        image = original.copy()
        image.thumbnail((edge, edge), Image.Resampling.LANCZOS)
        image.save(OUT / f"{name}-{variant}.webp", quality=quality, method=6)
