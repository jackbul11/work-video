import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FontLoader } from "../../components/FontLoader";
import {
  FullCaptionCue,
  FullscreenWordCaptions,
  IsolatedObsidianBackdrop,
  MiniCaptionCue,
  My65ChapterCurtain,
  My65ChapterHeader,
  My65RightRuler,
  SplitMiniCaptionBar,
  sidechainDuck,
} from "../components/NoirGalleryChrome";
import { My65CameraCue, PureSpeakerWindow } from "../components/PureSpeakerWindow";
import { L3StageBox, NoirStampSeal, TelemetrySidebarBox } from "../components/TelemetryWidgets";
import { MY65_BEATS, MY65_VOICE_ENV } from "../data/my65Timing";
import { themeMy65 } from "../themeMy65";

const B = MY65_BEATS.part1a;

/** M06: 反常识等式板 — 零空框设计，第1帧即饱满呈现！ */
const M06Equation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const show = frame >= B.M06_START && frame < B.M07_START;
  const eqP = spring({ frame: frame - B.M06_EQ, fps, config: themeMy65.spring.snappy });
  const eqActive = frame >= B.M06_EQ;
  const qScale = 1 + Math.sin(frame / 13) * 0.05;

  const mini: MiniCaptionCue[] = [
    { startFrame: B.M06_START + 2, endFrame: B.M06_EQ - 1, text: "我们先搞明白一个底层的逻辑", highlight: "底层的逻辑" },
    { startFrame: B.M06_EQ, endFrame: B.M07_START - 2, text: "为什么弱一点反而能卖出更高的价格？", highlight: "更高的价格" },
  ];

  return (
    <L3StageBox visible={show} enterFrame={B.M06_START} exitFrame={B.M07_START}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 19, fontWeight: 800, letterSpacing: "0.22em", color: themeMy65.colors.goldLight }}>
          01 // 核心底层逻辑
        </span>
        <span
          style={{
            padding: "4px 12px",
            borderRadius: 999,
            backgroundColor: themeMy65.colors.goldSoft,
            border: `1px solid ${themeMy65.colors.goldBorder}`,
            fontSize: 14,
            fontWeight: 800,
            color: themeMy65.colors.goldLight,
            letterSpacing: "0.14em",
          }}
        >
          COUNTER-INTUITIVE
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div
          style={{
            padding: "24px 28px",
            borderRadius: 20,
            background: "linear-gradient(135deg, rgba(232,227,217,0.11), rgba(232,227,217,0.03))",
            border: `1.2px solid ${themeMy65.colors.platinumBorder}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontFamily: themeMy65.fonts.serif, fontSize: 56, fontWeight: 900, color: themeMy65.colors.platinum }}>
            姿态看起来弱一点
          </span>
          <span style={{ padding: "5px 12px", borderRadius: 8, backgroundColor: "rgba(232,227,217,0.12)", fontSize: 16, fontWeight: 800, color: themeMy65.colors.platinum }}>
            INPUT
          </span>
        </div>

        {/* Always-visible skeleton divider -> lights up gold at M06_EQ */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "0 10px", opacity: eqActive ? 1 : 0.48 }}>
          <div
            style={{
              width: 62,
              height: 62,
              borderRadius: 16,
              backgroundColor: themeMy65.colors.goldSoft,
              border: `1.5px solid ${themeMy65.colors.gold}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 34,
              fontWeight: 900,
              color: themeMy65.colors.gold,
              transform: `rotate(${eqActive ? interpolate(eqP, [0, 1], [-180, 0]) : 0}deg)`,
            }}
          >
            ⇄
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <span style={{ fontSize: 24, fontWeight: 800, color: themeMy65.colors.goldLight, letterSpacing: "0.06em" }}>
              为什么反而能换来
            </span>
            <span style={{ fontSize: 15, color: themeMy65.colors.textDim }}>三大博弈原理 · 逐一拆解</span>
          </div>
          <span
            style={{
              marginLeft: "auto",
              fontFamily: themeMy65.fonts.serif,
              fontSize: 78,
              fontWeight: 900,
              color: themeMy65.colors.gold,
              lineHeight: 1,
              transform: `scale(${qScale.toFixed(3)})`,
              textShadow: `0 0 28px ${themeMy65.colors.goldGlow}`,
            }}
          >
            ？
          </span>
        </div>

        {/* Bottom result card always visible as crisp translucent preview (zero dead void!) */}
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            padding: "24px 28px",
            borderRadius: 20,
            background: eqActive
              ? "linear-gradient(135deg, rgba(229,184,91,0.20), rgba(16,19,27,0.92))"
              : "rgba(255,255,255,0.035)",
            border: `1.6px solid ${eqActive ? themeMy65.colors.gold : themeMy65.colors.hairline}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            opacity: eqActive ? 1 : 0.45,
            transform: `translateY(${eqActive ? interpolate(eqP, [0, 1], [10, 0]) : 0}px)`,
          }}
        >
          {/* Subtle rising K-line texture */}
          <svg width="260" height="72" viewBox="0 0 260 72" style={{ position: "absolute", right: 12, bottom: 0, opacity: eqActive ? 0.24 : 0.08 }}>
            <path d="M0 64 L52 48 L96 54 L152 30 L196 36 L256 6" fill="none" stroke="#E5B85B" strokeWidth="3" />
          </svg>
          <span
            style={{
              fontFamily: themeMy65.fonts.serif,
              fontSize: 60,
              fontWeight: 900,
              color: themeMy65.colors.gold,
              textShadow: eqActive ? `0 0 28px ${themeMy65.colors.goldGlow}` : "none",
            }}
          >
            卖出更高的价格
          </span>
          <span style={{ padding: "5px 12px", borderRadius: 8, backgroundColor: themeMy65.colors.gold, color: themeMy65.colors.inkDark, fontSize: 16, fontWeight: 900 }}>
            OUTPUT ↑
          </span>
        </div>
      </div>

      <SplitMiniCaptionBar cues={mini} fallbackNote="三大底层博弈原理 · 逐一拆解" />
    </L3StageBox>
  );
};

/** M08: LOGIC 01/03 态度和善 -> 中介重点推荐 (3精密金星爆闪点亮) */
const M08LogicOne: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const show = frame >= B.M08_START && frame < B.M09_START;
  const recActive = frame >= B.M08_REC;
  const recP = spring({ frame: frame - B.M08_REC, fps, config: themeMy65.spring.snappy });
  const dashOff = -(frame * 2.2) % 24;

  const mini: MiniCaptionCue[] = [
    { startFrame: B.M08_START + 2, endFrame: B.M08_REC - 1, text: "第一，态度要和善、好沟通", highlight: "和善、好沟通" },
    { startFrame: B.M08_REC, endFrame: B.M09_START - 2, text: "中介才愿意重点推荐你的房子", highlight: "重点推荐" },
  ];

  return (
    <L3StageBox visible={show} enterFrame={B.M08_START} exitFrame={B.M09_START} borderColor={themeMy65.colors.platinumBorder}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 19, fontWeight: 800, letterSpacing: "0.20em", color: themeMy65.colors.platinum }}>
          LOGIC 01 / 03 · 中介驱动力
        </span>
        <span style={{ padding: "4px 12px", borderRadius: 999, backgroundColor: themeMy65.colors.platinumSoft, border: `1px solid ${themeMy65.colors.platinumBorder}`, fontSize: 14, fontWeight: 700, color: themeMy65.colors.platinum }}>
          柔和沟通
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ padding: "24px 28px", borderRadius: 20, backgroundColor: "rgba(232,227,217,0.09)", border: `1.2px solid ${themeMy65.colors.platinumBorder}` }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: themeMy65.colors.platinumMuted, marginBottom: 6, letterSpacing: "0.14em" }}>
            第一步姿态
          </div>
          <div style={{ fontFamily: themeMy65.fonts.serif, fontSize: 62, fontWeight: 900, color: themeMy65.colors.text }}>
            态度和善 · 好沟通
          </div>
        </div>

        {/* Flowing golden pipeline SVG */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <svg width="260" height="12" viewBox="0 0 260 12" style={{ flex: 1 }}>
            <line x1="0" y1="6" x2="260" y2="6" stroke="#E5B85B" strokeWidth="2.5" strokeDasharray="8 6" strokeDashoffset={dashOff} opacity={recActive ? 0.95 : 0.38} />
          </svg>
          <span style={{ fontSize: 19, fontWeight: 800, color: themeMy65.colors.goldLight, letterSpacing: "0.14em" }}>
            触发主推机制 ▼
          </span>
          <svg width="260" height="12" viewBox="0 0 260 12" style={{ flex: 1 }}>
            <line x1="0" y1="6" x2="260" y2="6" stroke="#E5B85B" strokeWidth="2.5" strokeDasharray="8 6" strokeDashoffset={dashOff} opacity={recActive ? 0.95 : 0.38} />
          </svg>
        </div>

        <div
          style={{
            padding: "24px 28px",
            borderRadius: 20,
            background: recActive ? "rgba(229,184,91,0.18)" : "rgba(255,255,255,0.035)",
            border: `1.6px solid ${recActive ? themeMy65.colors.gold : themeMy65.colors.hairline}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: recActive ? 1 : 0.44,
            transform: `scale(${recActive ? interpolate(recP, [0, 1], [0.97, 1]) : 1})`,
          }}
        >
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, color: themeMy65.colors.goldLight, letterSpacing: "0.16em", marginBottom: 6 }}>
              TOP PICK // 中介动作
            </div>
            <div style={{ fontFamily: themeMy65.fonts.serif, fontSize: 60, fontWeight: 900, color: themeMy65.colors.gold }}>
              重点推荐房源
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            {[0, 1, 2].map((i) => {
              const lit = frame >= B.M08_REC + i * 6;
              const sp = lit ? spring({ frame: frame - (B.M08_REC + i * 6), fps, config: themeMy65.spring.stamp }) : 0.7;
              return (
                <svg key={i} width="46" height="46" viewBox="0 0 24 24" style={{ transform: `scale(${lit ? interpolate(sp, [0, 1], [1.4, 1]) : 0.9})` }}>
                  <path
                    d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14 2 9.27l7.1-1.01L12 2z"
                    fill={lit ? "#E5B85B" : "rgba(255,255,255,0.12)"}
                    stroke={lit ? "#F7DFA5" : "rgba(255,255,255,0.22)"}
                    strokeWidth="1.2"
                  />
                </svg>
              );
            })}
          </div>
        </div>
      </div>

      <SplitMiniCaptionBar cues={mini} accent="platinum" />
    </L3StageBox>
  );
};

