import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import { IconAlert, IconDocCheck, IconLock, IconShield } from "./FilmOverlays";

/**
 * Helper for snappy entrance + faster exit + subtle idle breathing.
 */
const useCardEnvelope = (startSec: number, endSec: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const startF = Math.round(startSec * fps);
  const endF = Math.round(endSec * fps);
  const local = frame - startF;
  const dur = endF - startF;

  if (frame < startF || frame > endF) {
    return { visible: false, enter: 0, exit: 0, local: 0, floatY: 0 };
  }

  const enter = spring({
    frame: local,
    fps,
    config: theme.spring.smooth,
  });

  const exit = interpolate(local, [Math.max(0, dur - 10), dur], [1, 0], {
    easing: theme.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const floatY = Math.sin(local / 24) * 3;
  return { visible: true, enter, exit, local, floatY };
};

/**
 * S01 (0.25s - 7.75s): Opening Hook Card — 高价值房源 · 线下慢慢谈 VS 线上去竞价
 */
export const HookPkCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const env = useCardEnvelope(0.25, 7.75);
  if (!env.visible) return null;

  // Staggered pill entrances
  const leftP = spring({ frame: env.local - 4, fps, config: theme.spring.snappy });
  const vsP = spring({ frame: env.local - 8, fps, config: theme.spring.stamp });
  const rightP = spring({ frame: env.local - 12, fps, config: theme.spring.snappy });

  // Active speaker focus switches from Offline (3.1s) to Online (5.6s)
  const offlineActive = t >= 3.05 && t < 5.55;
  const onlineActive = t >= 5.55;

  const onlineGlowP = spring({
    frame: frame - Math.round(5.55 * fps),
    fps,
    config: theme.spring.snappy,
  });

  const offlineGlowP = spring({
    frame: frame - Math.round(3.05 * fps),
    fps,
    config: theme.spring.snappy,
  });

  // Specular light sheen sweeping gently across card
  const sheenX = interpolate(env.local, [12, 48], [-120, 120], {
    easing: theme.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exitY = interpolate(env.exit, [0, 1], [-26, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        right: 64,
        bottom: 490,
        display: "flex",
        justifyContent: "center",
        fontFamily: theme.fonts.sans,
        opacity: env.enter * env.exit,
        transform: `translateY(${interpolate(env.enter, [0, 1], [44, 0]) + env.floatY + exitY}px) scale(${interpolate(env.enter, [0, 1], [0.93, 1])})`,
      }}
    >
      <div
        style={{
          position: "relative",
          width: 900,
          padding: "30px 34px 32px",
          borderRadius: 28,
          background: theme.colors.surfaceDeep,
          backdropFilter: "blur(18px)",
          border: `1.5px solid ${theme.colors.borderGold}`,
          boxShadow: "0 28px 64px rgba(0,0,0,0.55)",
          overflow: "hidden",
        }}
      >
        {/* Subtle specular sheen */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(110deg, transparent 35%, rgba(229,184,91,0.12) 50%, transparent 65%)",
            transform: `translateX(${sheenX}%)`,
            pointerEvents: "none",
          }}
        />

        {/* Eyebrow */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            marginBottom: 22,
          }}
        >
          <div style={{ width: 42, height: 1.5, background: theme.colors.hero }} />
          <span
            style={{
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: theme.colors.heroLight,
            }}
          >
            高价值房源 · 变现决策
          </span>
          <div style={{ width: 42, height: 1.5, background: theme.colors.hero }} />
        </div>

        {/* Two-side PK row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 18,
          }}
        >
          {/* Left: Offline */}
          <div
            style={{
              flex: 1,
              padding: "22px 20px",
              borderRadius: 18,
              background: offlineActive
                ? `rgba(229, 184, 91, ${0.18 * offlineGlowP})`
                : "rgba(255,255,255,0.05)",
              border: offlineActive
                ? `1.5px solid ${theme.colors.hero}`
                : `1px solid ${theme.colors.borderSubtle}`,
              textAlign: "center",
              opacity: leftP,
              transform: `translateY(${interpolate(leftP, [0, 1], [24, 0])}px) scale(${offlineActive ? 1.03 : 1})`,
            }}
          >
            <div
              style={{
                fontSize: 40,
                fontWeight: 800,
                color: offlineActive ? theme.colors.hero : theme.colors.text,
                letterSpacing: "0.02em",
              }}
            >
              线下慢慢谈
            </div>
            <div
              style={{
                fontSize: 22,
                fontWeight: 500,
                color: theme.colors.textMuted,
                marginTop: 6,
              }}
            >
              小圈子 · 一对一磨价
            </div>
          </div>

          {/* Center VS badge */}
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: "50%",
              background: `linear-gradient(135deg, ${theme.colors.heroLight}, ${theme.colors.heroDeep})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `0 0 32px ${theme.colors.heroGlow}`,
              transform: `scale(${vsP})`,
              flexShrink: 0,
            }}
          >
            <span
              style={{
                fontSize: 26,
                fontWeight: 900,
                color: "#14110B",
                letterSpacing: "0.04em",
              }}
            >
              VS
            </span>
          </div>

          {/* Right: Online */}
          <div
            style={{
              flex: 1,
              padding: "22px 20px",
              borderRadius: 18,
              background: onlineActive
                ? `rgba(229, 184, 91, ${0.22 * onlineGlowP})`
                : "rgba(255,255,255,0.05)",
              border: onlineActive
                ? `1.5px solid ${theme.colors.hero}`
                : `1px solid ${theme.colors.borderSubtle}`,
              boxShadow: onlineActive
                ? `0 0 36px rgba(229, 184, 91, ${0.28 * onlineGlowP})`
                : "none",
              textAlign: "center",
              opacity: rightP,
              transform: `translateY(${interpolate(rightP, [0, 1], [24, 0])}px) scale(${onlineActive ? interpolate(onlineGlowP, [0, 1], [1, 1.04]) : 1})`,
            }}
          >
            <div
              style={{
                fontSize: 40,
                fontWeight: 800,
                color: onlineActive ? theme.colors.hero : theme.colors.text,
                letterSpacing: "0.02em",
              }}
            >
              线上去竞价
            </div>
            <div
              style={{
                fontSize: 22,
                fontWeight: 500,
                color: theme.colors.textMuted,
                marginTop: 6,
              }}
            >
              全国买家 · 公开出价
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * S02 (10.95s - 14.35s): Two Staggered Pain-Point Doubt Cards
 */
export const DoubtCards: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const env = useCardEnvelope(10.95, 14.35);
  if (!env.visible) return null;

  const q1P = spring({ frame: frame - Math.round(11.0 * fps), fps, config: theme.spring.snappy });
  const q2P = spring({ frame: frame - Math.round(12.9 * fps), fps, config: theme.spring.snappy });

  const exitY = interpolate(env.exit, [0, 1], [-22, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const items = [
    { p: q1P, title: "房子全部公开？", sub: "业主顾虑 01" },
    { p: q2P, title: "还有没有隐私？", sub: "业主顾虑 02" },
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        right: 64,
        bottom: 500,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 18,
        fontFamily: theme.fonts.sans,
        opacity: env.exit,
        transform: `translateY(${env.floatY + exitY}px)`,
      }}
    >
      {items.map((item, idx) => (
        <div
          key={idx}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: 720,
            padding: "22px 32px",
            borderRadius: 22,
            background: theme.colors.surfaceDeep,
            backdropFilter: "blur(16px)",
            border: `1.5px solid ${theme.colors.dangerBorder}`,
            boxShadow: "0 20px 44px rgba(0,0,0,0.48)",
            opacity: item.p,
            transform: `translateX(${interpolate(item.p, [0, 1], [idx === 0 ? -48 : 48, 0])}px) scale(${interpolate(item.p, [0, 1], [0.92, 1])})`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: theme.colors.dangerSoft,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconAlert color={theme.colors.danger} size={26} />
            </div>
            <span
              style={{
                fontSize: 38,
                fontWeight: 800,
                color: theme.colors.text,
                letterSpacing: "0.02em",
              }}
            >
              {item.title}
            </span>
          </div>
          <span
            style={{
              fontSize: 22,
              fontWeight: 600,
              color: theme.colors.danger,
              padding: "6px 14px",
              borderRadius: 999,
              background: theme.colors.dangerSoft,
            }}
          >
            {item.sub}
          </span>
        </div>
      ))}
    </div>
  );
};

/**
 * S04A (18.4s - 25.35s): Myth-Busting Formula Card — 竞价过程公开 ≠ 隐私被暴露
 */
export const MythFormulaCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const env = useCardEnvelope(18.4, 25.35);
  if (!env.visible) return null;

  const stampFrame = Math.round(22.75 * fps);
  const stampP = spring({
    frame: frame - stampFrame,
    fps,
    config: theme.spring.stamp,
  });

  const leftP = spring({ frame: env.local - 4, fps, config: theme.spring.snappy });
  const rightP = spring({ frame: env.local - 10, fps, config: theme.spring.snappy });

  const strikeW = interpolate(frame, [stampFrame + 3, stampFrame + 14], [0, 100], {
    easing: theme.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exitY = interpolate(env.exit, [0, 1], [-24, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        right: 64,
        bottom: 495,
        display: "flex",
        justifyContent: "center",
        fontFamily: theme.fonts.sans,
        opacity: env.enter * env.exit,
        transform: `translateY(${interpolate(env.enter, [0, 1], [40, 0]) + env.floatY + exitY}px) scale(${interpolate(env.enter, [0, 1], [0.94, 1])})`,
      }}
    >
      <div
        style={{
          width: 900,
          padding: "28px 34px 32px",
          borderRadius: 28,
          background: theme.colors.surfaceDeep,
          backdropFilter: "blur(18px)",
          border: `1.5px solid ${theme.colors.borderGold}`,
          boxShadow: "0 28px 64px rgba(0,0,0,0.55)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            marginBottom: 22,
          }}
        >
          <IconShield color={theme.colors.hero} size={26} />
          <span
            style={{
              fontSize: 25,
              fontWeight: 700,
              letterSpacing: "0.12em",
              color: theme.colors.heroLight,
            }}
          >
            核心误区拆解
          </span>
        </div>

        {/* Formula row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
          }}
        >
          {/* Left term */}
          <div
            style={{
              padding: "20px 28px",
              borderRadius: 18,
              background: "rgba(229, 184, 91, 0.14)",
              border: `1.5px solid ${theme.colors.borderGold}`,
              opacity: leftP,
              transform: `translateY(${interpolate(leftP, [0, 1], [20, 0])}px)`,
            }}
          >
            <span
              style={{
                fontSize: 42,
                fontWeight: 800,
                color: theme.colors.hero,
              }}
            >
              竞价过程公开
            </span>
          </div>

          {/* Center ≠ badge */}
          <div
            style={{
              width: 74,
              height: 74,
              borderRadius: 20,
              background:
                stampP > 0.05 ? theme.colors.dangerSoft : "rgba(255,255,255,0.06)",
              border:
                stampP > 0.05
                  ? `2px solid ${theme.colors.danger}`
                  : `1px solid ${theme.colors.borderSubtle}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${stampP > 0.01 ? interpolate(stampP, [0, 1], [1.6, 1]) : 0.9})`,
              boxShadow:
                stampP > 0.05 ? "0 0 28px rgba(227,93,82,0.45)" : "none",
            }}
          >
            <span
              style={{
                fontSize: 48,
                fontWeight: 900,
                color: stampP > 0.05 ? theme.colors.danger : theme.colors.textDim,
                lineHeight: 1,
              }}
            >
              ≠
            </span>
          </div>

          {/* Right term with animated strikethrough */}
          <div
            style={{
              position: "relative",
              padding: "20px 28px",
              borderRadius: 18,
              background: "rgba(255,255,255,0.05)",
              border: `1px solid ${theme.colors.borderSubtle}`,
              opacity: rightP * interpolate(stampP, [0, 1], [1, 0.65]),
              transform: `translateY(${interpolate(rightP, [0, 1], [20, 0])}px)`,
            }}
          >
            <span
              style={{
                fontSize: 42,
                fontWeight: 800,
                color: theme.colors.text,
              }}
            >
              隐私被暴露
            </span>
            {/* Animated crimson slash line */}
            <div
              style={{
                position: "absolute",
                left: 20,
                right: 20,
                top: "50%",
                height: 4,
                borderRadius: 2,
                background: theme.colors.danger,
                width: `calc(${strikeW}% - 40px)`,
                opacity: strikeW > 1 ? 0.95 : 0,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * S04B (25.45s - 33.15s): Two-Column Privacy Breakdown — 平台公示 vs 严格保密
 */
export const PrivacyCompareCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const env = useCardEnvelope(25.45, 33.15);
  if (!env.visible) return null;

  const leftColP = spring({ frame: frame - Math.round(25.45 * fps), fps, config: theme.spring.smooth });
  const lItem1 = spring({ frame: frame - Math.round(26.4 * fps), fps, config: theme.spring.snappy });
  const lItem2 = spring({ frame: frame - Math.round(27.4 * fps), fps, config: theme.spring.snappy });

  const rightColP = spring({ frame: frame - Math.round(28.85 * fps), fps, config: theme.spring.smooth });
  const rItem1 = spring({ frame: frame - Math.round(29.1 * fps), fps, config: theme.spring.snappy });
  const rItem2 = spring({ frame: frame - Math.round(30.1 * fps), fps, config: theme.spring.snappy });
  const stampP = spring({ frame: frame - Math.round(31.0 * fps), fps, config: theme.spring.stamp });

  const exitY = interpolate(env.exit, [0, 1], [-18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        right: 64,
        bottom: 468,
        display: "flex",
        justifyContent: "center",
        fontFamily: theme.fonts.sans,
        opacity: env.exit,
        transform: `translateY(${env.floatY + exitY}px)`,
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 24,
          width: 920,
          alignItems: "stretch",
        }}
      >
        {/* Left Column: Public info */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            padding: "22px 24px 24px",
            borderRadius: 24,
            background: theme.colors.surfaceDeep,
            backdropFilter: "blur(16px)",
            border: `1.5px solid ${theme.colors.successBorder}`,
            boxShadow: "0 22px 48px rgba(0,0,0,0.46)",
            opacity: leftColP,
            transform: `translateY(${interpolate(leftColP, [0, 1], [36, 0])}px) scale(${interpolate(leftColP, [0, 1], [0.94, 1])})`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 16,
              paddingBottom: 12,
              borderBottom: "1px solid rgba(255,255,255,0.10)",
            }}
          >
            <IconDocCheck color={theme.colors.success} size={28} />
            <span
              style={{
                fontSize: 30,
                fontWeight: 800,
                color: theme.colors.success,
              }}
            >
              平台公示
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { p: lItem1, label: "房源基本信息" },
              { p: lItem2, label: "清晰产权信息" },
            ].map((it, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "13px 18px",
                  borderRadius: 14,
                  background: theme.colors.successSoft,
                  opacity: it.p,
                  transform: `translateX(${interpolate(it.p, [0, 1], [-18, 0])}px)`,
                }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: theme.colors.success,
                  }}
                />
                <span
                  style={{
                    fontSize: 30,
                    fontWeight: 700,
                    color: theme.colors.text,
                  }}
                >
                  {it.label}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 14,
              padding: "10px 16px",
              borderRadius: 12,
              background: "rgba(76, 195, 138, 0.14)",
              border: `1px solid ${theme.colors.successBorder}`,
              textAlign: "center",
              opacity: lItem2,
            }}
          >
            <span
              style={{
                fontSize: 23,
                fontWeight: 700,
                color: theme.colors.success,
                letterSpacing: "0.05em",
              }}
            >
              公开透明 · 核验可查
            </span>
          </div>
        </div>

        {/* Right Column: Confidential (Hero Gold Focus) */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            padding: "22px 24px 24px",
            borderRadius: 24,
            background: theme.colors.surfaceDeep,
            backdropFilter: "blur(16px)",
            border: `1.5px solid ${theme.colors.hero}`,
            boxShadow: `0 22px 54px rgba(0,0,0,0.52), 0 0 38px rgba(229,184,91,${0.22 * rightColP})`,
            opacity: rightColP,
            transform: `translateY(${interpolate(rightColP, [0, 1], [36, 0])}px) scale(${interpolate(rightColP, [0, 1], [0.94, 1])})`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 16,
              paddingBottom: 12,
              borderBottom: `1px solid ${theme.colors.borderGold}`,
            }}
          >
            <IconLock color={theme.colors.hero} size={28} />
            <span
              style={{
                fontSize: 30,
                fontWeight: 800,
                color: theme.colors.hero,
              }}
            >
              严格保密
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { p: rItem1, label: "业主身份信息" },
              { p: rItem2, label: "家庭隐私情况" },
            ].map((it, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "13px 18px",
                  borderRadius: 14,
                  background: "rgba(229, 184, 91, 0.14)",
                  opacity: it.p,
                  transform: `translateX(${interpolate(it.p, [0, 1], [18, 0])}px)`,
                }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: theme.colors.hero,
                  }}
                />
                <span
                  style={{
                    fontSize: 30,
                    fontWeight: 700,
                    color: theme.colors.text,
                  }}
                >
                  {it.label}
                </span>
              </div>
            ))}
          </div>

          {/* Gold stamp pill when she says "通通都不会往外放" */}
          <div
            style={{
              marginTop: 14,
              padding: "10px 16px",
              borderRadius: 12,
              background: `linear-gradient(90deg, ${theme.colors.hero}, ${theme.colors.heroLight})`,
              textAlign: "center",
              opacity: stampP,
              transform: `scale(${interpolate(stampP, [0, 1], [0.85, 1])})`,
            }}
          >
            <span
              style={{
                fontSize: 24,
                fontWeight: 900,
                color: "#15120B",
                letterSpacing: "0.06em",
              }}
            >
              通通不对外公开
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
