import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FontLoader } from "../../components/FontLoader";
import { themeV65 } from "../themeV65";
import {
  ChapterTitleCurtain,
  FastFilmPolish,
  FastFloatingDust,
  FastFramelessCaptions,
  FastObsidianBackdrop,
  FullChapterHeader,
  FullRightRuler,
  SimpleCaptionCue,
} from "./FastNoirChrome";
import { CameraCue, FlexibleSpeakerWindow } from "./FlexibleSpeakerWindow";
import { FULL_BEATS, FULL_VOICE_ENV } from "./fullTiming";

const B = FULL_BEATS.part1a;

/** Reusable stage container aligned strictly with upper speaker frame (left:52, width:880, top:854, height:686) */
const SplitCardBox: React.FC<{
  visible: boolean;
  enterFrame: number;
  exitFrame: number;
  borderColor?: string;
  bg?: string;
  children: React.ReactNode;
}> = ({
  visible,
  enterFrame,
  exitFrame,
  borderColor = themeV65.colors.goldBorder,
  bg = "linear-gradient(160deg, rgba(16,19,27,0.94) 0%, rgba(9,11,16,0.96) 100%)",
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!visible) return null;

  const p = spring({ frame: frame - enterFrame, fps, config: themeV65.spring.smooth });
  const ex = interpolate(frame, [exitFrame - 7, exitFrame], [1, 0], {
    easing: themeV65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: themeV65.grid.left,
        top: themeV65.grid.splitStageTop,
        width: themeV65.grid.width,
        height: themeV65.grid.splitStageHeight,
        borderRadius: 28,
        overflow: "hidden",
        background: bg,
        border: `1.5px solid ${borderColor}`,
        boxShadow: "0 28px 70px rgba(0,0,0,0.62)",
        padding: "28px 32px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        opacity: p * ex,
        transform: `translateY(${interpolate(p, [0, 1], [38, 0])}px)`,
        fontFamily: themeV65.fonts.sans,
        pointerEvents: "none",
        zIndex: 9,
      }}
    >
      {children}
    </div>
  );
};