/**
 * M09: L4 Upgrade! Left 492x656 portrait + RIGHT 364x656 telemetry sidebar +
 * LOWER animated tilting SVG brass balance scale over gold_scale.jpg with 3 falling chips!
 */
const M09GoldScaleL4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < B.M09_START || frame >= B.M10_START) return null;

  const enter = spring({ frame: frame - B.M09_START, fps, config: themeMy65.spring.smooth });
  const ex = interpolate(frame, [B.M10_START - 6, B.M10_START], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const c1 = B.M09_CHIP1;
  const c2 = B.M09_CHIP2;
  const c3 = Math.min(B.M09_PRIO - 20, B.M09_CHIP2 + 24);
  const prio = B.M09_PRIO;

  const count = Math.round(
    interpolate(frame, [B.M09_START + 4, B.M09_START + 46], [1, 30], {
      easing: themeMy65.ease.out,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const weightCount = (frame >= c1 ? 1 : 0) + (frame >= c2 ? 1 : 0) + (frame >= c3 ? 1 : 0);
  const pushScore = Math.round(
    interpolate(
      frame,
      [B.M09_START, c1, c2, c3, prio + 12],
      [34, 56, 74, 88, 96],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    )
  );

  // Smooth spring-damped balance beam tilt as each brass weight drops into right pan!
  const p1 = frame >= c1 ? spring({ frame: frame - c1, fps, config: themeMy65.spring.stamp }) : 0;
  const p2 = frame >= c2 ? spring({ frame: frame - c2, fps, config: themeMy65.spring.stamp }) : 0;
  const p3 = frame >= c3 ? spring({ frame: frame - c3, fps, config: themeMy65.spring.stamp }) : 0;
  const tiltDeg = (p1 * 4.5 + p2 * 4.5 + p3 * 4.5) + Math.sin(frame / 18) * 0.6;
  const rad = (tiltDeg * Math.PI) / 180;
  const arm = 225;
  const cx = 410;
  const cy = 112;
  const lx = cx - Math.cos(rad) * arm;
  const ly = cy - Math.sin(rad) * arm;
  const rx = cx + Math.cos(rad) * arm;
  const ry = cy + Math.sin(rad) * arm;

  const chips = [
    { f: c1, label: "好成交", p: p1 },
    { f: c2, label: "高配合", p: p2 },
    { f: c3, label: "不难缠", p: p3 },
  ];

  const mini: MiniCaptionCue[] = [
    { startFrame: B.M09_START + 2, endFrame: c1 - 2, text: "中介每天对接几十位房东，心里都有一杆秤", highlight: "一杆秤" },
    { startFrame: c1, endFrame: c2 - 1, text: "谁的房子容易成交，他心里清清楚楚", highlight: "容易成交" },
    { startFrame: c2, endFrame: prio - 2, text: "谁的配合度高、不难缠，一目了然", highlight: "配合度高" },
    { startFrame: prio, endFrame: B.M10_START - 2, text: "价格合理好沟通，就会主动带看、优先推广", highlight: "优先推广" },
  ];

  return (
    <>
      {/* RIGHT Telemetry Sidebar (364 x 656) beside 492x656 portrait */}
      <TelemetrySidebarBox side="right" enterFrame={B.M09_START} exitFrame={B.M10_START}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: "0.20em", color: themeMy65.colors.goldLight }}>
            AGENT SCALE // 每日对比
          </div>
          <div style={{ width: 52, height: 2, backgroundColor: themeMy65.colors.gold, marginTop: 8 }} />
        </div>

        <div
          style={{
            padding: "20px 18px",
            borderRadius: 18,
            backgroundColor: "rgba(229,184,91,0.10)",
            border: `1.2px solid ${themeMy65.colors.goldBorder}`,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: themeMy65.fonts.serif,
              fontSize: 78,
              fontWeight: 900,
              color: themeMy65.colors.gold,
              lineHeight: 1,
              fontVariantNumeric: "tabular-nums",
              textShadow: `0 0 26px ${themeMy65.colors.goldGlow}`,
            }}
          >
            {count}+
          </div>
          <div style={{ marginTop: 8, fontSize: 20, fontWeight: 800, color: themeMy65.colors.text }}>
            位房东 / 天
          </div>
          <div style={{ marginTop: 4, fontSize: 14, color: themeMy65.colors.textSub }}>
            中介心里自有一杆精准的秤
          </div>
        </div>

        {/* Dynamic chips counter */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15, fontWeight: 700 }}>
            <span style={{ color: themeMy65.colors.textSub }}>主推加权筹码</span>
            <span style={{ color: themeMy65.colors.goldLight, fontVariantNumeric: "tabular-nums" }}>{weightCount} / 3</span>
          </div>
          {chips.map((ch, idx) => {
            const on = frame >= ch.f;
            return (
              <div
                key={idx}
                style={{
                  padding: "10px 14px",
                  borderRadius: 12,
                  backgroundColor: on ? "rgba(229,184,91,0.16)" : "rgba(255,255,255,0.035)",
                  border: `1px solid ${on ? themeMy65.colors.gold : themeMy65.colors.hairline}`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  opacity: on ? 1 : 0.45,
                }}
              >
                <span style={{ fontSize: 19, fontWeight: 800, color: on ? themeMy65.colors.goldLight : themeMy65.colors.textSub }}>
                  {on ? "✓ " : "○ "}
                  {ch.label}
                </span>
                <span style={{ fontSize: 13, fontWeight: 800, color: on ? themeMy65.colors.gold : themeMy65.colors.textDim }}>
                  +20%
                </span>
              </div>
            );
          })}
        </div>

        {/* Recommendation weight bar */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: themeMy65.colors.textSub }}>主推优先级</span>
            <span style={{ fontSize: 24, fontWeight: 900, color: themeMy65.colors.gold, fontVariantNumeric: "tabular-nums" }}>
              {pushScore}%
            </span>
          </div>
          <div style={{ height: 10, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.10)", overflow: "hidden" }}>
            <div
              style={{
                height: "100%",
                width: `${pushScore}%`,
                borderRadius: 999,
                background: `linear-gradient(90deg, ${themeMy65.colors.goldDeep}, ${themeMy65.colors.goldLight})`,
              }}
            />
          </div>
        </div>
      </TelemetrySidebarBox>

      {/* LOWER L4 Stage (left:52, top:852, width:880, height:688) */}
      <div
        style={{
          position: "absolute",
          left: themeMy65.grid.left,
          top: themeMy65.grid.l4StageTop,
          width: themeMy65.grid.width,
          height: themeMy65.grid.l4StageH,
          borderRadius: 26,
          overflow: "hidden",
          border: `1.5px solid ${frame >= prio ? themeMy65.colors.gold : themeMy65.colors.goldBorder}`,
          boxShadow: "0 26px 66px rgba(0,0,0,0.72)",
          opacity: enter * ex,
          transform: `translateY(${interpolate(enter, [0, 1], [30, 0])}px)`,
          fontFamily: themeMy65.fonts.sans,
          pointerEvents: "none",
          zIndex: 9,
          backgroundColor: "#080A0F",
        }}
      >
        <Img
          src={staticFile("v65/gold_scale.jpg")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 48%",
            filter: "brightness(0.28) contrast(1.18)",
          }}
        />
        <AbsoluteFill
          style={{
            background: "linear-gradient(180deg, rgba(8,10,15,0.60) 0%, rgba(8,10,15,0.82) 100%)",
          }}
        />

        <div
          style={{
            position: "relative",
            height: "100%",
            padding: "22px 30px 20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 19, fontWeight: 800, letterSpacing: "0.20em", color: themeMy65.colors.goldLight }}>
              DYNAMIC BALANCE // 中介心里的“黄金天平”
            </span>
            <span style={{ fontSize: 15, color: themeMy65.colors.textSub, fontWeight: 700 }}>
              实时砝码倾斜
            </span>
          </div>

          {/* Interactive SVG Tilting Precision Scale */}
          <svg width="820" height="390" viewBox="0 0 820 390" style={{ alignSelf: "center" }}>
            {/* Center pedestal */}
            <line x1={cx} y1="42" x2={cx} y2="338" stroke="#E5B85B" strokeWidth="5" strokeLinecap="round" opacity="0.82" />
            <path d={`M ${cx - 88} 348 L ${cx + 88} 348 L ${cx + 62} 334 L ${cx - 62} 334 Z`} fill="#A97A28" stroke="#F7DFA5" strokeWidth="1.5" />
            <circle cx={cx} cy={cy} r="14" fill="#12151E" stroke="#F7DFA5" strokeWidth="3.5" />

            {/* Tilting Beam */}
            <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#F7DFA5" strokeWidth="7" strokeLinecap="round" />
            <circle cx={lx} cy={ly} r="7" fill="#E8E3D9" />
            <circle cx={rx} cy={ry} r="7" fill="#E5B85B" />

            {/* Left Pan: 普通/难缠房东 */}
            <line x1={lx} y1={ly} x2={lx - 72} y2={ly + 110} stroke="rgba(232,227,217,0.45)" strokeWidth="2" />
            <line x1={lx} y1={ly} x2={lx + 72} y2={ly + 110} stroke="rgba(232,227,217,0.45)" strokeWidth="2" />
            <path d={`M ${lx - 86} ${ly + 110} Q ${lx} ${ly + 136} ${lx + 86} ${ly + 110} Z`} fill="#222630" stroke="rgba(232,227,217,0.5)" strokeWidth="2" />
            <text x={lx} y={ly + 96} textAnchor="middle" fill="#A9A49B" fontSize="18" fontWeight="700">
              普通房源
            </text>

            {/* Right Pan: 高配合房东 + 3 Dropping Golden Chips */}
            <line x1={rx} y1={ry} x2={rx - 82} y2={ry + 112} stroke="rgba(247,223,165,0.78)" strokeWidth="2.2" />
            <line x1={rx} y1={ry} x2={rx + 82} y2={ry + 112} stroke="rgba(247,223,165,0.78)" strokeWidth="2.2" />
            <path d={`M ${rx - 98} ${ry + 112} Q ${rx} ${ry + 142} ${rx + 98} ${ry + 112} Z`} fill="#A97A28" stroke="#F7DFA5" strokeWidth="2.4" />

            {chips.map((ch, idx) => {
              if (frame < ch.f) return null;
              const dropY = interpolate(ch.p, [0, 1], [-85, 0]);
              const boxY = ry + 78 - idx * 34 + dropY;
              return (
                <g key={idx}>
                  <rect
                    x={rx - 66}
                    y={boxY}
                    width={132}
                    height={30}
                    rx={8}
                    fill="#E5B85B"
                    stroke="#FFF4D4"
                    strokeWidth="1.5"
                  />
                  <text x={rx} y={boxY + 21} textAnchor="middle" fill="#120F09" fontSize="16" fontWeight="900">
                    {ch.label}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Priority #1 Banner */}
          <div
            style={{
              padding: "15px 24px",
              borderRadius: 16,
              background:
                frame >= prio
                  ? `linear-gradient(135deg, rgba(229,184,91,0.28), rgba(14,17,24,0.94))`
                  : "rgba(255,255,255,0.04)",
              border: `1.5px solid ${frame >= prio ? themeMy65.colors.gold : themeMy65.colors.hairline}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: frame >= prio ? 1 : 0.45,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span
                style={{
                  padding: "4px 12px",
                  borderRadius: 8,
                  backgroundColor: themeMy65.colors.gold,
                  color: themeMy65.colors.inkDark,
                  fontSize: 16,
                  fontWeight: 900,
                }}
              >
                PRIORITY #1
              </span>
              <span style={{ fontSize: 28, fontWeight: 900, color: themeMy65.colors.goldLight }}>
                主动带客户 · 优先做推广
              </span>
            </div>
            <span style={{ fontSize: 16, color: themeMy65.colors.textSub, fontWeight: 700 }}>
              权重最高 ↑
            </span>
          </div>

          <SplitMiniCaptionBar cues={mini} />
        </div>
      </div>
    </>
  );
};

/** M10: 反面对比 — 房源滑入冷宫/搁置区 (#29) */
const M10ColdStorage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const show = frame >= B.M10_START && frame < B.M11_START;
  const cold = frame >= B.M10_COLD;
  const dropP = spring({ frame: frame - B.M10_COLD, fps, config: themeMy65.spring.smooth });
  const cardY = cold ? interpolate(dropP, [0, 1], [0, 194]) : 0;

  const mini: MiniCaptionCue[] = [
    { startFrame: B.M10_START + 2, endFrame: B.M10_COLD - 2, text: "态度强硬、油盐不进，除非价格优势极大", highlight: "态度强硬" },
    { startFrame: B.M10_COLD, endFrame: B.M11_START - 2, text: "否则中介大概率懒得费力去推", highlight: "懒得费力去推" },
  ];

  return (
    <L3StageBox visible={show} enterFrame={B.M10_START} exitFrame={B.M11_START} borderColor={themeMy65.colors.crimsonBorder}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 19, fontWeight: 800, letterSpacing: "0.20em", color: themeMy65.colors.crimsonLight }}>
          WARNING // 反面姿态降权
        </span>
        <span style={{ fontSize: 15, color: themeMy65.colors.textDim, fontWeight: 700 }}>
          除非低价优势极大
        </span>
      </div>

      <div style={{ position: "relative", height: 420 }}>
        {/* Top Priority Slot (empty once card falls) */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 8,
            height: 144,
            borderRadius: 18,
            border: "1.5px dashed rgba(255,255,255,0.16)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: themeMy65.colors.textDim,
            fontSize: 19,
            letterSpacing: "0.14em",
          }}
        >
          主推位 · 已移出
        </div>

        {/* Downward rail arrows */}
        <div style={{ position: "absolute", left: "50%", top: 162, transform: "translateX(-50%)", fontSize: 22, fontWeight: 900, color: themeMy65.colors.crimson, opacity: cold ? 0.9 : 0.35 }}>
          ▼ 降权移入搁置区 ▼
        </div>

        {/* Bottom Cold Storage Slot */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 202,
            height: 196,
            borderRadius: 20,
            backgroundColor: "rgba(216,92,84,0.07)",
            border: `1.5px solid ${cold ? themeMy65.colors.crimsonBorder : "rgba(255,255,255,0.10)"}`,
            padding: "14px 20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
          }}
        >
          <span style={{ fontSize: 15, fontWeight: 700, color: themeMy65.colors.textDim, letterSpacing: "0.16em" }}>
            COLD STORAGE // 冷宫搁置区 · 排序 #29
          </span>
        </div>

        {/* Sliding Hard-Owner Card */}
        <div
          style={{
            position: "absolute",
            left: 16,
            right: 16,
            top: 12 + cardY,
            height: 136,
            borderRadius: 18,
            padding: "20px 26px",
            background: cold
              ? "linear-gradient(135deg, rgba(44,24,26,0.95), rgba(16,14,18,0.96))"
              : "linear-gradient(135deg, rgba(32,35,44,0.95), rgba(16,18,24,0.96))",
            border: `1.6px solid ${cold ? themeMy65.colors.crimson : "rgba(255,255,255,0.22)"}`,
            boxShadow: "0 18px 40px rgba(0,0,0,0.62)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontFamily: themeMy65.fonts.serif, fontSize: 46, fontWeight: 900, color: cold ? "#C9B8B6" : themeMy65.colors.text }}>
              态度强硬 · 油盐不进
            </div>
            <div style={{ marginTop: 6, fontSize: 18, color: themeMy65.colors.textDim }}>
              沟通成本高 · 成交不确定性大
            </div>
          </div>
          {cold && <NoirStampSeal hitFrame={B.M10_COLD + 6} text="✕ 懒得推" tone="crimson" rotateDeg={-5} />}
        </div>
      </div>

      <SplitMiniCaptionBar cues={mini} accent="crimson" />
    </L3StageBox>
  );
};

/** M11: NEW AI STILL negotiation_table.jpg + animated sliding brass chess pieces */
const M11NegotiationTable: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < B.M11_START || frame >= B.M12_START) return null;

  // 18-frame (0.60s) native 1080P vertical Chongqing villa luxury transition B-roll!
  const brollDur = 18;
  const inBroll = frame < B.M11_START + brollDur;
  const enter = spring({ frame: frame - B.M11_START, fps, config: themeMy65.spring.smooth });
  const ex = interpolate(frame, [B.M12_START - 6, B.M12_START], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const seatP = spring({ frame: frame - (B.M11_BUYER - 18), fps, config: themeMy65.spring.smooth });
  const buyerLit = frame >= B.M11_BUYER;
  const leftX = interpolate(seatP, [0, 1], [115, 290]);
  const rightX = interpolate(seatP, [0, 1], [705, 530]);
  const kb = interpolate(frame, [B.M11_START, B.M12_START], [1.03, 1.11], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const mini: MiniCaptionCue[] = [
    { startFrame: B.M11_START + 18, endFrame: B.M11_BUYER - 2, text: "第二，你不强势，买家才敢坐到谈判桌前", highlight: "谈判桌前" },
    { startFrame: B.M11_BUYER, endFrame: B.M12_START - 2, text: "你才有机会见到真正的买家", highlight: "真正的买家" },
  ];

  return (
    <>
      <L3StageBox visible enterFrame={B.M11_START} exitFrame={B.M12_START} padding="0">
        <Img
          src={staticFile("my65/negotiation_table.jpg")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 48%",
            transform: `scale(${kb.toFixed(4)})`,
            filter: "brightness(0.76) contrast(1.12)",
          }}
        />
        <AbsoluteFill
          style={{
            background: "linear-gradient(180deg, rgba(8,10,15,0.54) 0%, rgba(8,10,15,0.22) 48%, rgba(8,10,15,0.82) 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            height: "100%",
            padding: "24px 30px 20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            opacity: enter * ex,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 19, fontWeight: 800, letterSpacing: "0.20em", color: themeMy65.colors.goldLight }}>
              LOGIC 02 / 03 · 坐上谈判桌
            </span>
            <span style={{ padding: "4px 12px", borderRadius: 999, backgroundColor: themeMy65.colors.goldSoft, border: `1px solid ${themeMy65.colors.goldBorder}`, fontSize: 14, fontWeight: 700, color: themeMy65.colors.goldLight }}>
              FACE TO FACE
            </span>
          </div>

          <svg width="820" height="290" viewBox="0 0 820 290" style={{ alignSelf: "center" }}>
            {/* Trajectory dashed lines */}
            <line x1="115" y1="145" x2="290" y2="145" stroke="rgba(232,227,217,0.45)" strokeWidth="2.5" strokeDasharray="6 6" />
            <line x1="705" y1="145" x2="530" y2="145" stroke="rgba(229,184,91,0.58)" strokeWidth="2.5" strokeDasharray="6 6" />

            {/* Obsidian center table diagram */}
            <rect
              x="336"
              y="64"
              width="148"
              height="162"
              rx="18"
              fill="rgba(9,11,16,0.88)"
              stroke={buyerLit ? "#F7DFA5" : "#E5B85B"}
              strokeWidth={buyerLit ? "3" : "1.8"}
            />
            {buyerLit && (
              <circle cx="410" cy="145" r={46 + Math.sin(frame / 6) * 5} fill="none" stroke="rgba(229,184,91,0.42)" strokeWidth="2" />
            )}
            <text x="410" y="138" textAnchor="middle" fill="#F7DFA5" fontSize="22" fontWeight="900">
              有效面谈
            </text>
            <text x="410" y="166" textAnchor="middle" fill="#E5B85B" fontSize="14" fontWeight="700" letterSpacing="1.5">
              TABLE LOCKED
            </text>

            {/* Left piece: 房东 */}
            <g transform={`translate(${leftX.toFixed(1)}, 145)`}>
              <circle r="38" fill="#1E222C" stroke="#E8E3D9" strokeWidth="3" />
              <text y="8" textAnchor="middle" fill="#F8F5EE" fontSize="22" fontWeight="900">
                房东
              </text>
            </g>

            {/* Right piece: 买家 */}
            <g transform={`translate(${rightX.toFixed(1)}, 145)`}>
              <circle r="38" fill="#E5B85B" stroke="#FFF4D4" strokeWidth="3" />
              <text y="8" textAnchor="middle" fill="#120F09" fontSize="22" fontWeight="900">
                买家
              </text>
            </g>
          </svg>

          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: themeMy65.fonts.serif,
                fontSize: 54,
                fontWeight: 900,
                color: buyerLit ? themeMy65.colors.gold : themeMy65.colors.text,
                textShadow: buyerLit ? `0 0 30px ${themeMy65.colors.goldGlow}` : "none",
              }}
            >
              不强势 → 才能见到真实买家
            </div>
          </div>

          <SplitMiniCaptionBar cues={mini} />
        </div>
      </L3StageBox>

      {/* Brief 0.60s crisp 1080P vertical Chongqing villa B-roll cutaway bridging M10 -> M11 */}
      {inBroll && (
        <Sequence from={B.M11_START} durationInFrames={brollDur}>
          <AbsoluteFill
            style={{
              zIndex: 24,
              opacity: interpolate(frame - B.M11_START, [0, 3, brollDur - 4, brollDur], [0, 1, 1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              backgroundColor: "#050609",
              pointerEvents: "none",
            }}
          >
            <OffthreadVideo
              src={staticFile("my65/broll/m11_zunjuebao.mp4")}
              muted
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "grayscale(0.55) sepia(0.28) contrast(1.22) brightness(0.55)",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 52,
                bottom: 430,
                fontFamily: themeMy65.fonts.serif,
                fontSize: 72,
                fontWeight: 900,
                color: themeMy65.colors.goldLight,
                textShadow: "0 6px 24px rgba(0,0,0,0.92)",
              }}
            >
              LOGIC 02 · 坐上谈判桌
            </div>
          </AbsoluteFill>
        </Sequence>
      )}
    </>
  );
};

/** M12: 破误区 态度软 ≠ 守不住底价 + 尾句 0面谈 = 0成交 转化漏斗 */
const M12MythAndFunnel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const showSplit = frame >= B.M12_START && frame < B.M12_MEET;
  const stamped = frame >= B.M12_STAMP;
  const stP = spring({ frame: frame - B.M12_STAMP, fps, config: themeMy65.spring.stamp });
  const zeroP = spring({ frame: frame - B.M12_ZERO, fps, config: themeMy65.spring.snappy });

  const mini: MiniCaptionCue[] = [
    { startFrame: B.M12_START + 2, endFrame: B.M12_STAMP - 2, text: "很多房东误以为态度软就守不住底价", highlight: "态度软" },
    { startFrame: B.M12_STAMP, endFrame: B.M12_MEET - 1, text: "其实刚好相反！", highlight: "刚好相反" },
  ];

  return (
    <>
      <L3StageBox visible={showSplit} enterFrame={B.M12_START} exitFrame={B.M12_MEET}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 19, fontWeight: 800, letterSpacing: "0.20em", color: themeMy65.colors.goldLight }}>
            MYTH BUSTER // 破除常见误区
          </span>
          <span style={{ fontSize: 15, fontWeight: 800, color: stamped ? themeMy65.colors.gold : themeMy65.colors.textDim }}>
            {stamped ? "其实刚好相反" : "房东常见担心"}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 18 }}>
          <div style={{ flex: 1, padding: "38px 20px", borderRadius: 22, backgroundColor: "rgba(232,227,217,0.09)", border: `1.2px solid ${themeMy65.colors.platinumBorder}`, textAlign: "center" }}>
            <div style={{ fontSize: 16, color: themeMy65.colors.platinumMuted, marginBottom: 8 }}>外在表现</div>
            <div style={{ fontFamily: themeMy65.fonts.serif, fontSize: 64, fontWeight: 900, color: themeMy65.colors.text }}>
              态度软
            </div>
          </div>

          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 24,
              backgroundColor: stamped ? "rgba(216,92,84,0.22)" : "rgba(255,255,255,0.06)",
              border: `2.5px solid ${stamped ? themeMy65.colors.crimson : themeMy65.colors.hairline}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 58,
              fontWeight: 900,
              color: stamped ? themeMy65.colors.crimsonLight : themeMy65.colors.textDim,
              transform: `scale(${stamped ? interpolate(stP, [0, 1], [1.45, 1]) : 1})`,
            }}
          >
            {stamped ? "≠" : "?"}
          </div>

          <div style={{ position: "relative", flex: 1, padding: "38px 20px", borderRadius: 22, backgroundColor: "rgba(255,255,255,0.04)", border: `1.2px solid ${stamped ? themeMy65.colors.crimsonBorder : themeMy65.colors.hairline}`, textAlign: "center" }}>
            <div style={{ fontSize: 16, color: themeMy65.colors.textDim, marginBottom: 8 }}>错误联想</div>
            <div style={{ fontFamily: themeMy65.fonts.serif, fontSize: 52, fontWeight: 900, color: stamped ? themeMy65.colors.textDim : themeMy65.colors.text, textDecoration: stamped ? "line-through" : "none", textDecorationColor: themeMy65.colors.crimson, textDecorationThickness: "4px" }}>
              守不住底价
            </div>
          </div>
        </div>

        <div
          style={{
            padding: "16px 24px",
            borderRadius: 16,
            backgroundColor: stamped ? themeMy65.colors.goldSoft : "rgba(255,255,255,0.03)",
            border: `1.2px solid ${stamped ? themeMy65.colors.gold : themeMy65.colors.hairline}`,
            textAlign: "center",
            fontSize: 24,
            fontWeight: 800,
            color: stamped ? themeMy65.colors.goldLight : themeMy65.colors.textDim,
          }}
        >
          {stamped ? "✓ 态度决定有没有面谈 · 原则决定守不守底价" : "态度柔软是否等于妥协让价？"}
        </div>

        <SplitMiniCaptionBar cues={mini} />
      </L3StageBox>

      {/* Fullscreen bottom punchline card: 0 面谈 = 0 成交 */}
      {frame >= B.M12_ZERO && (
        <div
          style={{
            position: "absolute",
            left: themeMy65.grid.left,
            width: themeMy65.grid.width,
            bottom: 392,
            padding: "22px 30px",
            borderRadius: 22,
            background: "linear-gradient(145deg, rgba(12,14,21,0.94), rgba(7,9,14,0.97))",
            border: `1.8px solid ${themeMy65.colors.gold}`,
            boxShadow: `0 22px 54px rgba(0,0,0,0.72), 0 0 28px ${themeMy65.colors.goldGlowSoft}`,
            opacity: zeroP,
            transform: `translateY(${interpolate(zeroP, [0, 1], [24, 0])}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 10,
            fontFamily: themeMy65.fonts.sans,
            zIndex: 18,
            pointerEvents: "none",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
              <span style={{ fontFamily: themeMy65.fonts.serif, fontSize: 64, fontWeight: 900, color: themeMy65.colors.text }}>
                0 面谈
              </span>
              <span style={{ fontSize: 48, fontWeight: 900, color: themeMy65.colors.gold }}>=</span>
              <span style={{ fontFamily: themeMy65.fonts.serif, fontSize: 70, fontWeight: 900, color: themeMy65.colors.gold, textShadow: `0 0 28px ${themeMy65.colors.goldGlow}` }}>
                0 成交
              </span>
            </div>
            <span style={{ fontSize: 20, fontWeight: 700, color: themeMy65.colors.textSub }}>
              人都见不到 · 底价无意义
            </span>
          </div>
          {/* Mini conversion funnel strip */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 16, fontWeight: 700 }}>
            <span style={{ padding: "4px 12px", borderRadius: 6, backgroundColor: "rgba(232,227,217,0.12)", color: themeMy65.colors.platinum }}>1. 挂牌曝光</span>
            <span style={{ color: themeMy65.colors.gold }}>→</span>
            <span style={{ padding: "4px 12px", borderRadius: 6, backgroundColor: "rgba(216,92,84,0.22)", border: `1px solid ${themeMy65.colors.crimson}`, color: themeMy65.colors.crimsonLight }}>2. 约谈断层 (0)</span>
            <span style={{ color: themeMy65.colors.textDim }}>→</span>
            <span style={{ padding: "4px 12px", borderRadius: 6, backgroundColor: "rgba(255,255,255,0.05)", color: themeMy65.colors.textDim }}>3. 签约成交 (0)</span>
          </div>
        </div>
      )}
    </>
  );
};

export const My65Part1A: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const env = MY65_VOICE_ENV.part1a;

  const sideAMood = frame >= B.M08_START && frame < B.M09_START ? 1 : 0;
  const dangerMood = frame >= B.M10_START && frame < B.M11_START ? 1 : 0;

  // ALL non-fullscreen modes >= 492x656!
  const cameraCues: My65CameraCue[] = [
    { fromFrame: 0, mode: "splitGold", tag: "LOGIC // 底层原理", scaleFrom: 1.00, scaleTo: 1.05 },
    { fromFrame: B.M07_START, mode: "fullClose", hardCut: true, scaleFrom: 1.06, scaleTo: 1.12 },
    { fromFrame: B.M08_START, mode: "splitSoft", tag: "LOGIC 01 · 温和沟通", scaleFrom: 1.00, scaleTo: 1.04 },
    { fromFrame: B.M09_START, mode: "portraitLeft", tag: "LIVE · 一杆秤", scaleFrom: 1.06, scaleTo: 1.10 },
    { fromFrame: B.M10_START, mode: "splitDanger", tag: "WARNING · 反面姿态", scaleFrom: 1.01, scaleTo: 1.06 },
    { fromFrame: B.M11_START, mode: "splitGold", tag: "LOGIC 02 · 坐上谈判桌", scaleFrom: 1.00, scaleTo: 1.05 },
    { fromFrame: B.M12_START, mode: "splitGold", tag: "MYTH · 破除误区", scaleFrom: 1.01, scaleTo: 1.05 },
    { fromFrame: B.M12_MEET, mode: "full", hardCut: true, scaleFrom: 1.01, scaleTo: 1.06 },
  ];

  const fullCaptions: FullCaptionCue[] = [
    {
      startFrame: B.M07_START,
      endFrame: B.M08_START - 2,
      eyebrow: "LOGIC → ACTION",
      lines: [
        [{ text: "想明白这一点啊，" }],
        [{ text: "后面三步才能" }, { text: "演得自然", highlight: true }],
      ],
    },
    {
      startFrame: B.M12_MEET,
      endFrame: B.M12_ZERO - 2,
      eyebrow: "FACE TO FACE",
      lines: [
        [{ text: "只要中介觉得你好商量" }],
        [{ text: "就愿意把客户" }, { text: "约来面谈", highlight: true }],
      ],
    },
  ];

  const c3 = Math.min(B.M09_PRIO - 20, B.M09_CHIP2 + 24);
  const sfx = [
    { file: "v65/sfx/syn_chapter_gong.wav", from: 0, vol: 0.42 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M06_EQ - 2, vol: 0.28 },
    { file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3", from: B.M07_START - 3, vol: 0.22 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M08_REC - 2, vol: 0.28 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M08_REC + 5, vol: 0.28 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M08_REC + 11, vol: 0.30 },
    { file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3", from: B.M09_START - 4, vol: 0.24 },
    { file: "v65/sfx/syn_brass_clink.wav", from: B.M09_CHIP1 - 2, vol: 0.32 },
    { file: "v65/sfx/syn_brass_clink.wav", from: B.M09_CHIP2 - 2, vol: 0.32 },
    { file: "v65/sfx/syn_brass_clink.wav", from: c3 - 2, vol: 0.34 },
    { file: "v65/sfx/syn_gold_shimmer.wav", from: B.M09_PRIO - 2, vol: 0.22 },
    { file: "v65/sfx/syn_deal_lost.wav", from: B.M10_COLD - 2, vol: 0.34 },
    { file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3", from: B.M11_START - 2, vol: 0.22 },
    { file: "v65/sfx/fs_546121_Board-Start-mp3.mp3", from: B.M11_BUYER - 4, vol: 0.34 },
    { file: "v65/sfx/fs_470710_traditional-stamp-wav.mp3", from: B.M12_STAMP - 15, vol: 0.42 },
    { file: "v65/sfx/syn_sub_drop.wav", from: B.M12_ZERO - 2, vol: 0.36 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: themeMy65.colors.bgPure, overflow: "hidden" }}>
      <FontLoader />
      <IsolatedObsidianBackdrop
        sideAMood={sideAMood}
        dangerMood={dangerMood}
        watermark="理"
        globalFrame={B.globalStart + frame}
      />

      <PureSpeakerWindow
        videoFile="my65/full/part1a_speaker.mp4"
        startFrame={B.lead}
        durationFrames={B.speakerFrames}
        cues={cameraCues}
        voiceEnv={env}
      />

      <M06Equation />
      <M08LogicOne />
      <M09GoldScaleL4 />
      <M10ColdStorage />
      <M11NegotiationTable />
      <M12MythAndFunnel />
      <FullscreenWordCaptions cues={fullCaptions} />

      <My65ChapterCurtain
        durationFrames={B.lead}
        brollFile="my65/broll/ch1_qiyuan.mp4"
        eyebrow="CHAPTER 01 // CORE LOGIC"
        bigNum="01"
        title="底层逻辑"
        subtitle="为什么看起来弱一点，反而卖更高价？"
      />

      <My65ChapterHeader activeChapter={1} sheenAtFrame={4} />
      <My65RightRuler globalStartFrame={B.globalStart} totalFullFrames={MY65_BEATS.TOTAL_FULL_FRAMES} />

      {/* Seamless pre-mixed Act 1A luxury piano + low editorial pulse with sidechain ducking */}
      <Audio
        src={staticFile("my65/audio/bgm_part1a.mp3")}
        volume={(f) => {
          const fi = interpolate(f, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const fo = interpolate(f, [durationInFrames - 18, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return 0.165 * sidechainDuck(env, f, 0.36) * fi * fo;
        }}
      />

      {sfx.map((c, i) => (
        <Sequence key={i} from={Math.max(0, c.from)}>
          <Audio src={staticFile(c.file)} volume={c.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
