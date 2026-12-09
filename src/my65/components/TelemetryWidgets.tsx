import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { themeMy65 } from "../themeMy65";

/**
 * Shared L3 lower MG container (left:52, top:876, width:880, height:664 -> bottom 1540, 380px safe!).
 */
export const L3StageBox: React.FC<{
  visible: boolean;
  enterFrame: number;
  exitFrame: number;
  borderColor?: string;
  bg?: string;
  padding?: string;
  children: React.ReactNode;
}> = ({
  visible,
  enterFrame,
  exitFrame,
  borderColor = themeMy65.colors.goldBorder,
  bg = "linear-gradient(160deg, rgba(16,19,28,0.95) 0%, rgba(8,10,15,0.98) 100%)",
  padding = "24px 30px 20px",
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!visible) return null;

  const p = spring({ frame: frame - enterFrame, fps, config: themeMy65.spring.smooth });
  const ex = interpolate(frame, [exitFrame - 6, exitFrame], [1, 0], {
    easing: themeMy65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: themeMy65.grid.left,
        top: themeMy65.grid.splitStageTop,
        width: themeMy65.grid.width,
        height: themeMy65.grid.splitStageH,
        borderRadius: 26,
        overflow: "hidden",
        background: bg,
        border: `1.5px solid ${borderColor}`,
        boxShadow: "0 26px 64px rgba(0,0,0,0.68)",
        padding,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        opacity: p * ex,
        transform: `translateY(${interpolate(p, [0, 1], [32, 0])}px)`,
        fontFamily: themeMy65.fonts.sans,
        pointerEvents: "none",
        zIndex: 9,
      }}
    >
      {children}
    </div>
  );
};

/**
 * L4 / L4-R Telemetry Sidebar (364 x 656) occupying the space beside the 492 x 656 portrait!
 * Eliminates the giant empty black void seen in old 256 x 332 PIP layouts.
 */
