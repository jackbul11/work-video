import { Easing } from "remotion";

/**
 * Single centralized design system for 65.mp4 Dark-Gold Noir Editorial Edit.
 * Strictly obeys: one dark obsidian base + one hero color (Champagne Gold)
 * + warm platinum-ivory secondary accent for "Side A (表面示弱)" contrast.
 */
export const themeV65 = {
  width: 1080,
  height: 1920,
  fps: 30,
  durationInFrames: 450, // Exact 15.00s @ 30fps

  colors: {
    // 60% Base: deep obsidian blacks
    bg: "#090B10",
    bgPure: "#050609",
    surfaceObsidian: "rgba(11, 13, 19, 0.88)",
    surfaceObsidianSolid: "#0D1017",
    surfaceGlass: "rgba(14, 16, 23, 0.72)",

    // 30% Secondary: warm platinum / ivory silk (used for M03-A "Side A · 示弱")
    platinum: "#E8E3D9",
    platinumSoft: "rgba(232, 227, 217, 0.10)",
    platinumMid: "rgba(232, 227, 217, 0.22)",
    platinumBorder: "rgba(232, 227, 217, 0.34)",
    platinumMuted: "#A9A49B",
    surfacePlatinum: "rgba(24, 27, 34, 0.88)",

    // 10% Single Hero Color: Champagne Gold (<=1 glowing hero element per frame)
    gold: "#E5B85B",
    goldLight: "#F6DDA0",
    goldDeep: "#A97A28",
    goldSoft: "rgba(229, 184, 91, 0.14)",
    goldBorder: "rgba(229, 184, 91, 0.48)",
    goldBorderStrong: "rgba(246, 221, 160, 0.82)",
    goldGlow: "rgba(229, 184, 91, 0.42)",
    goldGlowSoft: "rgba(229, 184, 91, 0.18)",

    // Sparingly used muted crimson ONLY for rejected buyer lowball probes
    probeRed: "#D65A52",
    probeRedSoft: "rgba(214, 90, 82, 0.20)",

    // Text hierarchy
    text: "#F7F4ED",
    textSub: "#C6C0B4",
    textDim: "#7C776E",
    inkDark: "#120F09",
    hairline: "rgba(255, 255, 255, 0.10)",
    hairlineSoft: "rgba(255, 255, 255, 0.05)",
  },

  fonts: {
    sans: "'NotoSansSCCustom', 'Microsoft YaHei', sans-serif",
    serif: "'STSongCustom', 'NotoSansSCCustom', serif",
  },

  // Unified asymmetric editorial grid (Douyin / Channels / XHS safe)
  // Upper speaker frame AND lower 3D MG stage share the EXACT same left & width!
  grid: {
    left: 52,
    width: 880, // right edge = 932 -> clean 148px right clearance for platform icons
    rightGutter: 148,
    topChapterY: 86,
    splitSpeakerTop: 174,
    splitSpeakerHeight: 642, // bottom = 816
    splitStageTop: 854,
    splitStageHeight: 686, // bottom = 1540 -> 380px bottom safe zone!
    pipLeft: 52,
    pipTop: 184,
    pipWidth: 256,
    pipHeight: 332,
  },

  spring: {
    smooth: { damping: 21, stiffness: 135, mass: 0.88 },
    snappy: { damping: 16, stiffness: 230, mass: 0.68 },
    stamp: { damping: 12, stiffness: 320, mass: 0.56 },
    heavy: { damping: 24, stiffness: 95, mass: 1.05 },
    flip: { damping: 19, stiffness: 165, mass: 0.82 },
  },

  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1),
    outQuart: Easing.bezier(0.25, 1, 0.5, 1),
    in: Easing.bezier(0.55, 0, 0.85, 0.2),
    inOut: Easing.bezier(0.45, 0, 0.55, 1),
    snap: Easing.bezier(0.2, 0.9, 0.2, 1),
  },
} as const;
