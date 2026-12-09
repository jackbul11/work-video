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
import { MY65_CHAPTERS, themeMy65 } from "../themeMy65";

/**
 * Compute smooth real-time sidechain-ducked BGM volume from 30fps vocal envelope.
 * Dips ~-4dB (down to 0.62x) smoothly while speaker talks and swells gently in gaps.
 */
export const sidechainDuck = (voiceEnv: number[], frame: number, duckDepth = 0.36): number => {
  const len = voiceEnv.length;
  if (len === 0) return 1;
  // 9-frame symmetric smoothing window (~0.30s attack/release feel)
  let sum = 0;
  let cnt = 0;
  for (let d = -4; d <= 4; d++) {
    const idx = Math.min(len - 1, Math.max(0, frame + d));
    sum += voiceEnv[idx] ?? 0;
    cnt++;
  }
  const avg = Math.min(1, (sum / cnt) * 1.65);
  return 1 - avg * duckDepth;
};

const DUST = Array.from({ length: 22 }).map((_, i) => {
  const seed = (i + 1) * 137.508;
  return {
    x: (seed * 7.3) % 100,
    y: (seed * 13.1) % 100,
    size: 2.0 + ((i * 19) % 28) / 10,
    speedY: 0.18 + ((i * 11) % 22) / 42,
    driftX: 8 + ((i * 7) % 18),
    phase: i * 0.9,
    alpha: 0.16 + ((i * 17) % 32) / 100,
  };
});

/**
 * Isolated Obsidian Editorial Backdrop + Pre-baked Grain & Warmth (zIndex: 1..4).
 * Strictly BELOW PureSpeakerWindow (zIndex: 8/12) so my65.mp4 pixels are 100% untouched!
 */
