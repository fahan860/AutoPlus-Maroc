"""Source unique des design tokens AUTO+ -> tokens.json (format W3C DTCG), tokens.css, tokens.js (React Native)."""
import json, os

OUT = "../tokens"  # lancer depuis docs/brand/tools/
os.makedirs(OUT, exist_ok=True)

color = {
    "brand": {
        "vert": {"50": "#E8F2EE", "100": "#CFE4DB", "300": "#7FB3A0", "500": "#1F7A65", "700": "#0F5B4C", "900": "#093A31"},
        "safran": {"100": "#FDEFC8", "300": "#F8CC5C", "500": "#F2A900", "700": "#8A5F00"},
        "terre": {"100": "#F5E2DC", "500": "#C4553A", "700": "#9A3F2A"},
    },
    "neutral": {"blanc": "#FFFFFF", "chaux": "#F6F1E7", "sable": "#E7DCC8", "sableFort": "#CFC2A8", "pierre": "#5C6662", "encre": "#18211E"},
    "status": {
        "succes": {"fg": "#1E7A4F", "bg": "#E1F2E8"},
        "alerte": {"fg": "#8A5F00", "bg": "#FDEFC8"},
        "erreur": {"fg": "#B3261E", "bg": "#FBE4E2"},
        "info": {"fg": "#1F5FAD", "bg": "#E3EDF9"},
    },
}

# rôles sémantiques (ce que le code doit utiliser)
semantic_light = {
    "primary": "#0F5B4C", "primaryPressed": "#093A31", "onPrimary": "#FFFFFF",
    "secondary": "#C4553A", "onSecondary": "#FFFFFF",
    "accent": "#F2A900", "accentPressed": "#D99700", "onAccent": "#18211E",
    "background": "#F6F1E7", "surface": "#FFFFFF", "surfaceMuted": "#EFE9DD",
    "textPrimary": "#18211E", "textSecondary": "#5C6662", "textDisabled": "#8C938F", "textOnDark": "#F6F1E7",
    "border": "#E7DCC8", "borderStrong": "#CFC2A8", "focus": "#F8CC5C",
    "success": "#1E7A4F", "successBg": "#E1F2E8", "warning": "#8A5F00", "warningBg": "#FDEFC8",
    "error": "#B3261E", "errorBg": "#FBE4E2", "info": "#1F5FAD", "infoBg": "#E3EDF9",
    "selectedBg": "#E8F2EE", "disabledBg": "#E9E3D6", "scrim": "rgba(9,58,49,0.32)",
}
# mode sombre : proposé, à valider avant usage (non requis pour le pilote)
semantic_dark = {
    "primary": "#7FB3A0", "primaryPressed": "#CFE4DB", "onPrimary": "#093A31",
    "secondary": "#E08A72", "onSecondary": "#18211E",
    "accent": "#F2A900", "accentPressed": "#F8CC5C", "onAccent": "#18211E",
    "background": "#111816", "surface": "#18211E", "surfaceMuted": "#222C29",
    "textPrimary": "#F6F1E7", "textSecondary": "#B5BDB9", "textDisabled": "#6E7773", "textOnDark": "#F6F1E7",
    "border": "#2E3935", "borderStrong": "#46524D", "focus": "#F8CC5C",
    "success": "#5CC48C", "successBg": "#16301F", "warning": "#F8CC5C", "warningBg": "#33270A",
    "error": "#F08A82", "errorBg": "#3A1714", "info": "#8DB6EA", "infoBg": "#14243A",
    "selectedBg": "#1D3A32", "disabledBg": "#2A3330", "scrim": "rgba(0,0,0,0.5)",
}

