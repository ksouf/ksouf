"""Convert the website's woff2 fonts to static TTFs that opentype.js can read.

Reads ../ksouf.github.io/assets/fonts (sibling checkout), or the folder given as argument 1.
"""
import pathlib
import sys

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

here = pathlib.Path(__file__).resolve().parent
src = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else here.parents[2] / "ksouf.github.io/assets/fonts"
out = here / "fonts"
out.mkdir(exist_ok=True)
for name in ("newsreader-var", "hanken-grotesk-var", "ibm-plex-mono-500"):
    font = TTFont(src / f"{name}-latin.woff2")
    font.flavor = None
    if "fvar" in font:
        font = instantiateVariableFont(font, {"wght": 400})
    font.save(out / f"{name}.ttf")