export const TelemetrySidebarBox: React.FC<{
  side: "right" | "left";
  enterFrame: number;
  exitFrame: number;
  borderColor?: string;
  bg?: string;
  children: React.ReactNode;
}> = ({
  side,
  enterFrame,
  exitFrame,
  borderColor = themeMy65.colors.goldBorder,
  bg = "linear-gradient(168deg, rgba(18,21,30,0.95) 0%, rgba(9,11,16,0.98) 100%)",
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame || frame >= exitFrame) return null;

  const p = spring({ frame: frame - enterFrame, fps, config: themeMy65.spring.smooth });
  const ex = interpolate(frame, [exitFrame - 6, exitFrame], [1, 0], {
    easing: themeMy65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const g = themeMy65.grid;
  const left = side === "right" ? g.left + g.portraitW + g.portraitGap : g.left;
  const slideX = side === "right" ? 28 : -28;

  return (
    <div
      style={{
        position: "absolute",
        left,
        top: g.portraitTop,
        width: g.sidebarW,
        height: g.sidebarH,
        borderRadius: 24,
        overflow: "hidden",
        background: bg,
        border: `1.5px solid ${borderColor}`,
        boxShadow: "0 24px 58px rgba(0,0,0,0.68)",
        padding: "22px 22px 20px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        opacity: p * ex,
        transform: `translateX(${interpolate(p, [0, 1], [slideX, 0])}px)`,
        fontFamily: themeMy65.fonts.sans,
        pointerEvents: "none",
        zIndex: 9,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Circular SVG Probability Gauge (e.g. M16 CASE B 32% -> 88%).
 */
export const CircularArcGauge: React.FC<{
  pct: number;
  size?: number;
  stroke?: number;
  color?: string;
  label?: string;
  sub?: string;
}> = ({
  pct,
  size = 186,
  stroke = 12,
  color = themeMy65.colors.gold,
  label = "签约概率",
  sub = "↑",
}) => {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, pct));
  const dash = circ * (clamped / 100);

  return (
    <div style={{ position: "relative", width: size, height: size, margin: "0 auto" }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.09)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash.toFixed(1)} ${circ.toFixed(1)}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
        {/* Subtle tick ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r - 15}
          fill="none"
          stroke="rgba(229,184,91,0.22)"
          strokeWidth={1.5}
          strokeDasharray="3 9"
        />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontFamily: themeMy65.fonts.serif,
            fontSize: 48,
            fontWeight: 900,
            color,
            lineHeight: 1,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {Math.round(clamped)}
          <span style={{ fontSize: 22 }}>%{sub}</span>
        </div>
        <div
          style={{
            marginTop: 6,
            fontSize: 14,
            fontWeight: 700,
            color: themeMy65.colors.textSub,
            letterSpacing: "0.14em",
          }}
        >
          {label}
        </div>
      </div>
    </div>
  );
};

/**
 * 18-degree Diagonal Champagne-Gold Kintsugi Blade Slash Transition.
 */
export const GoldBladeSlash: React.FC<{
  triggerFrame: number;
  yCenter?: number;
  angleDeg?: number;
}> = ({ triggerFrame, yCenter = 1180, angleDeg = -18 }) => {
  const frame = useCurrentFrame();
  const rel = frame - triggerFrame;
  if (rel < 0 || rel > 15) return null;

  const prog = interpolate(rel, [0, 7], [0, 1], {
    easing: themeMy65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const alpha = interpolate(rel, [0, 3, 15], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: -180,
        top: yCenter,
        width: 1440,
        height: 9,
        borderRadius: 999,
        transform: `translateY(-50%) rotate(${angleDeg}deg) scaleX(${prog.toFixed(3)})`,
        transformOrigin: "0% 50%",
        background:
          "linear-gradient(90deg, rgba(229,184,91,0) 0%, #E5B85B 24%, #FFF9E8 72%, rgba(247,223,165,0) 100%)",
        boxShadow: "0 0 28px rgba(247,223,165,0.85)",
        opacity: alpha,
        pointerEvents: "none",
        zIndex: 24,
      }}
    />
  );
};

/**
 * Slammed Editorial Seal Stamp (for DEAL LOST, LOCKED, WIN-WIN, etc.).
 */
export const NoirStampSeal: React.FC<{
  hitFrame: number;
  text: string;
  sub?: string;
  tone?: "gold" | "crimson";
  rotateDeg?: number;
}> = ({ hitFrame, text, sub, tone = "crimson", rotateDeg = -4 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < hitFrame) return null;

  const p = spring({ frame: frame - hitFrame, fps, config: themeMy65.spring.stamp });
  const isGold = tone === "gold";
  const fg = isGold ? themeMy65.colors.inkDark : "#FFF4F2";
  const bg = isGold
    ? `linear-gradient(135deg, ${themeMy65.colors.goldLight}, ${themeMy65.colors.gold})`
    : "linear-gradient(135deg, #D85C54, #9E2C26)";
  const glow = isGold ? themeMy65.colors.goldGlow : "rgba(216,92,84,0.52)";

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "11px 22px",
        borderRadius: 12,
        background: bg,
        color: fg,
        border: `1.5px solid ${isGold ? "#FFF5DA" : "#F6ACA6"}`,
        boxShadow: `0 12px 32px rgba(0,0,0,0.65), 0 0 28px ${glow}`,
        opacity: Math.min(1, p * 1.4),
        transform: `rotate(${rotateDeg}deg) scale(${interpolate(p, [0, 1], [1.45, 1]).toFixed(3)})`,
        fontFamily: themeMy65.fonts.sans,
      }}
    >
      <span style={{ fontSize: 24, fontWeight: 900, letterSpacing: "0.10em" }}>{text}</span>
      {sub && (
        <span style={{ fontSize: 15, fontWeight: 800, letterSpacing: "0.14em", opacity: 0.88 }}>
          {sub}
        </span>
      )}
    </div>
  );
};
