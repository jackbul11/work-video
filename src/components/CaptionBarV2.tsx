import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { V2_CAPTIONS } from "../data/sample30sV2";
import { theme } from "../theme";

/**
 * Right-Zone-Safe Highlighted Captions (left: 48, right: 148, bottom: 300)
 * Renders inside VO-relative <Sequence>.
 */
export const CaptionBarV2: React.FC = () => {
  const frame = useCurrentFrame(); // VO-relative
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const active = V2_CAPTIONS.find((c) => t >= c.startSec && t < c.endSec);
  if (!active) return null;

  const localFrame = frame - Math.round(active.startSec * fps);
  const totalFrames = Math.max(1, Math.round((active.endSec - active.startSec) * fps));

  const enter = spring({ frame: localFrame, fps, config: theme.spring.snappy });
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
            textShadow: `0 0 22px ${theme.colors.heroGlow}, 0 3px 10px rgba(0,0,0,0.85)`,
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
        left: 48,
        right: 148,
        bottom: 340,
        display: "flex",
        justifyContent: "flex-start",
        pointerEvents: "none",
        fontFamily: theme.fonts.sans,
        zIndex: 10,
      }}
    >
      <div
        style={{
          opacity: enter * exitO,
          transform: `translateY(${interpolate(enter, [0, 1], [12, 0])}px) scale(${interpolate(enter, [0, 1], [0.97, 1])})`,
          padding: "14px 28px",
          borderRadius: 16,
          background: "rgba(10, 12, 17, 0.78)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          boxShadow: "0 14px 36px rgba(0, 0, 0, 0.50)",
          maxWidth: 884,
        }}
      >
        <div
          style={{
            fontSize: 42,
            fontWeight: 700,
            lineHeight: 1.3,
            letterSpacing: "0.02em",
            color: theme.colors.text,
            textShadow: "0 3px 10px rgba(0,0,0,0.8)",
          }}
        >
          {renderStyledText()}
        </div>
      </div>
    </div>
  );
};
