import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BEATS, V65_CHAPTERS } from "../data/v65Data";
import { themeV65 } from "../themeV65";

/**
 * Refined hairline top 4-chapter outline reflecting 65.mp4's verified full structure:
 * 01 底层逻辑 · 02 配合不松口 · 03 合作不交心 · 04 死守底价
 * Includes a crisp metallic sheen sweep when M04 cliffhanger opens.
 */
export const ChapterHeaderV65: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Enters seamlessly during J-Cut reveal (f26)
  const enter = spring({
    frame: frame - 26,
    fps,
    config: themeV65.spring.smooth,
  });
  if (enter <= 0.005) return null;

  // Gold sheen sweeping across the bar on M04 opening (f386..f422)
  const sheenX = interpolate(frame, [BEATS.M04_SHEEN, BEATS.M04_SHEEN + 34], [-180, 1120], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sheenVis =
    frame >= BEATS.M04_SHEEN && frame <= BEATS.M04_SHEEN + 36 ? 1 : 0;

  // Subtle gold indicator on M04 teaser showing the 3 steps ahead
  const teaserPulse =
    frame >= BEATS.M04_START
      ? 0.5 + 0.5 * Math.sin((frame - BEATS.M04_START) / 7)
      : 0;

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
        transform: `translateY(${interpolate(enter, [0, 1], [-22, 0])}px) scale(${interpolate(enter, [0, 1], [0.96, 1])})`,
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
          background: "rgba(9, 11, 16, 0.76)",
          backdropFilter: "blur(18px)",
          border: `1px solid rgba(229, 184, 91, ${0.24 + teaserPulse * 0.2})`,
          boxShadow: "0 14px 36px rgba(0, 0, 0, 0.45)",
        }}
      >
        {/* Traveling gold sheen overlay on M04 */}
        {sheenVis > 0 && (
          <div
            style={{
              position: "absolute",
              top: -20,
              bottom: -20,
              left: sheenX,
              width: 150,
              background:
                "linear-gradient(90deg, transparent, rgba(246,221,160,0.42), transparent)",
              transform: "skewX(-22deg)",
              pointerEvents: "none",
            }}
          />
        )}

        {/* Active Hook dot */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "5px 12px",
            borderRadius: 999,
            background: "rgba(229, 184, 91, 0.16)",
            border: `1px solid ${themeV65.colors.goldBorder}`,
          }}
        >
          <div
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              backgroundColor: themeV65.colors.gold,
            }}
          />
          <span
            style={{
              fontSize: 17,
              fontWeight: 800,
              color: themeV65.colors.goldLight,
              letterSpacing: "0.06em",
            }}
          >
            序·破局
          </span>
        </div>

        {V65_CHAPTERS.map((ch, idx) => {
          // On M04, gently illuminate chapters 02-04 sequentially as the sheen sweeps past
          const sweepHit =
            frame >= BEATS.M04_SHEEN + idx * 5
              ? interpolate(
                  frame,
                  [BEATS.M04_SHEEN + idx * 5, BEATS.M04_SHEEN + idx * 5 + 10, BEATS.M04_SHEEN + idx * 5 + 24],
                  [0, 1, idx >= 1 ? 0.45 : 0.15],
                  {
                    easing: themeV65.ease.out,
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }
                )
              : 0;

          return (
            <div
              key={ch.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                padding: "5px 11px",
                borderRadius: 999,
                background:
                  sweepHit > 0.05
                    ? `rgba(229, 184, 91, ${0.14 * sweepHit})`
                    : "transparent",
              }}
            >
              <span
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color:
                    sweepHit > 0.3
                      ? themeV65.colors.gold
                      : themeV65.colors.textDim,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {ch.num}
              </span>
              <span
                style={{
                  fontSize: 18,
                  fontWeight: sweepHit > 0.3 ? 700 : 500,
                  color:
                    sweepHit > 0.3
                      ? themeV65.colors.text
                      : themeV65.colors.textSub,
                  letterSpacing: "0.01em",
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
