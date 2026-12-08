import { Easing } from "remotion";

export const theme = {
  width: 1080,
  height: 1920,
  fps: 30,

  colors: {
    bg: "#0D0F13",
    surface: "rgba(15, 17, 23, 0.84)",
    surfaceDeep: "rgba(10, 12, 17, 0.90)",
    surfaceLight: "rgba(255, 255, 255, 0.08)",
    borderGold: "rgba(229, 184, 91, 0.42)",
    borderSubtle: "rgba(255, 255, 255, 0.14)",

    // Single hero color: Champagne Gold
    hero: "#E5B85B",
    heroLight: "#F5D994",
    heroDeep: "#B5852E",
    heroGlow: "rgba(229, 184, 91, 0.40)",

    // Semantic accents (sparingly used for contrast/status)
    danger: "#E35D52",
    dangerSoft: "rgba(227, 93, 82, 0.18)",
    dangerBorder: "rgba(227, 93, 82, 0.55)",
    success: "#4CC38A",
    successSoft: "rgba(76, 195, 138, 0.16)",
    successBorder: "rgba(76, 195, 138, 0.50)",

    text: "#F8F6F1",
    textMuted: "#C2BDB3",
    textDim: "#8D887E",
  },

  fonts: {
    sans: "'NotoSansSCCustom', 'Microsoft YaHei', sans-serif",
    serif: "'STSongCustom', 'NotoSansSCCustom', serif",
  },

  // Safe zone margins for 9:16 vertical (Douyin / Channels / Xiaohongshu)
  safe: {
    top: 130,
    left: 64,
    right: 148,
    bottomCaption: 410,
  },

  spring: {
    smooth: { damping: 20, stiffness: 120, mass: 0.9 },
    snappy: { damping: 16, stiffness: 210, mass: 0.7 },
    gentle: { damping: 26, stiffness: 85, mass: 1.0 },
    stamp: { damping: 14, stiffness: 260, mass: 0.6 },
  },

  ease: {
    out: Easing.bezier(0.22, 1, 0.36, 1),
    in: Easing.bezier(0.55, 0, 0.85, 0.2),
    inOut: Easing.bezier(0.45, 0, 0.55, 1),
  },
} as const;
