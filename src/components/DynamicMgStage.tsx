import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import { IconAlert, IconDocCheck, IconLock, IconShield } from "./FilmOverlays";

/**
 * VO-relative stage envelope helper (spring in, faster bezier out, subtle idle breathing).
 */
const useVoEnvelope = (startSec: number, endSec: number) => {
  const frame = useCurrentFrame(); // VO-relative
  const { fps } = useVideoConfig();
  const startF = Math.round(startSec * fps);
  const endF = Math.round(endSec * fps);
  const local = frame - startF;
  const dur = endF - startF;

  if (frame < startF || frame > endF) {
    return { visible: false, enter: 0, exit: 0, local: 0, floatY: 0 };
  }

  const enter = spring({ frame: local, fps, config: theme.spring.smooth });
  const exit = interpolate(local, [Math.max(0, dur - 9), dur], [1, 0], {
    easing: theme.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const floatY = Math.sin(local / 24) * 2.5;
  return { visible: true, enter, exit, local, floatY };
};

/**
 * M01 (VO 0.2s - 5.5s): Light Editorial Eyebrow Tag (left-safe zone, right margin >= 148px)
 */
const M01HookBadge: React.FC = () => {
  const env = useVoEnvelope(0.2, 5.5);
  if (!env.visible) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: 52,
        right: 152,
        bottom: 468,
        display: "flex",
        justifyContent: "flex-start",
        fontFamily: theme.fonts.sans,
        opacity: env.enter * env.exit,
        transform: `translateY(${interpolate(env.enter, [0, 1], [24, 0]) + env.floatY}px)`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "12px 24px",
          borderRadius: 999,
          background: "rgba(12, 14, 19, 0.80)",
          backdropFilter: "blur(14px)",
          border: `1.5px solid ${theme.colors.borderGold}`,
          boxShadow: "0 14px 36px rgba(0,0,0,0.45)",
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: theme.colors.hero,
            boxShadow: `0 0 12px ${theme.colors.hero}`,
          }}
        />
        <span
          style={{
            fontSize: 26,
            fontWeight: 700,
            color: theme.colors.heroLight,
            letterSpacing: "0.08em",
          }}
        >
          高价值房源 · 变现决策对比
        </span>
      </div>
    </div>
  );
};

/**
 * M02 (VO 5.6s - 10.75s): Bottom-Half Studio PK Stage (under Upper Split-Screen Speaker)
 * Strictly respects right margin 148px so right platform icons never touch text.
 */
const M02SplitPkStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const env = useVoEnvelope(5.6, 10.75);
  if (!env.visible) return null;

  const leftP = spring({ frame: env.local - 4, fps, config: theme.spring.snappy });
  const vsP = spring({ frame: env.local - 8, fps, config: theme.spring.stamp });
  const rightP = spring({ frame: env.local - 11, fps, config: theme.spring.snappy });

  return (
    <div
      style={{
        position: "absolute",
        top: 904,
        left: 48,
        right: 148,
        fontFamily: theme.fonts.sans,
        opacity: env.enter * env.exit,
        transform: `translateY(${interpolate(env.enter, [0, 1], [38, 0]) + env.floatY}px)`,
      }}
    >
      <div
        style={{
          padding: "28px 28px 30px",
          borderRadius: 28,
          background: theme.colors.surfaceDeep,
          border: `1.5px solid ${theme.colors.borderGold}`,
          boxShadow: "0 26px 60px rgba(0,0,0,0.55)",
        }}
      >
        {/* Eyebrow */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 22,
          }}
        >
          <div style={{ width: 28, height: 3, background: theme.colors.hero, borderRadius: 2 }} />
          <span
            style={{
              fontSize: 25,
              fontWeight: 700,
              letterSpacing: "0.12em",
              color: theme.colors.heroLight,
            }}
          >
            两种主流变现路径
          </span>
        </div>

        {/* Stacked/Compact PK Cards inside 884px safe width */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Row 1: Offline */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "22px 26px",
              borderRadius: 18,
              background: "rgba(255,255,255,0.05)",
              border: `1px solid ${theme.colors.borderSubtle}`,
              opacity: leftP,
              transform: `translateX(${interpolate(leftP, [0, 1], [-28, 0])}px)`,
            }}
          >
            <div>
              <div style={{ fontSize: 38, fontWeight: 800, color: theme.colors.text }}>
                线下慢慢谈
              </div>
              <div style={{ fontSize: 22, color: theme.colors.textMuted, marginTop: 4 }}>
                小圈子 · 一对一磨价格
              </div>
            </div>
            <span
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: theme.colors.textMuted,
                padding: "8px 16px",
                borderRadius: 10,
                background: "rgba(255,255,255,0.06)",
              }}
            >
              路径 01
            </span>
          </div>

          {/* Center VS line */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              paddingLeft: 12,
              opacity: vsP,
            }}
          >
            <div
              style={{
                padding: "5px 18px",
                borderRadius: 999,
                background: `linear-gradient(135deg, ${theme.colors.heroLight}, ${theme.colors.heroDeep})`,
                boxShadow: `0 0 24px ${theme.colors.heroGlow}`,
                transform: `scale(${vsP})`,
              }}
            >
              <span style={{ fontSize: 22, fontWeight: 900, color: "#14110B" }}>VS</span>
            </div>
            <div
              style={{
                flex: 1,
                height: 1.5,
                background: `linear-gradient(90deg, ${theme.colors.borderGold}, transparent)`,
              }}
            />
          </div>

          {/* Row 2: Online (Hero Gold Active) */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "24px 26px",
              borderRadius: 18,
              background: "rgba(229, 184, 91, 0.18)",
              border: `1.5px solid ${theme.colors.hero}`,
              boxShadow: `0 0 34px rgba(229,184,91,0.22)`,
              opacity: rightP,
              transform: `translateX(${interpolate(rightP, [0, 1], [-28, 0])}px)`,
            }}
          >
            <div>
              <div style={{ fontSize: 40, fontWeight: 900, color: theme.colors.hero }}>
                线上去竞价
              </div>
              <div style={{ fontSize: 22, color: theme.colors.text, marginTop: 4 }}>
                面向全国高净值买家 · 公开竞争出价
              </div>
            </div>
            <span
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: "#15120B",
                padding: "8px 16px",
                borderRadius: 10,
                background: theme.colors.hero,
              }}
            >
              路径 02
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * M03 (VO 10.9s - 14.35s): Left-Safe Doubt Cards during Left-Shifted Close-Up
 */
