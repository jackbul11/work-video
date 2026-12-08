import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { V65_CAPTIONS } from "../data/v65Data";
import { themeV65 } from "../themeV65";

/**
 * Frameless High-Fashion Word-Synced Cinema Captions.
 * - Replaces V3's clunky black rounded pill box with clean editorial serif/sans lockups.
 * - Highlighted key phrase gets Champagne Gold + animated laser underline 3 frames after landing.
 * - Strictly ZERO redundancy: automatically absent whenever M01 Clapper / M02 / M03-A / M03-B are shown.
 */
export const CinemaCaptionsV65: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = V65_CAPTIONS.find(
    (line) => frame >= line.startFrame && frame < line.endFrame
  );
  if (!active) return null;

  const exitO = interpolate(
    frame,
    [Math.max(active.startFrame, active.endFrame - 6), active.endFrame],
    [1, 0],
    {
      easing: themeV65.ease.in,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const exitY = interpolate(
    frame,
    [Math.max(active.startFrame, active.endFrame - 6), active.endFrame],
    [0, -14],
    {
      easing: themeV65.ease.in,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const eyebrowP = spring({
    frame: frame - active.startFrame,
    fps,
    config: themeV65.spring.smooth,
  });

  return (
    <div
      style={{
        position: "absolute",
        left: themeV65.grid.left,
        width: themeV65.grid.width,
        bottom: active.bottomPx,
        opacity: exitO,
        transform: `translateY(${exitY}px)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 10,
        pointerEvents: "none",
        zIndex: 15,
        fontFamily: themeV65.fonts.sans,
      }}
    >
      {active.eyebrow && (
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            opacity: eyebrowP * 0.9,
            transform: `translateY(${interpolate(eyebrowP, [0, 1], [12, 0])}px)`,
          }}
        >
          <div
            style={{
              width: 24,
              height: 2,
              backgroundColor: themeV65.colors.gold,
            }}
          />
          <span
            style={{
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.22em",
              color: themeV65.colors.goldLight,
              textShadow: "0 2px 10px rgba(0,0,0,0.92)",
            }}
          >
            {active.eyebrow}
          </span>
        </div>
      )}

      {/* Pixel-gap flex row (never em!) */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "baseline",
          columnGap: 6,
          rowGap: 8,
        }}
      >
        {active.words.map((w, idx) => {
          const wp = spring({
            frame: frame - w.startFrame,
            fps,
            config: w.highlight ? themeV65.spring.stamp : themeV65.spring.snappy,
          });
          if (frame < w.startFrame) return null;

          const lineW = w.highlight
            ? interpolate(frame, [w.startFrame + 3, w.startFrame + 13], [0, 100], {
                easing: themeV65.ease.out,
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            : 0;

          return (
            <span
              key={idx}
              style={{
                position: "relative",
                display: "inline-block",
                fontFamily: w.highlight ? themeV65.fonts.serif : themeV65.fonts.sans,
                fontSize: w.highlight ? 74 : 58,
                fontWeight: w.highlight ? 900 : 800,
                lineHeight: 1.12,
                letterSpacing: "0.03em",
                color: w.highlight ? themeV65.colors.gold : themeV65.colors.text,
                opacity: wp,
                transform: `translateY(${interpolate(wp, [0, 1], [22, 0])}px) scale(${interpolate(
                  wp,
                  [0, 1],
                  [w.highlight ? 1.14 : 0.94, 1]
                )})`,
                textShadow: w.highlight
                  ? `0 0 36px ${themeV65.colors.goldGlow}, 0 6px 22px rgba(0,0,0,0.95)`
                  : "0 4px 20px rgba(0,0,0,0.94), 0 1px 4px rgba(0,0,0,0.95)",
                paddingBottom: w.highlight ? 8 : 0,
              }}
            >
              {w.text}
              {w.highlight && (
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    bottom: 0,
                    height: 3.5,
                    borderRadius: 2,
                    width: `${lineW}%`,
                    background: `linear-gradient(90deg, ${themeV65.colors.goldLight}, ${themeV65.colors.gold})`,
                    boxShadow: `0 0 14px ${themeV65.colors.goldGlow}`,
                  }}
                />
              )}
            </span>
          );
        })}
      </div>
    </div>
  );
};
