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
import { theme } from "../theme";

interface FrameRect {
  left: number;
  top: number;
  width: number;
  height: number;
  radius: number;
  borderAlpha: number;
  innerScale: number;
  innerShiftX: number;
  objPosY: number; // % for objectPosition vertical framing
}

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

const lerpRect = (a: FrameRect, b: FrameRect, p: number): FrameRect => ({
  left: lerp(a.left, b.left, p),
  top: lerp(a.top, b.top, p),
  width: lerp(a.width, b.width, p),
  height: lerp(a.height, b.height, p),
  radius: lerp(a.radius, b.radius, p),
  borderAlpha: lerp(a.borderAlpha, b.borderAlpha, p),
  innerScale: lerp(a.innerScale, b.innerScale, p),
  innerShiftX: lerp(a.innerShiftX, b.innerShiftX, p),
  objPosY: lerp(a.objPosY, b.objPosY, p),
});

/**
 * Dynamic Speaker Frame Choreography (VO-relative frame inside <Sequence from={150}>)
 * Strictly avoids right-side platform danger zone:
 *  - M01 (0.0–5.6s):  Fullscreen centered near push-in (1.15 -> 1.18)
 *  - M02 (5.6–10.8s): Smooth spring morph -> Upper Split-Screen Studio Window
 *  - M03 (10.8–14.4s): Editorial jump-cut -> Slightly Left-Shifted Close-Up (1.24x, -44px X)
 *  - M04 (14.4–17.4s): Editorial jump-cut -> Centered Standard Medium (1.00 -> 1.03)
 *  - M05 (17.4–25.4s): Smooth spring morph -> Top-Left Rounded PIP Window over live night B-roll
 *  - M06 (25.4–33.2s): Smooth spring morph -> Upper Split-Screen Studio Window
 */