const M03DoubtCards: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const env = useVoEnvelope(10.9, 14.35);
  if (!env.visible) return null;

  const q1P = spring({ frame: frame - Math.round(11.0 * fps), fps, config: theme.spring.snappy });
  const q2P = spring({ frame: frame - Math.round(12.9 * fps), fps, config: theme.spring.snappy });

  const items = [
    { p: q1P, title: "房子全部公开？", tag: "顾虑 01" },
    { p: q2P, title: "还有没有隐私？", tag: "顾虑 02" },
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: 52,
        right: 168,
        bottom: 472,
        display: "flex",
        flexDirection: "column",
        gap: 16,
        fontFamily: theme.fonts.sans,
        opacity: env.exit,
        transform: `translateY(${env.floatY}px)`,
      }}
    >
      {items.map((it, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 26px",
            borderRadius: 20,
            background: theme.colors.surfaceDeep,
            backdropFilter: "blur(16px)",
            border: `1.5px solid ${theme.colors.dangerBorder}`,
            boxShadow: "0 18px 42px rgba(0,0,0,0.52)",
            opacity: it.p,
            transform: `translateX(${interpolate(it.p, [0, 1], [-44, 0])}px) scale(${interpolate(it.p, [0, 1], [0.93, 1])})`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 12,
                background: theme.colors.dangerSoft,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconAlert color={theme.colors.danger} size={24} />
            </div>
            <span style={{ fontSize: 36, fontWeight: 800, color: theme.colors.text }}>
              {it.title}
            </span>
          </div>
          <span
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: theme.colors.danger,
              padding: "6px 14px",
              borderRadius: 999,
              background: theme.colors.dangerSoft,
            }}
          >
            {it.tag}
          </span>
        </div>
      ))}
    </div>
  );
};

/**
 * M05 (VO 17.6s - 25.35s): Full-Stage Myth-Busting Typography alongside Top-Left PIP
 * Positioned cleanly below the Top-Left PIP (y >= 620) and strictly clear of right 148px!
 */
