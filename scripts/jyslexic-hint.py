# /// script
# dependencies = ["fonttools==4.69.1", "ttfautohint-py==0.6.1"]
# ///
# Hinted desktop fonts: tmp/fonts/*.otf (unhinted, from jyslexic.ts) -> src/lib/fonts/*.ttf
# opentype.js drops the CFF hints, so on Windows the otf looked blurry: TrueType + ttfautohint snaps it to the pixels
from io import BytesIO

from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont, newTable
from ttfautohint import ttfautohint

# font units; cu2qu default, invisible at text sizes
MAX_ERR = 1.0


def to_truetype(font: TTFont) -> TTFont:
    glyph_set = font.getGlyphSet()
    glyf = newTable("glyf")
    glyf.glyphOrder = font.getGlyphOrder()
    glyf.glyphs = {}
    for name in glyf.glyphOrder:
        pen = TTGlyphPen(glyph_set)
        # CFF winds counter-clockwise, TrueType clockwise
        glyph_set[name].draw(Cu2QuPen(pen, MAX_ERR, reverse_direction=True))
        glyf[name] = pen.glyph()
    font["loca"] = newTable("loca")
    font["glyf"] = glyf
    del font["CFF "]
    font["head"].glyphDataFormat = 0
    maxp = font["maxp"]
    maxp.tableVersion = 0x00010000
    for k in ("maxZones", "maxTwilightPoints", "maxStorage", "maxFunctionDefs", "maxInstructionDefs",
              "maxStackElements", "maxSizeOfInstructions", "maxComponentElements"):
        setattr(maxp, k, 0)
    maxp.maxZones = 1
    post = font["post"]
    post.formatType = 2.0
    post.extraNames = []
    post.mapping = {}
    post.glyphOrder = None
    font.sfntVersion = "\x00\x01\x00\x00"
    return font


for file in ("jyslexic-mono", "jyslexic"):
    font = to_truetype(TTFont(f"tmp/fonts/{file}.otf"))
    buf = BytesIO()
    font.save(buf)
    # windows_compatibility: hints the clipping box from usWin*, so tall glyphs are not cut
    hinted = ttfautohint(in_buffer=buf.getvalue(), windows_compatibility=True)
    with open(f"src/lib/fonts/{file}.ttf", "wb") as f:
        f.write(hinted)
    print(f"src/lib/fonts/{file}.ttf: hinted")