export const IsolatedObsidianBackdrop: React.FC<{
  sideAMood?: number;
  dangerMood?: number;
  watermark?: string;
  globalFrame?: number;
}> = ({ sideAMood = 0, dangerMood = 0, watermark = "局", globalFrame }) => {
  const localF = useCurrentFrame();
  const f = globalFrame ?? localF;
  const d1 = Math.sin(f / 46) * 52;
  const d2 = Math.cos(f / 58) * 40;

  const goldA = interpolate(sideAMood, [0, 1], [0.22, 0.04], {
    easing: themeMy65.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }) * (1 - dangerMood * 0.55);

  const platA = sideAMood * 0.17;
  const crimA = dangerMood * 0.15;

  return (
    <AbsoluteFill style={{ backgroundColor: themeMy65.colors.bg, overflow: "hidden", zIndex: 1 }}>
      {/* Soft radial volumetric light pools (zero CSS blur cost -> fast CPU render!) */}
      <div
        style={{
          position: "absolute",
          width: 1320,
          height: 1320,
          borderRadius: "50%",
          top: -460,
          left: -260 + d1,
          background: `radial-gradient(circle, rgba(229,184,91,${goldA.toFixed(3)}) 0%, rgba(229,184,91,${(goldA * 0.36).toFixed(3)}) 38%, rgba(229,184,91,0) 68%)`,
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
          background: `radial-gradient(circle, rgba(159,113,34,${(goldA * 0.80).toFixed(3)}) 0%, rgba(159,113,34,${(goldA * 0.24).toFixed(3)}) 40%, rgba(159,113,34,0) 68%)`,
        }}
      />
      {platA > 0.005 && (
        <div
          style={{
            position: "absolute",
            width: 1360,
            height: 1360,
            borderRadius: "50%",
            top: -280,
            left: -180 - d1 * 0.6,
            background: `radial-gradient(circle, rgba(232,227,217,${platA.toFixed(3)}) 0%, rgba(232,227,217,${(platA * 0.34).toFixed(3)}) 38%, rgba(232,227,217,0) 68%)`,
          }}
        />
      )}
      {crimA > 0.005 && (
        <div
          style={{
            position: "absolute",
            width: 1180,
            height: 1180,
            borderRadius: "50%",
            bottom: -180,
            left: -80 + d2 * 0.5,
            background: `radial-gradient(circle, rgba(216,92,84,${crimA.toFixed(3)}) 0%, rgba(216,92,84,${(crimA * 0.28).toFixed(3)}) 40%, rgba(216,92,84,0) 68%)`,
          }}
        />
      )}

      {/* Ultra-fine architectural drafting grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Giant subtle serif background watermark */}
      <div
        style={{
          position: "absolute",
          right: -30,
          bottom: 170,
          fontFamily: themeMy65.fonts.serif,
          fontSize: 540,
          fontWeight: 700,
          lineHeight: 1,
          color: sideAMood > 0.5 ? themeMy65.colors.platinum : dangerMood > 0.5 ? themeMy65.colors.crimson : themeMy65.colors.gold,
          opacity: 0.036,
          transform: `translateY(${(Math.sin(f / 50) * 14).toFixed(1)}px)`,
          pointerEvents: "none",
        }}
      >
        {watermark}
      </div>

      {/* Subtle golden dust strictly behind PureSpeakerWindow */}
      {DUST.map((p, idx) => {
        const yPct = (((p.y - f * p.speedY * 0.16) % 110) + 110) % 110 - 5;
        const xPx = Math.sin(f / (28 + (idx % 12)) + p.phase) * p.driftX;
        const twinkle = 0.55 + 0.45 * Math.sin(f / 11 + p.phase * 2.1);
        const col = sideAMood > 0.5 ? themeMy65.colors.platinum : themeMy65.colors.goldLight;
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
              opacity: p.alpha * twinkle * 0.8,
              transform: `translateX(${xPx.toFixed(1)}px)`,
            }}
          />
        );
      })}

      {/* Isolated Film Grain & Vignette — strictly on obsidian backdrop, NEVER over my65.mp4! */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${staticFile("v65/grain_tile.png")})`,
          backgroundRepeat: "repeat",
          backgroundSize: "256px 256px",
          backgroundPosition: `${(f * 23) % 256}px ${(f * 37) % 256}px`,
          opacity: 0.045,
          mixBlendMode: "overlay",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 45% 48%, transparent 46%, rgba(4,5,8,0.52) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Top 4-chapter pill bar with active highlight & metallic sheen sweep.
 */
export const My65ChapterHeader: React.FC<{
  activeChapter: 0 | 1 | 2 | 3 | 4;
  enterFromFrame?: number;
  sheenAtFrame?: number;
}> = ({ activeChapter, enterFromFrame = -30, sheenAtFrame = 4 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter =
    enterFromFrame < 0
      ? 1
      : spring({ frame: frame - enterFromFrame, fps, config: themeMy65.spring.smooth });
  if (enter <= 0.005) return null;

  const sheenX = interpolate(frame, [sheenAtFrame, sheenAtFrame + 30], [-180, 1080], {
    easing: themeMy65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sheenVis = frame >= sheenAtFrame && frame <= sheenAtFrame + 32;

  return (
    <div
      style={{
        position: "absolute",
        top: themeMy65.grid.topChapterY,
        left: 28,
        right: 28,
        display: "flex",
        justifyContent: "center",
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [-22, 0])}px)`,
        fontFamily: themeMy65.fonts.sans,
        pointerEvents: "none",
        zIndex: 22,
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
          backgroundColor: "rgba(9, 11, 16, 0.90)",
          border: "1px solid rgba(229, 184, 91, 0.36)",
          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.50)",
        }}
      >
        {sheenVis && (
          <div
            style={{
              position: "absolute",
              top: -20,
              bottom: -20,
              left: sheenX,
              width: 140,
              background:
                "linear-gradient(90deg, rgba(247,223,165,0), rgba(247,223,165,0.42), rgba(247,223,165,0))",
              transform: "skewX(-22deg)",
            }}
          />
        )}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "5px 12px",
            borderRadius: 999,
            background: activeChapter === 0 ? "rgba(229, 184, 91, 0.20)" : "transparent",
            border:
              activeChapter === 0
                ? `1px solid ${themeMy65.colors.goldBorder}`
                : "1px solid transparent",
          }}
        >
          <div
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              backgroundColor: activeChapter === 0 ? themeMy65.colors.gold : themeMy65.colors.textDim,
            }}
          />
          <span
            style={{
              fontSize: 17,
              fontWeight: activeChapter === 0 ? 800 : 600,
              color: activeChapter === 0 ? themeMy65.colors.goldLight : themeMy65.colors.textDim,
              letterSpacing: "0.06em",
            }}
          >
            序·破局
          </span>
        </div>

        {MY65_CHAPTERS.map((ch, i) => {
          const num = (i + 1) as 1 | 2 | 3 | 4;
          const isActive = activeChapter === num;
          const isDone = activeChapter > num;
          return (
            <div
              key={ch.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                padding: "5px 12px",
                borderRadius: 999,
                background: isActive ? "rgba(229, 184, 91, 0.22)" : "transparent",
                border: isActive
                  ? `1px solid ${themeMy65.colors.gold}`
                  : "1px solid transparent",
              }}
            >
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 800,
                  fontVariantNumeric: "tabular-nums",
                  color: isActive
                    ? themeMy65.colors.gold
                    : isDone
                      ? "rgba(229,184,91,0.58)"
                      : themeMy65.colors.textDim,
                }}
              >
                {ch.num}
              </span>
              <span
                style={{
                  fontSize: 17,
                  fontWeight: isActive ? 800 : 600,
                  color: isActive
                    ? themeMy65.colors.text
                    : isDone
                      ? themeMy65.colors.textSub
                      : themeMy65.colors.textDim,
                  letterSpacing: "0.04em",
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

const fmtTC = (sec: number) => {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r < 10 ? "0" : ""}${r}`;
};

/**
 * Right-gutter vertical timeline ruler (x: 954..1058, top: 248..756 — well above platform icons!).
 */
export const My65RightRuler: React.FC<{
  globalStartFrame: number;
  totalFullFrames: number;
  enterFromFrame?: number;
}> = ({ globalStartFrame, totalFullFrames, enterFromFrame = -30 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter =
    enterFromFrame < 0
      ? 1
      : spring({ frame: frame - enterFromFrame, fps, config: themeMy65.spring.smooth });
  if (enter <= 0.01) return null;

  const gFrame = Math.min(totalFullFrames, Math.max(0, globalStartFrame + frame));
  const prog = totalFullFrames > 0 ? gFrame / totalFullFrames : 0;
  const trackH = 420;
  const curY = prog * trackH;

  return (
    <div
      style={{
        position: "absolute",
        right: 36,
        top: 248,
        width: 72,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        opacity: enter * 0.9,
        fontFamily: themeMy65.fonts.sans,
        fontVariantNumeric: "tabular-nums",
        pointerEvents: "none",
        zIndex: 20,
      }}
    >
      <div
        style={{
          padding: "3px 8px",
          borderRadius: 6,
          backgroundColor: "rgba(9,11,16,0.72)",
          fontSize: 15,
          fontWeight: 800,
          color: themeMy65.colors.goldLight,
          letterSpacing: "0.06em",
        }}
      >
        {fmtTC(gFrame / fps)}
      </div>

      <div style={{ position: "relative", width: 22, height: trackH, display: "flex", justifyContent: "center" }}>
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            width: 1.5,
            backgroundColor: "rgba(255,255,255,0.18)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            height: curY,
            width: 2,
            background: `linear-gradient(180deg, ${themeMy65.colors.goldDeep}, ${themeMy65.colors.goldLight})`,
          }}
        />
        {Array.from({ length: 11 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: (i / 10) * trackH,
              width: i % 5 === 0 ? 14 : 7,
              height: 1,
              backgroundColor:
                (i / 10) <= prog ? "rgba(247,223,165,0.85)" : "rgba(255,255,255,0.25)",
            }}
          />
        ))}
        {/* Diamond playhead */}
        <div
          style={{
            position: "absolute",
            top: curY - 5,
            width: 10,
            height: 10,
            backgroundColor: themeMy65.colors.goldLight,
            transform: "rotate(45deg)",
            boxShadow: `0 0 12px ${themeMy65.colors.gold}`,
          }}
        />
      </div>

      <div
        style={{
          padding: "2px 7px",
          borderRadius: 6,
          backgroundColor: "rgba(9,11,16,0.62)",
          fontSize: 13,
          fontWeight: 700,
          color: themeMy65.colors.textSub,
          opacity: 0.78,
        }}
      >
        {fmtTC(totalFullFrames / fps)}
      </div>
    </div>
  );
};

/**
 * L6 Native 1080x1920 Dark-Gold Chongqing B-Roll Chapter Title Curtain.
 * NOTE: Dark-gold grading here applies ONLY to stock aerial B-roll, NEVER to my65.mp4!
 */
export const My65ChapterCurtain: React.FC<{
  durationFrames: number;
  brollFile?: string;
  eyebrow: string;
  bigNum: string;
  title: string;
  subtitle: string;
}> = ({ durationFrames, brollFile, eyebrow, bigNum, title, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < 0 || frame >= durationFrames) return null;

  const enter = spring({ frame, fps, config: themeMy65.spring.snappy });
  const exit = interpolate(frame, [Math.max(0, durationFrames - 5), durationFrames], [1, 0], {
    easing: themeMy65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bgScale = interpolate(frame, [0, durationFrames], [1.04, 1.13], {
    easing: themeMy65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lineW = interpolate(frame, [2, Math.max(4, durationFrames - 7)], [0, 100], {
    easing: themeMy65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: exit, zIndex: 26, backgroundColor: themeMy65.colors.bgPure, overflow: "hidden" }}>
      {brollFile && (
        <OffthreadVideo
          src={staticFile(brollFile)}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${bgScale.toFixed(4)})`,
            filter: "grayscale(0.62) sepia(0.32) contrast(1.24) brightness(0.46)",
          }}
        />
      )}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 44% 48%, rgba(12,14,20,0.34) 0%, rgba(5,6,9,0.90) 76%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 44,
          top: 300,
          fontFamily: themeMy65.fonts.serif,
          fontSize: 380,
          fontWeight: 900,
          color: "transparent",
          WebkitTextStroke: "2px rgba(229,184,91,0.26)",
          lineHeight: 1,
          transform: `translateY(${interpolate(enter, [0, 1], [36, 0])}px)`,
        }}
      >
        {bigNum}
      </div>

      <div
        style={{
          position: "absolute",
          left: themeMy65.grid.left + 8,
          width: themeMy65.grid.width - 16,
          top: "44%",
          transform: `translateY(-50%) translateY(${interpolate(enter, [0, 1], [28, 0])}px)`,
          opacity: enter,
          display: "flex",
          flexDirection: "column",
          gap: 18,
          fontFamily: themeMy65.fonts.sans,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 28, height: 2, backgroundColor: themeMy65.colors.gold }} />
          <span
            style={{
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.24em",
              color: themeMy65.colors.goldLight,
            }}
          >
            {eyebrow}
          </span>
        </div>
        <div
          style={{
            fontFamily: themeMy65.fonts.serif,
            fontSize: 108,
            fontWeight: 900,
            color: themeMy65.colors.gold,
            lineHeight: 1.08,
            letterSpacing: "0.06em",
            textShadow: `0 0 42px ${themeMy65.colors.goldGlow}, 0 8px 24px rgba(0,0,0,0.92)`,
          }}
        >
          {title}
        </div>
        <div
          style={{
            width: `${lineW}%`,
            maxWidth: 520,
            height: 2.5,
            background: `linear-gradient(90deg, ${themeMy65.colors.goldLight}, rgba(229,184,91,0))`,
          }}
        />
        <div
          style={{
            fontSize: 31,
            fontWeight: 600,
            color: themeMy65.colors.text,
            letterSpacing: "0.06em",
          }}
        >
          {subtitle}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export interface FullWordToken {
  text: string;
  startFrame?: number;
  highlight?: boolean;
}