const M05MythFullStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const env = useVoEnvelope(17.6, 25.35);
  if (!env.visible) return null;

  const badgeP = spring({ frame: env.local - 4, fps, config: theme.spring.smooth });
  const term1P = spring({ frame: frame - Math.round(19.3 * fps), fps, config: theme.spring.snappy });
  const stampFrame = Math.round(22.75 * fps);
  const stampP = spring({ frame: frame - stampFrame, fps, config: theme.spring.stamp });
  const strikeW = interpolate(frame, [stampFrame + 3, stampFrame + 14], [0, 100], {
    easing: theme.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 630,
        left: 52,
        right: 148,
        fontFamily: theme.fonts.sans,
        opacity: env.enter * env.exit,
        transform: `translateY(${interpolate(env.enter, [0, 1], [36, 0]) + env.floatY}px)`,
      }}
    >
      {/* Top Eyebrow */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 22px",
          borderRadius: 999,
          background: "rgba(229, 184, 91, 0.16)",
          border: `1px solid ${theme.colors.borderGold}`,
          marginBottom: 28,
          opacity: badgeP,
        }}
      >
        <IconShield color={theme.colors.hero} size={24} />
        <span
          style={{
            fontSize: 25,
            fontWeight: 700,
            letterSpacing: "0.12em",
            color: theme.colors.heroLight,
          }}
        >
          01 · 核心误区拆解
        </span>
      </div>

      {/* Main Stacked Formula Board */}
      <div
        style={{
          padding: "36px 34px 38px",
          borderRadius: 30,
          background: "rgba(12, 14, 20, 0.84)",
          backdropFilter: "blur(18px)",
          border: `1.5px solid ${theme.colors.borderGold}`,
          boxShadow: "0 28px 68px rgba(0,0,0,0.62)",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 24,
        }}
      >
        {/* Term 1: Gold Highlight */}
        <div
          style={{
            width: "100%",
            padding: "24px 30px",
            borderRadius: 20,
            background: "rgba(229, 184, 91, 0.16)",
            border: `1.5px solid ${theme.colors.hero}`,
            opacity: Math.max(0.25, term1P),
            transform: `translateY(${interpolate(term1P, [0, 1], [22, 0])}px)`,
          }}
        >
          <div style={{ fontSize: 22, color: theme.colors.heroLight, marginBottom: 6, fontWeight: 600 }}>
            线上竞价的本质
          </div>
          <div style={{ fontSize: 54, fontWeight: 900, color: theme.colors.hero, letterSpacing: "0.02em" }}>
            竞价过程公开
          </div>
        </div>

        {/* Center ≠ Stamp Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            width: "100%",
          }}
        >
          <div
            style={{
              width: 82,
              height: 82,
              borderRadius: 22,
              background:
                stampP > 0.05 ? theme.colors.dangerSoft : "rgba(255,255,255,0.06)",
              border:
                stampP > 0.05
                  ? `2.5px solid ${theme.colors.danger}`
                  : `1px solid ${theme.colors.borderSubtle}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${stampP > 0.01 ? interpolate(stampP, [0, 1], [1.55, 1]) : 0.92})`,
              boxShadow:
                stampP > 0.05 ? "0 0 34px rgba(227,93,82,0.5)" : "none",
            }}
          >
            <span
              style={{
                fontSize: 54,
                fontWeight: 900,
                color: stampP > 0.05 ? theme.colors.danger : theme.colors.textDim,
                lineHeight: 1,
              }}
            >
              ≠
            </span>
          </div>
          <span
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: stampP > 0.05 ? theme.colors.danger : theme.colors.textMuted,
              letterSpacing: "0.04em",
            }}
          >
            {stampP > 0.05 ? "绝不等同于" : "并不意味着"}
          </span>
        </div>

        {/* Term 2: Struck-through Privacy Exposure */}
        <div
          style={{
            width: "100%",
            padding: "24px 30px",
            borderRadius: 20,
            background: "rgba(255,255,255,0.05)",
            border: `1px solid ${theme.colors.borderSubtle}`,
            opacity: interpolate(stampP, [0, 1], [1, 0.58]),
          }}
        >
          <span
            style={{
              position: "relative",
              display: "inline-block",
              fontSize: 54,
              fontWeight: 900,
              color: theme.colors.text,
            }}
          >
            你的隐私被暴露
            <div
              style={{
                position: "absolute",
                left: -4,
                top: "52%",
                height: 5,
                borderRadius: 3,
                background: theme.colors.danger,
                width: `calc(${strikeW}% + 8px)`,
                opacity: strikeW > 1 ? 0.95 : 0,
              }}
            />
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * M06 (VO 25.45s - 33.15s): Bottom-Half Symmetrical Privacy Breakdown Stage
 * Sits cleanly under Upper Split-Screen Speaker (top: 866px) and strictly clear of right 148px!
 */
