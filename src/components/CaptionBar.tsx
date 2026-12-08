import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SAMPLE_CAPTIONS } from "../data/sample30s";
import { theme } from "../theme";

export const CaptionBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const active = SAMPLE_CAPTIONS.find((c) => t >= c.startSec && t < c.endSec);
  if (!active) return null;

  const localFrame = frame - Math.round(active.startSec * fps);
  const totalFrames = Math.max(
    1,
    Math.round((active.endSec - active.startSec) * fps)
  );

  const enter = spring({
    frame: localFrame,
    fps,
    config: theme.spring.snappy,
  });

  const exitO = interpolate(
    localFrame,
    [Math.max(0, totalFrames - 5), totalFrames],
    [1, 0],
    {
      easing: theme.ease.in,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const renderStyledText = () => {
    if (!active.highlight || !active.text.includes(active.highlight)) {
      return <span>{active.text}</span>;
    }
    const parts = active.text.split(active.highlight);
    return (
      <>
        <span>{parts[0]}</span>
        <span
          style={{
            color: theme.colors.hero,
            fontWeight: 800,
            textShadow: `0 0 24px ${theme.colors.heroGlow}, 0 3px 10px rgba(0,0,0,0.85)`,
          }}
        >
          {active.highlight}
        </span>
        <span>{parts.slice(1).join(active.highlight)}</span>
      </>
    );
  };

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        right: 64,
        bottom: 350,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        fontFamily: theme.fonts.sans,
      }}
    >
      <div
        style={{
          opacity: enter * exitO,
          transform: `translateY(${interpolate(enter, [0, 1], [14, 0])}px) scale(${interpolate(enter, [0, 1], [0.96, 1])})`,
          padding: "16px 32px",
          borderRadius: 18,
          background: "rgba(10, 12, 17, 0.72)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255, 255, 255, 0.10)",
          boxShadow: "0 14px 36px rgba(0, 0, 0, 0.45)",
          textAlign: "center",
          maxWidth: 920,
        }}
      >
        <div
          style={{
            fontSize: 44,
            fontWeight: 700,
            lineHeight: 1.32,
            letterSpacing: "0.03em",
            color: theme.colors.text,
            textShadow: "0 3px 12px rgba(0,0,0,0.8)",
          }}
        >
          {renderStyledText()}
        </div>
      </div>
    </div>
  );
};
