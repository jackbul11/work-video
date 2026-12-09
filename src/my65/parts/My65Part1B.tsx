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
import {
  FullCaptionCue,
  FullscreenWordCaptions,
  IsolatedObsidianBackdrop,
  MiniCaptionCue,
  My65ChapterHeader,
  My65RightRuler,
  SplitMiniCaptionBar,
  sidechainDuck,
} from "../components/NoirGalleryChrome";
import { My65CameraCue, PureSpeakerWindow } from "../components/PureSpeakerWindow";
import {
  CircularArcGauge,
  GoldBladeSlash,
  L3StageBox,
  NoirStampSeal,
  TelemetrySidebarBox,
} from "../components/TelemetryWidgets";
import { MY65_BEATS, MY65_VOICE_ENV } from "../data/my65Timing";
import { themeMy65 } from "../themeMy65";

const B = MY65_BEATS.part1b;

/** 0.40s Micro-Divider cleanly masking NG-03 cut */
const MicroDividerLogic3: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= B.lead) return null;
  const ex = interpolate(frame, [B.lead - 4, B.lead], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill
      style={{
        zIndex: 25,
        backgroundColor: "#050609",
        opacity: ex,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        fontFamily: themeMy65.fonts.sans,
      }}
    >
      <span style={{ fontSize: 20, fontWeight: 800, letterSpacing: "0.28em", color: themeMy65.colors.goldLight }}>
        LOGIC 03 / 03
      </span>
      <span style={{ fontFamily: themeMy65.fonts.serif, fontSize: 92, fontWeight: 900, color: themeMy65.colors.gold, textShadow: `0 0 38px ${themeMy65.colors.goldGlow}` }}>
        让步的演技
      </span>
    </AbsoluteFill>
  );
};

/** M13: LOGIC 03/03 让步演得艰难 — 同幅让价对比仪 */
const M13HardConcession: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const show = frame >= B.M13_START && frame < B.M14_START;
  const diffOn = frame >= B.M13_DIFF;
  const diffP = spring({ frame: frame - B.M13_DIFF, fps, config: themeMy65.spring.snappy });
  const barA = diffOn ? interpolate(diffP, [0, 1], [12, 24]) : 12;
  const barB = diffOn ? interpolate(diffP, [0, 1], [12, 94]) : 12;

  const mini: MiniCaptionCue[] = [
    { startFrame: B.M13_START + 2, endFrame: B.M13_WIN - 1, text: "第三，让步要演得艰难", highlight: "演得艰难" },
    { startFrame: B.M13_WIN, endFrame: B.M13_DIFF - 1, text: "核心是让买家有“赢”的感觉", highlight: "赢的感觉" },
    { startFrame: B.M13_DIFF, endFrame: B.M14_START - 2, text: "爽快答应与勉强同意，感受天差地别", highlight: "天差地别" },
  ];

  return (
    <L3StageBox visible={show} enterFrame={B.M13_START} exitFrame={B.M14_START}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 19, fontWeight: 800, letterSpacing: "0.20em", color: themeMy65.colors.goldLight }}>
          LOGIC 03 / 03 · 心理博弈
        </span>
        <span style={{ padding: "4px 12px", borderRadius: 8, backgroundColor: themeMy65.colors.goldSoft, border: `1px solid ${themeMy65.colors.goldBorder}`, fontSize: 15, fontWeight: 800, color: themeMy65.colors.goldLight, fontVariantNumeric: "tabular-nums" }}>
          同幅让价 · -¥20,000
        </span>
      </div>

      <div>
        <div style={{ fontFamily: themeMy65.fonts.serif, fontSize: 56, fontWeight: 900, color: themeMy65.colors.text, lineHeight: 1.1 }}>
          让步要演得<span style={{ color: themeMy65.colors.gold }}>艰难</span>
        </div>
        <div style={{ marginTop: 6, fontSize: 22, color: themeMy65.colors.textSub }}>
          钱没多让一分，却让买家拥有“我赢了”的成就感
        </div>
      </div>

      {/* Calibrated dual-path comparison */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ padding: "18px 24px", borderRadius: 18, backgroundColor: "rgba(216,92,84,0.08)", border: `1.2px solid ${diffOn ? themeMy65.colors.crimsonBorder : themeMy65.colors.hairline}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
            <span style={{ fontSize: 28, fontWeight: 800, color: themeMy65.colors.textSub }}>路径 A · 爽快秒答应</span>
            <span style={{ fontSize: 20, fontWeight: 800, color: themeMy65.colors.crimsonLight }}>
              满意度 24% · 猜疑飙升
            </span>
          </div>
          <div style={{ height: 12, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.09)", overflow: "hidden" }}>
            <div style={{ width: `${barA}%`, height: "100%", borderRadius: 999, backgroundColor: themeMy65.colors.crimson }} />
          </div>
        </div>

        <div style={{ padding: "20px 24px", borderRadius: 18, backgroundColor: "rgba(229,184,91,0.16)", border: `1.6px solid ${diffOn ? themeMy65.colors.gold : themeMy65.colors.goldBorder}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
            <span style={{ fontSize: 29, fontWeight: 900, color: themeMy65.colors.goldLight }}>路径 B · 磨蹭勉强同意</span>
            <span style={{ fontSize: 20, fontWeight: 900, color: themeMy65.colors.gold }}>
              满意度 94% · 成就感拉满 ↑
            </span>
          </div>
          <div style={{ height: 12, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.09)", overflow: "hidden" }}>
            <div style={{ width: `${barB}%`, height: "100%", borderRadius: 999, background: `linear-gradient(90deg, ${themeMy65.colors.goldDeep}, ${themeMy65.colors.goldLight})` }} />
          </div>
        </div>
      </div>

      <SplitMiniCaptionBar cues={mini} />
    </L3StageBox>
  );
};

