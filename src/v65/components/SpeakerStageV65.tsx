import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BEATS } from "../data/v65Data";
import { SPEAKER_START_FRAME, SPEAKER_TOTAL_FRAMES, VOICE_ENV } from "../data/voiceEnv";
import { themeV65 } from "../themeV65";

interface SpeakerRect {
  left: number;
  top: number;
  width: number;
  height: number;
  radius: number;
  borderAlpha: number;
  innerScale: number;
  objPosX: number;
  objPosY: number;
  originX: number;
  originY: number;
}

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const lerpRect = (a: SpeakerRect, b: SpeakerRect, p: number): SpeakerRect => ({
  left: lerp(a.left, b.left, p),
  top: lerp(a.top, b.top, p),
  width: lerp(a.width, b.width, p),
  height: lerp(a.height, b.height, p),
  radius: lerp(a.radius, b.radius, p),
  borderAlpha: lerp(a.borderAlpha, b.borderAlpha, p),
  innerScale: lerp(a.innerScale, b.innerScale, p),
  objPosX: lerp(a.objPosX, b.objPosX, p),
  objPosY: lerp(a.objPosY, b.objPosY, p),
  originX: lerp(a.originX, b.originX, p),
  originY: lerp(a.originY, b.originY, p),
});

/**
 * Persistent single-mount un-mirrored speaker window (ZERO unmount / ZERO audio glitch).
 * Exact face center in un-mirrored 65.mp4 = (43%, 38%), naturally aligned to the
 * golden left-safe editorial axis away from Douyin/Channels right 148px icon bar!
 */