font = {
    "family": {"display": "Bricolage Grotesque", "body": "Inter", "mono": "IBM Plex Mono"},
    "expoName": {"display800": "BricolageGrotesque_800ExtraBold", "display700": "BricolageGrotesque_700Bold",
                 "body400": "Inter_400Regular", "body500": "Inter_500Medium", "body600": "Inter_600SemiBold", "body700": "Inter_700Bold",
                 "mono500": "IBMPlexMono_500Medium", "mono600": "IBMPlexMono_600SemiBold"},
}
typescale = {
    "display": {"family": "display", "weight": 800, "size": 40, "lineHeight": 44, "letterSpacing": -0.8},
    "title1": {"family": "display", "weight": 800, "size": 28, "lineHeight": 32, "letterSpacing": -0.4},
    "title2": {"family": "display", "weight": 700, "size": 20, "lineHeight": 26, "letterSpacing": 0},
    "title3": {"family": "body", "weight": 700, "size": 17, "lineHeight": 22, "letterSpacing": 0},
    "bodyLarge": {"family": "body", "weight": 400, "size": 17, "lineHeight": 26, "letterSpacing": 0},
    "body": {"family": "body", "weight": 400, "size": 15, "lineHeight": 22, "letterSpacing": 0},
    "label": {"family": "body", "weight": 600, "size": 13, "lineHeight": 18, "letterSpacing": 0},
    "caption": {"family": "body", "weight": 400, "size": 12, "lineHeight": 16, "letterSpacing": 0},
    "button": {"family": "body", "weight": 600, "size": 15, "lineHeight": 20, "letterSpacing": 0},
    "data": {"family": "mono", "weight": 500, "size": 14, "lineHeight": 20, "letterSpacing": 0},
    "dataSmall": {"family": "mono", "weight": 500, "size": 12, "lineHeight": 16, "letterSpacing": 0},
}
space = {"0": 0, "1": 4, "2": 8, "3": 12, "4": 16, "5": 20, "6": 24, "8": 32, "12": 48}
radius = {"xs": 6, "sm": 10, "md": 14, "lg": 20, "xl": 28, "full": 999}
shadow = {
    "card": {"css": "0 1px 2px rgba(24,33,30,0.06), 0 4px 12px rgba(24,33,30,0.06)", "rn": {"shadowColor": "#18211E", "shadowOpacity": 0.08, "shadowRadius": 8, "shadowOffset": {"width": 0, "height": 3}, "elevation": 2}},
    "sheet": {"css": "0 12px 32px rgba(24,33,30,0.16)", "rn": {"shadowColor": "#18211E", "shadowOpacity": 0.16, "shadowRadius": 20, "shadowOffset": {"width": 0, "height": -6}, "elevation": 8}},
}
size = {"touchMin": 48, "buttonHeight": 48, "inputHeight": 48, "chipHeight": 36, "iconSm": 16, "icon": 24, "iconLg": 32, "tabBar": 64, "screenMargin": 20}
breakpoint = {"mobile": 0, "tablet": 768, "desktop": 1024, "contentMax": 1200}
motion = {"fast": 120, "base": 200, "slow": 320, "easing": "cubic-bezier(0.2, 0, 0, 1)"}

# ---- tokens.json (DTCG)
def dt(v, t):
    return {"$value": v, "$type": t}

def walk_colors(d):
    return {k: (walk_colors(v) if isinstance(v, dict) else dt(v, "color")) for k, v in d.items()}

dtcg = {
    "$description": "AUTO+ design tokens v1.0 — direction Derb + principes Ticket clair. Validé le 2026-12-13.",
    "color": walk_colors(color),
    "semantic": {"light": walk_colors(semantic_light), "dark": {"$description": "Proposé, non validé", **walk_colors(semantic_dark)}},
    "font": {"family": {k: dt(v, "fontFamily") for k, v in font["family"].items()}},
    "typography": {k: dt({"fontFamily": f"{{font.family.{v['family']}}}", "fontWeight": v["weight"], "fontSize": f"{v['size']}px",
                          "lineHeight": f"{v['lineHeight']}px", "letterSpacing": f"{v['letterSpacing']}px"}, "typography") for k, v in typescale.items()},
    "space": {k: dt(f"{v}px", "dimension") for k, v in space.items()},
    "radius": {k: dt(f"{v}px", "dimension") for k, v in radius.items()},
    "shadow": {k: dt(v["css"], "shadow") for k, v in shadow.items()},
    "size": {k: dt(f"{v}px", "dimension") for k, v in size.items()},
    "breakpoint": {k: dt(f"{v}px", "dimension") for k, v in breakpoint.items()},
    "motion": {k: dt(f"{v}ms" if isinstance(v, int) else v, "duration" if isinstance(v, int) else "cubicBezier") for k, v in motion.items()},
}
with open(f"{OUT}/tokens.json", "w", encoding="utf-8", newline="\n") as f:
    json.dump(dtcg, f, ensure_ascii=False, indent=2)

