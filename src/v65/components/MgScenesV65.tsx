import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BEATS } from "../data/v65Data";
import { VOICE_ENV } from "../data/voiceEnv";
import { themeV65 } from "../themeV65";

/* ============================================================================
 * 1. M01 CLAPPERBOARD HOOK (f78..f114) — Precision SVG Clapper + "卖房 = 演戏"
 * ============================================================================ */
export const M01ClapperHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < BEATS.M01_CLAP_SHOW || frame >= BEATS.M02_START) return null;

  const enter = spring({
    frame: frame - BEATS.M01_CLAP_SHOW,
    fps,
    config: themeV65.spring.snappy,
  });
  const exit = interpolate(frame, [BEATS.M02_START - 6, BEATS.M02_START], [1, 0], {
    easing: themeV65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Top hinged arm starts lifted at -34 deg -> SLAMS shut to 0 deg right on "演" (f88)!
  const snapP = spring({
    frame: frame - BEATS.M01_CLAP_SNAP,
    fps,
    config: themeV65.spring.stamp,
  });
  const armAngle = interpolate(snapP, [0, 1], [-34, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Flash streak along the clapper seam on impact
  const seamFlash = interpolate(
    frame,
    [BEATS.M01_CLAP_SNAP, BEATS.M01_CLAP_SNAP + 2, BEATS.M01_CLAP_SNAP + 9],
    [0, 1, 0],
    {
      easing: themeV65.ease.out,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // "演戏" 112px serif slam on f88
  const wordHit = spring({
    frame: frame - BEATS.M01_CLAP_SNAP,
    fps,
    config: themeV65.spring.stamp,
  });
  const shimmerPos = interpolate(
    frame,
    [BEATS.M01_CLAP_SNAP + 2, BEATS.M01_CLAP_SNAP + 22],
    [-120, 340],
    {
      easing: themeV65.ease.out,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <div
      style={{
        position: "absolute",
        left: themeV65.grid.left,
        width: themeV65.grid.width,
        bottom: 356,
        opacity: enter * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [34, 0]) + interpolate(exit, [0, 1], [-18, 0])}px)`,
        pointerEvents: "none",
        zIndex: 12,
        fontFamily: themeV65.fonts.sans,
      }}
    >
      {/* Frameless luxury editorial lockup: Clapperboard SVG + Big Serif Formula */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 30,
          padding: "22px 28px",
          borderRadius: 24,
          background:
            "linear-gradient(135deg, rgba(10,12,18,0.82) 0%, rgba(16,18,25,0.64) 100%)",
          backdropFilter: "blur(16px)",
          border: `1px solid ${snapP > 0.5 ? themeV65.colors.goldBorder : themeV65.colors.hairline}`,
          boxShadow: "0 26px 60px rgba(0, 0, 0, 0.58)",
        }}
      >
        {/* Custom SVG Cinema Clapperboard */}
        <div style={{ position: "relative", width: 116, height: 112, flexShrink: 0 }}>
          <svg width="116" height="112" viewBox="0 0 116 112" fill="none">
            {/* Clapper Body */}
            <rect
              x="8"
              y="40"
              width="100"
              height="64"
              rx="8"
              fill="#0D1017"
              stroke={themeV65.colors.gold}
              strokeWidth="2"
            />
            {/* Lower static stripe bar */}
            <clipPath id="clapBaseClip">
              <rect x="9" y="41" width="98" height="15" rx="2" />
            </clipPath>
            <g clipPath="url(#clapBaseClip)">
              <rect x="9" y="41" width="98" height="15" fill="#171B24" />
              {[0, 24, 48, 72, 96].map((x) => (
                <polygon
                  key={x}
                  points={`${x},41 ${x + 12},41 ${x + 5},56 ${x - 7},56`}
                  fill={themeV65.colors.gold}
                  opacity="0.88"
                />
              ))}
            </g>
            <line x1="16" y1="71" x2="100" y2="71" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
            <text
              x="16"
              y="66"
              fill={themeV65.colors.textDim}
              fontSize="8.5"
              fontWeight="700"
              letterSpacing="0.8"
            >
              SC 01
            </text>
            <text
              x="100"
              y="66"
              textAnchor="end"
              fill={themeV65.colors.goldLight}
              fontSize="8.5"
              fontWeight="800"
              letterSpacing="0.8"
            >
              TK 01
            </text>
            <text
              x="18"
              y="91"
              fill={themeV65.colors.text}
              fontSize="13"
              fontWeight="800"
              letterSpacing="2"
            >
              {snapP > 0.6 ? "ACTION" : "READY"}
            </text>
            <circle
              cx="92"
              cy="86"
              r="4.5"
              fill={snapP > 0.6 ? themeV65.colors.gold : themeV65.colors.textDim}
            />

            {/* Hinged Top Clapper Arm rotating around (10, 40) */}
            <g transform={`rotate(${armAngle} 10 40)`}>
              <rect
                x="8"
                y="23"
                width="100"
                height="16"
                rx="4"
                fill="#141720"
                stroke={themeV65.colors.goldLight}
                strokeWidth="1.8"
              />
              <clipPath id="clapArmClip">
                <rect x="9" y="24" width="98" height="14" rx="3" />
              </clipPath>
              <g clipPath="url(#clapArmClip)">
                {[6, 30, 54, 78, 102].map((x) => (
                  <polygon
                    key={x}
                    points={`${x},24 ${x + 12},24 ${x + 19},38 ${x + 7},38`}
                    fill={themeV65.colors.goldLight}
                  />
                ))}
              </g>
              {/* Brass hinge rivet */}
              <circle cx="15" cy="34" r="2.6" fill="#090B10" />
            </g>
          </svg>

          {/* Luminous spark seam right on snap */}
          {seamFlash > 0.02 && (
            <div
              style={{
                position: "absolute",
                left: -10,
                right: -10,
                top: 37,
                height: 6,
                borderRadius: 4,
                background: `linear-gradient(90deg, transparent, ${themeV65.colors.goldLight}, transparent)`,
                opacity: seamFlash,
                filter: "blur(2px)",
              }}
            />
          )}
        </div>

        {/* Formula Typography: 卖房 = 演戏 */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
          <div
            style={{
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.24em",
              color: themeV65.colors.goldLight,
              opacity: 0.85,
            }}
          >
            RULE 00 // 顶级房东共识
          </div>

          <div style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
            <span
              style={{
                fontSize: 60,
                fontWeight: 800,
                color: themeV65.colors.text,
                letterSpacing: "0.04em",
                lineHeight: 1.05,
              }}
            >
              卖房
            </span>
            <span
              style={{
                fontSize: 54,
                fontWeight: 700,
                color: themeV65.colors.gold,
                opacity: Math.max(0.25, wordHit),
                transform: `scale(${interpolate(wordHit, [0, 1], [0.6, 1])})`,
                display: "inline-block",
              }}
            >
              =
            </span>

            {/* Single Hero Glowing Element: 110px STSong serif "演戏" with shimmer */}
            <div
              style={{
                position: "relative",
                display: "inline-block",
                overflow: "hidden",
                paddingRight: 8,
                opacity: wordHit,
                transform: `scale(${interpolate(wordHit, [0, 1], [1.42, 1])}) translateY(${interpolate(wordHit, [0, 1], [14, 0])}px)`,
              }}
            >
              <span
                style={{
                  fontFamily: themeV65.fonts.serif,
                  fontSize: 112,
                  fontWeight: 900,
                  color: themeV65.colors.gold,
                  lineHeight: 0.98,
                  letterSpacing: "0.06em",
                  textShadow: `0 0 42px ${themeV65.colors.goldGlow}, 0 6px 18px rgba(0,0,0,0.85)`,
                }}
              >
                演戏
              </span>
              {/* Moving metallic highlight flash */}
              {frame >= BEATS.M01_CLAP_SNAP && (
                <div
                  style={{
                    position: "absolute",
                    top: -10,
                    bottom: -10,
                    left: shimmerPos,
                    width: 68,
                    background:
                      "linear-gradient(90deg, transparent, rgba(255,248,225,0.68), transparent)",
                    transform: "skewX(-20deg)",
                    mixBlendMode: "overlay",
                  }}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 2. M02 "扮猪吃老虎" (f114..f156) — Split into Backdrop (z:2) + Foreground (z:12)
 * ============================================================================ */
export const M02TigerBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < BEATS.M02_START - 2 || frame >= BEATS.M03A_START + 2) return null;

  const fadeIn = interpolate(frame, [BEATS.M02_START - 2, BEATS.M02_START + 4], [0, 1], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [BEATS.M03A_START - 5, BEATS.M03A_START + 1], [1, 0], {
    easing: themeV65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Ken Burns stops dead-still at M02_HOLD_START (f147) for expensive contrast!
  const activeF = Math.min(frame, BEATS.M02_HOLD_START);
  const baseScale = interpolate(activeF, [BEATS.M02_START, BEATS.M02_HOLD_START], [1.04, 1.15], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Extra punch zoom right on "吃老虎" slash impact (f134)
  const hitZoom = interpolate(activeF, [BEATS.M02_TIGER_HIT, BEATS.M02_TIGER_HIT + 6], [0, 0.045], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle iris shimmer directly over the tiger's glowing right eye (~60.5%, 42.5%)
  const eyePulse = interpolate(
    frame,
    [BEATS.M02_TIGER_HIT, BEATS.M02_TIGER_HIT + 5, BEATS.M02_HOLD_START],
    [0, 0.72, 0.25],
    {
      easing: themeV65.ease.out,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Subtle brightness/contrast surge when tiger awakens
  const awaken = interpolate(frame, [BEATS.M02_SLASH, BEATS.M02_TIGER_HIT + 4], [0, 1], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: themeV65.colors.bgPure,
        opacity: fadeIn * fadeOut,
        overflow: "hidden",
        zIndex: 3,
      }}
    >
      <Img
        src={staticFile("v65/tiger_mask.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 42%",
          transformOrigin: "54% 43%",
          transform: `translateY(-64px) scale(${baseScale + hitZoom})`,
          filter: `contrast(${1.06 + awaken * 0.10}) brightness(${0.90 + awaken * 0.12}) saturate(${0.92 + awaken * 0.14})`,
        }}
      />

      {/* Focused warm golden gleam on tiger's eye when "吃老虎" lands */}
      {eyePulse > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: "56%",
            top: "33%",
            width: 170,
            height: 170,
            borderRadius: "50%",
            transform: "translate(-50%, -50%)",
            background:
              "radial-gradient(circle, rgba(246,221,160,0.52) 0%, rgba(229,184,91,0.12) 45%, transparent 72%)",
            mixBlendMode: "screen",
            opacity: eyePulse,
            filter: "blur(6px)",
          }}
        />
      )}

      {/* Deep obsidian bottom void guaranteeing ultra-sharp hero serif legibility */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(5,6,9,0.40) 0%, rgba(5,6,9,0.0) 18%, rgba(5,6,9,0.0) 50%, rgba(5,6,9,0.78) 65%, rgba(5,6,9,0.97) 78%)",
        }}
      />
    </AbsoluteFill>
  );
};

export const M02TigerForeground: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < BEATS.M02_START || frame >= BEATS.M03A_START) return null;

  const exit = interpolate(frame, [BEATS.M03A_START - 6, BEATS.M03A_START], [1, 0], {
    easing: themeV65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // "扮猪" calm porcelain entrance (f115)
  const pigP = spring({
    frame: frame - (BEATS.M02_START + 1),
    fps,
    config: themeV65.spring.smooth,
  });

  // Diagonal champagne-gold kintsugi blade slash (f132..f141)
  const slashProg = interpolate(frame, [BEATS.M02_SLASH, BEATS.M02_SLASH + 6], [0, 1], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slashFade = interpolate(
    frame,
    [BEATS.M02_SLASH + 3, BEATS.M02_SLASH + 11],
    [1, 0],
    {
      easing: themeV65.ease.in,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // "吃老虎" 132px serif stamp impact (f134)
  const tigerP = spring({
    frame: frame - BEATS.M02_TIGER_HIT,
    fps,
    config: themeV65.spring.stamp,
  });

  // Dividing gold hairline expanding left->right at slash
  const ruleW = interpolate(frame, [BEATS.M02_SLASH + 1, BEATS.M02_SLASH + 10], [0, 100], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle gold sheen sweep across "吃老虎"
  const sheenX = interpolate(
    frame,
    [BEATS.M02_TIGER_HIT + 1, BEATS.M02_HOLD_START],
    [-120, 560],
    {
      easing: themeV65.ease.out,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 12, opacity: exit }}>
      {/* Diagonal Champagne-Gold Kintsugi Blade Slash sweeping across canvas (pure alpha-gold gradient, zero dark tip!) */}
      {frame >= BEATS.M02_SLASH && slashFade > 0.01 && (
        <>
          <div
            style={{
              position: "absolute",
              left: -220,
              top: 1110,
              width: 1560,
              height: 28,
              borderRadius: 999,
              transform: `rotate(-14deg) scaleX(${slashProg})`,
              transformOrigin: "0% 50%",
              background:
                "linear-gradient(90deg, rgba(229,184,91,0) 0%, rgba(229,184,91,0.55) 35%, rgba(255,247,222,0.9) 76%, rgba(246,221,160,0) 100%)",
              opacity: slashFade * 0.72,
              filter: "blur(10px)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: -220,
              top: 1121,
              width: 1560,
              height: 6,
              borderRadius: 999,
              transform: `rotate(-14deg) scaleX(${slashProg})`,
              transformOrigin: "0% 50%",
              background:
                "linear-gradient(90deg, rgba(229,184,91,0) 0%, #E5B85B 30%, #FFF9E8 78%, rgba(246,221,160,0) 100%)",
              opacity: slashFade,
            }}
          />
        </>
      )}

      {/* Lower Void Hero Typography Lockup (strictly aligned left:52, width:880, bottom:348) */}
      <div
        style={{
          position: "absolute",
          left: themeV65.grid.left,
          width: themeV65.grid.width,
          bottom: 348,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 14,
          fontFamily: themeV65.fonts.sans,
        }}
      >
        {/* Eyebrow tag */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            opacity: pigP * 0.86,
            transform: `translateY(${interpolate(pigP, [0, 1], [16, 0])}px)`,
          }}
        >
          <div style={{ width: 26, height: 1.5, background: themeV65.colors.platinum }} />
          <span
            style={{
              fontSize: 19,
              fontWeight: 700,
              letterSpacing: "0.26em",
              color: themeV65.colors.platinumMuted,
            }}
          >
            THE ART OF THE DEAL // 顶级博弈暗语
          </span>
        </div>

        {/* Row 1: Calm Matte Porcelain "扮猪" */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 24,
            opacity: pigP * interpolate(tigerP, [0, 1], [1, 0.72]),
            transform: `translateY(${interpolate(pigP, [0, 1], [28, 0])}px)`,
          }}
        >
          <span
            style={{
              fontFamily: themeV65.fonts.serif,
              fontSize: 78,
              fontWeight: 700,
              color: themeV65.colors.platinum,
              letterSpacing: "0.14em",
              lineHeight: 1.04,
            }}
          >
            扮猪
          </span>
          <span
            style={{
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: "0.20em",
              color: themeV65.colors.platinumMuted,
              padding: "4px 14px",
              borderRadius: 6,
              border: `1px solid ${themeV65.colors.platinumBorder}`,
            }}
          >
            表象 · 示弱
          </span>
        </div>

        {/* Expanding Kintsugi Gold Dividing Hairline */}
        <div
          style={{
            width: `${ruleW}%`,
            maxWidth: 680,
            height: 2,
            background: `linear-gradient(90deg, ${themeV65.colors.goldLight}, ${themeV65.colors.gold} 55%, transparent 100%)`,
            opacity: ruleW > 1 ? 0.92 : 0,
            marginTop: 2,
            marginBottom: 2,
          }}
        />

        {/* Row 2: Massive Hero Gold Serif "吃老虎" (ONLY glowing hero element in frame!) */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 24,
            opacity: tigerP,
            transform: `scale(${interpolate(tigerP, [0, 1], [1.32, 1])}) translateY(${interpolate(tigerP, [0, 1], [24, 0])}px)`,
            transformOrigin: "0% 60%",
          }}
        >
          <div style={{ position: "relative", overflow: "hidden", paddingRight: 10 }}>
            <span
              style={{
                fontFamily: themeV65.fonts.serif,
                fontSize: 134,
                fontWeight: 900,
                color: themeV65.colors.gold,
                letterSpacing: "0.08em",
                lineHeight: 1.0,
                textShadow: `0 0 56px ${themeV65.colors.goldGlow}, 0 10px 28px rgba(0,0,0,0.92)`,
              }}
            >
              吃老虎
            </span>
            {frame >= BEATS.M02_TIGER_HIT && frame < BEATS.M02_HOLD_START + 2 && (
              <div
                style={{
                  position: "absolute",
                  top: -12,
                  bottom: -12,
                  left: sheenX,
                  width: 90,
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,248,225,0.72), transparent)",
                  transform: "skewX(-20deg)",
                  mixBlendMode: "overlay",
                }}
              />
            )}
          </div>

          <span
            style={{
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.20em",
              color: themeV65.colors.inkDark,
              backgroundColor: themeV65.colors.gold,
              padding: "6px 14px",
              borderRadius: 6,
            }}
          >
            里象 · 控盘
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 3. M03 DUAL 3D FLIP STAGE (f156..f382)
 *    Front: SIDE A // 表面人设 (Platinum Silk, f156..f262)
 *    Transition: 18-deg Gold Blade Slash + True CSS 3D 180-deg Y-Flip (f256..f268)
 *    Back: SIDE B // 真实底牌 (Obsidian + Gold Vault + Price-Floor Chart + Lock)
 * ============================================================================ */
export const M03DualFlipStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < BEATS.M03A_START || frame >= BEATS.M04_START) return null;

  const enter = spring({
    frame: frame - BEATS.M03A_START,
    fps,
    config: themeV65.spring.smooth,
  });
  const exit = interpolate(frame, [BEATS.M04_START - 6, BEATS.M04_START], [1, 0], {
    easing: themeV65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // True 3D card flip centered cleanly on exact Slice E cut boundary (f262)!
  const flipDeg = interpolate(frame, [255, 262, 270], [0, 90, 180], {
    easing: themeV65.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flipScale = interpolate(frame, [255, 262, 270], [1, 0.86, 1], {
    easing: themeV65.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const showBack = flipDeg >= 90;

  // Idle subtle vertical float (completely frozen during vault-lock Hold f371..f382!)
  const inHold = frame >= BEATS.M03B_HOLD_START;
  const floatY = inHold ? 0 : Math.sin((frame - BEATS.M03A_START) / 26) * 2.2;

  // 18-degree golden diagonal slash ripping across stage on transition (f256..f266)
  const tearProg = interpolate(frame, [256, 261], [0, 1], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tearFade = interpolate(frame, [260, 267], [1, 0], {
    easing: themeV65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Voice energy for live calm sine waveform on Side A
  const voiceLevel = VOICE_ENV[Math.min(Math.max(frame, 0), VOICE_ENV.length - 1)] ?? 0;

  // --- Side A animations ---
  const row1P = spring({
    frame: frame - BEATS.M03A_ROW1,
    fps,
    config: themeV65.spring.snappy,
  });
  const row2P = spring({
    frame: frame - BEATS.M03A_ROW2,
    fps,
    config: themeV65.spring.snappy,
  });
  const defensePct = interpolate(
    frame,
    [BEATS.M03A_ROW2 + 4, BEATS.M03A_ROW2 + 26],
    [78, 16],
    {
      easing: themeV65.ease.out,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Build smooth SVG calm sine wave driven subtly by real vocal envelope
  const buildWavePath = (phaseShift: number, ampScale: number) => {
    const pts: string[] = [];
    const w = 248;
    const midY = 30;
    const amp = (5.5 + voiceLevel * 10.5) * ampScale;
    for (let x = 0; x <= w; x += 6) {
      const env = Math.sin((x / w) * Math.PI);
      const y =
        midY +
        Math.sin((x / w) * Math.PI * 4.2 + frame * 0.24 + phaseShift) * amp * env;
      pts.push(`${x === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };

  // --- Side B animations ---
  const sideBF = Math.max(0, frame - BEATS.M03B_START);
  const vaultBgScale = interpolate(
    Math.min(frame, BEATS.M03B_HOLD_START),
    [BEATS.M03B_START, BEATS.M03B_HOLD_START],
    [1.04, 1.15],
    {
      easing: themeV65.ease.out,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Buyer lowball probe path (3 dramatic dives that BOUNCE off the gold floor y=148!)
  // Chart viewBox = 0 0 780 190; floor line at y = 148
  const probePath =
    "M 18,44 C 72,48 118,144 168,144 C 218,144 252,72 308,76 C 364,80 398,144 446,144 C 494,144 532,62 586,68 C 638,74 672,144 714,144 C 736,144 754,104 770,96";
  const chartDraw = interpolate(frame, [265, 330], [0, 1], {
    easing: themeV65.ease.outQuart,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Live floor retention counter (strictly >= 100.0%!)
  const liveRetention = (() => {
    if (frame >= BEATS.M03B_LOCK_SNAP) return 100.0;
    const t = Math.max(0, frame - 265);
    const wave =
      Math.abs(Math.sin(t * 0.145)) * 7.8 *
      interpolate(frame, [265, 335], [1, 0], {
        easing: themeV65.ease.out,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    return 100.0 + wave;
  })();

  // Deflection bounce ripples at exact probe touchpoints
  const bounces = [
    { cx: 168, cy: 144, hitF: BEATS.M03B_BOUNCE_1, label: "试探 01 · 弹回" },
    { cx: 446, cy: 144, hitF: BEATS.M03B_BOUNCE_2, label: "试探 02 · 弹回" },
    { cx: 714, cy: 144, hitF: BEATS.M03B_BOUNCE_3, label: "试探 03 · 弹回" },
  ];

  // Phase 2: Vault Dial Spin & Mechanical SLAM at f361
  const vaultFocusP = spring({
    frame: frame - BEATS.M03B_VAULT_START,
    fps,
    config: themeV65.spring.snappy,
  });
  const lockP = spring({
    frame: frame - BEATS.M03B_LOCK_SNAP,
    fps,
    config: themeV65.spring.stamp,
  });
  // Counter-rotating gear rings spin swiftly during f335..f361 then LOCK dead to 0 deg!
  const spinProg = interpolate(
    frame,
    [BEATS.M03B_VAULT_START, BEATS.M03B_LOCK_SNAP],
    [0, 1],
    {
      easing: themeV65.ease.out,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const outerRingDeg = interpolate(spinProg, [0, 1], [-165, 0]);
  const midRingDeg = interpolate(spinProg, [0, 1], [220, 0]);
  const handleDeg = interpolate(spinProg, [0, 1], [-110, 0]);
  // 4 steel bolts shoot inward into locking notches right at f361!
  const boltSlide = interpolate(lockP, [0, 1], [16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shockScale = interpolate(
    frame,
    [BEATS.M03B_LOCK_SNAP, BEATS.M03B_LOCK_SNAP + 12],
    [0.65, 1.48],
    {
      easing: themeV65.ease.out,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const shockAlpha = interpolate(
    frame,
    [BEATS.M03B_LOCK_SNAP, BEATS.M03B_LOCK_SNAP + 12],
    [0.85, 0],
    {
      easing: themeV65.ease.out,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Subtle top bar eyebrow status pill shifts Side A <-> Side B
  const isSideB = frame >= BEATS.M03_FLIP_MID;

  return (
    <div
      style={{
        position: "absolute",
        left: themeV65.grid.left,
        top: themeV65.grid.splitStageTop,
        width: themeV65.grid.width,
        height: themeV65.grid.splitStageHeight,
        opacity: enter * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [46, 0]) + floatY}px)`,
        perspective: 2400,
        pointerEvents: "none",
        zIndex: 9,
        fontFamily: themeV65.fonts.sans,
      }}
    >
      {/* True 3D rotating wrapper */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          transform: `scale(${flipScale}) rotateY(${flipDeg}deg)`,
        }}
      >
        {/* ===================== FRONT FACE: SIDE A (表面示弱) ===================== */}
        {!showBack && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 28,
              overflow: "hidden",
              background:
                "linear-gradient(160deg, rgba(30,33,42,0.92) 0%, rgba(16,18,24,0.95) 100%)",
              border: `1.5px solid ${themeV65.colors.platinumBorder}`,
              boxShadow: "0 30px 72px rgba(0, 0, 0, 0.58)",
              padding: "30px 32px 26px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              backfaceVisibility: "hidden",
            }}
          >
            {/* Subtle top hairline silk sheen */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 60,
                right: 60,
                height: 1.5,
                background:
                  "linear-gradient(90deg, transparent, rgba(232,227,217,0.65), transparent)",
              }}
            />

            {/* Header Row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBottom: 18,
                borderBottom: "1px solid rgba(232,227,217,0.12)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    padding: "6px 14px",
                    borderRadius: 999,
                    background: themeV65.colors.platinumSoft,
                    border: `1px solid ${themeV65.colors.platinumBorder}`,
                    fontSize: 18,
                    fontWeight: 800,
                    letterSpacing: "0.14em",
                    color: themeV65.colors.platinum,
                  }}
                >
                  SIDE A
                </div>
                <span
                  style={{
                    fontSize: 28,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: themeV65.colors.platinum,
                  }}
                >
                  表面人设 · 温和示弱
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div
                  style={{
                    width: 22,
                    height: 5,
                    borderRadius: 3,
                    background: themeV65.colors.platinum,
                  }}
                />
                <div
                  style={{
                    width: 8,
                    height: 5,
                    borderRadius: 3,
                    background: "rgba(255,255,255,0.20)",
                  }}
                />
              </div>
            </div>

            {/* Body Rows */}
            <div style={{ display: "flex", flexDirection: "column", gap: 22, marginTop: 18, flex: 1 }}>
              {/* Row 01: 很好说话 + Live Calm Voice Sine Waveform */}
              <div
                style={{
                  flex: 1,
                  borderRadius: 22,
                  padding: "26px 28px",
                  background: "rgba(232, 227, 217, 0.06)",
                  border: `1px solid ${row1P > 0.5 ? "rgba(232,227,217,0.28)" : "rgba(255,255,255,0.06)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 20,
                  opacity: row1P,
                  transform: `translateY(${interpolate(row1P, [0, 1], [28, 0])}px) scale(${interpolate(row1P, [0, 1], [0.96, 1])})`,
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span
                      style={{
                        fontSize: 18,
                        fontWeight: 800,
                        letterSpacing: "0.14em",
                        color: themeV65.colors.platinumMuted,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      01 // TONE
                    </span>
                    <span
                      style={{
                        fontSize: 15,
                        fontWeight: 700,
                        color: themeV65.colors.platinum,
                        padding: "2px 10px",
                        borderRadius: 999,
                        background: "rgba(232,227,217,0.12)",
                      }}
                    >
                      低攻击性
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: themeV65.fonts.serif,
                      fontSize: 60,
                      fontWeight: 900,
                      color: themeV65.colors.text,
                      letterSpacing: "0.06em",
                      lineHeight: 1.06,
                    }}
                  >
                    很好说话
                  </div>
                  <div style={{ fontSize: 21, color: themeV65.colors.platinumMuted }}>
                    情绪稳定 · 主动拉高沟通舒适度
                  </div>
                </div>

                {/* Live Voice-Reactive Smooth Sine Waveform */}
                <div
                  style={{
                    width: 268,
                    padding: "14px 10px",
                    borderRadius: 16,
                    background: "rgba(9,11,16,0.45)",
                    border: "1px solid rgba(232,227,217,0.12)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <svg width="248" height="60" viewBox="0 0 248 60" fill="none">
                    <line
                      x1="0"
                      y1="30"
                      x2="248"
                      y2="30"
                      stroke="rgba(232,227,217,0.14)"
                      strokeDasharray="4 4"
                    />
                    <path
                      d={buildWavePath(1.1, 0.55)}
                      stroke="rgba(232,227,217,0.28)"
                      strokeWidth="1.5"
                      fill="none"
                    />
                    <path
                      d={buildWavePath(0, 1.0)}
                      stroke={themeV65.colors.platinum}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      letterSpacing: "0.18em",
                      color: themeV65.colors.platinumMuted,
                    }}
                  >
                    CALM SIGNAL
                  </span>
                </div>
              </div>

              {/* Row 02: 像不懂行 + Animated Defense Gauge Meter */}
              <div
                style={{
                  flex: 1,
                  borderRadius: 22,
                  padding: "26px 28px",
                  background: "rgba(232, 227, 217, 0.06)",
                  border: `1px solid ${row2P > 0.5 ? "rgba(232,227,217,0.34)" : "rgba(255,255,255,0.06)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 20,
                  opacity: row2P,
                  transform: `translateY(${interpolate(row2P, [0, 1], [28, 0])}px) scale(${interpolate(row2P, [0, 1], [0.96, 1])})`,
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span
                      style={{
                        fontSize: 18,
                        fontWeight: 800,
                        letterSpacing: "0.14em",
                        color: themeV65.colors.platinumMuted,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      02 // PERSONA
                    </span>
                    <span
                      style={{
                        fontSize: 15,
                        fontWeight: 700,
                        color: themeV65.colors.platinum,
                        padding: "2px 10px",
                        borderRadius: 999,
                        background: "rgba(232,227,217,0.12)",
                      }}
                    >
                      藏锋卸甲
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: themeV65.fonts.serif,
                      fontSize: 60,
                      fontWeight: 900,
                      color: themeV65.colors.text,
                      letterSpacing: "0.06em",
                      lineHeight: 1.06,
                    }}
                  >
                    像不懂行
                  </div>
                  <div style={{ fontSize: 21, color: themeV65.colors.platinumMuted }}>
                    弱化对抗感 · 让对手放松警惕
                  </div>
                </div>

                {/* Animated Low-Defense Gauge */}
                <div
                  style={{
                    width: 268,
                    padding: "18px 18px",
                    borderRadius: 16,
                    background: "rgba(9,11,16,0.45)",
                    border: "1px solid rgba(232,227,217,0.12)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        letterSpacing: "0.10em",
                        color: themeV65.colors.platinumMuted,
                      }}
                    >
                      表面防御度
                    </span>
                    <span
                      style={{
                        fontSize: 24,
                        fontWeight: 800,
                        color: themeV65.colors.platinum,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {Math.round(defensePct)}% · LOW
                    </span>
                  </div>
                  <div
                    style={{
                      position: "relative",
                      height: 10,
                      borderRadius: 999,
                      background: "rgba(255,255,255,0.09)",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${defensePct}%`,
                        borderRadius: 999,
                        background: `linear-gradient(90deg, ${themeV65.colors.platinumMuted}, ${themeV65.colors.platinum})`,
                      }}
                    />
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 12,
                      color: themeV65.colors.textDim,
                      letterSpacing: "0.08em",
                    }}
                  >
                    <span>SOFT</span>
                    <span>NEUTRAL</span>
                    <span>HARD</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Micro Strip */}
            <div
              style={{
                marginTop: 18,
                paddingTop: 14,
                borderTop: "1px solid rgba(232,227,217,0.10)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: 17,
                color: themeV65.colors.platinumMuted,
                letterSpacing: "0.06em",
              }}
            >
              <span>目的：让中介愿意主推 · 让买家敢上谈判桌</span>
              <span style={{ opacity: 0.72, fontVariantNumeric: "tabular-nums" }}>
                WAIT FOR FLIP ↻
              </span>
            </div>
          </div>
        )}

        {/* ===================== BACK FACE: SIDE B (真实底牌 · 控盘) ===================== */}
        {showBack && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 28,
              overflow: "hidden",
              transform: "rotateY(180deg)",
              backgroundColor: themeV65.colors.bgPure,
              border: `1.5px solid ${frame >= BEATS.M03B_LOCK_SNAP ? themeV65.colors.goldBorderStrong : themeV65.colors.goldBorder}`,
              boxShadow: "0 32px 76px rgba(0, 0, 0, 0.72)",
              backfaceVisibility: "hidden",
            }}
          >
            {/* AI-Generated Luxury Bank Vault Macro Backdrop with Ken Burns */}
            <Img
              src={staticFile("v65/gold_vault.jpg")}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 38%",
                transform: `scale(${vaultBgScale})`,
                filter: "brightness(0.46) contrast(1.24) saturate(1.02)",
              }}
            />
            {/* Rich Obsidian Glass Scrim ensuring surgical graphic legibility */}
            <AbsoluteFill
              style={{
                background:
                  "linear-gradient(180deg, rgba(9,11,16,0.68) 0%, rgba(9,11,16,0.46) 44%, rgba(6,8,12,0.82) 100%)",
              }}
            />
            {/* Subtle top champagne-gold hairline */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 50,
                right: 50,
                height: 2,
                background: `linear-gradient(90deg, transparent, ${themeV65.colors.goldLight}, transparent)`,
              }}
            />

            {/* Content Layer */}
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "100%",
                padding: "26px 32px 24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              {/* Header Row */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingBottom: 14,
                  borderBottom: `1px solid ${themeV65.colors.goldBorder}`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      padding: "6px 14px",
                      borderRadius: 999,
                      background: themeV65.colors.gold,
                      fontSize: 18,
                      fontWeight: 900,
                      letterSpacing: "0.14em",
                      color: themeV65.colors.inkDark,
                    }}
                  >
                    SIDE B
                  </div>
                  <span
                    style={{
                      fontSize: 28,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      color: themeV65.colors.goldLight,
                    }}
                  >
                    真实底牌 · 绝对控盘
                  </span>
                </div>

                {/* Live tabular-nums price retention badge */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "6px 14px",
                    borderRadius: 10,
                    background: "rgba(229,184,91,0.12)",
                    border: `1px solid ${themeV65.colors.goldBorder}`,
                  }}
                >
                  <span style={{ fontSize: 14, fontWeight: 700, color: themeV65.colors.textSub }}>
                    底价守住
                  </span>
                  <span
                    style={{
                      fontSize: 22,
                      fontWeight: 900,
                      color: themeV65.colors.gold,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {liveRetention.toFixed(1)}%
                  </span>
                </div>
              </div>

              {/* Upper Band: Live Negotiation Price-Floor SVG Chart */}
              <div
                style={{
                  marginTop: 14,
                  padding: "14px 18px 12px",
                  borderRadius: 18,
                  background: "rgba(8, 10, 15, 0.72)",
                  border: "1px solid rgba(229,184,91,0.22)",
                  opacity: interpolate(vaultFocusP, [0, 1], [1, 0.78]),
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 4,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 16 }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 6, color: themeV65.colors.probeRed, fontWeight: 700 }}>
                      <span style={{ width: 16, height: 2.5, background: themeV65.colors.probeRed, display: "inline-block" }} />
                      买家试探砍价
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: 6, color: themeV65.colors.goldLight, fontWeight: 700 }}>
                      <span style={{ width: 16, height: 2.5, background: themeV65.colors.gold, display: "inline-block" }} />
                      房东心理底价线
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      color: themeV65.colors.textDim,
                    }}
                  >
                    {frame >= BEATS.M03B_BOUNCE_3
                      ? "3/3 DEFLECTED"
                      : frame >= BEATS.M03B_BOUNCE_2
                        ? "2/3 DEFLECTED"
                        : frame >= BEATS.M03B_BOUNCE_1
                          ? "1/3 DEFLECTED"
                          : "PROBING..."}
                  </span>
                </div>

                <svg width="780" height="176" viewBox="0 0 780 190" fill="none">
                  {/* Subtle drafting grid */}
                  {[42, 95].map((y) => (
                    <line
                      key={y}
                      x1="12"
                      y1={y}
                      x2="770"
                      y2={y}
                      stroke="rgba(255,255,255,0.06)"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Shaded forbidden zone BELOW floor line */}
                  <rect
                    x="12"
                    y="148"
                    width="758"
                    height="36"
                    fill="rgba(229,184,91,0.06)"
                  />

                  {/* Unbreakable Champagne-Gold Horizontal Floor Line */}
                  <line
                    x1="12"
                    y1="148"
                    x2="770"
                    y2="148"
                    stroke={themeV65.colors.gold}
                    strokeWidth="3.5"
                  />
                  <text
                    x="22"
                    y="172"
                    fill={themeV65.colors.goldLight}
                    fontSize="14"
                    fontWeight="800"
                    letterSpacing="2"
                  >
                    FLOOR PRICE // 绝不退让底线 · 100.0%
                  </text>

                  {/* Buyer lowball dashed crimson curve bouncing 3x off floor */}
                  <path
                    d={probePath}
                    stroke={themeV65.colors.probeRed}
                    strokeWidth="4"
                    strokeDasharray="10 7"
                    strokeLinecap="round"
                    fill="none"
                    clipPath="url(#chartRevealClip)"
                  />
                  <defs>
                    <clipPath id="chartRevealClip">
                      <rect x="0" y="0" width={780 * chartDraw} height="190" />
                    </clipPath>
                  </defs>

                  {/* Deflection spark ripples on each impact */}
                  {bounces.map((b, idx) => {
                    const bf = frame - b.hitF;
                    if (bf < 0) return null;
                    const ringR = interpolate(bf, [0, 16], [6, 36], {
                      easing: themeV65.ease.out,
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    });
                    const ringO = interpolate(bf, [0, 16], [0.95, 0], {
                      easing: themeV65.ease.out,
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    });
                    const badgeO = interpolate(bf, [0, 5], [0, 1], {
                      easing: themeV65.ease.out,
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    });
                    return (
                      <g key={idx}>
                        <circle
                          cx={b.cx}
                          cy={b.cy}
                          r={ringR}
                          stroke={themeV65.colors.goldLight}
                          strokeWidth="2.5"
                          opacity={ringO}
                          fill="none"
                        />
                        <circle
                          cx={b.cx}
                          cy={b.cy}
                          r="6.5"
                          fill={themeV65.colors.goldLight}
                          opacity={badgeO}
                        />
                        <rect
                          x={b.cx - 42}
                          y={b.cy - 38}
                          width="84"
                          height="24"
                          rx="6"
                          fill="rgba(12,14,20,0.92)"
                          stroke={themeV65.colors.goldBorder}
                          strokeWidth="1"
                          opacity={badgeO}
                        />
                        <text
                          x={b.cx}
                          y={b.cy - 21}
                          textAnchor="middle"
                          fill={themeV65.colors.goldLight}
                          fontSize="13"
                          fontWeight="800"
                          opacity={badgeO}
                        >
                          弹回
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Lower Hero Band: 3-Ring Concentric SVG Mechanical Vault Lock + Stamp */}
              <div
                style={{
                  marginTop: 14,
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  gap: 28,
                  padding: "16px 24px",
                  borderRadius: 22,
                  background:
                    frame >= BEATS.M03B_LOCK_SNAP
                      ? "linear-gradient(135deg, rgba(229,184,91,0.14) 0%, rgba(10,12,18,0.88) 60%)"
                      : "rgba(9,11,16,0.68)",
                  border: `1.5px solid ${
                    frame >= BEATS.M03B_LOCK_SNAP
                      ? themeV65.colors.gold
                      : "rgba(229,184,91,0.22)"
                  }`,
                }}
              >
                {/* Precision 3-Ring Counter-Rotating SVG Vault Dial */}
                <div
                  style={{
                    position: "relative",
                    width: 248,
                    height: 248,
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transform: `scale(${interpolate(vaultFocusP, [0, 1], [0.88, 1])})`,
                    opacity: interpolate(sideBF, [0, 10], [0.25, 1], {
                      easing: themeV65.ease.out,
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                  }}
                >
                  {/* Expanding golden halo pulse on exact lock slam f361 */}
                  {frame >= BEATS.M03B_LOCK_SNAP && shockAlpha > 0.01 && (
                    <div
                      style={{
                        position: "absolute",
                        width: 220,
                        height: 220,
                        borderRadius: "50%",
                        border: `3px solid ${themeV65.colors.goldLight}`,
                        transform: `scale(${shockScale})`,
                        opacity: shockAlpha,
                      }}
                    />
                  )}

                  <svg width="248" height="248" viewBox="0 0 248 248" fill="none">
                    {/* Outer static bevel ring */}
                    <circle
                      cx="124"
                      cy="124"
                      r="112"
                      fill="rgba(8,10,15,0.82)"
                      stroke="rgba(229,184,91,0.34)"
                      strokeWidth="2"
                    />

                    {/* Ring 1: Outer 24-tooth machined gear ring (rotates CCW) */}
                    <g transform={`rotate(${outerRingDeg} 124 124)`}>
                      <circle
                        cx="124"
                        cy="124"
                        r="96"
                        stroke={themeV65.colors.gold}
                        strokeWidth="3.5"
                        strokeDasharray="16 9.13"
                      />
                      <circle
                        cx="124"
                        cy="124"
                        r="86"
                        stroke="rgba(246,221,160,0.28)"
                        strokeWidth="1.2"
                      />
                    </g>

                    {/* Ring 2: Middle precision 36-tick micrometer dial (rotates CW) */}
                    <g transform={`rotate(${midRingDeg} 124 124)`}>
                      <circle
                        cx="124"
                        cy="124"
                        r="72"
                        stroke={themeV65.colors.goldLight}
                        strokeWidth="1.8"
                        opacity="0.72"
                      />
                      {Array.from({ length: 24 }).map((_, i) => {
                        const major = i % 6 === 0;
                        return (
                          <line
                            key={i}
                            x1="124"
                            y1={major ? 53 : 58}
                            x2="124"
                            y2="68"
                            stroke={
                              major
                                ? themeV65.colors.goldLight
                                : "rgba(229,184,91,0.52)"
                            }
                            strokeWidth={major ? 3 : 1.5}
                            transform={`rotate(${i * 15} 124 124)`}
                          />
                        );
                      })}
                    </g>

                    {/* 4 Heavy Locking Bolts physically shooting inward at f361 */}
                    {[0, 90, 180, 270].map((ang) => (
                      <g key={ang} transform={`rotate(${ang} 124 124)`}>
                        <rect
                          x="118"
                          y={16 - boltSlide}
                          width="12"
                          height="24"
                          rx="3"
                          fill={
                            frame >= BEATS.M03B_LOCK_SNAP
                              ? themeV65.colors.goldLight
                              : themeV65.colors.goldDeep
                          }
                        />
                      </g>
                    ))}

                    {/* Ring 3: Inner 4-spoke vault handle wheel */}
                    <g transform={`rotate(${handleDeg} 124 124)`}>
                      <circle
                        cx="124"
                        cy="124"
                        r="38"
                        fill="#12151E"
                        stroke={themeV65.colors.gold}
                        strokeWidth="3.5"
                      />
                      {[45, 135, 225, 315].map((ang) => (
                        <g key={ang} transform={`rotate(${ang} 124 124)`}>
                          <line
                            x1="124"
                            y1="104"
                            x2="124"
                            y2="78"
                            stroke={themeV65.colors.goldLight}
                            strokeWidth="4.5"
                            strokeLinecap="round"
                          />
                          <circle cx="124" cy="76" r="5" fill={themeV65.colors.gold} />
                        </g>
                      ))}
                      <circle cx="124" cy="124" r="14" fill={themeV65.colors.gold} />
                      <circle cx="124" cy="124" r="6" fill="#090B10" />
                    </g>
                  </svg>
                </div>

                {/* Right Column: Editorial Copy + Beveled Metallic Gold Stamp */}
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: 12,
                  }}
                >
                  <span
                    style={{
                      fontSize: 17,
                      fontWeight: 700,
                      letterSpacing: "0.22em",
                      color: themeV65.colors.goldLight,
                      opacity: 0.85,
                    }}
                  >
                    {frame >= BEATS.M03B_VAULT_START
                      ? "VAULT PROTOCOL // 死守底牌"
                      : "PRICE DEFENSE // 暗地控盘"}
                  </span>

                  <div
                    style={{
                      fontFamily: themeV65.fonts.serif,
                      fontSize: 58,
                      fontWeight: 900,
                      color: themeV65.colors.text,
                      lineHeight: 1.08,
                      letterSpacing: "0.05em",
                    }}
                  >
                    {frame >= BEATS.M03B_VAULT_START ? "攥在自己手里" : "死守心理底价"}
                  </div>

                  {/* Single Hero Glowing Element on Lock Slam (f361): Beveled Metal Stamp */}
                  <div style={{ minHeight: 68, display: "flex", alignItems: "center" }}>
                    {frame >= BEATS.M03B_LOCK_SNAP ? (
                      <div
                        style={{
                          padding: "13px 26px",
                          borderRadius: 12,
                          background: `linear-gradient(135deg, ${themeV65.colors.goldLight} 0%, ${themeV65.colors.gold} 55%, ${themeV65.colors.goldDeep} 100%)`,
                          boxShadow: `0 0 42px ${themeV65.colors.goldGlow}, 0 12px 28px rgba(0,0,0,0.65)`,
                          transform: `scale(${interpolate(lockP, [0, 1], [1.55, 1])}) rotate(-1.5deg)`,
                          opacity: lockP,
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 12,
                        }}
                      >
                        {/* Minimal crisp padlock SVG in dark ink */}
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                          <rect
                            x="5"
                            y="11"
                            width="14"
                            height="10"
                            rx="2.5"
                            fill={themeV65.colors.inkDark}
                          />
                          <path
                            d="M8 11V7.5C8 5.29 9.79 3.5 12 3.5C14.21 3.5 16 5.29 16 7.5V11"
                            stroke={themeV65.colors.inkDark}
                            strokeWidth="2.4"
                            strokeLinecap="round"
                          />
                        </svg>
                        <span
                          style={{
                            fontSize: 29,
                            fontWeight: 900,
                            color: themeV65.colors.inkDark,
                            letterSpacing: "0.10em",
                          }}
                        >
                          底价锁死 · LOCKED
                        </span>
                      </div>
                    ) : (
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 10,
                          padding: "10px 18px",
                          borderRadius: 10,
                          border: `1px solid ${themeV65.colors.goldBorder}`,
                          background: "rgba(229,184,91,0.08)",
                          color: themeV65.colors.goldLight,
                          fontSize: 21,
                          fontWeight: 700,
                          letterSpacing: "0.12em",
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        <span>{frame >= BEATS.M03B_VAULT_START ? "LOCKING TUMBLERS..." : "ARMED · 严防压价"}</span>
                      </div>
                    )}
                  </div>

                  <div style={{ fontSize: 19, color: themeV65.colors.textSub, letterSpacing: "0.04em" }}>
                    {isSideB ? "绝不先亮底牌 · 始终掌控成交主动权" : ""}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ⚡ 18-Degree Champagne-Gold Diagonal Blade Slash Tear across Flip (pure alpha-gold, zero dark edge!) */}
      {frame >= 256 && tearFade > 0.01 && (
        <>
          <div
            style={{
              position: "absolute",
              left: -200,
              top: "50%",
              width: 1320,
              height: 36,
              borderRadius: 999,
              transform: `translateY(-50%) rotate(-18deg) scaleX(${tearProg})`,
              transformOrigin: "0% 50%",
              background:
                "linear-gradient(90deg, rgba(229,184,91,0) 0%, rgba(229,184,91,0.58) 28%, rgba(255,249,230,0.92) 74%, rgba(246,221,160,0) 100%)",
              opacity: tearFade * 0.78,
              filter: "blur(12px)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: -200,
              top: "50%",
              width: 1320,
              height: 7,
              borderRadius: 999,
              transform: `translateY(-50%) rotate(-18deg) scaleX(${tearProg})`,
              transformOrigin: "0% 50%",
              background:
                "linear-gradient(90deg, rgba(229,184,91,0) 0%, #E5B85B 24%, #FFF9E8 75%, rgba(246,221,160,0) 100%)",
              opacity: tearFade,
              pointerEvents: "none",
            }}
          />
        </>
      )}
    </div>
  );
};

/* ============================================================================
 * 4. M04 THREE ENCRYPTED CLIFFHANGER STEP CARDS (f414..f450)
 * ============================================================================ */
export const M04CliffhangerCards: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < BEATS.M04_CARDS_START) return null;

  const steps = [
    { num: "01", code: "STEP 01", hint: "态度 × 底线" },
    { num: "02", code: "STEP 02", hint: "合作 × 边界" },
    { num: "03", code: "STEP 03", hint: "藏牌 × 控局" },
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: themeV65.grid.left,
        width: themeV65.grid.width,
        bottom: 356,
        display: "flex",
        gap: 18,
        pointerEvents: "none",
        zIndex: 12,
        fontFamily: themeV65.fonts.sans,
      }}
    >
      {steps.map((s, idx) => {
        const delay = BEATS.M04_CARDS_START + idx * 5;
        const p = spring({
          frame: frame - delay,
          fps,
          config: themeV65.spring.snappy,
        });
        const hoverY = Math.sin((frame - delay) / 14 + idx * 1.1) * 2.5;
        const sheenX = interpolate(frame - delay, [4, 24], [-90, 320], {
          easing: themeV65.ease.out,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={s.num}
            style={{
              flex: 1,
              position: "relative",
              overflow: "hidden",
              borderRadius: 20,
              padding: "20px 18px 18px",
              background:
                "linear-gradient(155deg, rgba(16,19,27,0.88) 0%, rgba(9,11,16,0.92) 100%)",
              backdropFilter: "blur(14px)",
              border: `1.2px solid ${themeV65.colors.goldBorder}`,
              boxShadow: "0 20px 44px rgba(0,0,0,0.58)",
              opacity: p,
              transform: `translateY(${interpolate(p, [0, 1], [36, 0]) + hoverY}px) scale(${interpolate(p, [0, 1], [0.90, 1])}) rotate(${interpolate(p, [0, 1], [idx === 0 ? -4 : idx === 2 ? 4 : 0, 0])}deg)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
            }}
          >
            {/* Subtle traveling metallic sheen */}
            <div
              style={{
                position: "absolute",
                top: -20,
                bottom: -20,
                left: sheenX,
                width: 60,
                background:
                  "linear-gradient(90deg, transparent, rgba(246,221,160,0.22), transparent)",
                transform: "skewX(-22deg)",
              }}
            />

            {/* Tiny chamfered corner gold ticks */}
            <div
              style={{
                position: "absolute",
                top: 8,
                left: 8,
                width: 10,
                height: 10,
                borderTop: `1.5px solid ${themeV65.colors.gold}`,
                borderLeft: `1.5px solid ${themeV65.colors.gold}`,
                opacity: 0.7,
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: 8,
                right: 8,
                width: 10,
                height: 10,
                borderBottom: `1.5px solid ${themeV65.colors.gold}`,
                borderRight: `1.5px solid ${themeV65.colors.gold}`,
                opacity: 0.7,
              }}
            />

            <span
              style={{
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: "0.20em",
                color: themeV65.colors.goldLight,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {s.code}
            </span>

            {/* Mystery encrypted "?" serif emblem inside diamond ring */}
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: "rgba(229,184,91,0.12)",
                border: `1px solid ${themeV65.colors.goldBorder}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginTop: 2,
                marginBottom: 2,
              }}
            >
              <span
                style={{
                  fontFamily: themeV65.fonts.serif,
                  fontSize: 30,
                  fontWeight: 900,
                  color: themeV65.colors.gold,
                  lineHeight: 1,
                }}
              >
                ?
              </span>
            </div>

            <span
              style={{
                fontSize: 18,
                fontWeight: 600,
                letterSpacing: "0.08em",
                color: themeV65.colors.textSub,
              }}
            >
              {s.hint}
            </span>
          </div>
        );
      })}
    </div>
  );
};
