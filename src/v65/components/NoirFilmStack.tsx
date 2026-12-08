import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BEATS } from "../data/v65Data";
import { themeV65 } from "../themeV65";

/**
 * Deterministic floating golden dust motes for luxury A24/watch-commercial depth.
 */
const DUST_PARTICLES = Array.from({ length: 28 }).map((_, i) => {
  const seed = (i + 1) * 137.508;
  return {
    x: (seed * 7.3) % 100,
    y: (seed * 13.1) % 100,
    size: 1.8 + ((i * 19) % 36) / 10,
    speedY: 0.22 + ((i * 11) % 24) / 40,
    driftX: 10 + ((i * 7) % 22),
    phase: i * 0.9,
    alpha: 0.14 + ((i * 17) % 38) / 100,
    depth: i % 3 === 0 ? 1.4 : i % 3 === 1 ? 0.9 : 0.55,
  };
});

export const ObsidianBackdropV65: React.FC<{ sideAMood: number }> = ({
  sideAMood,
}) => {
  const frame = useCurrentFrame();
  const d1 = Math.sin(frame / 44) * 55;
  const d2 = Math.cos(frame / 58) * 42;

  const goldAlpha = interpolate(sideAMood, [0, 1], [0.22, 0.04], {
    easing: themeV65.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const platAlpha = interpolate(sideAMood, [0, 1], [0.0, 0.16], {
    easing: themeV65.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: themeV65.colors.bg, overflow: "hidden" }}>
      {/* Warm Champagne-Gold Volumetric Glow (Side B / Default) */}
      <div
        style={{
          position: "absolute",
          width: 1180,
          height: 1180,
          borderRadius: "50%",
          top: -420,
          left: -220 + d1,
          filter: "blur(80px)",
          background: `radial-gradient(circle, rgba(229,184,91,${goldAlpha}), transparent 62%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 960,
          height: 960,
          borderRadius: "50%",
          bottom: -320,
          left: 120 - d2,
          filter: "blur(90px)",
          background: `radial-gradient(circle, rgba(169,122,40,${goldAlpha * 0.72}), transparent 64%)`,
        }}
      />

      {/* Soft Platinum Silk Wash (Side A "表面示弱") */}
      {platAlpha > 0.005 && (
        <div
          style={{
            position: "absolute",
            width: 1240,
            height: 1240,
            borderRadius: "50%",
            top: -260,
            left: -140 - d1 * 0.6,
            filter: "blur(90px)",
            background: `radial-gradient(circle, rgba(232,227,217,${platAlpha}), transparent 64%)`,
          }}
        />
      )}

      {/* Ultra-fine Architectural Drafting Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.024) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.024) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse at 45% 48%, rgba(0,0,0,0.85) 20%, transparent 82%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 45% 48%, rgba(0,0,0,0.85) 20%, transparent 82%)",
        }}
      />

      {/* Giant Subtle Background Watermark Glyph */}
      <div
        style={{
          position: "absolute",
          right: -40,
          bottom: 180,
          fontFamily: themeV65.fonts.serif,
          fontSize: 560,
          fontWeight: 700,
          lineHeight: 1,
          color: sideAMood > 0.5 ? themeV65.colors.platinum : themeV65.colors.gold,
          opacity: 0.032,
          transform: `translateY(${Math.sin(frame / 50) * 14}px)`,
          userSelect: "none",
          pointerEvents: "none",
        }}
      >
        {sideAMood > 0.5 ? "表" : "局"}
      </div>
    </AbsoluteFill>
  );
};

export const FloatingGoldDust: React.FC<{ intensity?: number; tintPlatinum?: number }> = ({
  intensity = 1,
  tintPlatinum = 0,
}) => {
  const frame = useCurrentFrame();
  if (intensity <= 0.01) return null;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden", zIndex: 14 }}>
      {DUST_PARTICLES.map((p, idx) => {
        const yPct = (p.y - frame * p.speedY * 0.16 + 120) % 110 - 5;
        const xPx = Math.sin(frame / (28 + (idx % 12)) + p.phase) * p.driftX * p.depth;
        const twinkle = 0.55 + 0.45 * Math.sin(frame / 11 + p.phase * 2.1);
        const col = tintPlatinum > 0.5 ? themeV65.colors.platinum : themeV65.colors.goldLight;
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              top: `${yPct}%`,
              width: p.size * p.depth,
              height: p.size * p.depth,
              borderRadius: "50%",
              backgroundColor: col,
              opacity: p.alpha * twinkle * intensity,
              transform: `translateX(${xPx}px)`,
              filter: p.depth > 1.1 ? "blur(1.2px)" : "none",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/**
 * Dynamic theatrical letterbox bars (squeeze on Cold Open + M01 "演戏" clapper slam)
 */
export const CinemaLetterboxV65: React.FC = () => {
  const frame = useCurrentFrame();

  // Cold open shutter peel (0..18f): starts heavy 240px -> snaps open to 0px
  const coldBar = interpolate(frame, [0, 3, 18, 34], [210, 62, 46, 0], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Theatrical squeeze right on M01 "演戏" clapper snap (f86..f114)
  const clapIn = interpolate(frame, [BEATS.M01_CLAP_SNAP - 2, BEATS.M01_CLAP_SNAP + 4], [0, 64], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const clapOut = interpolate(frame, [BEATS.M02_START - 6, BEATS.M02_START], [1, 0], {
    easing: themeV65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const barH = Math.max(coldBar, clapIn * clapOut);
  if (barH < 0.5) return null;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 22 }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: barH,
          backgroundColor: themeV65.colors.bgPure,
          borderBottom: `1px solid rgba(229,184,91,${Math.min(0.28, barH / 220)})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: barH,
          backgroundColor: themeV65.colors.bgPure,
          borderTop: `1px solid rgba(229,184,91,${Math.min(0.28, barH / 220)})`,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Right-gutter ultra-minimal vertical editorial progress ruler (top 220..760px ONLY,
 * staying safely ABOVE Douyin/Channels lower-right interactive buttons!).
 */
export const RightEditorialRuler: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  const vis = interpolate(frame, [34, 48], [0, 1], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (vis <= 0.01) return null;

  const progress = Math.min(1, frame / durationInFrames);
  const trackH = 440;
  const ticks = 15;
  const secStr = (frame / fps).toFixed(1).padStart(4, "0");

  return (
    <div
      style={{
        position: "absolute",
        right: 42,
        top: 256,
        width: 56,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
        opacity: vis * 0.78,
        pointerEvents: "none",
        zIndex: 13,
        fontFamily: themeV65.fonts.sans,
      }}
    >
      <div
        style={{
          fontSize: 14,
          fontWeight: 700,
          letterSpacing: "0.10em",
          color: themeV65.colors.goldLight,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {secStr}s
      </div>

      <div
        style={{
          position: "relative",
          width: 24,
          height: trackH,
          display: "flex",
          justifyContent: "center",
        }}
      >
        {/* Base vertical hairline */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            width: 1.5,
            background: "rgba(255,255,255,0.14)",
          }}
        />
        {/* Filled champagne-gold progress */}
        <div
          style={{
            position: "absolute",
            top: 0,
            height: trackH * progress,
            width: 2,
            background: `linear-gradient(180deg, ${themeV65.colors.goldDeep}, ${themeV65.colors.goldLight})`,
          }}
        />
        {/* 1-second ruler ticks */}
        {Array.from({ length: ticks + 1 }).map((_, i) => {
          const major = i % 5 === 0;
          const y = (i / ticks) * trackH;
          const passed = i / ticks <= progress;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                top: y,
                left: "50%",
                transform: "translateX(-50%)",
                width: major ? 16 : 8,
                height: major ? 1.5 : 1,
                background: passed
                  ? themeV65.colors.gold
                  : "rgba(255,255,255,0.22)",
              }}
            />
          );
        })}
        {/* Active glowing needle diamond */}
        <div
          style={{
            position: "absolute",
            top: trackH * progress - 4,
            width: 8,
            height: 8,
            backgroundColor: themeV65.colors.goldLight,
            transform: "rotate(45deg)",
            boxShadow: `0 0 12px ${themeV65.colors.gold}`,
          }}
        />
      </div>

      <div
        style={{
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: "0.14em",
          color: themeV65.colors.textDim,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        15.0s
      </div>
    </div>
  );
};

/**
 * Global unified top layers: Bottom Scrim (for fullscreen legibility) +
 * Unified Color Grade + Animated Procedural Film Grain + Dynamic Vignette.
 */
export const FullscreenScrimV65: React.FC<{ strength: number }> = ({ strength }) => {
  if (strength <= 0.01) return null;
  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        opacity: strength,
        zIndex: 7,
        background:
          "linear-gradient(180deg, rgba(6,8,12,0.52) 0%, rgba(6,8,12,0.0) 20%, rgba(6,8,12,0.0) 50%, rgba(6,8,12,0.72) 78%, rgba(5,6,9,0.92) 100%)",
      }}
    />
  );
};

export const NoirGradeStackV65: React.FC<{ sideAMood: number }> = ({ sideAMood }) => {
  const frame = useCurrentFrame();
  const noise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='2'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)' opacity='0.48'/%3E%3C/svg%3E")`;

  const warmOpacity = interpolate(sideAMood, [0, 1], [0.09, 0.03], {
    easing: themeV65.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 25 }}>
      {/* Unified subtle warm gold soft-light film grade */}
      <AbsoluteFill
        style={{
          backgroundColor: themeV65.colors.gold,
          mixBlendMode: "soft-light",
          opacity: warmOpacity,
        }}
      />
      {/* Gentle cool platinum veil during Side A */}
      {sideAMood > 0.01 && (
        <AbsoluteFill
          style={{
            backgroundColor: themeV65.colors.platinum,
            mixBlendMode: "soft-light",
            opacity: sideAMood * 0.07,
          }}
        />
      )}
      {/* Procedural flickering cinema film grain */}
      <AbsoluteFill
        style={{
          backgroundImage: noise,
          backgroundSize: "220px",
          backgroundPosition: `${(frame * 11) % 220}px ${(frame * 17) % 220}px`,
          opacity: 0.038,
          mixBlendMode: "overlay",
        }}
      />
      {/* Luxury dynamic radial vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 45% 42%, transparent 48%, rgba(4,5,8,0.48) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