/** M14: Fullscreen close-up + 3 staggered luxury psychology bubbles -> 心理满足感 */
const M14BuyerPsychology: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < B.M14_B1 || frame >= B.M15_START) return null;

  const ex = interpolate(frame, [B.M15_START - 5, B.M15_START], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bubbles = [
    { f: B.M14_B1, text: "✓  我砍赢了", indent: 0 },
    { f: B.M14_B2, text: "✓  我占到便宜了", indent: 28 },
    { f: B.M14_B3, text: "✓  我拿到最低价了", indent: 56 },
  ];
  const satP = spring({ frame: frame - B.M14_SAT, fps, config: themeMy65.spring.stamp });

  return (
    <div
      style={{
        position: "absolute",
        left: themeMy65.grid.left,
        width: themeMy65.grid.width,
        bottom: 392,
        opacity: ex,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        fontFamily: themeMy65.fonts.sans,
        pointerEvents: "none",
        zIndex: 18,
      }}
    >
      <div
        style={{
          alignSelf: "flex-start",
          padding: "5px 14px",
          borderRadius: 6,
          backgroundColor: "rgba(9,11,16,0.82)",
          borderLeft: `3px solid ${themeMy65.colors.gold}`,
          fontSize: 16,
          fontWeight: 800,
          letterSpacing: "0.20em",
          color: themeMy65.colors.goldLight,
        }}
      >
        BUYER PSYCHOLOGY // 买家真正想要的
      </div>

      {bubbles.map((b, i) => {
        if (frame < b.f) return null;
        const p = spring({ frame: frame - b.f, fps, config: themeMy65.spring.snappy });
        return (
          <div
            key={i}
            style={{
              marginLeft: b.indent,
              alignSelf: "flex-start",
              padding: "13px 26px",
              borderRadius: 16,
              backgroundColor: "rgba(11,13,19,0.92)",
              border: `1.4px solid ${themeMy65.colors.goldBorder}`,
              boxShadow: "0 14px 36px rgba(0,0,0,0.65)",
              opacity: p,
              transform: `translateX(${interpolate(p, [0, 1], [-34, 0])}px)`,
              fontFamily: themeMy65.fonts.serif,
              fontSize: 42,
              fontWeight: 900,
              color: themeMy65.colors.text,
            }}
          >
            {b.text}
          </div>
        );
      })}

      {frame >= B.M14_SAT && (
        <div
          style={{
            marginTop: 4,
            alignSelf: "flex-start",
            padding: "14px 32px",
            borderRadius: 18,
            background: `linear-gradient(135deg, rgba(229,184,91,0.28), rgba(10,12,18,0.96))`,
            border: `2px solid ${themeMy65.colors.gold}`,
            boxShadow: `0 0 38px ${themeMy65.colors.goldGlow}, 0 18px 42px rgba(0,0,0,0.75)`,
            fontFamily: themeMy65.fonts.serif,
            fontSize: 64,
            fontWeight: 900,
            color: themeMy65.colors.goldLight,
            transform: `scale(${interpolate(satP, [0, 1], [1.22, 1]).toFixed(3)})`,
            transformOrigin: "left center",
          }}
        >
          = 心理满足感
        </div>
      )}
    </div>
  );
};

/**
 * M15 CASE A (L4: LEFT portrait 492x656 + RIGHT falling thermometer sidebar + LOWER 4-slot skeleton over deal_contract_crack.jpg)
 * M16 CASE B (L4-R: LEFT climbing circular gauge sidebar + RIGHT portrait 492x656 + LOWER 3-act timeline over golden_phone_corridor.jpg)
 * ZERO EMPTY BLACK BOXES FROM FRAME 1!
 */
