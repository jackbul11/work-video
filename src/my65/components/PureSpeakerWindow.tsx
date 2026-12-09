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
import { MIN_SPEAKER_H, MIN_SPEAKER_W, themeMy65 } from "../themeMy65";

export type My65CameraMode =
  | "full"
  | "fullClose"
  | "splitSoft"
  | "splitGold"
  | "splitDanger"
  | "portraitLeft"
  | "portraitRight"
  | "portraitDanger"
  | "collageLeft";

export interface My65CameraCue {
  fromFrame: number;
  mode: My65CameraMode;
  tag?: string;
  hardCut?: boolean;
  scaleFrom?: number;
  scaleTo?: number;
}

interface BoxGeom {
  left: number;
  top: number;
  width: number;
  height: number;
  radius: number;
  matAlpha: number;
  innerScale: number;
  objPosX: number;
  objPosY: number;
  originX: number;
  originY: number;
}

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const lerpBox = (a: BoxGeom, b: BoxGeom, p: number): BoxGeom => ({
  left: lerp(a.left, b.left, p),
  top: lerp(a.top, b.top, p),
  // Hard invariant: NEVER dip below 480 x 640 even on a single spring overshoot frame!
  width: Math.max(MIN_SPEAKER_W, lerp(a.width, b.width, p)),
  height: Math.max(MIN_SPEAKER_H, lerp(a.height, b.height, p)),
  radius: Math.max(0, lerp(a.radius, b.radius, p)),
  matAlpha: Math.max(0, Math.min(1, lerp(a.matAlpha, b.matAlpha, p))),
  innerScale: lerp(a.innerScale, b.innerScale, p),
  objPosX: lerp(a.objPosX, b.objPosX, p),
  objPosY: lerp(a.objPosY, b.objPosY, p),
  originX: lerp(a.originX, b.originX, p),
  originY: lerp(a.originY, b.originY, p),
});

const getGeom = (mode: My65CameraMode, scale: number): BoxGeom => {
  const g = themeMy65.grid;
  switch (mode) {
    case "portraitLeft":
    case "portraitDanger":
    case "collageLeft":
      return {
        left: g.left,
        top: g.portraitTop,
        width: g.portraitW, // 492 >= 480
        height: g.portraitH, // 656 >= 640
        radius: 22,
        matAlpha: 1,
        // Frames full face + hair + dark fur collar, cleanly cropping desk notebook/pen below y=1490
        innerScale: scale || 1.07,
        objPosX: 46,
        objPosY: 26,
        originX: 45,
        originY: 36,
      };
    case "portraitRight":
      return {
        left: g.portraitRightLeft, // 440 -> right edge 932 (148px safe!)
        top: g.portraitTop,
        width: g.portraitW, // 492 >= 480
        height: g.portraitH, // 656 >= 640
        radius: 22,
        matAlpha: 1,
        innerScale: scale || 1.07,
        objPosX: 46,
        objPosY: 26,
        originX: 45,
        originY: 36,
      };
    case "splitSoft":
    case "splitGold":
    case "splitDanger":
      return {
        left: g.left,
        top: g.splitSpeakerTop,
        width: g.splitSpeakerW, // 880 >= 480
        height: g.splitSpeakerH, // 680 >= 640
        radius: 24,
        matAlpha: 1,
        // Relaxed portrait headroom + fur collar shoulder line (no claustrophobic big-head crop!)
        innerScale: scale || 1.01,
        objPosX: 50,
        objPosY: 30,
        originX: 45,
        originY: 38,
      };
    case "fullClose":
      return {
        left: 0,
        top: 0,
        width: 1080,
        height: 1920,
        radius: 0,
        matAlpha: 0,
        innerScale: scale || 1.07,
        objPosX: 47,
        objPosY: 32,
        originX: 45,
        originY: 38,
      };
    case "full":
    default:
      return {
        left: 0,
        top: 0,
        width: 1080,
        height: 1920,
        radius: 0,
        matAlpha: 0,
        innerScale: scale || 1.01,
        objPosX: 49,
        objPosY: 32,
        originX: 45,
        originY: 38,
      };
  }
};

const defaultScaleRange = (mode: My65CameraMode): [number, number] => {
  switch (mode) {
    case "portraitLeft":
    case "portraitRight":
    case "portraitDanger":
    case "collageLeft":
      return [1.06, 1.11];
    case "fullClose":
      return [1.06, 1.12];
    case "full":
      return [1.01, 1.05];
    default:
      return [1.0, 1.05];
  }
};

