import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";

export const BottomScrim: React.FC = () => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      background:
        "linear-gradient(180deg, rgba(10,12,17,0.34) 0%, rgba(10,12,17,0.0) 18%, rgba(10,12,17,0.0) 56%, rgba(10,12,17,0.62) 100%)",
    }}
  />
);

export const ColorGrade: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill
      style={{
        backgroundColor: theme.colors.hero,
        mixBlendMode: "soft-light",
        opacity: 0.06,
      }}
    />
  </AbsoluteFill>
);

export const FilmGrain: React.FC = () => {
  const frame = useCurrentFrame();
  const noise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)' opacity='0.45'/%3E%3C/svg%3E")`;
  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        backgroundImage: noise,
        backgroundSize: "220px",
        backgroundPosition: `${(frame * 7) % 220}px ${(frame * 13) % 220}px`,
        opacity: 0.032,
        mixBlendMode: "overlay",
      }}
    />
  );
};

export const LuxuryVignette: React.FC = () => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      background:
        "radial-gradient(ellipse at 50% 42%, transparent 56%, rgba(6,8,12,0.34) 100%)",
    }}
  />
);

// Theme-colored minimalist SVG icons (never platform emojis)
export const IconLock: React.FC<{ color?: string; size?: number }> = ({
  color = theme.colors.hero,
  size = 28,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect
      x="5"
      y="11"
      width="14"
      height="10"
      rx="2.5"
      stroke={color}
      strokeWidth="2"
    />
    <path
      d="M8 11V7.5C8 5.29 9.79 3.5 12 3.5C14.21 3.5 16 5.29 16 7.5V11"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="12" cy="16" r="1.4" fill={color} />
  </svg>
);

export const IconDocCheck: React.FC<{ color?: string; size?: number }> = ({
  color = theme.colors.success,
  size = 28,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M6 3.5H14.5L18.5 7.5V20.5H6V3.5Z"
      stroke={color}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M9 13.5L11.2 15.7L15.4 11.2"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const IconShield: React.FC<{ color?: string; size?: number }> = ({
  color = theme.colors.hero,
  size = 26,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 3L19 6V11.5C19 16.2 16 19.6 12 21C8 19.6 5 16.2 5 11.5V6L12 3Z"
      stroke={color}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M9.2 12.1L11.2 14.1L15.2 9.8"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const IconAlert: React.FC<{ color?: string; size?: number }> = ({
  color = theme.colors.danger,
  size = 24,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9.5" stroke={color} strokeWidth="2" />
    <path
      d="M12 7.5V13"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <circle cx="12" cy="16.4" r="1.3" fill={color} />
  </svg>
);