const M15M16TheaterPro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < B.M15_START) return null;

  const isCaseB = frame >= B.M16_START;
  const isWinSummary = frame >= B.M16_WIN;

  // --- CASE A telemetry values ---
  const dealPctA = Math.round(
    interpolate(
      frame,
      [B.M15_START, B.M15_MSG1, B.M15_MSG2, B.M15_OS, B.M15_EXCUSE, B.M15_LOST + 8],
      [74, 72, 50, 26, 12, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    )
  );
  const suspPts = Array.from({ length: 34 })
    .map((_, i) => {
      const x = i * 9;
      const amp = frame >= B.M15_LOST ? 2 : frame >= B.M15_OS ? 22 : frame >= B.M15_MSG2 ? 13 : 5;
      const y = 28 + Math.sin(i * 0.85 + frame * 0.45) * amp * Math.sin((i / 33) * Math.PI);
      return `${i === 0 ? "M" : "L"}${x},${y.toFixed(1)}`;
    })
    .join(" ");

  const miniA: MiniCaptionCue[] = [
    { startFrame: B.M15_START + 2, endFrame: B.M15_MSG1 - 1, text: "举个例子，同样是让步 2 万块钱", highlight: "让步 2 万" },
    { startFrame: B.M15_MSG1, endFrame: B.M15_MSG2 - 1, text: "买家：再降 2 万，我今天马上给你签", highlight: "再降 2 万" },
    { startFrame: B.M15_MSG2, endFrame: B.M15_OS - 1, text: "你秒答：行吧，但是价格确实有一点低", highlight: "秒答" },
    { startFrame: B.M15_OS, endFrame: B.M15_EXCUSE - 1, text: "买家心想：这么痛快，是不是还能再压？", highlight: "还能再压" },
    { startFrame: B.M15_EXCUSE, endFrame: B.M15_LOST - 1, text: "转头找借口拖延：家里不同意、再看看", highlight: "找借口拖延" },
    { startFrame: B.M15_LOST, endFrame: B.M16_START - 2, text: "最后交易直接黄掉！", highlight: "直接黄掉" },
  ];

  // --- CASE B telemetry values ---
  const dealPctB = Math.round(
    interpolate(
      frame,
      [B.M16_START, B.M16_ACT1, B.M16_ACT2, B.M16_ACT3, B.M16_WIN, B.M16_RATE + 14],
      [32, 46, 62, 74, 82, 88],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    )
  );
  const callSec = Math.min(
    180,
    Math.max(0, Math.round(interpolate(frame, [B.M16_ACT2, B.M16_ACT3 - 4], [0, 180], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })))
  );
  const callClock = `0${Math.floor(callSec / 60)}:${callSec % 60 < 10 ? "0" : ""}${callSec % 60}`;

  const miniB: MiniCaptionCue[] = [
    { startFrame: B.M16_START + 2, endFrame: B.M16_ACT1 - 1, text: "第二种：你要表现出非常的艰难", highlight: "非常的艰难" },
    { startFrame: B.M16_ACT1, endFrame: B.M16_ACT2 - 1, text: "真不行，刚才那 2 万跟家人解释了好久", highlight: "解释了好久" },
    { startFrame: B.M16_ACT2, endFrame: B.M16_ACT3 - 1, text: "继续砍就说去商量，假装出去打个电话", highlight: "假装打个电话" },
    { startFrame: B.M16_ACT3, endFrame: B.M16_WIN - 1, text: "回来勉强表态：我自己倒贴这 2 万进去", highlight: "倒贴这 2 万" },
    { startFrame: B.M16_WIN, endFrame: B.M16_RATE - 1, text: "买家觉得是好不容易从你嘴里抠出来的", highlight: "从你嘴里抠出来的" },
    { startFrame: B.M16_RATE, endFrame: B.duration - 2, text: "他赢了，签约概率直接拉高！", highlight: "签约概率直接拉高" },
  ];

  // 3D flip across M16_START boundary
  const flipDeg = interpolate(frame, [B.M16_START - 6, B.M16_START + 6], [0, 180], {
    easing: themeMy65.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const showBackFace = flipDeg >= 90;

  return (
    <>
      {/* CASE A: RIGHT Telemetry Sidebar (beside LEFT 492x656 portrait) */}
      <TelemetrySidebarBox
        side="right"
        enterFrame={B.M15_START}
        exitFrame={B.M16_START}
        borderColor={themeMy65.colors.crimsonBorder}
      >
        <div>
          <span style={{ padding: "4px 10px", borderRadius: 6, backgroundColor: themeMy65.colors.crimsonSoft, border: `1px solid ${themeMy65.colors.crimson}`, fontSize: 13, fontWeight: 900, color: themeMy65.colors.crimsonLight, letterSpacing: "0.14em" }}>
            CASE A · 反面剧本
          </span>
          <div style={{ marginTop: 10, fontFamily: themeMy65.fonts.serif, fontSize: 36, fontWeight: 900, color: themeMy65.colors.text, lineHeight: 1.12 }}>
            爽快让 2 万
          </div>
          <div style={{ marginTop: 4, fontSize: 18, fontWeight: 800, color: themeMy65.colors.crimsonLight, fontVariantNumeric: "tabular-nums" }}>
            让价幅度：-¥20,000
          </div>
        </div>

        {/* Vertical Falling Deal-Probability Thermometer */}
        <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "12px 10px" }}>
          <div style={{ position: "relative", width: 34, height: 220, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.16)", overflow: "hidden" }}>
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: `${dealPctA}%`,
                background:
                  dealPctA > 45
                    ? `linear-gradient(180deg, ${themeMy65.colors.gold}, #B55B3E)`
                    : "linear-gradient(180deg, #E86A60, #8F221C)",
                borderRadius: 999,
              }}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: themeMy65.colors.textSub, letterSpacing: "0.10em" }}>
              实时成交概率
            </span>
            <span
              style={{
                fontFamily: themeMy65.fonts.serif,
                fontSize: 68,
                fontWeight: 900,
                lineHeight: 1,
                fontVariantNumeric: "tabular-nums",
                color: dealPctA <= 26 ? themeMy65.colors.crimsonLight : themeMy65.colors.goldLight,
              }}
            >
              {dealPctA}%
            </span>
            <span style={{ fontSize: 15, fontWeight: 800, color: themeMy65.colors.crimsonLight }}>
              {frame >= B.M15_LOST ? "✕ 交易黄单" : frame >= B.M15_OS ? "▼ 猜疑暴涨" : frame >= B.M15_MSG2 ? "▼ 信任下滑" : "初始意向"}
            </span>
          </div>
        </div>

        {/* Buyer suspicion waveform */}
        <div style={{ padding: "12px 14px", borderRadius: 14, backgroundColor: "rgba(8,10,15,0.8)", border: "1px solid rgba(216,92,84,0.28)" }}>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.16em", color: themeMy65.colors.crimsonLight, marginBottom: 4 }}>
            SUSPICION PULSE // 买家猜疑波
          </div>
          <svg width="290" height="56" viewBox="0 0 290 56">
            <line x1="0" y1="28" x2="290" y2="28" stroke="rgba(255,255,255,0.08)" />
            <path d={suspPts} fill="none" stroke={themeMy65.colors.crimsonLight} strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>
      </TelemetrySidebarBox>

      {/* CASE B: LEFT Telemetry Sidebar (beside RIGHT 492x656 portrait! Horizontal swap L4 -> L4-R!) */}
      <TelemetrySidebarBox
        side="left"
        enterFrame={B.M16_START}
        exitFrame={B.M16_WIN}
        borderColor={themeMy65.colors.gold}
      >
        <div>
          <span style={{ padding: "4px 10px", borderRadius: 6, backgroundColor: themeMy65.colors.gold, fontSize: 13, fontWeight: 900, color: themeMy65.colors.inkDark, letterSpacing: "0.14em" }}>
            CASE B · 高手剧本
          </span>
          <div style={{ marginTop: 10, fontFamily: themeMy65.fonts.serif, fontSize: 36, fontWeight: 900, color: themeMy65.colors.goldLight, lineHeight: 1.12 }}>
            艰难让 2 万
          </div>
          <div style={{ marginTop: 4, fontSize: 17, fontWeight: 700, color: themeMy65.colors.textSub, fontVariantNumeric: "tabular-nums" }}>
            同样幅度：-¥20,000
          </div>
        </div>

        <CircularArcGauge pct={dealPctB} size={196} stroke={13} color={themeMy65.colors.gold} label="签约概率" sub="↑" />

        {/* 3-Act Acting Spine */}
        <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
          {[
            { num: "01", f: B.M16_ACT1, label: "皱眉拒价 · 铺垫艰难" },
            { num: "02", f: B.M16_ACT2, label: "离席致电 · 制造悬念" },
            { num: "03", f: B.M16_ACT3, label: "倒贴松口 · 给予赢感" },
          ].map((a) => {
            const on = frame >= a.f;
            return (
              <div
                key={a.num}
                style={{
                  padding: "9px 12px",
                  borderRadius: 10,
                  backgroundColor: on ? "rgba(229,184,91,0.16)" : "rgba(255,255,255,0.035)",
                  border: `1px solid ${on ? themeMy65.colors.gold : themeMy65.colors.hairline}`,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  opacity: on ? 1 : 0.45,
                }}
              >
                <span style={{ fontSize: 13, fontWeight: 900, color: on ? themeMy65.colors.gold : themeMy65.colors.textDim }}>{a.num}</span>
                <span style={{ fontSize: 16, fontWeight: 700, color: on ? themeMy65.colors.text : themeMy65.colors.textSub }}>{a.label}</span>
              </div>
            );
          })}
        </div>
      </TelemetrySidebarBox>

      {/* LOWER 3D Flip Theater Stage (880 x 688 during L4/L4-R, smoothly aligns to 880 x 664 on L3 summary) */}
      <div
        style={{
          position: "absolute",
          left: themeMy65.grid.left,
          top: isWinSummary ? themeMy65.grid.splitStageTop : themeMy65.grid.l4StageTop,
          width: themeMy65.grid.width,
          height: isWinSummary ? themeMy65.grid.splitStageH : themeMy65.grid.l4StageH,
          perspective: 1400,
          zIndex: 9,
          pointerEvents: "none",
          fontFamily: themeMy65.fonts.sans,
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            transformStyle: "preserve-3d",
            transform: `rotateY(${flipDeg.toFixed(1)}deg)`,
          }}
        >
          {!showBackFace ? (
            /* FRONT FACE: CASE A over procedural cracked contract still (ZERO EMPTY VOID!) */
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 26,
                overflow: "hidden",
                border: `1.6px solid ${themeMy65.colors.crimsonBorder}`,
                boxShadow: "0 26px 66px rgba(0,0,0,0.75)",
                backgroundColor: "#0B0C10",
              }}
            >
              <Img
                src={staticFile("my65/deal_contract_crack.jpg")}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 60%",
                  filter: "brightness(0.72) contrast(1.14)",
                }}
              />
              <AbsoluteFill
                style={{
                  background: "linear-gradient(180deg, rgba(10,11,16,0.52) 0%, rgba(10,11,16,0.72) 100%)",
                }}
              />

              <div
                style={{
                  position: "relative",
                  height: "100%",
                  padding: "20px 26px 18px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 18, fontWeight: 800, letterSpacing: "0.18em", color: themeMy65.colors.crimsonLight }}>
                    NEGOTIATION SCRIPT A // 痛快让价实录
                  </span>
                  <span style={{ fontSize: 15, fontWeight: 700, color: themeMy65.colors.textDim }}>
                    4 步溃败链条
                  </span>
                </div>

                {/* 4 Always-Present Progressive Slots (no giant black empty box!) */}
                <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
                  {/* Slot 1: Buyer probe */}
                  <div
                    style={{
                      alignSelf: "flex-start",
                      width: "84%",
                      padding: "14px 20px",
                      borderRadius: 16,
                      backgroundColor: frame >= B.M15_MSG1 ? "rgba(255,255,255,0.09)" : "rgba(255,255,255,0.03)",
                      border: `1px solid ${frame >= B.M15_MSG1 ? "rgba(255,255,255,0.28)" : themeMy65.colors.hairlineSoft}`,
                      opacity: frame >= B.M15_MSG1 ? 1 : 0.38,
                    }}
                  >
                    <div style={{ fontSize: 13, fontWeight: 700, color: themeMy65.colors.textDim, marginBottom: 3 }}>
                      01 · 买家试探
                    </div>
                    <div style={{ fontSize: 27, fontWeight: 800, color: themeMy65.colors.text }}>
                      「再降 2 万，我今天马上给你签！」
                    </div>
                  </div>

                  {/* Slot 2: Owner instant reply */}
                  <div
                    style={{
                      alignSelf: "flex-end",
                      width: "84%",
                      padding: "14px 20px",
                      borderRadius: 16,
                      backgroundColor: frame >= B.M15_MSG2 ? "rgba(216,92,84,0.16)" : "rgba(255,255,255,0.03)",
                      border: `1.2px solid ${frame >= B.M15_MSG2 ? themeMy65.colors.crimsonBorder : themeMy65.colors.hairlineSoft}`,
                      opacity: frame >= B.M15_MSG2 ? 1 : 0.36,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 800, color: themeMy65.colors.crimsonLight, marginBottom: 3 }}>
                      <span>02 · 房东错误回应</span>
                      <span>⚡ 0.5s 秒答</span>
                    </div>
                    <div style={{ fontSize: 26, fontWeight: 800, color: themeMy65.colors.text }}>
                      「行吧，但是价格确实有一点低…」
                    </div>
                  </div>

                  {/* Slot 3: Buyer inner OS */}
                  <div
                    style={{
                      padding: "14px 20px",
                      borderRadius: 16,
                      backgroundColor: frame >= B.M15_OS ? "rgba(216,92,84,0.22)" : "rgba(255,255,255,0.025)",
                      border: `1.4px solid ${frame >= B.M15_OS ? themeMy65.colors.crimson : themeMy65.colors.hairlineSoft}`,
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      opacity: frame >= B.M15_OS ? 1 : 0.34,
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 800, color: themeMy65.colors.crimsonLight }}>
                        03 · 买家内心 OS（成交安全感崩塌）
                      </div>
                      <div style={{ fontSize: 28, fontWeight: 900, color: "#FFD6D2", marginTop: 2 }}>
                        ⚠ 这么痛快？是不是还能再压一压！
                      </div>
                    </div>
                  </div>

                  {/* Slot 4: Delay excuses + DEAL LOST stamp */}
                  <div
                    style={{
                      padding: "14px 20px",
                      borderRadius: 16,
                      backgroundColor: frame >= B.M15_EXCUSE ? "rgba(18,14,16,0.92)" : "rgba(255,255,255,0.025)",
                      border: `1px solid ${frame >= B.M15_LOST ? themeMy65.colors.crimson : themeMy65.colors.hairlineSoft}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      opacity: frame >= B.M15_EXCUSE ? 1 : 0.32,
                    }}
                  >
                    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                      <span style={{ fontSize: 14, color: themeMy65.colors.textDim, fontWeight: 700 }}>04 拖延借口：</span>
                      <span style={{ padding: "5px 12px", borderRadius: 8, backgroundColor: "rgba(255,255,255,0.08)", fontSize: 19, fontWeight: 700, color: themeMy65.colors.textSub }}>
                        「家人不同意」
                      </span>
                      <span style={{ padding: "5px 12px", borderRadius: 8, backgroundColor: "rgba(255,255,255,0.08)", fontSize: 19, fontWeight: 700, color: themeMy65.colors.textSub }}>
                        「还要再看看」
                      </span>
                    </div>
                    {frame >= B.M15_LOST && (
                      <NoirStampSeal hitFrame={B.M15_LOST} text="交易黄掉" sub="DEAL LOST" tone="crimson" rotateDeg={-4} />
                    )}
                  </div>
                </div>

                <SplitMiniCaptionBar cues={miniA} accent="crimson" />
              </div>
            </div>
          ) : (
            /* BACK FACE: CASE B over NEW AI STILL golden_phone_corridor.jpg */
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 26,
                overflow: "hidden",
                transform: "rotateY(180deg)",
                border: `1.8px solid ${themeMy65.colors.gold}`,
                boxShadow: `0 28px 72px rgba(0,0,0,0.78), 0 0 30px ${themeMy65.colors.goldGlowSoft}`,
                backgroundColor: "#090B10",
              }}
            >
              <Img
                src={staticFile("my65/golden_phone_corridor.jpg")}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "45% 55%",
                  filter: "brightness(0.68) contrast(1.12)",
                }}
              />
              <AbsoluteFill
                style={{
                  background: "linear-gradient(180deg, rgba(8,10,15,0.48) 0%, rgba(8,10,15,0.74) 100%)",
                }}
              />

              <div
                style={{
                  position: "relative",
                  height: "100%",
                  padding: "20px 28px 18px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 18, fontWeight: 800, letterSpacing: "0.18em", color: themeMy65.colors.goldLight }}>
                    {isWinSummary ? "MASTERCLASS RESULT // 最终对比结论" : "NEGOTIATION SCRIPT B // 三幕式演技时间轴"}
                  </span>
                  <span style={{ fontSize: 15, fontWeight: 800, color: themeMy65.colors.gold, fontVariantNumeric: "tabular-nums" }}>
                    同样 -¥20,000
                  </span>
                </div>

                {!isWinSummary ? (
                  /* 3-Act Acting Timeline (always visible skeleton from frame 1!) */
                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    {/* Act 1 */}
                    <div
                      style={{
                        padding: "18px 22px",
                        borderRadius: 18,
                        backgroundColor: frame >= B.M16_ACT1 ? "rgba(229,184,91,0.14)" : "rgba(255,255,255,0.035)",
                        border: `1.4px solid ${frame >= B.M16_ACT1 ? themeMy65.colors.goldBorder : themeMy65.colors.hairlineSoft}`,
                        opacity: frame >= B.M16_ACT1 ? 1 : 0.40,
                      }}
                    >
                      <div style={{ fontSize: 14, fontWeight: 800, color: themeMy65.colors.goldLight, letterSpacing: "0.14em", marginBottom: 4 }}>
                        幕 01 · 皱眉拒价
                      </div>
                      <div style={{ fontSize: 27, fontWeight: 800, color: themeMy65.colors.text }}>
                        「真不行，刚才那 2 万跟家人解释了好久！」
                      </div>
                    </div>

                    {/* Act 2 with live SVG phone dial ripple & timer */}
                    <div
                      style={{
                        padding: "18px 22px",
                        borderRadius: 18,
                        backgroundColor: frame >= B.M16_ACT2 ? "rgba(229,184,91,0.18)" : "rgba(255,255,255,0.03)",
                        border: `1.5px solid ${frame >= B.M16_ACT2 ? themeMy65.colors.gold : themeMy65.colors.hairlineSoft}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        opacity: frame >= B.M16_ACT2 ? 1 : 0.38,
                      }}
                    >
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 800, color: themeMy65.colors.goldLight, letterSpacing: "0.14em", marginBottom: 4 }}>
                          幕 02 · 离席致电（制造期待与稀缺）
                        </div>
                        <div style={{ fontSize: 28, fontWeight: 900, color: themeMy65.colors.goldLight }}>
                          假装出去给家人打个电话商量
                        </div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 16px", borderRadius: 14, backgroundColor: "rgba(9,11,16,0.86)", border: `1px solid ${themeMy65.colors.goldBorder}` }}>
                        <svg width="36" height="36" viewBox="0 0 36 36">
                          <circle cx="18" cy="18" r={10 + ((frame * 0.4) % 7)} fill="none" stroke="#E5B85B" strokeWidth="1.6" opacity={frame >= B.M16_ACT2 ? 0.6 : 0.15} />
                          <circle cx="18" cy="18" r="7" fill="#E5B85B" />
                        </svg>
                        <div style={{ fontVariantNumeric: "tabular-nums" }}>
                          <div style={{ fontSize: 11, color: themeMy65.colors.textSub, letterSpacing: "0.1em" }}>商量中</div>
                          <div style={{ fontSize: 22, fontWeight: 900, color: themeMy65.colors.goldLight }}>{callClock}</div>
                        </div>
                      </div>
                    </div>

                    {/* Act 3 */}
                    <div
                      style={{
                        padding: "18px 22px",
                        borderRadius: 18,
                        backgroundColor: frame >= B.M16_ACT3 ? "rgba(229,184,91,0.22)" : "rgba(255,255,255,0.03)",
                        border: `1.6px solid ${frame >= B.M16_ACT3 ? themeMy65.colors.gold : themeMy65.colors.hairlineSoft}`,
                        opacity: frame >= B.M16_ACT3 ? 1 : 0.36,
                      }}
                    >
                      <div style={{ fontSize: 14, fontWeight: 800, color: themeMy65.colors.goldLight, letterSpacing: "0.14em", marginBottom: 4 }}>
                        幕 03 · 勉强松口（让利归因于买家诚意）
                      </div>
                      <div style={{ fontSize: 27, fontWeight: 900, color: themeMy65.colors.text }}>
                        「看你这么有诚意，我自己<span style={{ color: themeMy65.colors.gold }}>倒贴 2 万</span>进去！」
                      </div>
                    </div>
                  </div>
                ) : (
                  /* M16_WIN Finale Summary Panel (wide L3 split!) */
                  <div style={{ display: "flex", flexDirection: "column", gap: 22, alignItems: "center", justifyContent: "center", flex: 1 }}>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 18, fontWeight: 700, color: themeMy65.colors.platinumMuted, letterSpacing: "0.12em", marginBottom: 8 }}>
                        买家真实心理感受
                      </div>
                      <div style={{ fontFamily: themeMy65.fonts.serif, fontSize: 56, fontWeight: 900, color: themeMy65.colors.text, lineHeight: 1.15 }}>
                        「好不容易从你嘴里<span style={{ color: themeMy65.colors.gold }}>抠出来的</span>」
                      </div>
                    </div>

                    <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-around", padding: "18px 24px", borderRadius: 20, backgroundColor: "rgba(9,11,16,0.82)", border: `1.4px solid ${themeMy65.colors.goldBorder}` }}>
                      <div style={{ textAlign: "center" }}>
                        <div style={{ fontSize: 15, color: themeMy65.colors.textDim }}>爽快秒答</div>
                        <div style={{ fontFamily: themeMy65.fonts.serif, fontSize: 50, fontWeight: 900, color: themeMy65.colors.crimsonLight, fontVariantNumeric: "tabular-nums" }}>
                          0%
                        </div>
                        <div style={{ fontSize: 14, color: themeMy65.colors.crimsonLight }}>交易黄掉</div>
                      </div>
                      <div style={{ fontSize: 38, fontWeight: 900, color: themeMy65.colors.gold }}>→</div>
                      <div style={{ textAlign: "center" }}>
                        <div style={{ fontSize: 15, color: themeMy65.colors.goldLight }}>艰难演戏</div>
                        <div style={{ fontFamily: themeMy65.fonts.serif, fontSize: 64, fontWeight: 900, color: themeMy65.colors.gold, fontVariantNumeric: "tabular-nums", textShadow: `0 0 28px ${themeMy65.colors.goldGlow}` }}>
                          {dealPctB}% ↑
                        </div>
                        <div style={{ fontSize: 14, color: themeMy65.colors.goldLight }}>签约概率拉高</div>
                      </div>
                      {frame >= B.M16_RATE && (
                        <NoirStampSeal hitFrame={B.M16_RATE} text="WIN-WIN" sub="他赢面子·你赢里子" tone="gold" rotateDeg={-2} />
                      )}
                    </div>
                  </div>
                )}

                <SplitMiniCaptionBar cues={miniB} />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 18-deg gold blade slash across Case A -> Case B horizontal swap + 3D flip! */}
      {isCaseB || frame >= B.M16_START - 6 ? (
        <GoldBladeSlash triggerFrame={B.M16_START - 5} yCenter={1140} angleDeg={-18} />
      ) : null}
    </>
  );
};

