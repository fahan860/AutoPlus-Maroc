"""Génère les fichiers du logo AUTO+ (piste C « Quartier ») en SVG vectorisé + PNG.
Texte converti en contours (aucune police requise pour afficher les SVG).

Police requise (non versionnée, voir .gitignore) : Bricolage Grotesque, licence SIL OFL 1.1.
1. Télécharger la famille sur Google Fonts : https://fonts.google.com/specimen/Bricolage+Grotesque
   (bouton « Get font » puis « Download all »), ou depuis https://github.com/ateliertriay/bricolage.
2. Dans l'archive, prendre la police variable (BricolageGrotesque-VariableFont_opsz,wdth,wght.ttf
   sur Google Fonts, BricolageGrotesque[opsz,wdth,wght].ttf sur GitHub) et OFL.txt.
3. Créer l'instance statique opsz 96 / wght 800 attendue par ce script, dans docs/brand/tools/ :
     python -m fontTools.varLib.instancer "<police variable>.ttf" opsz=96 wght=800 wdth=100 -o bricolage-800-opsz96.ttf
   Garder les guillemets autour du nom de la police variable : il contient des virgules
   (PowerShell le couperait) et parfois des crochets.
   Copier ensuite OFL.txt sous le nom OFL-Bricolage-Grotesque.txt.
4. Lancer depuis docs/brand/tools/ : python build_logo.py
Les fichiers de police déposés dans docs/brand/tools/ (*.ttf, *.otf, *.zip, OFL*.txt) sont ignorés par Git.
Dépendances : fonttools, skia-pathops, uharfbuzz, cairosvg."""
import os
import pathops
import uharfbuzz as hb
import cairosvg
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.recordingPen import RecordingPen

OUT = "../assets/logo"  # lancer depuis docs/brand/tools/
FONT = "bricolage-800-opsz96.ttf"  # instance opsz 96 / wght 800 de Bricolage Grotesque (licence OFL)
os.makedirs(f"{OUT}/svg", exist_ok=True)
os.makedirs(f"{OUT}/png", exist_ok=True)
os.makedirs(f"{OUT}/app-icon", exist_ok=True)

VERT, SAFRAN, TERRE, CHAUX, ENCRE, BLANC = "#0F5B4C", "#F2A900", "#C4553A", "#F6F1E7", "#18211E", "#FFFFFF"
K = 0.5522847498


# ---------- géométrie ----------
def rrect(x, y, w, h, r):
    p = pathops.Path()
    p.moveTo(x + r, y); p.lineTo(x + w - r, y)
    p.cubicTo(x + w - r + r * K, y, x + w, y + r - r * K, x + w, y + r)
    p.lineTo(x + w, y + h - r)
    p.cubicTo(x + w, y + h - r + r * K, x + w - r + r * K, y + h, x + w - r, y + h)
    p.lineTo(x + r, y + h)
    p.cubicTo(x + r - r * K, y + h, x, y + h - r + r * K, x, y + h - r)
    p.lineTo(x, y + r)
    p.cubicTo(x, y + r - r * K, x + r - r * K, y, x + r, y)
    p.close()
    return p


def circle(cx, cy, r):
    p = pathops.Path()
    p.moveTo(cx + r, cy)
    p.cubicTo(cx + r, cy + r * K, cx + r * K, cy + r, cx, cy + r)
    p.cubicTo(cx - r * K, cy + r, cx - r, cy + r * K, cx - r, cy)
    p.cubicTo(cx - r, cy - r * K, cx - r * K, cy - r, cx, cy - r)
    p.cubicTo(cx + r * K, cy - r, cx + r, cy - r * K, cx + r, cy)
    p.close()
    return p


def union(paths):
    out = pathops.Path()
    for p in paths:
        out = pathops.op(out, p, pathops.PathOp.UNION)
    return out


