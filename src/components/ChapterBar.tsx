import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CHAPTERS } from "../data/sample30s";
import { theme } from "../theme";

export const ChapterBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const enter = spring({
    frame: frame - 4,
    fps,
    config: theme.spring.smooth,
  });

  // Active chapter index (-1 during opening hook before 17.35s)
  let activeIdx = -1;
  for (let i = 0; i < CHAPTERS.length; i++) {
    if (currentSec >= CHAPTERS[i].startSec) {
      activeIdx = i;
    }
  }

  return (
    <div
      style={{
        position: "absolute",
        top: 86,
        left: 56,
        right: 56,
        display: "flex",
        justifyContent: "center",
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [-18, 0])}px)`,
        fontFamily: theme.fonts.sans,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 14px",
          borderRadius: 999,
          background: "rgba(13, 15, 20, 0.76)",
          backdropFilter: "blur(16px)",
          border: `1px solid ${theme.colors.borderSubtle}`,
          boxShadow: "0 14px 36px rgba(0,0,0,0.34)",
        }}
      >
        {CHAPTERS.map((ch, idx) => {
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
                padding: "8px 18px",
                borderRadius: 999,
                background: isActive
                  ? `rgba(229, 184, 91, ${0.18 * activeP})`
                  : "transparent",
                border: isActive
                  ? `1px solid rgba(229, 184, 91, ${0.65 * activeP})`
                  : "1px solid transparent",
                transform: `scale(${isActive ? interpolate(activeP, [0, 1], [0.94, 1]) : 1})`,
              }}
            >
              <span
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  color: isActive ? theme.colors.hero : theme.colors.textDim,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {ch.num}
              </span>
              <span
                style={{
                  fontSize: 22,
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? theme.colors.text : theme.colors.textMuted,
                  letterSpacing: "0.02em",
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