/** M06: 反常识等式 姿态弱一点 ⇄ 卖价高一点 ? */
const M06CounterIntuition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const show = frame >= B.M06_START && frame < B.M07_START;
  const eqP = spring({ frame: frame - B.M06_EQ, fps, config: themeV65.spring.snappy });
  const qPulse = 1 + Math.sin(frame / 14) * 0.04;

  return (
    <SplitCardBox visible={show} enterFrame={B.M06_START} exitFrame={B.M07_START}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 20, fontWeight: 800, letterSpacing: "0.22em", color: themeV65.colors.goldLight }}>
          01 // 核心底层逻辑
        </span>
        <span style={{ fontSize: 16, fontWeight: 700, color: themeV65.colors.textDim, letterSpacing: "0.14em" }}>
          COUNTER-INTUITIVE
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 22, marginTop: 10 }}>
        <div
          style={{
            padding: "24px 28px",
            borderRadius: 20,
            background: "rgba(232,227,217,0.07)",
            border: `1px solid ${themeV65.colors.platinumBorder}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontFamily: themeV65.fonts.serif, fontSize: 56, fontWeight: 900, color: themeV65.colors.platinum }}>
            姿态看起来弱一点
          </span>
          <span style={{ fontSize: 20, color: themeV65.colors.platinumMuted, fontWeight: 700 }}>
            INPUT
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 18, paddingLeft: 18, opacity: eqP }}>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 18,
              background: themeV65.colors.goldSoft,
              border: `1.5px solid ${themeV65.colors.gold}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 38,
              fontWeight: 900,
              color: themeV65.colors.gold,
            }}
          >
            ⇄
          </div>
          <span style={{ fontSize: 26, fontWeight: 700, color: themeV65.colors.goldLight, letterSpacing: "0.08em" }}>
            为什么反而能换来
          </span>
          <span
            style={{
              marginLeft: "auto",
              fontFamily: themeV65.fonts.serif,
              fontSize: 78,
              fontWeight: 900,
              color: themeV65.colors.gold,
              transform: `scale(${qPulse})`,
              textShadow: `0 0 32px ${themeV65.colors.goldGlow}`,
            }}
          >
            ？
          </span>
        </div>

        <div
          style={{
            padding: "26px 28px",
            borderRadius: 20,
            background: "rgba(229,184,91,0.14)",
            border: `1.5px solid ${themeV65.colors.gold}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            opacity: eqP,
            transform: `translateY(${interpolate(eqP, [0, 1], [24, 0])}px)`,
          }}
        >
          <span
            style={{
              fontFamily: themeV65.fonts.serif,
              fontSize: 62,
              fontWeight: 900,
              color: themeV65.colors.gold,
              textShadow: `0 0 32px ${themeV65.colors.goldGlow}`,
            }}
          >
            卖出更高的价格
          </span>
          <span style={{ fontSize: 20, color: themeV65.colors.goldLight, fontWeight: 800 }}>
            OUTPUT ↑
          </span>
        </div>
      </div>

      <div style={{ fontSize: 18, color: themeV65.colors.textDim, letterSpacing: "0.08em" }}>
        三大底层博弈原理 · 逐一拆解
      </div>
    </SplitCardBox>
  );
};

/** M08: LOGIC 01/03 态度和善 -> 中介重点推荐 (3金星点亮) */
const M08LogicOneCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const show = frame >= B.M08_START && frame < B.M09_START;
  const recP = spring({ frame: frame - B.M08_REC, fps, config: themeV65.spring.snappy });

  return (
    <SplitCardBox
      visible={show}
      enterFrame={B.M08_START}
      exitFrame={B.M09_START}
      borderColor={themeV65.colors.platinumBorder}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: "0.20em", color: themeV65.colors.platinum }}>
          LOGIC 01 / 03 · 中介驱动力
        </span>
        <span style={{ fontSize: 17, color: themeV65.colors.platinumMuted }}>柔和沟通</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            padding: "28px 30px",
            borderRadius: 22,
            background: "rgba(232,227,217,0.08)",
            border: `1px solid ${themeV65.colors.platinumBorder}`,
          }}
        >
          <div style={{ fontSize: 18, color: themeV65.colors.platinumMuted, marginBottom: 8 }}>
            第一步姿态
          </div>
          <div style={{ fontFamily: themeV65.fonts.serif, fontSize: 64, fontWeight: 900, color: themeV65.colors.text }}>
            态度和善 · 好沟通
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, opacity: recP }}>
          <div style={{ height: 2, flex: 1, background: `linear-gradient(90deg, rgba(229,184,91,0), ${themeV65.colors.gold})` }} />
          <span style={{ fontSize: 22, fontWeight: 800, color: themeV65.colors.goldLight, letterSpacing: "0.14em" }}>
            触发主推机制 ▼
          </span>
          <div style={{ height: 2, flex: 1, background: `linear-gradient(90deg, ${themeV65.colors.gold}, rgba(229,184,91,0))` }} />
        </div>

        <div
          style={{
            padding: "28px 30px",
            borderRadius: 22,
            background: "rgba(229,184,91,0.16)",
            border: `1.5px solid ${themeV65.colors.gold}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            opacity: recP,
            transform: `translateY(${interpolate(recP, [0, 1], [26, 0])}px)`,
          }}
        >
          <div>
            <div style={{ fontSize: 18, color: themeV65.colors.goldLight, marginBottom: 6 }}>结果回报</div>
            <div style={{ fontFamily: themeV65.fonts.serif, fontSize: 60, fontWeight: 900, color: themeV65.colors.gold }}>
              中介重点推荐
            </div>
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            {[0, 1, 2].map((i) => {
              const sp = spring({ frame: frame - (B.M08_REC + 5 + i * 5), fps, config: themeV65.spring.stamp });
              return (
                <svg
                  key={i}
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  style={{ opacity: sp, transform: `scale(${interpolate(sp, [0, 1], [0.4, 1])})` }}
                >
                  <polygon
                    points="12,2 15.1,8.3 22,9.3 17,14.1 18.2,21 12,17.7 5.8,21 7,14.1 2,9.3 8.9,8.3"
                    fill={themeV65.colors.gold}
                  />
                </svg>
              );
            })}
          </div>
        </div>
      </div>

      <div style={{ fontSize: 18, color: themeV65.colors.textSub }}>
        把中介变成你的“外置销售团队”，而不是对立面
      </div>
    </SplitCardBox>
  );
};