export const DynamicSpeakerFrame: React.FC<{ voDurationFrames: number }> = ({
  voDurationFrames,
}) => {
  const frame = useCurrentFrame(); // VO-relative frame (0 = start of M01)
  const { fps } = useVideoConfig();
  const voSec = frame / fps;

  const FULL_M01: FrameRect = {
    left: 0,
    top: 0,
    width: 1080,
    height: 1920,
    radius: 0,
    borderAlpha: 0,
    innerScale: interpolate(voSec, [0, 5.6], [1.14, 1.18], {
      easing: theme.ease.inOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    innerShiftX: 0,
    objPosY: 30,
  };

  const SPLIT_M02: FrameRect = {
    left: 48,
    top: 158,
    width: 984,
    height: 710,
    radius: 28,
    borderAlpha: 0.45,
    innerScale: 1.0,
    innerShiftX: 0,
    objPosY: 24,
  };

  const LEFT_CLOSE_M03: FrameRect = {
    left: 0,
    top: 0,
    width: 1080,
    height: 1920,
    radius: 0,
    borderAlpha: 0,
    innerScale: interpolate(voSec, [10.8, 14.4], [1.22, 1.26], {
      easing: theme.ease.out,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    innerShiftX: -48, // Shifted LEFT away from right-side platform UI
    objPosY: 26,
  };

  const STD_M04: FrameRect = {
    left: 0,
    top: 0,
    width: 1080,
    height: 1920,
    radius: 0,
    borderAlpha: 0,
    innerScale: interpolate(voSec, [14.4, 17.4], [1.0, 1.03], {
      easing: theme.ease.out,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    innerShiftX: 0,
    objPosY: 30,
  };

  const TOPLEFT_PIP_M05: FrameRect = {
    left: 48,
    top: 164,
    width: 316,
    height: 416,
    radius: 28,
    borderAlpha: 0.9,
    innerScale: 1.18,
    innerShiftX: 0,
    objPosY: 14,
  };

  const SPLIT_M06: FrameRect = {
    left: 48,
    top: 158,
    width: 984,
    height: 675,
    radius: 28,
    borderAlpha: 0.5,
    innerScale: 1.0,
    innerShiftX: 0,
    objPosY: 24,
  };

  // Determine active rect with smooth spring morphs (or crisp jump-cuts at M03/M04)
  let rect: FrameRect = FULL_M01;
  let studioBgOpacity = 0;
  let bridgeBrollOpacity = 0;

  if (voSec < 5.6) {
    rect = FULL_M01;
  } else if (voSec < 10.8) {
    const p = spring({
      frame: frame - Math.round(5.6 * fps),
      fps,
      config: theme.spring.smooth,
    });
    rect = lerpRect(FULL_M01, SPLIT_M02, p);
    studioBgOpacity = p;
  } else if (voSec < 14.4) {
    // Crisp editorial jump-cut into left-shifted close-up
    rect = LEFT_CLOSE_M03;
    studioBgOpacity = 0;
  } else if (voSec < 17.4) {
    // Clean jump-cut back to centered standard medium
    rect = STD_M04;
    studioBgOpacity = 0;
  } else if (voSec < 25.4) {
    const p = spring({
      frame: frame - Math.round(17.4 * fps),
      fps,
      config: theme.spring.smooth,
    });
    rect = lerpRect(STD_M04, TOPLEFT_PIP_M05, p);
    studioBgOpacity = p;
    bridgeBrollOpacity = p;
  } else {
    const p = spring({
      frame: frame - Math.round(25.4 * fps),
      fps,
      config: theme.spring.smooth,
    });
    rect = lerpRect(TOPLEFT_PIP_M05, SPLIT_M06, p);
    studioBgOpacity = 1;
    bridgeBrollOpacity = 1 - p;
  }

  // Subtle ambient background drift for studio backdrop
  const d1 = Math.sin(frame / 48) * 40;
  const d2 = Math.cos(frame / 62) * 35;

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      {/* Studio Ambient Dark Luxury Backdrop (visible during Split-Screen & PIP shots) */}
      {studioBgOpacity > 0.01 && (
        <AbsoluteFill style={{ opacity: studioBgOpacity, overflow: "hidden" }}>
          {/* Ambient Luxury Gold Mesh */}
          <div
            style={{
              position: "absolute",
              width: 1100,
              height: 1100,
              borderRadius: "50%",
              top: -360,
              left: -260 + d1,
              filter: "blur(65px)",
              background: `radial-gradient(circle, rgba(229,184,91,0.18), transparent 64%)`,
            }}
          />
          <div
            style={{
              position: "absolute",
              width: 900,
              height: 900,
              borderRadius: "50%",
              bottom: -300,
              left: 80 - d2,
              filter: "blur(70px)",
              background: `radial-gradient(circle, rgba(181,133,46,0.14), transparent 65%)`,
            }}
          />
          {/* Subtle architectural grid lines */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
            }}
          />
        </AbsoluteFill>
      )}

      {/* Live Nocturnal Skyline B-Roll Backdrop during M05 PIP (from 素材/夜景大桥素材.mp4) */}
      {bridgeBrollOpacity > 0.01 && (
        <AbsoluteFill style={{ opacity: bridgeBrollOpacity, overflow: "hidden" }}>
          <OffthreadVideo
            src={staticFile("broll/bg_bridge.mp4")}
            muted
            startFrom={0}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${interpolate(voSec, [17.4, 25.4], [1.03, 1.11], {
                easing: theme.ease.inOut,
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })})`,
              filter: "brightness(0.30) contrast(1.08) saturate(0.82) blur(2px)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(10,12,17,0.45) 0%, rgba(10,12,17,0.58) 55%, rgba(10,12,17,0.82) 100%)",
            }}
          />
        </AbsoluteFill>
      )}

      {/* Morphing Speaker Video Window (NEVER placed in right-middle/bottom danger zone) */}
      <div
        style={{
          position: "absolute",
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
          borderRadius: rect.radius,
          overflow: "hidden",
          border:
            rect.borderAlpha > 0.02
              ? `2px solid rgba(229, 184, 91, ${rect.borderAlpha})`
              : "none",
          boxShadow:
            rect.borderAlpha > 0.02
              ? `0 24px 60px rgba(0, 0, 0, 0.62), 0 0 32px rgba(229, 184, 91, ${0.18 * rect.borderAlpha})`
              : "none",
          zIndex: 4,
        }}
      >
        <OffthreadVideo
          src={staticFile("clip35.mp4")}
          volume={(f) =>
            interpolate(
              f,
              [voDurationFrames - 12, voDurationFrames],
              [1, 0],
              {
                easing: theme.ease.in,
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }
            )
          }
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: `50% ${rect.objPosY}%`,
            transformOrigin: "50% 26%",
            transform: `translateX(${rect.innerShiftX}px) scale(${rect.innerScale})`,
            filter: "contrast(1.04) saturate(1.03)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