export const My65Part1B: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const env = MY65_VOICE_ENV.part1b;
  const dangerMood = frame >= B.M15_START && frame < B.M16_START ? 1 : 0;

  // Dramatic horizontal swap at M16_START: portraitLeft (492x656) -> portraitRight (492x656)!
  const cameraCues: My65CameraCue[] = [
    { fromFrame: 0, mode: "splitGold", tag: "LOGIC 03 · 让步演技", scaleFrom: 1.00, scaleTo: 1.05 },
    { fromFrame: B.M14_START, mode: "fullClose", hardCut: true, scaleFrom: 1.06, scaleTo: 1.12 },
    { fromFrame: B.M15_START, mode: "portraitDanger", tag: "CASE A · 反面", scaleFrom: 1.06, scaleTo: 1.10 },
    { fromFrame: B.M16_START, mode: "portraitRight", tag: "CASE B · 高手", scaleFrom: 1.06, scaleTo: 1.10 },
    { fromFrame: B.M16_WIN, mode: "splitGold", tag: "WIN-WIN · 成交拉高", scaleFrom: 1.00, scaleTo: 1.06 },
  ];

  const fullCaptions: FullCaptionCue[] = [
    {
      startFrame: B.M14_START,
      endFrame: B.M14_B1 - 1,
      eyebrow: "BUYER PSYCHOLOGY",
      lines: [
        [{ text: "买家想要的从来不是" }],
        [{ text: "一个" }, { text: "很低的价格", highlight: true }],
      ],
    },
  ];

  const sfx = [
    { file: "v65/sfx/syn_chapter_gong.wav", from: 0, vol: 0.34 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M13_DIFF - 2, vol: 0.28 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M14_B1 - 2, vol: 0.28 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M14_B2 - 2, vol: 0.30 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M14_B3 - 2, vol: 0.32 },
    { file: "v65/sfx/syn_gold_shimmer.wav", from: B.M14_SAT - 2, vol: 0.24 },
    { file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3", from: B.M15_START - 4, vol: 0.24 },
    { file: "sfx/fs_878254_UI-Toast-Notification.mp3", from: B.M15_MSG1 - 2, vol: 0.24 },
    { file: "sfx/fs_878254_UI-Toast-Notification.mp3", from: B.M15_MSG2 - 2, vol: 0.24 },
    { file: "v65/sfx/syn_deal_lost.wav", from: B.M15_OS - 2, vol: 0.26 },
    { file: "v65/sfx/fs_470710_traditional-stamp-wav.mp3", from: B.M15_LOST - 15, vol: 0.44 },
    { file: "v65/sfx/syn_deal_lost.wav", from: B.M15_LOST - 2, vol: 0.34 },
    { file: "v65/sfx/fs_84322_flipCard-wav.mp3", from: B.M16_START - 15, vol: 0.40 },
    { file: "v65/sfx/fs_420674_Deep-Cut-Slash-Gash.mp3", from: B.M16_START - 5, vol: 0.34 },
    { file: "v65/sfx/syn_phone_pulse.wav", from: B.M16_ACT2 + 6, vol: 0.22 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M16_ACT3 - 2, vol: 0.30 },
    { file: "v65/sfx/syn_win_chime.wav", from: B.M16_RATE - 2, vol: 0.34 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: themeMy65.colors.bgPure, overflow: "hidden" }}>
      <FontLoader />
      <IsolatedObsidianBackdrop dangerMood={dangerMood} watermark="演" globalFrame={B.globalStart + frame} />

      <PureSpeakerWindow
        videoFile="my65/full/part1b_speaker.mp4"
        startFrame={B.lead}
        durationFrames={B.speakerFrames}
        cues={cameraCues}
        voiceEnv={env}
      />

      <M13HardConcession />
      <M14BuyerPsychology />
      <M15M16TheaterPro />
      <FullscreenWordCaptions cues={fullCaptions} />
      <MicroDividerLogic3 />

      <My65ChapterHeader activeChapter={1} sheenAtFrame={2} />
      <My65RightRuler globalStartFrame={B.globalStart} totalFullFrames={MY65_BEATS.TOTAL_FULL_FRAMES} />

      {/* Evolving Act 1B pre-mixed BGM (poised -> M15 suspense -> M16 warm uplift!) */}
      <Audio
        src={staticFile("my65/audio/bgm_part1b.mp3")}
        volume={(f) => {
          const fi = interpolate(f, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const fo = interpolate(f, [durationInFrames - 18, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return 0.16 * sidechainDuck(env, f, 0.36) * fi * fo;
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
