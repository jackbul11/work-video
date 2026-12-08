import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { V65_CHAPTERS } from "../data/v65Data";
import { themeV65 } from "../themeV65";

/**
 * Deterministic floating golden dust motes (no blur filters -> blazing fast rasterization).
 */
const FAST_DUST = Array.from({ length: 24 }).map((_, i) => {
  const seed = (i + 1) * 137.508;
  return {
    x: (seed * 7.3) % 100,
    y: (seed * 13.1) % 100,
    size: 2.0 + ((i * 19) % 30) / 10,
    speedY: 0.20 + ((i * 11) % 24) / 42,
    driftX: 9 + ((i * 7) % 20),
    phase: i * 0.9,
    alpha: 0.14 + ((i * 17) % 34) / 100,
  };
});

export const FastObsidianBackdrop: React.FC<{
  sideAMood?: number;
  watermark?: string;
  globalFrame?: number;
}> = ({ sideAMood = 0, watermark = "局", globalFrame }) => {
  const localF = useCurrentFrame();
  const f = globalFrame ?? localF;
  const d1 = Math.sin(f / 44) * 55;
  const d2 = Math.cos(f / 58) * 42;

  const goldA = interpolate(sideAMood, [0, 1], [0.22, 0.04], {
    easing: themeV65.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const platA = interpolate(sideAMood, [0, 1], [0.0, 0.16], {
    easing: themeV65.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: themeV65.colors.bg, overflow: "hidden" }}>
      {/* Pure multi-stop radial gradients (identical volumetric softness, 0px blur cost!) */}
      <div
        style={{
          position: "absolute",
          width: 1320,
          height: 1320,
          borderRadius: "50%",
          top: -460,
          left: -260 + d1,
          background: `radial-gradient(circle, rgba(229,184,91,${goldA}) 0%, rgba(229,184,91,${(goldA * 0.38).toFixed(3)}) 36%, rgba(229,184,91,0) 68%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 1120,
          height: 1120,
          borderRadius: "50%",
          bottom: -360,
          left: 80 - d2,
          background: `radial-gradient(circle, rgba(169,122,40,${(goldA * 0.78).toFixed(3)}) 0%, rgba(169,122,40,${(goldA * 0.25).toFixed(3)}) 38%, rgba(169,122,40,0) 68%)`,
        }}
      />

      {platA > 0.005 && (
        <div
          style={{
            position: "absolute",
            width: 1360,
            height: 1360,
            borderRadius: "50%",
            top: -300,
            left: -180 - d1 * 0.6,
            background: `radial-gradient(circle, rgba(232,227,217,${platA}) 0%, rgba(232,227,217,${(platA * 0.35).toFixed(3)}) 38%, rgba(232,227,217,0) 68%)`,
          }}
        />
      )}

      {/* Architectural grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Giant subtle background serif watermark */}
      <div
        style={{
          position: "absolute",
          right: -36,
          bottom: 185,
          fontFamily: themeV65.fonts.serif,
          fontSize: 540,
          fontWeight: 700,
          lineHeight: 1,
          color: sideAMood > 0.5 ? themeV65.colors.platinum : themeV65.colors.gold,
          opacity: 0.032,
          transform: `translateY(${Math.sin(f / 50) * 14}px)`,
          pointerEvents: "none",
        }}
      >
        {watermark}
      </div>
    </AbsoluteFill>
  );
};

export const FastFloatingDust: React.FC<{
  intensity?: number;
  tintPlatinum?: number;
  globalFrame?: number;
}> = ({ intensity = 0.78, tintPlatinum = 0, globalFrame }) => {
  const localF = useCurrentFrame();
  const f = globalFrame ?? localF;
  if (intensity <= 0.01) return null;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden", zIndex: 14 }}>
      {FAST_DUST.map((p, idx) => {
        const yPct = ((p.y - f * p.speedY * 0.16) % 110 + 110) % 110 - 5;
        const xPx = Math.sin(f / (28 + (idx % 12)) + p.phase) * p.driftX;
        const twinkle = 0.55 + 0.45 * Math.sin(f / 11 + p.phase * 2.1);
        const col = tintPlatinum > 0.5 ? themeV65.colors.platinum : themeV65.colors.goldLight;
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              top: `${yPct}%`,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              backgroundColor: col,
              opacity: p.alpha * twinkle * intensity,
              transform: `translateX(${xPx}px)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/**
 * Top 4-chapter pill bar with active chapter highlight (0=Hook, 1=01逻辑, 2=02配合, 3=03边界, 4=04底价)
 */
export const FullChapterHeader: React.FC<{
  activeChapter: 0 | 1 | 2 | 3 | 4;
  enterFromFrame?: number;
  sheenAtFrame?: number;
}> = ({ activeChapter, enterFromFrame = -30, sheenAtFrame = 4 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter =
    enterFromFrame < 0
      ? 1
      : spring({ frame: frame - enterFromFrame, fps, config: themeV65.spring.smooth });
  if (enter <= 0.005) return null;

  const sheenX = interpolate(frame, [sheenAtFrame, sheenAtFrame + 32], [-180, 1100], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sheenVis = frame >= sheenAtFrame && frame <= sheenAtFrame + 34 ? 1 : 0;

  return (
    <div
      style={{
        position: "absolute",
        top: themeV65.grid.topChapterY,
        left: 36,
        right: 36,
        display: "flex",
        justifyContent: "center",
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [-22, 0])}px)`,
        fontFamily: themeV65.fonts.sans,
        pointerEvents: "none",
        zIndex: 18,
      }}
    >
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: "8px 14px",
          borderRadius: 999,
          background: "rgba(9, 11, 16, 0.88)",
          border: `1px solid rgba(229, 184, 91, 0.30)`,
          boxShadow: "0 14px 36px rgba(0, 0, 0, 0.48)",
        }}
      >
        {sheenVis > 0 && (
          <div
            style={{
              position: "absolute",
              top: -20,
              bottom: -20,
              left: sheenX,
              width: 150,
              background:
                "linear-gradient(90deg, rgba(246,221,160,0), rgba(246,221,160,0.40), rgba(246,221,160,0))",
              transform: "skewX(-22deg)",
            }}
          />
        )}

        {/* Hook badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "5px 12px",
            borderRadius: 999,
            background:
              activeChapter === 0 ? "rgba(229, 184, 91, 0.18)" : "transparent",
            border:
              activeChapter === 0
                ? `1px solid ${themeV65.colors.goldBorder}`
                : "1px solid transparent",
          }}
        >
          <div
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              backgroundColor:
                activeChapter === 0 ? themeV65.colors.gold : themeV65.colors.textDim,
            }}
          />
          <span
            style={{
              fontSize: 16,
              fontWeight: activeChapter === 0 ? 800 : 600,
              color:
                activeChapter === 0 ? themeV65.colors.goldLight : themeV65.colors.textDim,
              letterSpacing: "0.05em",
            }}
          >
            序·破局
          </span>
        </div>

        {V65_CHAPTERS.map((ch, idx) => {
          const isAct = activeChapter === idx + 1;
          const isPast = activeChapter > idx + 1;
          return (
            <div
              key={ch.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                padding: "5px 11px",
                borderRadius: 999,
                background: isAct ? "rgba(229, 184, 91, 0.20)" : "transparent",
                border: isAct
                  ? `1px solid ${themeV65.colors.goldBorder}`
                  : "1px solid transparent",
              }}
            >
              <span
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: isAct
                    ? themeV65.colors.gold
                    : isPast
                      ? themeV65.colors.goldDeep
                      : themeV65.colors.textDim,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {ch.num}
              </span>
              <span
                style={{
                  fontSize: 18,
                  fontWeight: isAct ? 800 : 500,
                  color: isAct
                    ? themeV65.colors.text
                    : isPast
                      ? themeV65.colors.textSub
                      : themeV65.colors.textDim,
                  whiteSpace: "nowrap",
                }}
              >
                {ch.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Right-gutter vertical progress ruler displaying continuous full-video timecode (0:00 -> 4:50).
 */
export const FullRightRuler: React.FC<{
  globalStartFrame: number;
  totalFullFrames: number;
  fadeInFromFrame?: number;
}> = ({ globalStartFrame, totalFullFrames, fadeInFromFrame = -10 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const vis =
    fadeInFromFrame < 0
      ? 1
      : interpolate(frame, [fadeInFromFrame, fadeInFromFrame + 14], [0, 1], {
          easing: themeV65.ease.out,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  if (vis <= 0.01) return null;

  const gFrame = globalStartFrame + frame;
  const progress = Math.min(1, gFrame / Math.max(1, totalFullFrames));
  const curSec = gFrame / fps;
  const totSec = totalFullFrames / fps;
  const fmt = (s: number) => `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, "0")}`;

  const trackH = 440;
  const ticks = 15;

  return (
    <div
      style={{
        position: "absolute",
        right: 42,
        top: 256,
        width: 58,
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
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: "0.06em",
          color: themeV65.colors.goldLight,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {fmt(curSec)}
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
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            width: 1.5,
            background: "rgba(255,255,255,0.14)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            height: trackH * progress,
            width: 2,
            background: `linear-gradient(180deg, ${themeV65.colors.goldDeep}, ${themeV65.colors.goldLight})`,
          }}
        />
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
                background: passed ? themeV65.colors.gold : "rgba(255,255,255,0.22)",
              }}
            />
          );
        })}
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
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: "0.08em",
          color: themeV65.colors.textDim,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {fmt(totSec)}
      </div>
    </div>
  );
};

/**
 * Reusable Luxury Chapter Title Curtain (0.8s–1.2s) over dark-gold Chongqing B-roll.
 */
export const ChapterTitleCurtain: React.FC<{
  durationFrames: number;
  brollFile: string;
  eyebrow: string;
  bigNum: string;
  title: string;
  subtitle: string;
}> = ({ durationFrames, brollFile, eyebrow, bigNum, title, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame >= durationFrames + 4) return null;

  const enter = spring({ frame, fps, config: themeV65.spring.snappy });
  const exit = interpolate(frame, [durationFrames - 7, durationFrames + 2], [1, 0], {
    easing: themeV65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bgScale = interpolate(frame, [0, durationFrames], [1.04, 1.16], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lineW = interpolate(frame, [2, 16], [0, 100], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: themeV65.colors.bgPure,
        opacity: exit,
        overflow: "hidden",
        zIndex: 16,
        pointerEvents: "none",
      }}
    >
      <OffthreadVideo
        src={staticFile(brollFile)}
        muted
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${bgScale})`,
          filter: "grayscale(0.68) sepia(0.35) contrast(1.25) brightness(0.45)",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 45% 48%, rgba(12,14,20,0.35) 0%, rgba(5,6,9,0.88) 76%)",
        }}
      />
      {/* Giant outline chapter number */}
      <div
        style={{
          position: "absolute",
          right: 48,
          top: 320,
          fontFamily: themeV65.fonts.serif,
          fontSize: 380,
          fontWeight: 900,
          color: "transparent",
          WebkitTextStroke: "2px rgba(229,184,91,0.22)",
          lineHeight: 1,
          transform: `translateY(${interpolate(enter, [0, 1], [40, 0])}px)`,
        }}
      >
        {bigNum}
      </div>

      {/* Main editorial title lockup */}
      <div
        style={{
          position: "absolute",
          left: themeV65.grid.left + 12,
          width: themeV65.grid.width - 24,
          top: "42%",
          transform: `translateY(-50%) translateY(${interpolate(enter, [0, 1], [34, 0])}px)`,
          opacity: enter,
          display: "flex",
          flexDirection: "column",
          gap: 18,
          fontFamily: themeV65.fonts.sans,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 28, height: 2, backgroundColor: themeV65.colors.gold }} />
          <span
            style={{
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.26em",
              color: themeV65.colors.goldLight,
            }}
          >
            {eyebrow}
          </span>
        </div>

        <div
          style={{
            fontFamily: themeV65.fonts.serif,
            fontSize: 108,
            fontWeight: 900,
            color: themeV65.colors.gold,
            lineHeight: 1.06,
            letterSpacing: "0.06em",
            textShadow: `0 0 48px ${themeV65.colors.goldGlow}, 0 8px 24px rgba(0,0,0,0.9)`,
          }}
        >
          {title}
        </div>

        <div
          style={{
            width: `${lineW}%`,
            maxWidth: 520,
            height: 2,
            background: `linear-gradient(90deg, ${themeV65.colors.goldLight}, rgba(229,184,91,0))`,
          }}
        />

        <div
          style={{
            fontSize: 32,
            fontWeight: 600,
            color: themeV65.colors.text,
            letterSpacing: "0.08em",
            opacity: 0.9,
          }}
        >
          {subtitle}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export interface SimpleCaptionCue {
  startFrame: number;
  endFrame: number;
  text: string;
  highlight?: string;
  eyebrow?: string;
  bottomPx?: number;
}

/**
 * High-fashion frameless cinema captions (zero clunky black pills, strictly deduplicated).
 */
export const FastFramelessCaptions: React.FC<{ cues: SimpleCaptionCue[] }> = ({ cues }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = cues.find((c) => frame >= c.startFrame && frame < c.endFrame);
  if (!active) return null;

  const enter = spring({
    frame: frame - active.startFrame,
    fps,
    config: themeV65.spring.snappy,
  });
  const exit = interpolate(
    frame,
    [Math.max(active.startFrame, active.endFrame - 6), active.endFrame],
    [1, 0],
    {
      easing: themeV65.ease.in,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const lineW = interpolate(frame, [active.startFrame + 4, active.startFrame + 16], [0, 100], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const renderText = () => {
    if (!active.highlight || !active.text.includes(active.highlight)) {
      return <span>{active.text}</span>;
    }
    const parts = active.text.split(active.highlight);
    return (
      <>
        <span>{parts[0]}</span>
        <span
          style={{
            position: "relative",
            display: "inline-block",
            fontFamily: themeV65.fonts.serif,
            fontSize: 64,
            fontWeight: 900,
            color: themeV65.colors.gold,
            textShadow: `0 0 32px ${themeV65.colors.goldGlow}, 0 6px 20px rgba(0,0,0,0.95)`,
            paddingBottom: 6,
            marginLeft: 4,
            marginRight: 4,
          }}
        >
          {active.highlight}
          <span
            style={{
              position: "absolute",
              left: 0,
              bottom: 0,
              height: 3,
              borderRadius: 2,
              width: `${lineW}%`,
              background: `linear-gradient(90deg, ${themeV65.colors.goldLight}, ${themeV65.colors.gold})`,
            }}
          />
        </span>
        <span>{parts.slice(1).join(active.highlight)}</span>
      </>
    );
  };

  return (
    <div
      style={{
        position: "absolute",
        left: themeV65.grid.left,
        width: themeV65.grid.width,
        bottom: active.bottomPx ?? 392,
        opacity: enter * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [22, 0])}px)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 8,
        pointerEvents: "none",
        zIndex: 15,
        fontFamily: themeV65.fonts.sans,
      }}
    >
      {active.eyebrow && (
        <div style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 22, height: 2, backgroundColor: themeV65.colors.gold }} />
          <span
            style={{
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: "0.22em",
              color: themeV65.colors.goldLight,
              textShadow: "0 2px 10px rgba(0,0,0,0.94)",
            }}
          >
            {active.eyebrow}
          </span>
        </div>
      )}
      <div
        style={{
          fontSize: 52,
          fontWeight: 800,
          lineHeight: 1.24,
          letterSpacing: "0.02em",
          color: themeV65.colors.text,
          textShadow: "0 4px 22px rgba(0,0,0,0.96), 0 1px 4px rgba(0,0,0,0.98)",
        }}
      >
        {renderText()}
      </div>
    </div>
  );
};

/**
 * Fast 5-layer film finish using pre-baked grain_tile.png (zero SVG feTurbulence overhead!).
 */
export const FastFilmPolish: React.FC<{ sideAMood?: number; globalFrame?: number }> = ({
  sideAMood = 0,
  globalFrame,
}) => {
  const localF = useCurrentFrame();
  const f = globalFrame ?? localF;

  const warmO = interpolate(sideAMood, [0, 1], [0.085, 0.03], {
    easing: themeV65.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 25 }}>
      <AbsoluteFill
        style={{
          backgroundColor: themeV65.colors.gold,
          mixBlendMode: "soft-light",
          opacity: warmO,
        }}
      />
      {sideAMood > 0.01 && (
        <AbsoluteFill
          style={{
            backgroundColor: themeV65.colors.platinum,
            mixBlendMode: "soft-light",
            opacity: sideAMood * 0.07,
          }}
        />
      )}
      <AbsoluteFill
        style={{
          backgroundImage: `url(${staticFile("v65/grain_tile.png")})`,
          backgroundRepeat: "repeat",
          backgroundSize: "256px 256px",
          backgroundPosition: `${(f * 23) % 256}px ${(f * 37) % 256}px`,
          opacity: 0.045,
          mixBlendMode: "overlay",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 45% 42%, transparent 48%, rgba(4,5,8,0.48) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