export const SpeakerStageV65: React.FC<{ sideAMood: number }> = ({ sideAMood }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const voiceLevel = VOICE_ENV[Math.min(Math.max(frame, 0), VOICE_ENV.length - 1)] ?? 0;

  // --- Camera geometry presets ---
  const m01Push = interpolate(
    frame,
    [BEATS.JCUT_BLEND_START, BEATS.M01_CLAP_SNAP, BEATS.M02_START],
    [1.06, 1.12, 1.19],
    {
      easing: themeV65.ease.inOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const FULL_M01: SpeakerRect = {
    left: 0,
    top: 0,
    width: 1080,
    height: 1920,
    radius: 0,
    borderAlpha: 0,
    innerScale: m01Push,
    objPosX: 48,
    objPosY: 32,
    originX: 43,
    originY: 36,
  };

  // Top-Left Cinema PIP during M02 "扮猪吃老虎" (keeps tiger mask + glowing eye 100% unobstructed)
  const PIP_M02: SpeakerRect = {
    left: themeV65.grid.pipLeft,
    top: themeV65.grid.pipTop,
    width: themeV65.grid.pipWidth,
    height: themeV65.grid.pipHeight,
    radius: 24,
    borderAlpha: 0.88,
    innerScale: 1.44,
    objPosX: 43,
    objPosY: 33,
    originX: 43,
    originY: 38,
  };

  // Unified Asymmetric Split-Screen (EXACT same left:52, width:880 baseline as lower 3D card!)
  const splitAScale =
    frame < BEATS.M03A_ROW2
      ? interpolate(frame, [BEATS.M03A_START, BEATS.M03A_ROW2], [1.0, 1.03], {
          easing: themeV65.ease.out,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : interpolate(frame, [BEATS.M03A_ROW2, BEATS.M03B_START], [1.05, 1.08], {
          easing: themeV65.ease.out,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const SPLIT_M03A: SpeakerRect = {
    left: themeV65.grid.left,
    top: themeV65.grid.splitSpeakerTop,
    width: themeV65.grid.width,
    height: themeV65.grid.splitSpeakerHeight,
    radius: 26,
    borderAlpha: 0.56,
    innerScale: splitAScale,
    objPosX: 50,
    objPosY: 28,
    originX: 44,
    originY: 40,
  };

  // M03-B authoritative portrait close-up (keeps generous headroom + fur collar framing)
  const splitBScale =
    frame < BEATS.M03B_VAULT_START
      ? interpolate(frame, [BEATS.M03B_START, BEATS.M03B_VAULT_START], [1.07, 1.10], {
          easing: themeV65.ease.out,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : interpolate(frame, [BEATS.M03B_VAULT_START, BEATS.M03B_LOCK_SNAP], [1.12, 1.15], {
          easing: themeV65.ease.out,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const SPLIT_M03B: SpeakerRect = {
    left: themeV65.grid.left,
    top: themeV65.grid.splitSpeakerTop,
    width: themeV65.grid.width,
    height: themeV65.grid.splitSpeakerHeight,
    radius: 26,
    borderAlpha: 0.78,
    innerScale: splitBScale,
    objPosX: 50,
    objPosY: 28,
    originX: 43,
    originY: 42,
  };

  // M04 clean breathing hard-cut back to fullscreen left-axis smile
  const FULL_M04: SpeakerRect = {
    left: 0,
    top: 0,
    width: 1080,
    height: 1920,
    radius: 0,
    borderAlpha: 0,
    innerScale: interpolate(frame, [BEATS.M04_START, BEATS.TOTAL], [1.05, 1.11], {
      easing: themeV65.ease.out,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    objPosX: 48,
    objPosY: 32,
    originX: 43,
    originY: 36,
  };

  // --- Resolve active frame rect ---
  let rect: SpeakerRect = FULL_M01;
  let isPip = false;
  let showSplitCornerTag = false;

  if (frame < BEATS.M02_START) {
    rect = FULL_M01;
  } else if (frame < BEATS.M03A_START) {
    const p = spring({
      frame: frame - BEATS.M02_START,
      fps,
      config: themeV65.spring.snappy,
    });
    rect = lerpRect(FULL_M01, PIP_M02, p);
    isPip = p > 0.45;
  } else if (frame < BEATS.M03B_START) {
    const p = spring({
      frame: frame - BEATS.M03A_START,
      fps,
      config: themeV65.spring.smooth,
    });
    rect = lerpRect(PIP_M02, SPLIT_M03A, p);
    showSplitCornerTag = p > 0.6;
  } else if (frame < BEATS.M04_START) {
    rect = SPLIT_M03B;
    showSplitCornerTag = true;
  } else {
    // Crisp editorial hard-cut releasing tension into Bingbing's smile
    rect = FULL_M04;
  }

  // Subtle living handheld breathing (frozen during expensive Hold windows!)
  const inHold =
    (frame >= BEATS.M02_HOLD_START && frame < BEATS.M03A_START) ||
    (frame >= BEATS.M03B_HOLD_START && frame < BEATS.M04_START);
  const breatheX = inHold ? 0 : Math.sin(frame / 36) * 2.4;
  const breatheY = inHold ? 0 : Math.cos(frame / 44) * 2.0;

  // Dynamic theatrical spotlight tightening around Bingbing during M01 "演戏" clapper slam
  const m01SpotIn = interpolate(
    frame,
    [BEATS.M01_CLAP_SHOW, BEATS.M01_CLAP_SNAP + 2],
    [0, 1],
    {
      easing: themeV65.ease.out,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const m01SpotOut = interpolate(frame, [BEATS.M02_START - 4, BEATS.M02_START], [1, 0], {
    easing: themeV65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const m01Spot = frame < BEATS.M02_START ? m01SpotIn * m01SpotOut : 0;

  // Per-scene cohesive cinema CSS grading (tames office window brightness & bright pink orchid)
  const speakerFilter =
    sideAMood > 0.5
      ? "contrast(1.03) saturate(0.80) brightness(1.01)"
      : frame >= BEATS.M03B_START && frame < BEATS.M04_START
        ? "contrast(1.14) saturate(0.84) brightness(0.95) sepia(0.10)"
        : "contrast(1.09) saturate(0.87) brightness(0.97) sepia(0.08)";

  // Border color swaps cleanly: soft platinum for Side A, champagne gold for PIP & Side B
  const borderCol =
    sideAMood > 0.5
      ? `rgba(232, 227, 217, ${rect.borderAlpha})`
      : `rgba(229, 184, 91, ${rect.borderAlpha})`;

  // Live voice-reactive glow strictly for PIP rim (subtle & restrained)
  const pipShadow = isPip
    ? `0 22px 54px rgba(0, 0, 0, 0.78), 0 0 ${18 + voiceLevel * 22}px rgba(229, 184, 91, ${0.20 + voiceLevel * 0.24})`
    : rect.borderAlpha > 0.02
      ? `0 26px 64px rgba(0, 0, 0, 0.62)`
      : "none";

  // Subtle side-A -> side-B micro flash inside speaker frame on flip hit f262
  const flipPulse = interpolate(
    frame,
    [BEATS.M03_FLIP_MID, BEATS.M03_FLIP_MID + 7],
    [0.26, 0],
    {
      easing: themeV65.ease.out,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // J-cut opening visual fade-in (hidden until f28 while audio already leads from f16!)
  const visualVisible = frame >= BEATS.COLD_END;
  if (!visualVisible) return null;

  return (
    <Sequence from={SPEAKER_START_FRAME} durationInFrames={SPEAKER_TOTAL_FRAMES}>
      <AbsoluteFill style={{ pointerEvents: "none", zIndex: showSplitCornerTag ? 10 : 6 }}>
        <div
          style={{
            position: "absolute",
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
            borderRadius: rect.radius,
            overflow: "hidden",
            border: rect.borderAlpha > 0.02 ? `1.5px solid ${borderCol}` : "none",
            boxShadow: pipShadow,
          }}
        >
          <OffthreadVideo
            src={staticFile("v65/speaker_master.mp4")}
            volume={1}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: `${rect.objPosX}% ${rect.objPosY}%`,
              transformOrigin: `${rect.originX}% ${rect.originY}%`,
              transform: `translate(${breatheX}px, ${breatheY}px) scale(${rect.innerScale})`,
              filter: speakerFilter,
            }}
          />

          {/* Soft ambient edge shading taming bright right office window & orchid glare */}
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(90deg, rgba(9,11,16,0.10) 0%, transparent 32%, transparent 62%, rgba(9,11,16,0.44) 100%)",
              pointerEvents: "none",
            }}
          />

          {/* Theatrical M01 overhead spotlight cone tightening on "演戏" */}
          {m01Spot > 0.01 && (
            <AbsoluteFill
              style={{
                opacity: m01Spot,
                background:
                  "radial-gradient(ellipse 52% 46% at 43% 38%, transparent 28%, rgba(6,8,12,0.52) 68%, rgba(5,6,9,0.84) 100%)",
                pointerEvents: "none",
              }}
            />
          )}

          {/* Crisp luminous flash inside frame on M03 flip hit */}
          {frame >= BEATS.M03_FLIP_MID && flipPulse > 0.01 && (
            <AbsoluteFill
              style={{
                backgroundColor: themeV65.colors.goldLight,
                opacity: flipPulse,
                pointerEvents: "none",
              }}
            />
          )}

          {/* Split-Screen minimal inner gradient & editorial camera badge */}
          {showSplitCornerTag && (
            <>
              <AbsoluteFill
                style={{
                  background:
                    "linear-gradient(180deg, rgba(9,11,16,0.28) 0%, transparent 22%, transparent 74%, rgba(9,11,16,0.68) 100%)",
                  pointerEvents: "none",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 22,
                  bottom: 18,
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  padding: "6px 14px",
                  borderRadius: 999,
                  background: "rgba(9, 11, 16, 0.72)",
                  backdropFilter: "blur(10px)",
                  border: `1px solid ${sideAMood > 0.5 ? themeV65.colors.platinumBorder : themeV65.colors.goldBorder}`,
                  fontFamily: themeV65.fonts.sans,
                }}
              >
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    backgroundColor:
                      sideAMood > 0.5
                        ? themeV65.colors.platinum
                        : themeV65.colors.gold,
                  }}
                />
                <span
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    color:
                      sideAMood > 0.5
                        ? themeV65.colors.platinum
                        : themeV65.colors.goldLight,
                  }}
                >
                  {sideAMood > 0.5 ? "SURFACE · 温和示弱" : "REALITY · 掌控底价"}
                </span>
              </div>

              {/* Tiny voice-reactive indicator inside bottom-right of speaker frame */}
              <div
                style={{
                  position: "absolute",
                  right: 22,
                  bottom: 22,
                  display: "flex",
                  alignItems: "flex-end",
                  gap: 3,
                  height: 18,
                }}
              >
                {[0.55, 1.0, 0.72, 0.9, 0.48].map((w, i) => {
                  const h = Math.max(
                    3,
                    (voiceLevel * w * 16 + Math.abs(Math.sin(frame * 0.45 + i * 1.4)) * 4 * voiceLevel)
                  );
                  return (
                    <div
                      key={i}
                      style={{
                        width: 3,
                        height: Math.min(18, h),
                        borderRadius: 2,
                        backgroundColor:
                          sideAMood > 0.5
                            ? themeV65.colors.platinum
                            : themeV65.colors.gold,
                        opacity: 0.78,
                      }}
                    />
                  );
                })}
              </div>
            </>
          )}

          {/* Top-Left PIP live voice micro-equalizer & minimal label */}
          {isPip && (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                padding: "28px 14px 12px",
                background:
                  "linear-gradient(180deg, transparent, rgba(5,6,9,0.84))",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontFamily: themeV65.fonts.sans,
              }}
            >
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: themeV65.colors.goldLight,
                }}
              >
                LIVE
              </span>
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  gap: 3,
                  height: 14,
                }}
              >
                {[0.6, 1.0, 0.75, 0.9].map((w, i) => (
                  <div
                    key={i}
                    style={{
                      width: 3,
                      height: Math.max(3, Math.min(14, voiceLevel * w * 14)),
                      borderRadius: 2,
                      backgroundColor: themeV65.colors.gold,
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </AbsoluteFill>
    </Sequence>
  );
};
