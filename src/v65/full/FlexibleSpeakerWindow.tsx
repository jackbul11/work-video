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
import { themeV65 } from "../themeV65";

export type CameraMode = "full" | "fullClose" | "pip" | "splitSoft" | "splitGold" | "splitDanger";

export interface CameraCue {
  fromFrame: number;
  mode: CameraMode;
  tag?: string;
  hardCut?: boolean;
  scaleFrom?: number;
  scaleTo?: number;
}

interface RectBox {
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
const lerpBox = (a: RectBox, b: RectBox, p: number): RectBox => ({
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

const getModeBox = (mode: CameraMode, scale: number): RectBox => {
  switch (mode) {
    case "pip":
      return {
        left: themeV65.grid.pipLeft,
        top: themeV65.grid.pipTop,
        width: themeV65.grid.pipWidth,
        height: themeV65.grid.pipHeight,
        radius: 24,
        borderAlpha: 0.86,
        innerScale: scale || 1.42,
        objPosX: 43,
        objPosY: 33,
        originX: 43,
        originY: 38,
      };
    case "splitSoft":
    case "splitGold":
    case "splitDanger":
      return {
        left: themeV65.grid.left,
        top: themeV65.grid.splitSpeakerTop,
        width: themeV65.grid.width,
        height: themeV65.grid.splitSpeakerHeight,
        radius: 26,
        borderAlpha: mode === "splitSoft" ? 0.56 : 0.78,
        innerScale: scale || 1.05,
        objPosX: 50,
        objPosY: 28,
        originX: 44,
        originY: 40,
      };
    case "fullClose":
      return {
        left: 0,
        top: 0,
        width: 1080,
        height: 1920,
        radius: 0,
        borderAlpha: 0,
        innerScale: scale || 1.15,
        objPosX: 47,
        objPosY: 31,
        originX: 43,
        originY: 36,
      };
    case "full":
    default:
      return {
        left: 0,
        top: 0,
        width: 1080,
        height: 1920,
        radius: 0,
        borderAlpha: 0,
        innerScale: scale || 1.06,
        objPosX: 48,
        objPosY: 32,
        originX: 43,
        originY: 36,
      };
  }
};

/**
 * Declarative persistent single-mount speaker window for full-video chapters.
 * Zero unmount / zero lip-sync glitch; supports spring morphs & crisp hard cuts.
 */
export const FlexibleSpeakerWindow: React.FC<{
  videoFile: string;
  startFrame: number;
  durationFrames: number;
  cues: CameraCue[];
  voiceEnv: number[];
  fadeOutTailFrames?: number;
}> = ({
  videoFile,
  startFrame,
  durationFrames,
  cues,
  voiceEnv,
  fadeOutTailFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const voiceLevel = voiceEnv[Math.min(Math.max(frame, 0), voiceEnv.length - 1)] ?? 0;

  // Locate active & previous camera cue
  let idx = 0;
  for (let i = 0; i < cues.length; i++) {
    if (frame >= cues[i].fromFrame) idx = i;
  }
  const cur = cues[idx];
  const prev = idx > 0 ? cues[idx - 1] : cur;
  const nextFrame = idx + 1 < cues.length ? cues[idx + 1].fromFrame : startFrame + durationFrames;

  const segProg = interpolate(
    frame,
    [cur.fromFrame, Math.max(cur.fromFrame + 1, nextFrame)],
    [0, 1],
    {
      easing: themeV65.ease.inOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const curScale = lerp(
    cur.scaleFrom ?? (cur.mode === "pip" ? 1.42 : cur.mode === "fullClose" ? 1.14 : 1.04),
    cur.scaleTo ?? (cur.mode === "pip" ? 1.44 : cur.mode === "fullClose" ? 1.20 : 1.09),
    segProg
  );
  const prevScale =
    prev.scaleTo ?? (prev.mode === "pip" ? 1.44 : prev.mode === "fullClose" ? 1.20 : 1.09);

  const targetBox = getModeBox(cur.mode, curScale);
  const prevBox = getModeBox(prev.mode, prevScale);

  const p =
    idx === 0 || cur.hardCut
      ? 1
      : spring({
          frame: frame - cur.fromFrame,
          fps,
          config: themeV65.spring.smooth,
        });
  const rect = lerpBox(prevBox, targetBox, p);

  const isFull = cur.mode === "full" || cur.mode === "fullClose";
  const isPip = cur.mode === "pip" && p > 0.45;
  const isSplit =
    (cur.mode === "splitSoft" || cur.mode === "splitGold" || cur.mode === "splitDanger") &&
    p > 0.5;

  const borderCol =
    cur.mode === "splitSoft"
      ? `rgba(232, 227, 217, ${rect.borderAlpha})`
      : cur.mode === "splitDanger"
        ? `rgba(214, 90, 82, ${rect.borderAlpha})`
        : `rgba(229, 184, 91, ${rect.borderAlpha})`;

  const accentSolid =
    cur.mode === "splitSoft"
      ? themeV65.colors.platinum
      : cur.mode === "splitDanger"
        ? themeV65.colors.probeRed
        : themeV65.colors.gold;

  const speakerFilter =
    cur.mode === "splitSoft"
      ? "contrast(1.03) saturate(0.82) brightness(1.01)"
      : cur.mode === "splitDanger"
        ? "contrast(1.16) saturate(0.76) brightness(0.92)"
        : "contrast(1.10) saturate(0.86) brightness(0.96) sepia(0.08)";

  const breatheX = Math.sin(frame / 36) * 2.2;
  const breatheY = Math.cos(frame / 44) * 1.8;

  const endOpacity =
    fadeOutTailFrames > 0
      ? interpolate(
          frame,
          [startFrame + durationFrames - fadeOutTailFrames, startFrame + durationFrames],
          [1, 0],
          {
            easing: themeV65.ease.in,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        )
      : 1;

  if (frame < startFrame || frame >= startFrame + durationFrames) return null;

  return (
    <Sequence from={startFrame} durationInFrames={durationFrames}>
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          zIndex: isSplit || isPip ? 10 : 6,
          opacity: endOpacity,
        }}
      >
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
            boxShadow: isPip
              ? `0 20px 50px rgba(0,0,0,0.78), 0 0 ${16 + voiceLevel * 20}px rgba(229,184,91,${0.18 + voiceLevel * 0.22})`
              : rect.borderAlpha > 0.02
                ? "0 24px 60px rgba(0,0,0,0.62)"
                : "none",
          }}
        >
          <OffthreadVideo
            src={staticFile(videoFile)}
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

          {/* Tame bright right-side office window & orchid glare */}
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(90deg, rgba(9,11,16,0.10) 0%, transparent 32%, transparent 62%, rgba(9,11,16,0.44) 100%)",
            }}
          />

          {/* Fullscreen bottom legibility scrim */}
          {isFull && (
            <AbsoluteFill
              style={{
                background:
                  "linear-gradient(180deg, rgba(6,8,12,0.52) 0%, rgba(6,8,12,0) 20%, rgba(6,8,12,0) 50%, rgba(6,8,12,0.72) 78%, rgba(5,6,9,0.92) 100%)",
              }}
            />
          )}

          {/* Split-Screen editorial camera badge + voice EQ */}
          {isSplit && (
            <>
              <AbsoluteFill
                style={{
                  background:
                    "linear-gradient(180deg, rgba(9,11,16,0.26) 0%, transparent 22%, transparent 74%, rgba(9,11,16,0.70) 100%)",
                }}
              />
              {cur.tag && (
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
                    background: "rgba(9, 11, 16, 0.86)",
                    border: `1px solid ${borderCol}`,
                    fontFamily: themeV65.fonts.sans,
                  }}
                >
                  <div
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      backgroundColor: accentSolid,
                    }}
                  />
                  <span
                    style={{
                      fontSize: 16,
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      color:
                        cur.mode === "splitSoft"
                          ? themeV65.colors.platinum
                          : cur.mode === "splitDanger"
                            ? themeV65.colors.probeRed
                            : themeV65.colors.goldLight,
                    }}
                  >
                    {cur.tag}
                  </span>
                </div>
              )}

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
                    voiceLevel * w * 16 +
                      Math.abs(Math.sin(frame * 0.45 + i * 1.4)) * 4 * voiceLevel
                  );
                  return (
                    <div
                      key={i}
                      style={{
                        width: 3,
                        height: Math.min(18, h),
                        borderRadius: 2,
                        backgroundColor: accentSolid,
                        opacity: 0.78,
                      }}
                    />
                  );
                })}
              </div>
            </>
          )}

          {/* PIP live bar */}
          {isPip && (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                padding: "26px 14px 12px",
                background: "linear-gradient(180deg, transparent, rgba(5,6,9,0.88))",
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
              <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 14 }}>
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