def d_of(path):
    pen = SVGPathPen(None, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
    path.draw(pen)
    return pen.getCommands()


def blocks_path(off, size, gap, rx, plaza_r):
    a, b = off, off + size + gap
    bl = union([rrect(a, a, size, size, rx), rrect(b, a, size, size, rx), rrect(a, b, size, size, rx), rrect(b, b, size, size, rx)])
    c = off + size + gap / 2
    return pathops.op(bl, circle(c, c, plaza_r), pathops.PathOp.DIFFERENCE), c


# symbole : 120 unités, pâtés de 40, rue 16, place r20, point r8.5
SYM_BLOCKS, SYM_C = blocks_path(12, 40, 16, 11, 20)
SYM_DOT = circle(SYM_C, SYM_C, 8.5)
# icône : tuile 120, pâtés 32, rue 8, place r16, point r7
ICO_BLOCKS, ICO_C = blocks_path(24, 32, 8, 9, 16)
ICO_DOT = circle(ICO_C, ICO_C, 7)


def symbol_svg_parts(block, dot, ox=0, oy=0, scale=1):
    tr = f' transform="translate({ox:.2f} {oy:.2f}) scale({scale:.4f})"' if (ox or oy or scale != 1) else ""
    s = f'<g{tr}><path fill="{block}" fill-rule="evenodd" d="{d_of(SYM_BLOCKS)}"/>'
    if dot:
        s += f'<path fill="{dot}" d="{d_of(SYM_DOT)}"/>'
    return s + "</g>"


# ---------- logotype ----------
tt = TTFont(FONT)
UPM = tt["head"].unitsPerEm
CAP = tt["OS/2"].sCapHeight
gs = tt.getGlyphSet()
blob = hb.Blob.from_file_path(FONT)
face = hb.Face(blob)
hbfont = hb.Font(face)


def shape(text):
    buf = hb.Buffer(); buf.add_str(text); buf.guess_segment_properties()
    hb.shape(hbfont, buf, {"kern": True, "liga": True})
    names = tt.getGlyphOrder()
    return [(names[i.codepoint], p.x_advance, p.x_offset, p.y_offset) for i, p in zip(buf.glyph_infos, buf.glyph_positions)]


def wordmark_parts(size, color, plus, x0, baseline):
    """Retourne (svg, largeur) du mot AUTO+ ; '+' dans sa propre couleur. Approche -2 %."""
    sc = size / UPM
    track = -0.02 * UPM
    x = 0
    main, pl = [], []
    glyphs = shape("AUTO+")
    for idx, (g, adv, xo, yo) in enumerate(glyphs):
        rp = RecordingPen()
        tp = TransformPen(rp, (sc, 0, 0, -sc, x0 + (x + xo) * sc, baseline - yo * sc))
        gs[g].draw(tp)
        pen = SVGPathPen(None, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
        rp.replay(pen)
        (pl if idx == len(glyphs) - 1 else main).append(pen.getCommands())
        x += adv + (track if idx < len(glyphs) - 1 else 0)
    svg = f'<path fill="{color}" d="{" ".join(main)}"/><path fill="{plus}" d="{" ".join(pl)}"/>'
    return svg, x * sc


def wordmark_bbox_width(size):
    return wordmark_parts(size, "#000", "#000", 0, 0)[1]


def svg_doc(w, h, inner, bg=None):
    b = f'<rect width="{w:.2f}" height="{h:.2f}" fill="{bg}"/>' if bg else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.2f} {h:.2f}" width="{w:.0f}" height="{h:.0f}" role="img" aria-label="AUTO+">'
            f'<title>AUTO+</title>{b}{inner}</svg>\n')


VARIANTS = {
    "principal": dict(block=VERT, dot=SAFRAN, text=VERT, plus=TERRE),
    "inverse": dict(block=CHAUX, dot=SAFRAN, text=CHAUX, plus=SAFRAN),
    "mono-noir": dict(block=ENCRE, dot=None, text=ENCRE, plus=ENCRE),
    "mono-blanc": dict(block=BLANC, dot=None, text=BLANC, plus=BLANC),
}


def horizontal(v):
    # symbole 120 ; texte taille 0.78*120, centré sur la hauteur de capitale ; écart 0.28*120
    s = 120; size = 0.78 * s; gap = 0.28 * s
    capH = CAP * size / UPM
    baseline = s / 2 + capH / 2
    word, ww = wordmark_parts(size, v["text"], v["plus"], s + gap, baseline)
    w = s + gap + ww
    return svg_doc(w, s, symbol_svg_parts(v["block"], v["dot"]) + word), w, s