# ---- tokens.css
def kebab(s):
    return "".join("-" + c.lower() if c.isupper() else c for c in s)

css = ["/* AUTO+ design tokens v1.0 — généré par build_tokens.py, ne pas modifier à la main. */",
       "@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700..800&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap');",
       ":root {"]
for fam, shades in color["brand"].items():
    for k, v in shades.items():
        css.append(f"  --ap-{fam}-{k}: {v};")
for k, v in color["neutral"].items():
    css.append(f"  --ap-{kebab(k)}: {v};")
for k, v in semantic_light.items():
    css.append(f"  --ap-color-{kebab(k)}: {v};")
css.append(f"  --ap-font-display: 'Bricolage Grotesque', system-ui, sans-serif;")
css.append(f"  --ap-font-body: 'Inter', system-ui, sans-serif;")
css.append(f"  --ap-font-mono: 'IBM Plex Mono', ui-monospace, monospace;")
for k, v in space.items():
    css.append(f"  --ap-space-{k}: {v}px;")
for k, v in radius.items():
    css.append(f"  --ap-radius-{k}: {v}px;")
for k, v in shadow.items():
    css.append(f"  --ap-shadow-{k}: {v['css']};")
for k, v in size.items():
    css.append(f"  --ap-size-{kebab(k)}: {v}px;")
css.append(f"  --ap-motion-fast: {motion['fast']}ms; --ap-motion-base: {motion['base']}ms; --ap-motion-slow: {motion['slow']}ms; --ap-easing: {motion['easing']};")
css.append("}")
css.append("/* Mode sombre : proposé, à activer seulement après validation. */")
css.append("[data-theme='dark'] {")
for k, v in semantic_dark.items():
    css.append(f"  --ap-color-{kebab(k)}: {v};")
css.append("}")
for k, v in typescale.items():
    fam = {"display": "var(--ap-font-display)", "body": "var(--ap-font-body)", "mono": "var(--ap-font-mono)"}[v["family"]]
    css.append(f".ap-text-{kebab(k)} {{ font-family: {fam}; font-weight: {v['weight']}; font-size: {v['size']}px; line-height: {v['lineHeight']}px; letter-spacing: {v['letterSpacing']}px; }}")
with open(f"{OUT}/tokens.css", "w", encoding="utf-8", newline="\n") as f:
    f.write("\n".join(css) + "\n")

# ---- tokens.js (React Native / Expo)
def rn_type(v):
    fam_key = {"display": "display" + str(v["weight"]), "body": "body" + str(v["weight"]), "mono": "mono" + str(v["weight"])}[v["family"]]
    return {"fontFamily": font["expoName"][fam_key], "fontSize": v["size"], "lineHeight": v["lineHeight"], "letterSpacing": v["letterSpacing"]}

js = f"""// AUTO+ design tokens v1.0 pour React Native / Expo.
// Généré par build_tokens.py : modifier la source, pas ce fichier.
// Polices : @expo-google-fonts/bricolage-grotesque, @expo-google-fonts/inter, @expo-google-fonts/ibm-plex-mono

export const palette = {json.dumps(color, ensure_ascii=False, indent=2)};

export const colors = {json.dumps(semantic_light, ensure_ascii=False, indent=2)};

// Proposé, non validé : ne pas activer pour le pilote.
export const colorsDark = {json.dumps(semantic_dark, ensure_ascii=False, indent=2)};

export const fonts = {json.dumps(font["expoName"], indent=2)};

export const type = {json.dumps({k: rn_type(v) for k, v in typescale.items()}, indent=2)};

export const space = {json.dumps({("s" + k): v for k, v in space.items()}, indent=2)};

export const radius = {json.dumps(radius, indent=2)};

export const shadow = {json.dumps({k: v["rn"] for k, v in shadow.items()}, indent=2)};

export const size = {json.dumps(size, indent=2)};

export const motion = {json.dumps(motion, indent=2)};

export default {{ palette, colors, colorsDark, fonts, type, space, radius, shadow, size, motion }};
"""
with open(f"{OUT}/tokens.js", "w", encoding="utf-8", newline="\n") as f:
    f.write(js)
print("ok")
