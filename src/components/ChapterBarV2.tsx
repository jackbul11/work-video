import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { V2_CHAPTERS } from "../data/sample30sV2";
import { theme } from "../theme";

/**
 * Top 4-chapter pill bar (renders inside VO-relative <Sequence> after 5s Montage)
 */
export const ChapterBarV2: React.FC = () => {
  const frame = useCurrentFrame(); // VO-relative
  const { fps } = useVideoConfig();
  const voSec = frame / fps;

  const enter = spring({ frame: frame - 4, fps, config: theme.spring.smooth });

  let activeIdx = -1;
  for (let i = 0; i < V2_CHAPTERS.length; i++) {
    if (voSec >= V2_CHAPTERS[i].startSec) activeIdx = i;
  }

  return (
    <div
      style={{
        position: "absolute",
        top: 76,
        left: 48,
        right: 48,
        display: "flex",
        justifyContent: "center",
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [-18, 0])}px)`,
        fontFamily: theme.fonts.sans,
        zIndex: 12,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "9px 14px",
          borderRadius: 999,
          background: "rgba(13, 15, 20, 0.78)",
          backdropFilter: "blur(16px)",
          border: `1px solid ${theme.colors.borderSubtle}`,
          boxShadow: "0 14px 36px rgba(0,0,0,0.38)",
        }}
      >
        {V2_CHAPTERS.map((ch, idx) => {
          const isActive = idx === activeIdx;
          const activeP = isActive
            ? spring({
                frame: frame - Math.round(ch.startSec * fps),
                fps,
                config: theme.spring.snappy,
              })
            : 0;

          return (
            <div
              key={ch.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "7px 17px",
                borderRadius: 999,
                background: isActive ? `rgba(229, 184, 91, ${0.18 * activeP})` : "transparent",
                border: isActive
                  ? `1px solid rgba(229, 184, 91, ${0.65 * activeP})`
                  : "1px solid transparent",
                transform: `scale(${isActive ? interpolate(activeP, [0, 1], [0.94, 1]) : 1})`,
              }}
            >
              <span
                style={{
                  fontSize: 19,
                  fontWeight: 700,
                  color: isActive ? theme.colors.hero : theme.colors.textDim,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {ch.num}
              </span>
              <span
                style={{
                  fontSize: 21,
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? theme.colors.text : theme.colors.textMuted,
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