/**
 * PureSpeakerWindow — ZERO color modification / ZERO filter / ZERO dark scrim overlay!
 *
 * Placed at zIndex: 10 with isolation: "isolate", STRICTLY ABOVE background film polish (zIndex: 5).
 * Gallery matting (4px obsidian inner seam + 1.5px metallic border + outward-only drop shadow)
 * integrates bright fair-skinned original footage harmoniously into the dark-gold editorial layout
 * without touching a single pixel of my65.mp4.
 *
 * Uses box-sizing: content-box so inner displayed video dimensions are ALWAYS >= 480 x 640.
 */
export const PureSpeakerWindow: React.FC<{
  videoFile: string;
  startFrame: number;
  durationFrames: number;
  cues: My65CameraCue[];
  voiceEnv: number[];
  fadeOutTailFrames?: number;
  fadeInHeadFrames?: number;
  /** Optional audio mute (default volume = 1) */
  volume?: number;
}> = ({
  videoFile,
  startFrame,
  durationFrames,
  cues,
  voiceEnv,
  fadeOutTailFrames = 0,
  fadeInHeadFrames = 0,
  volume = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < startFrame || frame >= startFrame + durationFrames) return null;

  const voiceLevel = voiceEnv[Math.min(Math.max(frame, 0), voiceEnv.length - 1)] ?? 0;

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
      easing: themeMy65.ease.inOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const [dFrom, dTo] = defaultScaleRange(cur.mode);
  const curScale = lerp(cur.scaleFrom ?? dFrom, cur.scaleTo ?? dTo, segProg);
  const [, pTo] = defaultScaleRange(prev.mode);
  const prevScale = prev.scaleTo ?? pTo;

  const targetBox = getGeom(cur.mode, curScale);
  const prevBox = getGeom(prev.mode, prevScale);

  const isHorizontalSwap =
    (prev.mode === "portraitLeft" || prev.mode === "portraitDanger") &&
    cur.mode === "portraitRight";

  const p =
    idx === 0 || cur.hardCut
      ? 1
      : spring({
          frame: frame - cur.fromFrame,
          fps,
          config: isHorizontalSwap ? themeMy65.spring.glide : themeMy65.spring.smooth,
        });

  const rect = lerpBox(prevBox, targetBox, p);
  const finalW = Math.max(MIN_SPEAKER_W, Math.round(rect.width));
  const finalH = Math.max(MIN_SPEAKER_H, Math.round(rect.height));

  const isFramed = rect.matAlpha > 0.05;
  const isDanger = cur.mode === "splitDanger" || cur.mode === "portraitDanger";
  const isSoft = cur.mode === "splitSoft";
  const isPortrait =
    cur.mode === "portraitLeft" ||
    cur.mode === "portraitRight" ||
    cur.mode === "portraitDanger" ||
    cur.mode === "collageLeft";

  const accentHex = isSoft
    ? themeMy65.colors.platinum
    : isDanger
      ? themeMy65.colors.crimson
      : themeMy65.colors.gold;

  const borderRgba = isSoft
    ? `rgba(232, 227, 217, ${(0.58 * rect.matAlpha).toFixed(3)})`
    : isDanger
      ? `rgba(216, 92, 84, ${(0.76 * rect.matAlpha).toFixed(3)})`
      : `rgba(229, 184, 91, ${(0.78 * rect.matAlpha).toFixed(3)})`;

  const haloRgba = isSoft
    ? `rgba(232, 227, 217, ${(0.10 + voiceLevel * 0.12).toFixed(3)})`
    : isDanger
      ? `rgba(216, 92, 84, ${(0.14 + voiceLevel * 0.16).toFixed(3)})`
      : `rgba(229, 184, 91, ${(0.14 + voiceLevel * 0.18).toFixed(3)})`;

  // Subtle organic camera micro-float (<= 1.6px, zero blur)
  const breatheX = isFramed ? Math.sin(frame / 42) * 1.4 : Math.sin(frame / 46) * 1.8;
  const breatheY = isFramed ? Math.cos(frame / 50) * 1.2 : Math.cos(frame / 54) * 1.4;

  const headAlpha =
    fadeInHeadFrames > 0
      ? interpolate(frame, [startFrame, startFrame + fadeInHeadFrames], [0, 1], {
          easing: themeMy65.ease.out,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  const tailAlpha =
    fadeOutTailFrames > 0
      ? interpolate(
          frame,
          [startFrame + durationFrames - fadeOutTailFrames, startFrame + durationFrames],
          [1, 0],
          {
            easing: themeMy65.ease.in,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        )
      : 1;

  const matPad = isFramed ? 4 * rect.matAlpha : 0;

  return (
    <Sequence from={startFrame} durationInFrames={durationFrames}>
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          zIndex: isFramed ? 12 : 8,
          isolation: "isolate",
          opacity: headAlpha * tailAlpha,
        }}
      >
        {/* Outer Gallery Mat Frame — strictly OUTSIDE the video pixels (content-box)! */}
        <div
          style={{
            position: "absolute",
            left: rect.left - matPad - (isFramed ? 1.5 : 0),
            top: rect.top - matPad - (isFramed ? 1.5 : 0),
            width: finalW,
            height: finalH,
            boxSizing: "content-box",
            padding: matPad,
            borderRadius: isFramed ? rect.radius + 4 : 0,
            backgroundColor: isFramed ? `rgba(7, 9, 14, ${(0.96 * rect.matAlpha).toFixed(3)})` : "transparent",
            border: isFramed ? `1.5px solid ${borderRgba}` : "none",
            boxShadow: isFramed
              ? `0 24px 62px rgba(0, 0, 0, 0.72), 0 0 ${Math.round(18 + voiceLevel * 24)}px ${haloRgba}`
              : "none",
          }}
        >
          {/* Pure Unaltered Inner Video Viewport: exact finalW x finalH >= 480 x 640 */}
          <div
            style={{
              position: "relative",
              width: finalW,
              height: finalH,
              borderRadius: rect.radius,
              overflow: "hidden",
            }}
          >
            <OffthreadVideo
              src={staticFile(videoFile)}
              volume={volume}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: `${rect.objPosX}% ${rect.objPosY}%`,
                transformOrigin: `${rect.originX}% ${rect.originY}%`,
                transform: `translate(${breatheX.toFixed(2)}px, ${breatheY.toFixed(2)}px) scale(${rect.innerScale.toFixed(4)})`,
                // HARD INVARIANT: ZERO color, brightness, contrast, saturation, or filter modification!
                filter: "none",
              }}
            />

            {/* Tiny self-contained corner badge ONLY when framed — NO dark gradient scrim across video! */}
            {isFramed && p > 0.55 && cur.tag && (
              <div
                style={{
                  position: "absolute",
                  left: 14,
                  bottom: 14,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  padding: isPortrait ? "5px 11px" : "6px 14px",
                  borderRadius: 999,
                  backgroundColor: "rgba(9, 11, 16, 0.88)",
                  border: `1px solid ${borderRgba}`,
                  fontFamily: themeMy65.fonts.sans,
                }}
              >
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    backgroundColor: accentHex,
                  }}
                />
                <span
                  style={{
                    fontSize: isPortrait ? 13 : 15,
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    color: isSoft
                      ? themeMy65.colors.platinum
                      : isDanger
                        ? themeMy65.colors.crimsonLight
                        : themeMy65.colors.goldLight,
                  }}
                >
                  {cur.tag}
                </span>
              </div>
            )}

            {/* Tiny self-contained live vocal EQ pill at bottom-right (no gradient wash!) */}
            {isFramed && p > 0.55 && (
              <div
                style={{
                  position: "absolute",
                  right: 14,
                  bottom: 14,
                  display: "inline-flex",
                  alignItems: "flex-end",
                  gap: 3,
                  height: 24,
                  padding: "4px 9px",
                  borderRadius: 999,
                  backgroundColor: "rgba(9, 11, 16, 0.84)",
                  border: `1px solid rgba(255,255,255,0.12)`,
                }}
              >
                {[0.52, 1.0, 0.74, 0.92, 0.46].map((w, i) => {
                  const h = Math.max(
                    3,
                    voiceLevel * w * 13 +
                      Math.abs(Math.sin(frame * 0.45 + i * 1.4)) * 3 * voiceLevel
                  );
                  return (
                    <div
                      key={i}
                      style={{
                        width: 2.5,
                        height: Math.min(15, h),
                        borderRadius: 2,
                        backgroundColor: accentHex,
                      }}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </AbsoluteFill>
    </Sequence>
  );
};