const M06SplitPrivacyStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const env = useVoEnvelope(25.45, 33.15);
  if (!env.visible) return null;

  const leftColP = spring({ frame: frame - Math.round(25.5 * fps), fps, config: theme.spring.smooth });
  const lItem1 = spring({ frame: frame - Math.round(26.4 * fps), fps, config: theme.spring.snappy });
  const lItem2 = spring({ frame: frame - Math.round(27.4 * fps), fps, config: theme.spring.snappy });

  const rightColP = spring({ frame: frame - Math.round(28.85 * fps), fps, config: theme.spring.smooth });
  const rItem1 = spring({ frame: frame - Math.round(29.1 * fps), fps, config: theme.spring.snappy });
  const rItem2 = spring({ frame: frame - Math.round(30.1 * fps), fps, config: theme.spring.snappy });
  const stampP = spring({ frame: frame - Math.round(31.0 * fps), fps, config: theme.spring.stamp });

  return (
    <div
      style={{
        position: "absolute",
        top: 868,
        left: 48,
        right: 148,
        fontFamily: theme.fonts.sans,
        opacity: env.exit,
        transform: `translateY(${env.floatY}px)`,
      }}
    >
      <div style={{ display: "flex", gap: 20, alignItems: "stretch" }}>
        {/* Left Column: Public */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            padding: "24px 22px",
            borderRadius: 24,
            background: theme.colors.surfaceDeep,
            border: `1.5px solid ${theme.colors.successBorder}`,
            boxShadow: "0 22px 48px rgba(0,0,0,0.48)",
            opacity: leftColP,
            transform: `translateY(${interpolate(leftColP, [0, 1], [32, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 18,
              paddingBottom: 12,
              borderBottom: "1px solid rgba(255,255,255,0.10)",
            }}
          >
            <IconDocCheck color={theme.colors.success} size={26} />
            <span style={{ fontSize: 28, fontWeight: 800, color: theme.colors.success }}>
              平台公示
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
            {[
              { p: lItem1, label: "房源基本信息" },
              { p: lItem2, label: "清晰产权信息" },
            ].map((it, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "14px 16px",
                  borderRadius: 14,
                  background: theme.colors.successSoft,
                  opacity: it.p,
                  transform: `translateX(${interpolate(it.p, [0, 1], [-16, 0])}px)`,
                }}
              >
                <div
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: "50%",
                    background: theme.colors.success,
                  }}
                />
                <span style={{ fontSize: 28, fontWeight: 700, color: theme.colors.text }}>
                  {it.label}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 16,
              padding: "10px 14px",
              borderRadius: 12,
              background: "rgba(76, 195, 138, 0.14)",
              border: `1px solid ${theme.colors.successBorder}`,
              textAlign: "center",
              opacity: lItem2,
            }}
          >
            <span style={{ fontSize: 22, fontWeight: 700, color: theme.colors.success }}>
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
            padding: "24px 22px",
            borderRadius: 24,
            background: theme.colors.surfaceDeep,
            border: `1.5px solid ${theme.colors.hero}`,
            boxShadow: `0 22px 54px rgba(0,0,0,0.52), 0 0 36px rgba(229,184,91,${0.22 * rightColP})`,
            opacity: rightColP,
            transform: `translateY(${interpolate(rightColP, [0, 1], [32, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 18,
              paddingBottom: 12,
              borderBottom: `1px solid ${theme.colors.borderGold}`,
            }}
          >
            <IconLock color={theme.colors.hero} size={26} />
            <span style={{ fontSize: 28, fontWeight: 800, color: theme.colors.hero }}>
              严格保密
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
            {[
              { p: rItem1, label: "业主身份信息" },
              { p: rItem2, label: "家庭隐私情况" },
            ].map((it, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "14px 16px",
                  borderRadius: 14,
                  background: "rgba(229, 184, 91, 0.14)",
                  opacity: it.p,
                  transform: `translateX(${interpolate(it.p, [0, 1], [16, 0])}px)`,
                }}
              >
                <div
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: "50%",
                    background: theme.colors.hero,
                  }}
                />
                <span style={{ fontSize: 28, fontWeight: 700, color: theme.colors.text }}>
                  {it.label}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 16,
              padding: "10px 14px",
              borderRadius: 12,
              background: `linear-gradient(90deg, ${theme.colors.hero}, ${theme.colors.heroLight})`,
              textAlign: "center",
              opacity: stampP,
              transform: `scale(${interpolate(stampP, [0, 1], [0.85, 1])})`,
            }}
          >
            <span style={{ fontSize: 23, fontWeight: 900, color: "#15120B", letterSpacing: "0.05em" }}>
              通通不对外公开
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const DynamicMgStage: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      zIndex: 8,
      pointerEvents: "none",
    }}
  >
    {/* M01 clean talking-head + subtitle (no duplicate eyebrow badge) */}
    <M02SplitPkStage />
    <M03DoubtCards />
    {/* M04 intentionally clean breathing hold (NO speaker lower-third card per user rule #2) */}
    <M05MythFullStage />
    <M06SplitPrivacyStage />
  </div>
);