/** M09: AI Noir Gold Scale Full-Stage (PIP top-left + gold_scale.jpg + 30+ counter + 3 golden chips) */
const M09GoldScaleStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < B.M09_START || frame >= B.M10_START) return null;

  const fi = interpolate(frame, [B.M09_START, B.M09_START + 10], [0, 1], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fo = interpolate(frame, [B.M10_START - 8, B.M10_START], [1, 0], {
    easing: themeV65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const kb = interpolate(frame, [B.M09_START, B.M10_START], [1.03, 1.14], {
    easing: themeV65.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const countVal = Math.round(
    interpolate(
      spring({ frame: frame - (B.M09_START + 12), fps, config: { damping: 28, stiffness: 65 } }),
      [0, 1],
      [0, 30]
    )
  );
  const c1 = spring({ frame: frame - B.M09_CHIP1, fps, config: themeV65.spring.snappy });
  const c2 = spring({ frame: frame - B.M09_CHIP2, fps, config: themeV65.spring.snappy });
  const c3 = spring({ frame: frame - (B.M09_CHIP2 + 24), fps, config: themeV65.spring.snappy });
  const prio = spring({ frame: frame - B.M09_PRIO, fps, config: themeV65.spring.stamp });

  return (
    <>
      {/* Backdrop behind Top-Left PIP (zIndex: 3) */}
      <AbsoluteFill
        style={{
          backgroundColor: themeV65.colors.bgPure,
          opacity: fi * fo,
          overflow: "hidden",
          zIndex: 3,
        }}
      >
        <Img
          src={staticFile("v65/gold_scale.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 34%",
            transform: `translateY(-50px) scale(${kb})`,
            filter: "contrast(1.08) brightness(0.95)",
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(5,6,9,0.40) 0%, rgba(5,6,9,0) 20%, rgba(5,6,9,0) 48%, rgba(5,6,9,0.82) 64%, rgba(5,6,9,0.97) 78%)",
          }}
        />
      </AbsoluteFill>

      {/* Foreground Overlay in lower dark void (zIndex: 12) */}
      <div
        style={{
          position: "absolute",
          left: themeV65.grid.left,
          width: themeV65.grid.width,
          bottom: 356,
          opacity: fi * fo,
          display: "flex",
          flexDirection: "column",
          gap: 18,
          fontFamily: themeV65.fonts.sans,
          pointerEvents: "none",
          zIndex: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
          <span
            style={{
              fontFamily: themeV65.fonts.serif,
              fontSize: 96,
              fontWeight: 900,
              color: themeV65.colors.gold,
              fontVariantNumeric: "tabular-nums",
              lineHeight: 0.95,
              textShadow: `0 0 36px ${themeV65.colors.goldGlow}`,
            }}
          >
            {countVal}+
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: 34, fontWeight: 800, color: themeV65.colors.text }}>
              中介每天对接几十位房东
            </span>
            <span style={{ fontSize: 22, color: themeV65.colors.goldLight, letterSpacing: "0.10em" }}>
              心里都有一杆精准的秤
            </span>
          </div>
        </div>

        {/* 3 Golden Weight Chips */}
        <div style={{ display: "flex", gap: 14 }}>
          {[
            { p: c1, num: "01", label: "容易成交" },
            { p: c2, num: "02", label: "配合度高" },
            { p: c3, num: "03", label: "不难缠" },
          ].map((it) => (
            <div
              key={it.num}
              style={{
                flex: 1,
                padding: "18px 18px",
                borderRadius: 16,
                background: "rgba(12,15,22,0.92)",
                border: `1.2px solid ${themeV65.colors.goldBorder}`,
                opacity: it.p,
                transform: `translateY(${interpolate(it.p, [0, 1], [28, 0])}px)`,
                display: "flex",
                flexDirection: "column",
                gap: 6,
              }}
            >
              <span style={{ fontSize: 15, fontWeight: 800, color: themeV65.colors.gold, fontVariantNumeric: "tabular-nums" }}>
                砝码 {it.num}
              </span>
              <span style={{ fontFamily: themeV65.fonts.serif, fontSize: 36, fontWeight: 900, color: themeV65.colors.text }}>
                {it.label}
              </span>
            </div>
          ))}
        </div>

        {/* Priority #1 Stamp */}
        <div
          style={{
            padding: "16px 24px",
            borderRadius: 16,
            background: `linear-gradient(90deg, rgba(229,184,91,0.24), rgba(14,17,24,0.92))`,
            border: `1.5px solid ${themeV65.colors.gold}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: prio,
            transform: `translateY(${interpolate(prio, [0, 1], [20, 0])}px)`,
          }}
        >
          <span style={{ fontSize: 26, fontWeight: 800, color: themeV65.colors.goldLight }}>
            PRIORITY #1 · 主动带客 · 优先推广
          </span>
          <span
            style={{
              padding: "4px 12px",
              borderRadius: 8,
              background: themeV65.colors.gold,
              color: themeV65.colors.inkDark,
              fontSize: 17,
              fontWeight: 900,
            }}
          >
            天平倾斜
          </span>
        </div>
      </div>
    </>
  );
};

/** M10: 反面对比 态度强硬油盐不进 -> 搁置区 / ✕ 懒得费力推 */
const M10HardRejectCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const show = frame >= B.M10_START && frame < B.M11_START;
  const coldP = spring({ frame: frame - B.M10_COLD, fps, config: themeV65.spring.stamp });

  return (
    <SplitCardBox
      visible={show}
      enterFrame={B.M10_START}
      exitFrame={B.M11_START}
      borderColor="rgba(214,90,82,0.52)"
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 20, fontWeight: 800, letterSpacing: "0.20em", color: themeV65.colors.probeRed }}>
          WARNING // 反面案例
        </span>
        <span style={{ fontSize: 16, color: themeV65.colors.textDim }}>LOW PRIORITY</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <div
          style={{
            padding: "26px 28px",
            borderRadius: 20,
            background: "rgba(214,90,82,0.12)",
            border: "1.5px solid rgba(214,90,82,0.55)",
          }}
        >
          <div style={{ fontSize: 18, color: themeV65.colors.probeRed, fontWeight: 700, marginBottom: 6 }}>
            错误姿态
          </div>
          <div style={{ fontFamily: themeV65.fonts.serif, fontSize: 58, fontWeight: 900, color: themeV65.colors.text }}>
            态度强硬 · 油盐不进
          </div>
        </div>

        <div
          style={{
            padding: "28px 28px",
            borderRadius: 20,
            background: "rgba(255,255,255,0.04)",
            border: "1px dashed rgba(255,255,255,0.22)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            opacity: coldP,
            transform: `translateY(${interpolate(coldP, [0, 1], [-18, 0])}px)`,
          }}
        >
          <div>
            <div style={{ fontSize: 20, color: themeV65.colors.textDim, marginBottom: 6 }}>
              房源落入冷宫 / 搁置区
            </div>
            <div style={{ fontSize: 38, fontWeight: 900, color: themeV65.colors.textSub }}>
              除非价格优势极大
            </div>
          </div>

          <div
            style={{
              padding: "14px 22px",
              borderRadius: 12,
              background: themeV65.colors.probeRedSoft,
              border: `2px solid ${themeV65.colors.probeRed}`,
              transform: `rotate(-3deg) scale(${interpolate(coldP, [0, 1], [1.4, 1])})`,
              fontSize: 26,
              fontWeight: 900,
              color: themeV65.colors.probeRed,
            }}
          >
            ✕ 懒得费力推
          </div>
        </div>
      </div>

      <div style={{ fontSize: 18, color: themeV65.colors.textDim }}>
        强势换不来尊重，只会让中介绕开你的房子
      </div>
    </SplitCardBox>
  );
};

/** M11: LOGIC 02/03 建筑俯视 SVG 谈判桌动画 (房东 & 真实买家落座面谈) */
const M11NegotiationTable: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const show = frame >= B.M11_START && frame < B.M12_START;

  const ownerP = spring({ frame: frame - (B.M11_START + 10), fps, config: themeV65.spring.snappy });
  const buyerP = spring({ frame: frame - B.M11_BUYER, fps, config: themeV65.spring.snappy });

  return (
    <SplitCardBox visible={show} enterFrame={B.M11_START} exitFrame={B.M12_START}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 21, fontWeight: 800, letterSpacing: "0.20em", color: themeV65.colors.goldLight }}>
          LOGIC 02 / 03 · 促成面谈
        </span>
        <span style={{ fontSize: 16, color: themeV65.colors.textDim }}>THE TABLE</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        {/* Architectural Overhead SVG Negotiation Table */}
        <svg width="780" height="260" viewBox="0 0 780 260" fill="none">
          {/* Ambient table glow */}
          <ellipse cx="390" cy="130" rx="220" ry="78" fill="rgba(229,184,91,0.08)" />
          {/* Monolithic obsidian executive table */}
          <rect
            x="230"
            y="72"
            width="320"
            height="116"
            rx="24"
            fill="#12151E"
            stroke={themeV65.colors.gold}
            strokeWidth="2.5"
          />
          <rect
            x="246"
            y="86"
            width="288"
            height="88"
            rx="16"
            fill="rgba(229,184,91,0.05)"
            stroke="rgba(229,184,91,0.30)"
            strokeDasharray="6 6"
          />
          <text
            x="390"
            y="124"
            textAnchor="middle"
            fill={themeV65.colors.goldLight}
            fontSize="24"
            fontWeight="900"
            letterSpacing="4"
          >
            谈判桌
          </text>
          <text
            x="390"
            y="152"
            textAnchor="middle"
            fill={themeV65.colors.textSub}
            fontSize="14"
            fontWeight="700"
            letterSpacing="2"
          >
            {buyerP > 0.6 ? "● 有效面谈已建立" : "等待真实买家入座"}
          </text>

          {/* Left Token: Owner (gliding in from left) */}
          <g
            transform={`translate(${interpolate(ownerP, [0, 1], [-80, 0])}, 0)`}
            opacity={ownerP}
          >
            <circle cx="130" cy="130" r="46" fill="#181C26" stroke={themeV65.colors.platinum} strokeWidth="2.5" />
            <text x="130" y="126" textAnchor="middle" fill={themeV65.colors.text} fontSize="22" fontWeight="800">
              房东
            </text>
            <text x="130" y="148" textAnchor="middle" fill={themeV65.colors.platinumMuted} fontSize="13" fontWeight="700">
              不强势
            </text>
            <line x1="178" y1="130" x2="224" y2="130" stroke={themeV65.colors.platinum} strokeWidth="2" strokeDasharray="4 4" />
          </g>

          {/* Right Token: Real Buyer (gliding in from right) */}
          <g
            transform={`translate(${interpolate(buyerP, [0, 1], [90, 0])}, 0)`}
            opacity={buyerP}
          >
            <circle cx="650" cy="130" r="46" fill="rgba(229,184,91,0.18)" stroke={themeV65.colors.gold} strokeWidth="3" />
            <text x="650" y="126" textAnchor="middle" fill={themeV65.colors.goldLight} fontSize="20" fontWeight="900">
              真买家
            </text>
            <text x="650" y="148" textAnchor="middle" fill={themeV65.colors.text} fontSize="13" fontWeight="700">
              敢上桌
            </text>
            <line x1="556" y1="130" x2="602" y2="130" stroke={themeV65.colors.gold} strokeWidth="2.5" />
          </g>
        </svg>

        <div style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ fontFamily: themeV65.fonts.serif, fontSize: 52, fontWeight: 900, color: themeV65.colors.text }}>
            不强势，买家才敢<span style={{ color: themeV65.colors.gold }}>坐上谈判桌</span>
          </div>
          <div style={{ fontSize: 22, color: themeV65.colors.textSub }}>
            你才有机会见到手里真有钱、真想买的意向客户
          </div>
        </div>
      </div>

      <div style={{ fontSize: 18, color: themeV65.colors.goldLight, letterSpacing: "0.08em" }}>
        成交的前提，永远是先把人约到桌前
      </div>
    </SplitCardBox>
  );
};

/** M12: 破误区 态度软 ≠ 守不住底价 + 全屏漏斗 0面谈=0成交 */
const M12MythAndFunnel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const showMyth = frame >= B.M12_START && frame < B.M12_MEET;
  const stampP = spring({ frame: frame - B.M12_STAMP, fps, config: themeV65.spring.stamp });
  const strikeW = interpolate(frame, [B.M12_STAMP + 3, B.M12_STAMP + 15], [0, 100], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const showZero = frame >= B.M12_ZERO && frame < B.duration - 4;
  const zeroP = spring({ frame: frame - B.M12_ZERO, fps, config: themeV65.spring.stamp });

  return (
    <>
      <SplitCardBox visible={showMyth} enterFrame={B.M12_START} exitFrame={B.M12_MEET}>
        <span style={{ fontSize: 20, fontWeight: 800, letterSpacing: "0.20em", color: themeV65.colors.goldLight }}>
          MYTH BUSTER // 常见误区拆解
        </span>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ padding: "22px 26px", borderRadius: 18, background: "rgba(232,227,217,0.08)", border: `1px solid ${themeV65.colors.platinumBorder}` }}>
            <span style={{ fontFamily: themeV65.fonts.serif, fontSize: 56, fontWeight: 900, color: themeV65.colors.platinum }}>
              态度柔和好商量
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{
                width: 82,
                height: 82,
                borderRadius: 20,
                background: stampP > 0.05 ? themeV65.colors.probeRedSoft : "rgba(255,255,255,0.06)",
                border: `2.5px solid ${stampP > 0.05 ? themeV65.colors.probeRed : themeV65.colors.hairline}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 54,
                fontWeight: 900,
                color: stampP > 0.05 ? themeV65.colors.probeRed : themeV65.colors.textDim,
                transform: `scale(${stampP > 0.05 ? interpolate(stampP, [0, 1], [1.55, 1]) : 0.92})`,
              }}
            >
              ≠
            </div>
            <span style={{ fontSize: 32, fontWeight: 900, color: stampP > 0.05 ? themeV65.colors.gold : themeV65.colors.textSub }}>
              {stampP > 0.05 ? "其实刚好相反！" : "是否意味着…"}
            </span>
          </div>

          <div style={{ padding: "22px 26px", borderRadius: 18, background: "rgba(255,255,255,0.04)", border: `1px solid ${themeV65.colors.hairline}`, opacity: interpolate(stampP, [0, 1], [1, 0.55]) }}>
            <span style={{ position: "relative", display: "inline-block", fontFamily: themeV65.fonts.serif, fontSize: 56, fontWeight: 900, color: themeV65.colors.text }}>
              守不住底价
              <div
                style={{
                  position: "absolute",
                  left: -4,
                  top: "52%",
                  height: 5,
                  width: `calc(${strikeW}% + 8px)`,
                  background: themeV65.colors.probeRed,
                  opacity: strikeW > 1 ? 0.95 : 0,
                }}
              />
            </span>
          </div>
        </div>

        <div style={{ fontSize: 18, color: themeV65.colors.textSub }}>
          软的是姿态，硬的是心里锁死的数字
        </div>
      </SplitCardBox>

      {/* Fullscreen Golden Conclusion Bar on M12_ZERO */}
      {showZero && (
        <div
          style={{
            position: "absolute",
            left: themeV65.grid.left,
            width: themeV65.grid.width,
            bottom: 356,
            padding: "24px 30px",
            borderRadius: 22,
            background: "rgba(10,12,18,0.92)",
            border: `1.5px solid ${themeV65.colors.gold}`,
            boxShadow: `0 22px 54px rgba(0,0,0,0.65), 0 0 28px ${themeV65.colors.goldGlowSoft}`,
            opacity: zeroP,
            transform: `translateY(${interpolate(zeroP, [0, 1], [28, 0])}px)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontFamily: themeV65.fonts.sans,
            zIndex: 13,
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
            <span style={{ fontFamily: themeV65.fonts.serif, fontSize: 58, fontWeight: 900, color: themeV65.colors.text }}>
              0 面谈
            </span>
            <span style={{ fontSize: 44, fontWeight: 900, color: themeV65.colors.gold }}>=</span>
            <span style={{ fontFamily: themeV65.fonts.serif, fontSize: 64, fontWeight: 900, color: themeV65.colors.gold }}>
              0 成交
            </span>
          </div>
          <span style={{ fontSize: 21, fontWeight: 700, color: themeV65.colors.textSub }}>
            见不到人 · 底价毫无意义
          </span>
        </div>
      )}
    </>
  );
};

export const FullPart1A: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const cameraCues: CameraCue[] = [
    { fromFrame: 0, mode: "splitGold", tag: "LOGIC // 底层原理", scaleFrom: 1.03, scaleTo: 1.07 },
    { fromFrame: B.M07_START, mode: "fullClose", hardCut: true, scaleFrom: 1.12, scaleTo: 1.17 },
    { fromFrame: B.M08_START, mode: "splitSoft", tag: "LOGIC 01 · 温和沟通", scaleFrom: 1.02, scaleTo: 1.06 },
    { fromFrame: B.M09_START, mode: "pip", scaleFrom: 1.42, scaleTo: 1.45 },
    { fromFrame: B.M10_START, mode: "splitDanger", tag: "WARNING · 反面姿态", scaleFrom: 1.06, scaleTo: 1.11 },
    { fromFrame: B.M11_START, mode: "splitGold", tag: "LOGIC 02 · 坐上谈判桌", scaleFrom: 1.03, scaleTo: 1.08 },
    { fromFrame: B.M12_START, mode: "splitGold", tag: "MYTH · 破除误区", scaleFrom: 1.06, scaleTo: 1.10 },
    { fromFrame: B.M12_MEET, mode: "full", hardCut: true, scaleFrom: 1.06, scaleTo: 1.13 },
  ];

  const captions: SimpleCaptionCue[] = [
    {
      startFrame: B.M07_START,
      endFrame: B.M08_START - 2,
      eyebrow: "LOGIC → ACTION",
      text: "想明白这一点，后面的三步你才能演得自然",
      highlight: "演得自然",
    },
    {
      startFrame: B.M12_MEET,
      endFrame: B.M12_ZERO - 2,
      text: "只要中介觉得你好商量，就愿意把客户约过来面谈",
      highlight: "约过来面谈",
    },
  ];

  const sfx = [
    { file: "v65/sfx/syn_chapter_gong.wav", fromFrame: 0, volume: 0.44 },
    { file: "v65/sfx/syn_lux_tick.wav", fromFrame: B.M06_EQ - 2, volume: 0.28 },
    { file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3", fromFrame: B.M07_START - 3, volume: 0.22 },
    { file: "v65/sfx/syn_lux_tick.wav", fromFrame: B.M08_REC - 2, volume: 0.30 },
    { file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3", fromFrame: B.M09_START - 4, volume: 0.24 },
    { file: "v65/sfx/syn_brass_clink.wav", fromFrame: B.M09_CHIP1 - 2, volume: 0.32 },
    { file: "v65/sfx/syn_brass_clink.wav", fromFrame: B.M09_CHIP2 - 2, volume: 0.32 },
    { file: "v65/sfx/syn_brass_clink.wav", fromFrame: B.M09_CHIP2 + 22, volume: 0.34 },
    { file: "v65/sfx/syn_gold_shimmer.wav", fromFrame: B.M09_PRIO - 2, volume: 0.20 },
    { file: "v65/sfx/syn_deal_lost.wav", fromFrame: B.M10_COLD - 2, volume: 0.34 },
    { file: "v65/sfx/fs_546121_Board-Start-mp3.mp3", fromFrame: B.M11_BUYER - 4, volume: 0.34 },
    { file: "v65/sfx/fs_470710_traditional-stamp-wav.mp3", fromFrame: B.M12_STAMP - 15, volume: 0.44 },
    { file: "v65/sfx/syn_sub_drop.wav", fromFrame: B.M12_ZERO - 2, volume: 0.34 },
  ];

  const sideAMood = frame >= B.M08_START && frame < B.M09_START ? 1 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: themeV65.colors.bgPure, overflow: "hidden" }}>
      <FontLoader />
      <FastObsidianBackdrop sideAMood={sideAMood} watermark="理" globalFrame={B.globalStart + frame} />

      {/* M09 AI Noir Scale Backdrop (behind PIP) */}
      <M09GoldScaleStage />

      <FlexibleSpeakerWindow
        videoFile="v65/full/part1a_speaker.mp4"
        startFrame={B.lead}
        durationFrames={B.speakerFrames}
        cues={cameraCues}
        voiceEnv={FULL_VOICE_ENV.part1a}
      />

      <M06CounterIntuition />
      <M08LogicOneCard />
      <M10HardRejectCard />
      <M11NegotiationTable />
      <M12MythAndFunnel />
      <FastFramelessCaptions cues={captions} />

      {/* Chapter 01 Curtain (f0..f24) */}
      <ChapterTitleCurtain
        durationFrames={B.lead}
        brollFile="v65/broll_qiyuan.mp4"
        eyebrow="CHAPTER 01 // CORE LOGIC"
        bigNum="01"
        title="底层逻辑"
        subtitle="为什么看起来弱一点，反而卖更高价？"
      />

      <FullRightRuler globalStartFrame={B.globalStart} totalFullFrames={FULL_BEATS.TOTAL_FULL_FRAMES} />
      <FullChapterHeader activeChapter={1} sheenAtFrame={4} />
      <FastFloatingDust intensity={0.68} tintPlatinum={sideAMood} globalFrame={B.globalStart + frame} />
      <FastFilmPolish sideAMood={sideAMood} globalFrame={B.globalStart + frame} />

      {/* Steady Luxury Business Ambient Pulse Bed (2 loops of 45s = 90s covers 70s cleanly!) */}
      {[0, 1350].map((fromF) => (
        <Sequence key={fromF} from={fromF} durationInFrames={Math.min(1350, durationInFrames - fromF)}>
          <Audio
            src={staticFile("v65/sfx/syn_editorial_bed_45s.wav")}
            volume={(f) => {
              const gF = fromF + f;
              const fi = interpolate(gF, [0, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              const fo = interpolate(gF, [durationInFrames - 20, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              return 0.145 * fi * fo;
            }}
          />
        </Sequence>
      ))}

      {sfx.map((c, i) => (
        <Sequence key={i} from={Math.max(0, c.fromFrame)}>
          <Audio src={staticFile(c.file)} volume={c.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
