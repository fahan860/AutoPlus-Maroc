// AUTO+ design tokens v1.0 pour React Native / Expo.
// Généré par build_tokens.py : modifier la source, pas ce fichier.
// Polices : @expo-google-fonts/bricolage-grotesque, @expo-google-fonts/inter, @expo-google-fonts/ibm-plex-mono

export const palette = {
  "brand": {
    "vert": {
      "50": "#E8F2EE",
      "100": "#CFE4DB",
      "300": "#7FB3A0",
      "500": "#1F7A65",
      "700": "#0F5B4C",
      "900": "#093A31"
    },
    "safran": {
      "100": "#FDEFC8",
      "300": "#F8CC5C",
      "500": "#F2A900",
      "700": "#8A5F00"
    },
    "terre": {
      "100": "#F5E2DC",
      "500": "#C4553A",
      "700": "#9A3F2A"
    }
  },
  "neutral": {
    "blanc": "#FFFFFF",
    "chaux": "#F6F1E7",
    "sable": "#E7DCC8",
    "sableFort": "#CFC2A8",
    "pierre": "#5C6662",
    "encre": "#18211E"
  },
  "status": {
    "succes": {
      "fg": "#1E7A4F",
      "bg": "#E1F2E8"
    },
    "alerte": {
      "fg": "#8A5F00",
      "bg": "#FDEFC8"
    },
    "erreur": {
      "fg": "#B3261E",
      "bg": "#FBE4E2"
    },
    "info": {
      "fg": "#1F5FAD",
      "bg": "#E3EDF9"
    }
  }
};

export const colors = {
  "primary": "#0F5B4C",
  "primaryPressed": "#093A31",
  "onPrimary": "#FFFFFF",
  "secondary": "#C4553A",
  "onSecondary": "#FFFFFF",
  "accent": "#F2A900",
  "accentPressed": "#D99700",
  "onAccent": "#18211E",
  "background": "#F6F1E7",
  "surface": "#FFFFFF",
  "surfaceMuted": "#EFE9DD",
  "textPrimary": "#18211E",
  "textSecondary": "#5C6662",
  "textDisabled": "#8C938F",
  "textOnDark": "#F6F1E7",
  "border": "#E7DCC8",
  "borderStrong": "#CFC2A8",
  "focus": "#F8CC5C",
  "success": "#1E7A4F",
  "successBg": "#E1F2E8",
  "warning": "#8A5F00",
  "warningBg": "#FDEFC8",
  "error": "#B3261E",
  "errorBg": "#FBE4E2",
  "info": "#1F5FAD",
  "infoBg": "#E3EDF9",
  "selectedBg": "#E8F2EE",
  "disabledBg": "#E9E3D6",
  "scrim": "rgba(9,58,49,0.32)"
};

// Proposé, non validé : ne pas activer pour le pilote.
export const colorsDark = {
  "primary": "#7FB3A0",
  "primaryPressed": "#CFE4DB",
  "onPrimary": "#093A31",
  "secondary": "#E08A72",
  "onSecondary": "#18211E",
  "accent": "#F2A900",
  "accentPressed": "#F8CC5C",
  "onAccent": "#18211E",
  "background": "#111816",
  "surface": "#18211E",
  "surfaceMuted": "#222C29",
  "textPrimary": "#F6F1E7",
  "textSecondary": "#B5BDB9",
  "textDisabled": "#6E7773",
  "textOnDark": "#F6F1E7",
  "border": "#2E3935",
  "borderStrong": "#46524D",
  "focus": "#F8CC5C",
  "success": "#5CC48C",
  "successBg": "#16301F",
  "warning": "#F8CC5C",
  "warningBg": "#33270A",
  "error": "#F08A82",
  "errorBg": "#3A1714",
  "info": "#8DB6EA",
  "infoBg": "#14243A",
  "selectedBg": "#1D3A32",
  "disabledBg": "#2A3330",
  "scrim": "rgba(0,0,0,0.5)"
};

export const fonts = {
  "display800": "BricolageGrotesque_800ExtraBold",
  "display700": "BricolageGrotesque_700Bold",
  "body400": "Inter_400Regular",
  "body500": "Inter_500Medium",
  "body600": "Inter_600SemiBold",
  "body700": "Inter_700Bold",
  "mono500": "IBMPlexMono_500Medium",
  "mono600": "IBMPlexMono_600SemiBold"
};

export const type = {
  "display": {
    "fontFamily": "BricolageGrotesque_800ExtraBold",
    "fontSize": 40,
    "lineHeight": 44,
    "letterSpacing": -0.8
  },
  "title1": {
    "fontFamily": "BricolageGrotesque_800ExtraBold",
    "fontSize": 28,
    "lineHeight": 32,
    "letterSpacing": -0.4
  },
  "title2": {
    "fontFamily": "BricolageGrotesque_700Bold",
    "fontSize": 20,
    "lineHeight": 26,
    "letterSpacing": 0
  },
  "title3": {
    "fontFamily": "Inter_700Bold",
    "fontSize": 17,
    "lineHeight": 22,
    "letterSpacing": 0
  },
  "bodyLarge": {
    "fontFamily": "Inter_400Regular",
    "fontSize": 17,
    "lineHeight": 26,
    "letterSpacing": 0
  },
  "body": {
    "fontFamily": "Inter_400Regular",
    "fontSize": 15,
    "lineHeight": 22,
    "letterSpacing": 0
  },
  "label": {
    "fontFamily": "Inter_600SemiBold",
    "fontSize": 13,
    "lineHeight": 18,
    "letterSpacing": 0
  },
  "caption": {
    "fontFamily": "Inter_400Regular",
    "fontSize": 12,
    "lineHeight": 16,
    "letterSpacing": 0
  },
  "button": {
    "fontFamily": "Inter_600SemiBold",
    "fontSize": 15,
    "lineHeight": 20,
    "letterSpacing": 0
  },
  "data": {
    "fontFamily": "IBMPlexMono_500Medium",
    "fontSize": 14,
    "lineHeight": 20,
    "letterSpacing": 0
  },
  "dataSmall": {
    "fontFamily": "IBMPlexMono_500Medium",
    "fontSize": 12,
    "lineHeight": 16,
    "letterSpacing": 0
  }
};

export const space = {
  "s0": 0,
  "s1": 4,
  "s2": 8,
  "s3": 12,
  "s4": 16,
  "s5": 20,
  "s6": 24,
  "s8": 32,
  "s12": 48
};

export const radius = {
  "xs": 6,
  "sm": 10,
  "md": 14,
  "lg": 20,
  "xl": 28,
  "full": 999
};

export const shadow = {
  "card": {
    "shadowColor": "#18211E",
    "shadowOpacity": 0.08,
    "shadowRadius": 8,
    "shadowOffset": {
      "width": 0,
      "height": 3
    },
    "elevation": 2
  },
  "sheet": {
    "shadowColor": "#18211E",
    "shadowOpacity": 0.16,
    "shadowRadius": 20,
    "shadowOffset": {
      "width": 0,
      "height": -6
    },
    "elevation": 8
  }
};

export const size = {
  "touchMin": 48,
  "buttonHeight": 48,
  "inputHeight": 48,
  "chipHeight": 36,
  "iconSm": 16,
  "icon": 24,
  "iconLg": 32,
  "tabBar": 64,
  "screenMargin": 20
};

export const motion = {
  "fast": 120,
  "base": 200,
  "slow": 320,
  "easing": "cubic-bezier(0.2, 0, 0, 1)"
};

export default { palette, colors, colorsDark, fonts, type, space, radius, shadow, size, motion };
