import { Easing } from "remotion";

/**
 * Centralized design tokens for my65.mp4 "Editorial Pro" (Zero-Filter Speaker Edition).
 *
 * TWO HARD INVARIANTS:
 * 1. Original speaker video (my65.mp4) NEVER receives CSS filters, color washes,
 *    dark gradient scrims, grain overlays, or vignette blend layers (deltaRGB = 0).
 * 2. Every non-fullscreen displayed speaker window has inner visible content dimensions
 *    strictly >= 480 x 640 (enforced via content-box + per-frame Math.max hard clamp).
 */
export const MIN_SPEAKER_W = 480;
export const MIN_SPEAKER_H = 640;

export const themeMy65 = {
  width: 1080,
  height: 1920,
  fps: 30,

  colors: {
    // 60% Base: deep obsidian (applied ONLY to canvas background, MG & B-roll, NEVER on speaker!)
    bg: "#090B10",
    bgPure: "#050609",
    surfaceObsidian: "rgba(13, 16, 23, 0.94)",
    surfaceObsidianDeep: "rgba(8, 10, 15, 0.96)",
    surfaceCard: "rgba(18, 21, 30, 0.90)",

    // 30% Secondary: warm platinum ivory ("温和示弱 / 配合" mood)
    platinum: "#E8E3D9",
    platinumSoft: "rgba(232, 227, 217, 0.11)",
    platinumMid: "rgba(232, 227, 217, 0.24)",
    platinumBorder: "rgba(232, 227, 217, 0.42)",
    platinumMuted: "#B4AEA4",

    // 10% Single Hero Color: Champagne Gold (<=1 glowing hero focus per frame)
    gold: "#E5B85B",
    goldLight: "#F7DFA5",
    goldDeep: "#9F7122",
    goldSoft: "rgba(229, 184, 91, 0.14)",
    goldMid: "rgba(229, 184, 91, 0.26)",
    goldBorder: "rgba(229, 184, 91, 0.56)",
    goldBorderStrong: "rgba(247, 223, 165, 0.88)",
    goldGlow: "rgba(229, 184, 91, 0.44)",
    goldGlowSoft: "rgba(229, 184, 91, 0.20)",

    // Restrained crimson ONLY for lowball probes, failed deals, & DO-NOT-SAY warnings
    crimson: "#D85C54",
    crimsonLight: "#F08B84",
    crimsonSoft: "rgba(216, 92, 84, 0.18)",
    crimsonBorder: "rgba(216, 92, 84, 0.62)",

    // Typography hierarchy
    text: "#F8F5EE",
    textSub: "#CCC6BA",
    textDim: "#8B857B",
    inkDark: "#120F09",
    hairline: "rgba(255, 255, 255, 0.12)",
    hairlineSoft: "rgba(255, 255, 255, 0.06)",
  },

  fonts: {
    sans: "'NotoSansSCCustom', 'Microsoft YaHei', sans-serif",
    serif: "'STSongCustom', 'NotoSansSCCustom', serif",
  },

  // Asymmetric Douyin / Channels / XHS safe grid:
  // Right edge of all content = 52 + 880 = 932 -> 148px right clearance!
  // Bottom edge of all content = 1540 -> 380px bottom clearance!
  grid: {
    left: 52,
    width: 880,
    rightEdge: 932,
    rightGutter: 148,
    bottomSafe: 380,
    topChapterY: 78,
    contentTop: 168,
    contentBottom: 1540,

    // L3: Wide upper split speaker window (880 x 680 >= 480 x 640!)
    splitSpeakerTop: 168,
    splitSpeakerW: 880,
    splitSpeakerH: 680, // bottom = 848
    splitStageTop: 876, // 28px gap
    splitStageH: 664, // bottom = 1540

    // L4 / L4-R / L5: Exact 3:4 luxury portrait window (492 x 656 > 480 x 640 margin!)
    portraitW: 492, // +12px margin above 480
    portraitH: 656, // +16px margin above 640
    portraitTop: 168, // bottom = 824
    portraitGap: 24,
    sidebarW: 364, // 492 + 24 + 364 = 880 -> right edge 932!
    sidebarH: 656,
    l4StageTop: 852, // 28px gap below 824
    l4StageH: 688, // bottom = 1540
    portraitRightLeft: 440, // 52 + 364 + 24 = 440 -> 440 + 492 = 932!
  },

  spring: {
    smooth: { damping: 22, stiffness: 140, mass: 0.88 },
    snappy: { damping: 17, stiffness: 235, mass: 0.68 },
    stamp: { damping: 12, stiffness: 320, mass: 0.56 },
    heavy: { damping: 24, stiffness: 96, mass: 1.04 },
    glide: { damping: 20, stiffness: 125, mass: 0.92 },
  },

  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1),
    outQuart: Easing.bezier(0.25, 1, 0.5, 1),
    in: Easing.bezier(0.55, 0, 0.85, 0.2),
    inOut: Easing.bezier(0.45, 0, 0.55, 1),
  },
} as const;

export const MY65_CHAPTERS = [
  { id: "logic", num: "01", label: "底层逻辑" },
  { id: "step1", num: "02", label: "配合不松口" },
  { id: "step2", num: "03", label: "合作不交心" },
  { id: "step3", num: "04", label: "死守底价" },
] as const;