def vertical(v):
    s = 120; size = 0.62 * s
    ww = wordmark_bbox_width(size)
    w = max(s, ww)
    capH = CAP * size / UPM
    gap = 0.22 * s
    baseline = s + gap + capH
    word, _ = wordmark_parts(size, v["text"], v["plus"], (w - ww) / 2, baseline)
    h = baseline + 2
    return svg_doc(w, h, symbol_svg_parts(v["block"], v["dot"], (w - s) / 2, 0) + word), w, h


def symbol(v):
    return svg_doc(120, 120, symbol_svg_parts(v["block"], v["dot"])), 120, 120


def wordmark_only(v):
    size = 100
    capH = CAP * size / UPM
    word, ww = wordmark_parts(size, v["text"], v["plus"], 0, capH)
    return svg_doc(ww, capH, word), ww, capH


def icon(tile, block, dot, rx=27):
    tile_svg = (f'<rect width="120" height="120" rx="{rx}" fill="{tile}"/>' if rx else f'<rect width="120" height="120" fill="{tile}"/>')
    inner = tile_svg + f'<path fill="{block}" fill-rule="evenodd" d="{d_of(ICO_BLOCKS)}"/>' + (f'<path fill="{dot}" d="{d_of(ICO_DOT)}"/>' if dot else "")
    return svg_doc(120, 120, inner)


def android_foreground():
    # contenu dans la zone sûre 66/108 : on réduit le motif de l'icône
    sc = 0.86
    off = 60 - 60 * sc
    inner = (f'<g transform="translate({off:.2f} {off:.2f}) scale({sc})"><path fill="{CHAUX}" fill-rule="evenodd" d="{d_of(ICO_BLOCKS)}"/>'
             f'<path fill="{SAFRAN}" d="{d_of(ICO_DOT)}"/></g>')
    return svg_doc(120, 120, inner)


def write(name, svg):
    with open(f"{OUT}/svg/{name}.svg", "w", encoding="utf-8", newline="\n") as f:
        f.write(svg)


def png(svg, path, width):
    cairosvg.svg2png(bytestring=svg.encode(), write_to=path, output_width=width)


files = []
for vn, v in VARIANTS.items():
    for kind, fn, pw in (("horizontal", horizontal, 1600), ("vertical", vertical, 900), ("symbole", symbol, 512), ("logotype", wordmark_only, 1200)):
        svg, w, h = fn(v)
        name = f"autoplus-{kind}-{vn}"
        write(name, svg)
        png(svg, f"{OUT}/png/{name}.png", pw)
        files.append(name)

# icônes d'application
ICONS = {
    "autoplus-icone-ios-1024": (icon(VERT, CHAUX, SAFRAN, rx=0), 1024),          # iOS : carré plein, le système arrondit
    "autoplus-icone-arrondie-1024": (icon(VERT, CHAUX, SAFRAN), 1024),           # supports marketing, stores web
    "autoplus-icone-sombre-1024": (icon(ENCRE, CHAUX, SAFRAN), 1024),
    "autoplus-android-foreground-432": (android_foreground(), 432),              # adaptive icon, fond = #0F5B4C
    "autoplus-pwa-512": (icon(VERT, CHAUX, SAFRAN), 512),
    "autoplus-pwa-192": (icon(VERT, CHAUX, SAFRAN), 192),
    "favicon-48": (icon(VERT, CHAUX, SAFRAN, rx=24), 48),
    "favicon-32": (icon(VERT, CHAUX, SAFRAN, rx=24), 32),
    "favicon-16": (icon(VERT, CHAUX, None, rx=24), 16),
}
for n, (svg, w) in ICONS.items():
    with open(f"{OUT}/app-icon/{n}.svg", "w", encoding="utf-8", newline="\n") as f:
        f.write(svg)
    png(svg, f"{OUT}/app-icon/{n}.png", w)

print(len(files), "logos +", len(ICONS), "icônes")
