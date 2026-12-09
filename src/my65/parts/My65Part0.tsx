import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FontLoader } from "../../components/FontLoader";
import {
  FullCaptionCue,
  FullscreenWordCaptions,
  IsolatedObsidianBackdrop,
  My65ChapterHeader,
  My65RightRuler,
  SplitMiniCaptionBar,
  sidechainDuck,
} from "../components/NoirGalleryChrome";
import { My65CameraCue, PureSpeakerWindow } from "../components/PureSpeakerWindow";
import { GoldBladeSlash, NoirStampSeal } from "../components/TelemetryWidgets";
import { MY65_BEATS, MY65_VOICE_ENV } from "../data/my65Timing";
import { themeMy65 } from "../themeMy65";

const B = MY65_BEATS.part0;

/**
 * S00–S01 High-Sharpness Native 1080x1920 Chongqing Night Cold Open + J-Cut into my65.mp4
 * (Dark-gold aerial grading applies ONLY to stock B-roll, NEVER to my65.mp4!)
 */
const ColdOpenMy65: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= 38) return null;

  const cuts = [
    { file: "my65/broll/cold_bridge.mp4", from: 0, dur: 6, z0: 1.05, z1: 1.16, code: "CQ // 01" },
    { file: "my65/broll/cold_raffles_orange.mp4", from: 6, dur: 6, z0: 1.15, z1: 1.05, code: "CQ // 02" },
    { file: "my65/broll/cold_chaotianmen.mp4", from: 12, dur: 5, z0: 1.06, z1: 1.18, code: "CQ // 03" },
    { file: "my65/broll/cold_jcut.mp4", from: 16, dur: 22, z0: 1.03, z1: 1.32, code: "ACT 00 // HOOK" },
  ];

  const blendOut = interpolate(frame, [28, 37], [1, 0], {
    easing: themeMy65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flash =
    frame === 5 || frame === 6 || frame === 11 || frame === 12
      ? 0.42
      : frame === 16
        ? 0.30
        : 0;
  const barH = interpolate(frame, [0, 12, 28, 37], [156, 98, 56, 0], {
    easing: themeMy65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const activeCut = cuts.find((c) => frame >= c.from && frame < c.from + c.dur) ?? cuts[3];
  const loc = frame - activeCut.from;
  const z = interpolate(loc, [0, activeCut.dur], [activeCut.z0, activeCut.z1], {
    easing: themeMy65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ zIndex: 15, opacity: blendOut, backgroundColor: "#050609", pointerEvents: "none" }}>
      <OffthreadVideo
        src={staticFile(activeCut.file)}
        muted
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${z.toFixed(4)})`,
          filter: "grayscale(0.42) sepia(0.28) contrast(1.24) brightness(0.62)",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(8,10,15,0.18) 0%, rgba(5,6,9,0.82) 84%)",
        }}
      />

      {/* Giant serif outline watermark '局' during S00 3-cut */}
      {frame < 20 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            opacity: interpolate(frame, [14, 20], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <div
            style={{
              fontFamily: themeMy65.fonts.serif,
              fontSize: 380,
              fontWeight: 900,
              lineHeight: 1,
              color: "transparent",
              WebkitTextStroke: "2.5px rgba(247,223,165,0.58)",
              textShadow: "0 0 42px rgba(229,184,91,0.36)",
            }}
          >
            局
          </div>
          <div
            style={{
              fontFamily: themeMy65.fonts.sans,
              fontSize: 19,
              fontWeight: 800,
              letterSpacing: "0.34em",
              color: themeMy65.colors.goldLight,
            }}
          >
            SCENE 01 // HIGH-STAKES NEGOTIATION
          </div>
        </div>
      )}

      {/* Timecode stamp */}
      <div
        style={{
          position: "absolute",
          left: 52,
          top: barH + 22,
          fontFamily: themeMy65.fonts.sans,
          fontSize: 16,
          fontWeight: 800,
          letterSpacing: "0.22em",
          color: themeMy65.colors.goldLight,
          opacity: 0.85,
        }}
      >
        ● {activeCut.code}
      </div>

      {/* Camera shutter flash */}
      {flash > 0 && (
        <AbsoluteFill style={{ backgroundColor: "#FFF5DF", opacity: flash }} />
      )}

      {/* Cinema letterbox opening */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: barH, backgroundColor: "#050609" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: barH, backgroundColor: "#050609" }} />
    </AbsoluteFill>
  );
};

/**
 * M01: Bespoke SVG Cinema Clapperboard SLAM right on "演戏" (self-contained dark card, zero veil over speaker!)
 */
const M01ClapperCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const showFrom = B.M01_CLAP - 10;
  const endAt = B.M02_START;
  if (frame < showFrom || frame >= endAt) return null;

  const enter = spring({ frame: frame - showFrom, fps, config: themeMy65.spring.snappy });
  const snapP = spring({ frame: frame - B.M01_CLAP, fps, config: themeMy65.spring.stamp });
  const armDeg = frame < B.M01_CLAP ? -26 : interpolate(snapP, [0, 1], [-26, 0]);
  const hitGlow = interpolate(frame, [B.M01_CLAP, B.M01_CLAP + 3, B.M01_CLAP + 14], [0, 1, 0.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ex = interpolate(frame, [endAt - 5, endAt], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sheenX = interpolate(frame, [B.M01_CLAP, B.M01_CLAP + 16], [-120, 720], {
    easing: themeMy65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: themeMy65.grid.left,
        width: themeMy65.grid.width,
        bottom: 392,
        opacity: enter * ex,
        transform: `translateY(${interpolate(enter, [0, 1], [34, 0])}px) scale(${frame >= B.M01_CLAP ? interpolate(snapP, [0, 1], [1.04, 1]) : 1})`,
        zIndex: 18,
        pointerEvents: "none",
        fontFamily: themeMy65.fonts.sans,
      }}
    >
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          gap: 28,
          padding: "22px 30px",
          borderRadius: 22,
          background: "linear-gradient(145deg, rgba(12,14,21,0.92) 0%, rgba(7,9,14,0.95) 100%)",
          border: `1.8px solid ${frame >= B.M01_CLAP ? themeMy65.colors.gold : themeMy65.colors.goldBorder}`,
          boxShadow: `0 22px 54px rgba(0,0,0,0.68), 0 0 ${Math.round(hitGlow * 42)}px rgba(229,184,91,${(hitGlow * 0.55).toFixed(2)})`,
        }}
      >
        {frame >= B.M01_CLAP && frame <= B.M01_CLAP + 18 && (
          <div
            style={{
              position: "absolute",
              top: -40,
              bottom: -40,
              left: sheenX,
              width: 120,
              background: "linear-gradient(90deg, transparent, rgba(247,223,165,0.42), transparent)",
              transform: "skewX(-22deg)",
            }}
          />
        )}

        {/* SVG Precision Clapperboard */}
        <svg width="108" height="104" viewBox="0 0 108 104" style={{ flexShrink: 0, overflow: "visible" }}>
          {/* Hinged Top Arm */}
          <g transform={`rotate(${armDeg.toFixed(1)} 10 34)`}>
            <rect x="8" y="16" width="90" height="18" rx="3" fill="#171B24" stroke="#E5B85B" strokeWidth="1.8" />
            {[16, 36, 56, 76].map((x) => (
              <polygon key={x} points={`${x},16 ${x + 10},16 ${x + 4},34 ${x - 6},34`} fill="#E5B85B" />
            ))}
          </g>
          {/* Base Slate */}
          <rect x="8" y="36" width="90" height="58" rx="5" fill="#0D1017" stroke="#E5B85B" strokeWidth="2" />
          <line x1="8" y1="54" x2="98" y2="54" stroke="rgba(229,184,91,0.45)" strokeWidth="1.2" />
          <text x="16" y="49" fill="#F7DFA5" fontSize="9.5" fontWeight="800" letterSpacing="1.5">
            SC 01 · TK 01
          </text>
          <text x="53" y="79" textAnchor="middle" fill="#E5B85B" fontSize="19" fontWeight="900" letterSpacing="2">
            ACTION
          </text>
          <circle cx="13" cy="35" r="3" fill="#FFF4D6" />
        </svg>

        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <span style={{ fontSize: 16, fontWeight: 800, letterSpacing: "0.24em", color: themeMy65.colors.goldLight }}>
            THE GOLDEN RULE // 高阶房东真相
          </span>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
            <span style={{ fontFamily: themeMy65.fonts.serif, fontSize: 74, fontWeight: 900, color: themeMy65.colors.text, lineHeight: 1.05 }}>
              卖房
            </span>
            <span style={{ fontSize: 54, fontWeight: 900, color: themeMy65.colors.gold }}>=</span>
            <span
              style={{
                fontFamily: themeMy65.fonts.serif,
                fontSize: 94,
                fontWeight: 900,
                color: themeMy65.colors.gold,
                lineHeight: 1.02,
                textShadow: `0 0 36px ${themeMy65.colors.goldGlow}`,
              }}
            >
              演戏
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * M02: "扮猪吃老虎" Dual-Cover Collage Backdrop + Typography
 * CRITICAL COMPOSITION FIX: tiger_mask.jpg is shifted downward-right so BOTH the 492x656
 * pure portrait (left:52, top:168..824) AND the full porcelain mask + glowing golden tiger eye
 * are 100% unobstructed and razor-sharp!
 */
const M02TigerCollage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < B.M02_START || frame >= B.M03A_START) return null;

  const slashF = B.M02_TIGER - 2;
  const enter = spring({ frame: frame - B.M02_START, fps, config: themeMy65.spring.snappy });
  const tigerP = spring({ frame: frame - B.M02_TIGER, fps, config: themeMy65.spring.stamp });
  const kb = interpolate(frame, [B.M02_START, B.M02_TIGER + 10], [1.02, 1.12], {
    easing: themeMy65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ex = interpolate(frame, [B.M03A_START - 4, B.M03A_START], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Dramatic 0.3s stillness hold after slam!
  const shakeX =
    frame >= B.M02_TIGER && frame < B.M02_TIGER + 5
      ? Math.sin((frame - B.M02_TIGER) * 2.8) * 5
      : 0;

  return (
    <AbsoluteFill style={{ opacity: enter * ex, zIndex: 6, pointerEvents: "none", overflow: "hidden" }}>
      {/* Right-upper context badge beside 492x656 portrait */}
      <div
        style={{
          position: "absolute",
          left: 568,
          top: 186,
          width: 364,
          display: "flex",
          flexDirection: "column",
          gap: 14,
          fontFamily: themeMy65.fonts.sans,
          zIndex: 14,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignSelf: "flex-start",
            padding: "5px 12px",
            borderRadius: 6,
            backgroundColor: themeMy65.colors.goldSoft,
            border: `1px solid ${themeMy65.colors.goldBorder}`,
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: "0.20em",
            color: themeMy65.colors.goldLight,
          }}
        >
          ART OF THE DEAL
        </div>
        <div
          style={{
            fontFamily: themeMy65.fonts.serif,
            fontSize: 44,
            fontWeight: 900,
            color: themeMy65.colors.text,
            lineHeight: 1.2,
          }}
        >
          顶级博弈暗语
        </div>
        <div style={{ width: 96, height: 2, backgroundColor: themeMy65.colors.gold }} />
        <div style={{ fontSize: 21, fontWeight: 600, color: themeMy65.colors.textSub, lineHeight: 1.55 }}>
          外松内紧 · 藏锋卸甲
          <br />
          把主动权牢牢攥在手里
        </div>
      </div>

      {/* Positioned Tiger Mask hero canvas in lower-center (y: 660..1580) — zero overlap with speaker face! */}
      <div
        style={{
          position: "absolute",
          left: 52,
          top: 676,
          width: 880,
          height: 864,
          borderRadius: 28,
          overflow: "hidden",
          border: `1.5px solid ${frame >= B.M02_TIGER ? themeMy65.colors.gold : themeMy65.colors.platinumBorder}`,
          boxShadow: "0 28px 72px rgba(0,0,0,0.82)",
          transform: `translateX(${shakeX.toFixed(1)}px)`,
          backgroundColor: "#050609",
        }}
      >
        <Img
          src={staticFile("v65/tiger_mask.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "52% 40%",
            transform: `scale(${kb.toFixed(4)})`,
            filter: frame >= B.M02_TIGER ? "contrast(1.16) brightness(0.92)" : "contrast(1.06) brightness(0.76)",
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(5,6,9,0.22) 0%, rgba(5,6,9,0.08) 42%, rgba(5,6,9,0.86) 80%, rgba(5,6,9,0.96) 100%)",
          }}
        />

        {/* Typography lockup at bottom of Tiger hero plate */}
        <div
          style={{
            position: "absolute",
            left: 36,
            right: 36,
            bottom: 30,
            display: "flex",
            flexDirection: "column",
            gap: 10,
            fontFamily: themeMy65.fonts.sans,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span
              style={{
                fontFamily: themeMy65.fonts.serif,
                fontSize: 78,
                fontWeight: 900,
                color: themeMy65.colors.platinum,
                letterSpacing: "0.08em",
                opacity: frame >= B.M02_TIGER ? 0.56 : 1,
              }}
            >
              扮猪
            </span>
            <span
              style={{
                padding: "5px 14px",
                borderRadius: 8,
                border: `1px solid ${themeMy65.colors.platinumBorder}`,
                fontSize: 18,
                fontWeight: 700,
                color: themeMy65.colors.platinum,
                letterSpacing: "0.14em",
              }}
            >
              表象 · 温和示弱
            </span>
          </div>

          {frame >= B.M02_TIGER && (
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 18,
                transform: `scale(${interpolate(tigerP, [0, 1], [1.28, 1]).toFixed(3)})`,
                transformOrigin: "left center",
              }}
            >
              <span
                style={{
                  fontFamily: themeMy65.fonts.serif,
                  fontSize: 126,
                  fontWeight: 900,
                  color: themeMy65.colors.gold,
                  lineHeight: 1.0,
                  letterSpacing: "0.08em",
                  textShadow: `0 0 46px ${themeMy65.colors.goldGlow}, 0 8px 24px rgba(0,0,0,0.95)`,
                }}
              >
                吃老虎
              </span>
              <span
                style={{
                  padding: "6px 14px",
                  borderRadius: 8,
                  backgroundColor: themeMy65.colors.gold,
                  color: themeMy65.colors.inkDark,
                  fontSize: 18,
                  fontWeight: 900,
                  letterSpacing: "0.12em",
                }}
              >
                本质 · 暗中控盘
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 14-deg golden kintsugi blade slash */}
      <GoldBladeSlash triggerFrame={slashF} yCenter={1180} angleDeg={-14} />
    </AbsoluteFill>
  );
};

/**
 * M03-A / M03-B: 3D 180-deg Dual-Sided Card Flip Stage (left:52, top:876, width:880, height:664)
 * Fixes the old 62% LOW mismatch -> smoothly drops to exact 16% · LOW!
 */
const M03DualCardStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < B.M03A_START || frame >= B.M04_START) return null;

  const enter = spring({ frame: frame - B.M03A_START, fps, config: themeMy65.spring.smooth });
  const exit = interpolate(frame, [B.M04_START - 5, B.M04_START], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const flipDeg = interpolate(frame, [B.M03B_START - 6, B.M03B_START + 6], [0, 180], {
    easing: themeMy65.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isSideB = flipDeg >= 90;

  const row2P = spring({ frame: frame - B.M03A_ROW2, fps, config: themeMy65.spring.snappy });
  const defVal = Math.round(
    interpolate(frame, [B.M03A_ROW2, B.M03A_ROW2 + 24], [82, 16], {
      easing: themeMy65.ease.out,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const defTag = defVal > 55 ? "GUARDED" : defVal > 30 ? "SOFTENING" : "LOW";

  // Smooth calm vocal sine wave
  const wavePts = Array.from({ length: 44 })
    .map((_, i) => {
      const x = i * 6;
      const env = Math.sin((i / 43) * Math.PI);
      const y = 32 + Math.sin(i * 0.42 + frame * 0.22) * 14 * env;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  // Side B lowball probe line draw progress
  const probeProg = interpolate(frame, [B.M03B_START + 4, B.M03B_VAULT - 2], [0, 1], {
    easing: themeMy65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lockSnapF = B.M03B_VAULT + 22;
  const locked = frame >= lockSnapF;
  const dialRot = locked
    ? 240
    : interpolate(frame, [B.M03B_VAULT, lockSnapF], [0, 240], {
        easing: themeMy65.ease.inOut,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const boltIn = locked
    ? spring({ frame: frame - lockSnapF, fps, config: themeMy65.spring.stamp })
    : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: themeMy65.grid.left,
        top: themeMy65.grid.splitStageTop,
        width: themeMy65.grid.width,
        height: themeMy65.grid.splitStageH,
        perspective: 1400,
        opacity: enter * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [32, 0])}px)`,
        zIndex: 9,
        pointerEvents: "none",
        fontFamily: themeMy65.fonts.sans,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          transform: `rotateY(${flipDeg.toFixed(2)}deg)`,
        }}
      >
        {!isSideB ? (
          /* SIDE A — 表面示弱 (Warm Platinum Editorial) */
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 26,
              padding: "24px 30px 20px",
              background: "linear-gradient(160deg, rgba(28,31,40,0.95) 0%, rgba(12,14,20,0.97) 100%)",
              border: `1.5px solid ${themeMy65.colors.platinumBorder}`,
              boxShadow: "0 26px 64px rgba(0,0,0,0.68)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span
                  style={{
                    padding: "5px 14px",
                    borderRadius: 999,
                    border: `1.2px solid ${themeMy65.colors.platinumBorder}`,
                    backgroundColor: themeMy65.colors.platinumSoft,
                    fontSize: 16,
                    fontWeight: 900,
                    letterSpacing: "0.14em",
                    color: themeMy65.colors.platinum,
                  }}
                >
                  SIDE A
                </span>
                <span style={{ fontSize: 28, fontWeight: 800, color: themeMy65.colors.text, letterSpacing: "0.06em" }}>
                  表面人设 · 温和示弱
                </span>
              </div>
              <span style={{ fontSize: 14, fontWeight: 700, color: themeMy65.colors.platinumMuted, letterSpacing: "0.16em" }}>
                WAIT FOR FLIP ↻
              </span>
            </div>

            {/* Row 01: 很好说话 */}
            <div
              style={{
                padding: "26px 28px",
                borderRadius: 20,
                backgroundColor: "rgba(232,227,217,0.065)",
                border: `1px solid ${themeMy65.colors.platinumBorder}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <span style={{ fontSize: 16, fontWeight: 800, color: themeMy65.colors.platinumMuted, letterSpacing: "0.16em" }}>
                    01 // TONE
                  </span>
                  <span style={{ padding: "2px 10px", borderRadius: 6, backgroundColor: "rgba(232,227,217,0.14)", fontSize: 14, fontWeight: 700, color: themeMy65.colors.platinum }}>
                    低攻击性
                  </span>
                </div>
                <div style={{ fontFamily: themeMy65.fonts.serif, fontSize: 58, fontWeight: 900, color: themeMy65.colors.text, lineHeight: 1.08 }}>
                  很好说话
                </div>
                <div style={{ marginTop: 8, fontSize: 19, color: themeMy65.colors.platinumMuted }}>
                  情绪稳定 · 主动拉高沟通舒适度
                </div>
              </div>

              <div
                style={{
                  width: 280,
                  height: 112,
                  borderRadius: 16,
                  backgroundColor: "rgba(8,10,15,0.72)",
                  border: "1px solid rgba(232,227,217,0.16)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 4,
                }}
              >
                <svg width="258" height="64" viewBox="0 0 258 64">
                  <line x1="0" y1="32" x2="258" y2="32" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
                  <path d={wavePts} fill="none" stroke={themeMy65.colors.platinum} strokeWidth="2.8" strokeLinecap="round" />
                </svg>
                <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.22em", color: themeMy65.colors.platinumMuted }}>
                  CALM SIGNAL
                </span>
              </div>
            </div>

            {/* Row 02: 像不懂行 */}
            <div
              style={{
                padding: "26px 28px",
                borderRadius: 20,
                backgroundColor: frame >= B.M03A_ROW2 ? "rgba(232,227,217,0.085)" : "rgba(255,255,255,0.025)",
                border: `1px solid ${frame >= B.M03A_ROW2 ? themeMy65.colors.platinumBorder : themeMy65.colors.hairline}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                opacity: frame >= B.M03A_ROW2 ? 1 : 0.44,
                transform: `translateY(${frame >= B.M03A_ROW2 ? interpolate(row2P, [0, 1], [12, 0]) : 0}px)`,
              }}
            >
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <span style={{ fontSize: 16, fontWeight: 800, color: themeMy65.colors.platinumMuted, letterSpacing: "0.16em" }}>
                    02 // PERSONA
                  </span>
                  <span style={{ padding: "2px 10px", borderRadius: 6, backgroundColor: "rgba(232,227,217,0.14)", fontSize: 14, fontWeight: 700, color: themeMy65.colors.platinum }}>
                    藏锋卸甲
                  </span>
                </div>
                <div style={{ fontFamily: themeMy65.fonts.serif, fontSize: 58, fontWeight: 900, color: themeMy65.colors.text, lineHeight: 1.08 }}>
                  像不懂行
                </div>
                <div style={{ marginTop: 8, fontSize: 19, color: themeMy65.colors.platinumMuted }}>
                  弱化对抗感 · 让对手放松警惕
                </div>
              </div>

              <div
                style={{
                  width: 280,
                  height: 112,
                  borderRadius: 16,
                  padding: "16px 20px",
                  backgroundColor: "rgba(8,10,15,0.72)",
                  border: "1px solid rgba(232,227,217,0.16)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 10,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontSize: 14, color: themeMy65.colors.platinumMuted, fontWeight: 700 }}>表面防御度</span>
                  <span style={{ fontSize: 22, fontWeight: 900, color: themeMy65.colors.platinum, fontVariantNumeric: "tabular-nums" }}>
                    {defVal}% · {defTag}
                  </span>
                </div>
                <div style={{ height: 9, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.10)", overflow: "hidden" }}>
                  <div
                    style={{
                      width: `${defVal}%`,
                      height: "100%",
                      borderRadius: 999,
                      background: `linear-gradient(90deg, ${themeMy65.colors.platinum}, #FFFFFF)`,
                    }}
                  />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: themeMy65.colors.textDim, letterSpacing: "0.14em" }}>
                  <span>SOFT</span>
                  <span>NEUTRAL</span>
                  <span>HARD</span>
                </div>
              </div>
            </div>

            <SplitMiniCaptionBar
              cues={[]}
              fallbackNote="目的：让中介愿意主推 · 让买家敢坐上谈判桌"
              accent="platinum"
            />
          </div>
        ) : (
          /* SIDE B — 真实底牌 · 绝对控盘 (Champagne Gold + gold_vault.jpg) */
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 26,
              overflow: "hidden",
              transform: "rotateY(180deg)",
              border: `1.8px solid ${themeMy65.colors.gold}`,
              boxShadow: `0 28px 72px rgba(0,0,0,0.78), 0 0 32px ${themeMy65.colors.goldGlowSoft}`,
              backgroundColor: "#090B10",
            }}
          >
            <Img
              src={staticFile("v65/gold_vault.jpg")}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 42%",
                filter: "brightness(0.32) contrast(1.22)",
              }}
            />
            <AbsoluteFill
              style={{
                background: "linear-gradient(180deg, rgba(8,10,15,0.72) 0%, rgba(8,10,15,0.88) 100%)",
              }}
            />

            <div
              style={{
                position: "relative",
                height: "100%",
                padding: "24px 30px 20px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span
                    style={{
                      padding: "5px 14px",
                      borderRadius: 999,
                      backgroundColor: themeMy65.colors.gold,
                      color: themeMy65.colors.inkDark,
                      fontSize: 16,
                      fontWeight: 900,
                      letterSpacing: "0.14em",
                    }}
                  >
                    SIDE B
                  </span>
                  <span style={{ fontSize: 28, fontWeight: 900, color: themeMy65.colors.text, letterSpacing: "0.06em" }}>
                    真实底牌 · 绝对控盘
                  </span>
                </div>
                <span
                  style={{
                    padding: "6px 14px",
                    borderRadius: 10,
                    backgroundColor: "rgba(229,184,91,0.16)",
                    border: `1px solid ${themeMy65.colors.goldBorder}`,
                    fontSize: 18,
                    fontWeight: 800,
                    color: themeMy65.colors.goldLight,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  底价守住 100.0%
                </span>
              </div>

              {/* Price Floor Deflection SVG Chart */}
              <div
                style={{
                  padding: "16px 22px",
                  borderRadius: 18,
                  backgroundColor: "rgba(9,11,16,0.78)",
                  border: `1px solid rgba(229,184,91,0.34)`,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15, marginBottom: 6 }}>
                  <div style={{ display: "flex", gap: 18 }}>
                    <span style={{ color: themeMy65.colors.crimsonLight, fontWeight: 700 }}>--- 买家试探砍价</span>
                    <span style={{ color: themeMy65.colors.goldLight, fontWeight: 700 }}>━━ 房东心理底价线</span>
                  </div>
                  <span style={{ color: themeMy65.colors.textSub, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>
                    {Math.min(3, Math.floor(probeProg * 3.2))}/3 DEFLECTED
                  </span>
                </div>
                <svg width="772" height="122" viewBox="0 0 772 122">
                  <defs>
                    <clipPath id="probeRevealClip">
                      <rect x="0" y="0" width={Math.max(0, 772 * probeProg)} height="122" />
                    </clipPath>
                  </defs>
                  {/* Crisp finely-dashed crimson 3-bounce curve revealed smoothly via clipPath */}
                  <path
                    d="M 20,26 Q 95,28 150,92 Q 210,36 285,36 Q 355,36 405,92 Q 465,32 545,32 Q 615,32 665,92 Q 715,52 752,44"
                    fill="none"
                    stroke={themeMy65.colors.crimson}
                    strokeWidth="3.2"
                    strokeDasharray="9 6"
                    strokeLinecap="round"
                    clipPath="url(#probeRevealClip)"
                  />
                  {/* Golden floor line */}
                  <line x1="16" y1="94" x2="756" y2="94" stroke={themeMy65.colors.gold} strokeWidth="3.2" />
                  {[
                    { x: 150, thr: 0.22 },
                    { x: 405, thr: 0.54 },
                    { x: 665, thr: 0.85 },
                  ].map((pt, i) =>
                    probeProg >= pt.thr ? (
                      <g key={i}>
                        <circle cx={pt.x} cy={94} r={7} fill={themeMy65.colors.goldLight} />
                        <rect x={pt.x - 28} y={60} width={56} height={22} rx={6} fill="#141820" stroke="#E5B85B" strokeWidth="1" />
                        <text x={pt.x} y={75} textAnchor="middle" fill="#F7DFA5" fontSize="12" fontWeight="800">
                          弹回
                        </text>
                      </g>
                    ) : null
                  )}
                  <text x="18" y="114" fill="#E5B85B" fontSize="13" fontWeight="800" letterSpacing="1.6">
                    FLOOR PRICE // 绝不退让底线 · 100.0%
                  </text>
                </svg>
              </div>

              {/* 3-Ring Counter-Rotating Bank Vault Lock + SLAM Stamp */}
              <div
                style={{
                  padding: "20px 26px",
                  borderRadius: 20,
                  backgroundColor: "rgba(10,12,18,0.82)",
                  border: `1.5px solid ${locked ? themeMy65.colors.gold : "rgba(229,184,91,0.36)"}`,
                  display: "flex",
                  alignItems: "center",
                  gap: 30,
                }}
              >
                <svg width="176" height="176" viewBox="0 0 176 176" style={{ flexShrink: 0 }}>
                  <circle cx="88" cy="88" r="78" fill="none" stroke="rgba(229,184,91,0.35)" strokeWidth="2.5" />
                  <g transform={`rotate(${dialRot.toFixed(1)} 88 88)`}>
                    <circle cx="88" cy="88" r="66" fill="none" stroke="#E5B85B" strokeWidth="4" strokeDasharray="16 10" />
                  </g>
                  <g transform={`rotate(${(-dialRot * 1.4).toFixed(1)} 88 88)`}>
                    <circle cx="88" cy="88" r="46" fill="none" stroke="#F7DFA5" strokeWidth="2.2" strokeDasharray="6 8" />
                    {[0, 120, 240].map((a) => (
                      <line
                        key={a}
                        x1="88"
                        y1="88"
                        x2={88 + Math.cos((a * Math.PI) / 180) * 34}
                        y2={88 + Math.sin((a * Math.PI) / 180) * 34}
                        stroke="#E5B85B"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />
                    ))}
                  </g>
                  <circle cx="88" cy="88" r="14" fill={locked ? "#E5B85B" : "#181C26"} stroke="#F7DFA5" strokeWidth="2.5" />
                  {/* 4 Steel Locking Bolts */}
                  {[0, 90, 180, 270].map((a) => {
                    const dist = interpolate(boltIn, [0, 1], [82, 68]);
                    const rad = (a * Math.PI) / 180;
                    const x1 = 88 + Math.cos(rad) * (dist + 12);
                    const y1 = 88 + Math.sin(rad) * (dist + 12);
                    const x2 = 88 + Math.cos(rad) * dist;
                    const y2 = 88 + Math.sin(rad) * dist;
                    return (
                      <line
                        key={a}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke={locked ? "#FFF6DD" : "#E5B85B"}
                        strokeWidth="7"
                        strokeLinecap="round"
                      />
                    );
                  })}
                </svg>

                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <span style={{ fontSize: 16, fontWeight: 800, letterSpacing: "0.22em", color: themeMy65.colors.goldLight }}>
                    PRICE DEFENSE // 暗地控盘
                  </span>
                  <div style={{ fontFamily: themeMy65.fonts.serif, fontSize: 58, fontWeight: 900, color: themeMy65.colors.text, lineHeight: 1.05 }}>
                    死守心理底价
                  </div>
                  {locked ? (
                    <NoirStampSeal hitFrame={lockSnapF} text="底价锁死" sub="LOCKED" tone="gold" rotateDeg={-1.5} />
                  ) : (
                    <div
                      style={{
                        alignSelf: "flex-start",
                        padding: "7px 16px",
                        borderRadius: 10,
                        backgroundColor: themeMy65.colors.goldSoft,
                        border: `1px solid ${themeMy65.colors.goldBorder}`,
                        fontSize: 19,
                        fontWeight: 800,
                        color: themeMy65.colors.goldLight,
                        letterSpacing: "0.14em",
                      }}
                    >
                      ARMED · 严防压价
                    </div>
                  )}
                </div>
              </div>

              <SplitMiniCaptionBar
                cues={[]}
                fallbackNote="绝不先亮底牌 · 始终掌控成交主动权"
                accent="gold"
              />
            </div>
          </div>
        )}
      </div>

      {/* 18-deg gold slash right across flip */}
      <GoldBladeSlash triggerFrame={B.M03B_START - 5} yCenter={332} angleDeg={-18} />
    </div>
  );
};

/**
 * M04–M05: 3 Encrypted Step Cards Fan-In -> 3D Staggered Preview Unlock -> Price Uplift Badge
 */
const M04M05ThreeCards: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fanStart = B.M04_START + 22;
  if (frame < fanStart) return null;

  const cards = [
    { code: "STEP 01", hint: "态度 × 底线", title: "配合不松口", sub: "嘴上随和 · 绝不泄底" },
    { code: "STEP 02", hint: "合作 × 边界", title: "合作不交心", sub: "伙伴关系 · 不处朋友" },
    { code: "STEP 03", hint: "藏牌 × 控局", title: "底价烂肚里", sub: "守死底牌 · 稳拿溢价" },
  ];

  const deckExit = interpolate(frame, [B.M05_PRICE - 8, B.M05_PRICE - 1], [1, 0], {
    easing: themeMy65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const priceP = spring({ frame: frame - B.M05_PRICE, fps, config: themeMy65.spring.snappy });

  return (
    <>
      {deckExit > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: themeMy65.grid.left,
            width: themeMy65.grid.width,
            bottom: 388,
            display: "flex",
            gap: 16,
            opacity: deckExit,
            pointerEvents: "none",
            zIndex: 17,
            fontFamily: themeMy65.fonts.sans,
          }}
        >
          {cards.map((c, idx) => {
            const pIn = spring({ frame: frame - (fanStart + idx * 5), fps, config: themeMy65.spring.snappy });
            const flipS = B.M05_STEP3 + idx * 6;
            const deg = interpolate(frame, [flipS, flipS + 11], [0, 180], {
              easing: themeMy65.ease.inOut,
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const isBack = deg >= 90;
            return (
              <div
                key={c.code}
                style={{
                  flex: 1,
                  height: 168,
                  perspective: 1100,
                  opacity: pIn,
                  transform: `translateY(${interpolate(pIn, [0, 1], [32, 0])}px)`,
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    transformStyle: "preserve-3d",
                    transform: `rotateY(${deg.toFixed(1)}deg)`,
                  }}
                >
                  {!isBack ? (
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: 18,
                        padding: "16px 14px",
                        background: "linear-gradient(155deg, rgba(16,19,27,0.94) 0%, rgba(9,11,16,0.97) 100%)",
                        border: `1.3px solid ${themeMy65.colors.goldBorder}`,
                        boxShadow: "0 18px 40px rgba(0,0,0,0.60)",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                      }}
                    >
                      <span style={{ fontSize: 14, fontWeight: 800, letterSpacing: "0.20em", color: themeMy65.colors.goldLight }}>
                        {c.code}
                      </span>
                      <div
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 12,
                          backgroundColor: themeMy65.colors.goldSoft,
                          border: `1px solid ${themeMy65.colors.goldBorder}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: themeMy65.fonts.serif,
                          fontSize: 28,
                          fontWeight: 900,
                          color: themeMy65.colors.gold,
                        }}
                      >
                        ?
                      </div>
                      <span style={{ fontSize: 16, fontWeight: 600, color: themeMy65.colors.textSub }}>{c.hint}</span>
                    </div>
                  ) : (
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: 18,
                        padding: "16px 14px",
                        transform: "rotateY(180deg)",
                        background: "linear-gradient(155deg, rgba(229,184,91,0.26) 0%, rgba(11,13,19,0.96) 76%)",
                        border: `1.6px solid ${themeMy65.colors.gold}`,
                        boxShadow: `0 18px 42px rgba(0,0,0,0.66), 0 0 22px rgba(229,184,91,0.24)`,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                      }}
                    >
                      <span style={{ fontSize: 13, fontWeight: 800, letterSpacing: "0.16em", color: themeMy65.colors.goldLight }}>
                        {c.code} · 剧透
                      </span>
                      <span style={{ fontFamily: themeMy65.fonts.serif, fontSize: 32, fontWeight: 900, color: themeMy65.colors.gold }}>
                        {c.title}
                      </span>
                      <span style={{ fontSize: 15, fontWeight: 600, color: themeMy65.colors.text }}>{c.sub}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {frame >= B.M05_PRICE && (
        <div
          style={{
            position: "absolute",
            left: themeMy65.grid.left,
            bottom: 498,
            opacity: priceP,
            transform: `translateY(${interpolate(priceP, [0, 1], [20, 0])}px)`,
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            padding: "12px 24px",
            borderRadius: 14,
            backgroundColor: "rgba(10,12,18,0.92)",
            border: `1.6px solid ${themeMy65.colors.gold}`,
            boxShadow: `0 16px 38px rgba(0,0,0,0.62), 0 0 26px ${themeMy65.colors.goldGlowSoft}`,
            fontFamily: themeMy65.fonts.sans,
            zIndex: 18,
          }}
        >
          <svg width="30" height="24" viewBox="0 0 30 24" fill="none">
            <path d="M2 20L10 13L16 16L27 4" stroke={themeMy65.colors.gold} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M20 4H27V11" stroke={themeMy65.colors.goldLight} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span style={{ fontSize: 24, fontWeight: 900, color: themeMy65.colors.goldLight, letterSpacing: "0.08em" }}>
            ↑ 预期溢价成交
          </span>
        </div>
      )}
    </>
  );
};

export const My65Part0: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const env = MY65_VOICE_ENV.part0;

  const sideAMood = interpolate(
    frame,
    [B.M03A_START - 4, B.M03A_START + 8, B.M03B_START - 3, B.M03B_START + 4],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Every non-fullscreen cue uses >= 492x656 (collageLeft) or 880x680 (splitSoft/splitGold)!
  const cameraCues: My65CameraCue[] = [
    { fromFrame: 0, mode: "full", scaleFrom: 1.01, scaleTo: 1.07 },
    { fromFrame: B.M01_CLAP - 12, mode: "fullClose", scaleFrom: 1.06, scaleTo: 1.11 },
    { fromFrame: B.M02_START, mode: "collageLeft", tag: "LIVE · 控盘心法", scaleFrom: 1.06, scaleTo: 1.10 },
    { fromFrame: B.M03A_START, mode: "splitSoft", tag: "SURFACE · 温和示弱", scaleFrom: 1.00, scaleTo: 1.04 },
    { fromFrame: B.M03B_START, mode: "splitGold", tag: "REALITY · 掌控底价", scaleFrom: 1.02, scaleTo: 1.07 },
    { fromFrame: B.M04_START, mode: "full", hardCut: true, scaleFrom: 1.01, scaleTo: 1.06 },
  ];

  // Zero-orphan manually broken fullscreen captions (<= 11 CJK chars per line!)
  const fullCaptions: FullCaptionCue[] = [
    {
      startFrame: B.lead + 1,
      endFrame: B.M01_CLAP - 10,
      eyebrow: "HIGH-STAKES NEGOTIATION",
      bottomPx: 396,
      lines: [
        [
          { text: "真正", startFrame: B.lead + 2 },
          { text: "厉害的", startFrame: B.lead + 10, highlight: true },
          { text: "房东啊，", startFrame: B.lead + 24 },
        ],
        [
          { text: "卖房", startFrame: B.lead + 46 },
          { text: "都在…", startFrame: B.lead + 55 },
        ],
      ],
    },
    {
      startFrame: B.M04_START,
      endFrame: B.M05_START - 2,
      eyebrow: "NEXT // 三步实操拆解",
      bottomPx: 576,
      lines: [
        [{ text: "那到底这场戏，" }],
        [{ text: "该怎么演", highlight: true }, { text: "呢？" }],
      ],
    },
    {
      startFrame: B.M05_START,
      endFrame: B.M05_FOLLOW - 1,
      bottomPx: 576,
      lines: [
        [{ text: "今天我就把方法" }],
        [{ text: "拆成三步", highlight: true }],
      ],
    },
    {
      startFrame: B.M05_FOLLOW,
      endFrame: B.M05_PRICE - 1,
      bottomPx: 578,
      lines: [[{ text: "你照着做，房子更容易" }]],
    },
    {
      startFrame: B.M05_PRICE,
      endFrame: durationInFrames - 2,
      bottomPx: 398,
      lines: [[{ text: "卖个" }, { text: "好的价格", highlight: true }]],
    },
  ];

  const lockSnapF = B.M03B_VAULT + 22;
  const sfx = [
    { file: "v65/sfx/syn_sub_drop.wav", from: 0, vol: 0.44 },
    { file: "v65/sfx/fs_175517_camera-shutter-wav.mp3", from: 4, vol: 0.32 },
    { file: "v65/sfx/fs_175517_camera-shutter-wav.mp3", from: 10, vol: 0.36 },
    { file: "sfx/fs_336495_LowHit_01-wav.mp3", from: 15, vol: 0.32 },
    { file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3", from: 26, vol: 0.22 },
    { file: "v65/sfx/fs_484323_JM_MOVIE_Clapperboard-wav.mp3", from: B.M01_CLAP - 5, vol: 0.52 },
    { file: "sfx/fs_336495_LowHit_01-wav.mp3", from: B.M01_CLAP - 2, vol: 0.26 },
    { file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3", from: B.M02_START - 4, vol: 0.24 },
    { file: "v65/sfx/fs_441666_sword-slash-wav.mp3", from: B.M02_TIGER - 6, vol: 0.36 },
    { file: "v65/sfx/syn_gold_shimmer.wav", from: B.M02_TIGER - 3, vol: 0.22 },
    { file: "v65/sfx/syn_sub_drop.wav", from: B.M02_TIGER - 2, vol: 0.50 },
    { file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3", from: B.M03A_START - 3, vol: 0.20 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M03A_START + 2, vol: 0.28 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M03A_ROW2 - 1, vol: 0.30 },
    { file: "v65/sfx/fs_84322_flipCard-wav.mp3", from: B.M03B_START - 16, vol: 0.40 },
    { file: "v65/sfx/fs_420674_Deep-Cut-Slash-Gash.mp3", from: B.M03B_START - 5, vol: 0.36 },
    { file: "sfx/fs_336495_LowHit_01-wav.mp3", from: B.M03B_START - 2, vol: 0.34 },
    { file: "v65/sfx/syn_floor_bounce.wav", from: B.M03B_START + 15, vol: 0.24 },
    { file: "v65/sfx/syn_floor_bounce.wav", from: B.M03B_START + 35, vol: 0.26 },
    { file: "v65/sfx/syn_floor_bounce.wav", from: B.M03B_START + 54, vol: 0.28 },
    { file: "v65/sfx/fs_678254_Bank-Vault-Combination-Lock-Sound-V6.mp3", from: lockSnapF - 27, vol: 0.52 },
    { file: "v65/sfx/syn_sub_drop.wav", from: lockSnapF - 2, vol: 0.42 },
    { file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3", from: B.M04_START - 3, vol: 0.22 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M04_START + 21, vol: 0.26 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M04_START + 26, vol: 0.28 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M04_START + 31, vol: 0.30 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M05_STEP3, vol: 0.30 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M05_STEP3 + 6, vol: 0.32 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M05_STEP3 + 12, vol: 0.34 },
    { file: "v65/sfx/syn_gold_shimmer.wav", from: B.M05_PRICE - 2, vol: 0.26 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: themeMy65.colors.bgPure, overflow: "hidden" }}>
      <FontLoader />
      {/* Strictly isolated background stack (zIndex: 1) — NEVER filters speaker! */}
      <IsolatedObsidianBackdrop
        sideAMood={sideAMood}
        watermark={sideAMood > 0.5 ? "表" : "局"}
        globalFrame={B.globalStart + frame}
      />

      <M02TigerCollage />

      {/* ZERO-FILTER, >=492x656 speaker window */}
      <PureSpeakerWindow
        videoFile="my65/full/part0_speaker.mp4"
        startFrame={B.lead}
        durationFrames={B.speakerFrames}
        cues={cameraCues}
        voiceEnv={env}
      />

      <M01ClapperCard />
      <M03DualCardStage />
      <M04M05ThreeCards />
      <FullscreenWordCaptions cues={fullCaptions} />
      <ColdOpenMy65 />

      <My65ChapterHeader activeChapter={0} enterFromFrame={14} sheenAtFrame={B.M04_START + 3} />
      <My65RightRuler
        globalStartFrame={B.globalStart}
        totalFullFrames={MY65_BEATS.TOTAL_FULL_FRAMES}
        enterFromFrame={18}
      />

      {/* Act 0 BGM: High-tension dark-gold suspense drone with real-time sidechain ducking */}
      <Audio
        src={staticFile("v65/sfx/fs_845551_High-Tension-Pulsing-Drone-Suspense-Soun.mp3")}
        volume={(f) => {
          const base = f < 16 ? 0.28 : 0.145;
          const duck = f < 16 ? 1 : sidechainDuck(env, f, 0.34);
          const sideADip = f >= B.M03A_START && f < B.M03B_START ? 0.45 : 1;
          const fo = interpolate(f, [durationInFrames - 18, durationInFrames], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return base * duck * sideADip * fo;
        }}
      />

      {/* Side A gentle deceptive piano sub-layer (cuts DEAD on 3D flip!) */}
      <Sequence from={B.M03A_START} durationInFrames={Math.max(1, B.M03B_START - B.M03A_START)}>
        <Audio
          src={staticFile("sfx/fs_679738_Calming-Piano-Loop-60bpm.mp3")}
          volume={(f) =>
            0.12 *
            interpolate(f, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
          }
        />
      </Sequence>

      {sfx.map((c, i) => (
        <Sequence key={i} from={Math.max(0, c.from)}>
          <Audio src={staticFile(c.file)} volume={c.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