export interface FullCaptionCue {
  startFrame: number;
  endFrame: number;
  eyebrow?: string;
  /** Explicit manually balanced lines (each <= 12 CJK chars -> ZERO orphan single characters!) */
  lines: FullWordToken[][];
  bottomPx?: number;
}

/**
 * Fullscreen Frameless Word-by-Word Cinema Captions.
 * Relies on crisp multi-layer drop-shadow over dark fur coat (ZERO black veil over my65.mp4!).
 * Inline-flex exact underline alignment + manual semantic line breaks (zero orphan characters).
 */
export const FullscreenWordCaptions: React.FC<{ cues: FullCaptionCue[] }> = ({ cues }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = cues.find((c) => frame >= c.startFrame && frame < c.endFrame);
  if (!active) return null;

  const enter = spring({
    frame: frame - active.startFrame,
    fps,
    config: themeMy65.spring.snappy,
  });
  const exit = interpolate(
    frame,
    [Math.max(active.startFrame, active.endFrame - 5), active.endFrame],
    [1, 0],
    { easing: themeMy65.ease.in, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Distribute token reveal automatically if startFrame omitted
  const flatTokens = active.lines.flat();
  const span = Math.max(8, active.endFrame - active.startFrame - 8);
  let cursor = 0;

  return (
    <div
      style={{
        position: "absolute",
        left: themeMy65.grid.left,
        width: themeMy65.grid.width,
        bottom: active.bottomPx ?? 394,
        opacity: enter * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [18, 0])}px)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 10,
        pointerEvents: "none",
        zIndex: 18,
        fontFamily: themeMy65.fonts.sans,
      }}
    >
      {active.eyebrow && (
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 9,
            padding: "4px 12px",
            borderRadius: 6,
            backgroundColor: "rgba(9, 11, 16, 0.72)",
            borderLeft: `3px solid ${themeMy65.colors.gold}`,
          }}
        >
          <span
            style={{
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: "0.20em",
              color: themeMy65.colors.goldLight,
            }}
          >
            {active.eyebrow}
          </span>
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {active.lines.map((line, li) => (
          <div
            key={li}
            style={{
              display: "flex",
              flexWrap: "nowrap",
              alignItems: "baseline",
              gap: 2,
              whiteSpace: "nowrap",
            }}
          >
            {line.map((tok, ti) => {
              const autoStart =
                active.startFrame + Math.round((cursor / Math.max(1, flatTokens.length)) * span * 0.72);
              cursor++;
              const tStart = tok.startFrame ?? autoStart;
              const tp = spring({
                frame: frame - tStart,
                fps,
                config: themeMy65.spring.snappy,
              });
              const spoken = frame >= tStart;
              const lineW = tok.highlight
                ? interpolate(frame, [tStart, tStart + 11], [0, 100], {
                    easing: themeMy65.ease.out,
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })
                : 0;

              if (tok.highlight) {
                return (
                  <span
                    key={ti}
                    style={{
                      display: "inline-flex",
                      flexDirection: "column",
                      alignItems: "stretch",
                      marginLeft: 3,
                      marginRight: 3,
                      opacity: spoken ? 1 : 0.88,
                      transform: `translateY(${spoken ? interpolate(tp, [0, 1], [5, 0]) : 0}px)`,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: themeMy65.fonts.serif,
                        fontSize: 62,
                        fontWeight: 900,
                        lineHeight: 1.12,
                        color: spoken ? themeMy65.colors.goldLight : "#EFE4C8",
                        textShadow:
                          "0 4px 18px rgba(0,0,0,0.98), 0 1px 5px rgba(0,0,0,1), 0 0 28px rgba(229,184,91,0.50)",
                      }}
                    >
                      {tok.text}
                    </span>
                    <span
                      style={{
                        height: 3.5,
                        marginTop: 3,
                        borderRadius: 2,
                        width: `${lineW}%`,
                        background: `linear-gradient(90deg, ${themeMy65.colors.goldLight}, ${themeMy65.colors.gold})`,
                        boxShadow: "0 2px 10px rgba(0,0,0,0.9)",
                      }}
                    />
                  </span>
                );
              }

              return (
                <span
                  key={ti}
                  style={{
                    fontSize: 50,
                    fontWeight: 800,
                    lineHeight: 1.2,
                    letterSpacing: "0.02em",
                    color: spoken ? themeMy65.colors.text : "rgba(248,245,238,0.82)",
                    textShadow:
                      "0 4px 18px rgba(0,0,0,0.98), 0 2px 6px rgba(0,0,0,0.99), 0 0 26px rgba(0,0,0,0.78)",
                  }}
                >
                  {tok.text}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export interface MiniCaptionCue {
  startFrame: number;
  endFrame: number;
  text: string;
  highlight?: string;
}

/**
 * Refined 1-Line Compact Caption Strip for Split/L4 MG Footer (User confirmed Option 3!).
 * - Single clean 25px line seated in the lower MG footer with keyword champagne-gold accent.
 * - Automatically yields (returns fallback note) when giant hero MG punchlines own the screen!
 */
export const SplitMiniCaptionBar: React.FC<{
  cues: MiniCaptionCue[];
  fallbackNote?: string;
  accent?: "gold" | "platinum" | "crimson";
}> = ({ cues, fallbackNote = "", accent = "gold" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = cues.find((c) => frame >= c.startFrame && frame < c.endFrame);
  const hlCol =
    accent === "crimson"
      ? themeMy65.colors.crimsonLight
      : accent === "platinum"
        ? themeMy65.colors.platinum
        : themeMy65.colors.goldLight;

  if (!active) {
    if (!fallbackNote) return <div style={{ height: 42 }} />;
    return (
      <div
        style={{
          height: 42,
          paddingTop: 10,
          borderTop: `1px solid ${themeMy65.colors.hairlineSoft}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 18,
          fontWeight: 600,
          color: themeMy65.colors.textDim,
          letterSpacing: "0.05em",
        }}
      >
        <span>{fallbackNote}</span>
        <span style={{ fontSize: 13, letterSpacing: "0.18em", opacity: 0.65 }}>EDITORIAL PRO</span>
      </div>
    );
  }

  const enter = spring({ frame: frame - active.startFrame, fps, config: themeMy65.spring.snappy });
  const exit = interpolate(
    frame,
    [Math.max(active.startFrame, active.endFrame - 4), active.endFrame],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const renderInner = () => {
    if (!active.highlight || !active.text.includes(active.highlight)) {
      return <span>{active.text}</span>;
    }
    const parts = active.text.split(active.highlight);
    return (
      <>
        <span>{parts[0]}</span>
        <span style={{ color: hlCol, fontWeight: 900 }}>{active.highlight}</span>
        <span>{parts.slice(1).join(active.highlight)}</span>
      </>
    );
  };

  return (
    <div
      style={{
        height: 44,
        padding: "0 16px",
        borderRadius: 10,
        backgroundColor: "rgba(9, 11, 16, 0.72)",
        border: "1px solid rgba(255, 255, 255, 0.08)",
        display: "flex",
        alignItems: "center",
        gap: 12,
        overflow: "hidden",
        whiteSpace: "nowrap",
        opacity: enter * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [6, 0])}px)`,
        fontFamily: themeMy65.fonts.sans,
      }}
    >
      <div
        style={{
          width: 3.5,
          height: 22,
          borderRadius: 2,
          flexShrink: 0,
          backgroundColor: hlCol,
        }}
      />
      <span
        style={{
          fontSize: 25,
          fontWeight: 700,
          color: themeMy65.colors.text,
          letterSpacing: "0.02em",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {renderInner()}
      </span>
    </div>
  );
};
