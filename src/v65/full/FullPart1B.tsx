import React from "react";
import {
  AbsoluteFill,
  Audio,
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

const B = FULL_BEATS.part1b;

/** M13: LOGIC 03/03 让步演得艰难 — 同幅让价对比条 */
const M13HardConcessionCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < B.M13_START || frame >= B.M14_START) return null;

  const p = spring({ frame: frame - B.M13_START, fps, config: themeV65.spring.smooth });
  const ex = interpolate(frame, [B.M14_START - 7, B.M14_START], [1, 0], {
    easing: themeV65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const diffP = spring({ frame: frame - B.M13_DIFF, fps, config: themeV65.spring.snappy });
  const barA = interpolate(diffP, [0, 1], [0, 26]);
  const barB = interpolate(diffP, [0, 1], [0, 92]);

  return (
    <div
      style={{
        position: "absolute",
        left: themeV65.grid.left,
        top: themeV65.grid.splitStageTop,
        width: themeV65.grid.width,
        height: themeV65.grid.splitStageHeight,
        borderRadius: 28,
        padding: "28px 32px",
        background: "linear-gradient(160deg, rgba(16,19,27,0.94) 0%, rgba(9,11,16,0.96) 100%)",
        border: `1.5px solid ${themeV65.colors.goldBorder}`,
        boxShadow: "0 28px 70px rgba(0,0,0,0.62)",
        opacity: p * ex,
        transform: `translateY(${interpolate(p, [0, 1], [38, 0])}px)`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        fontFamily: themeV65.fonts.sans,
        pointerEvents: "none",
        zIndex: 9,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 21, fontWeight: 800, letterSpacing: "0.20em", color: themeV65.colors.goldLight }}>
          LOGIC 03 / 03 · 心理博弈
        </span>
        <span style={{ fontSize: 16, fontWeight: 700, color: themeV65.colors.gold, padding: "4px 12px", borderRadius: 8, background: themeV65.colors.goldSoft }}>
          同一让价幅度
        </span>
      </div>

      <div>
        <div style={{ fontFamily: themeV65.fonts.serif, fontSize: 56, fontWeight: 900, color: themeV65.colors.text, marginBottom: 6 }}>
          让步要演得<span style={{ color: themeV65.colors.gold }}>艰难</span>
        </div>
        <div style={{ fontSize: 24, color: themeV65.colors.textSub }}>
          核心目的：让买家有“我赢了”的感觉
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {/* Path A */}
        <div style={{ padding: "20px 24px", borderRadius: 18, background: "rgba(255,255,255,0.04)", border: `1px solid ${themeV65.colors.hairline}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <span style={{ fontSize: 28, fontWeight: 800, color: themeV65.colors.textSub }}>爽快秒答应</span>
            <span style={{ fontSize: 22, fontWeight: 800, color: themeV65.colors.probeRed }}>猜疑飙升 · 觉得还能压</span>
          </div>
          <div style={{ height: 12, borderRadius: 999, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${barA}%`, borderRadius: 999, background: themeV65.colors.probeRed }} />
          </div>
        </div>

        {/* Path B */}
        <div style={{ padding: "22px 24px", borderRadius: 18, background: "rgba(229,184,91,0.14)", border: `1.5px solid ${themeV65.colors.gold}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <span style={{ fontSize: 30, fontWeight: 900, color: themeV65.colors.goldLight }}>磨蹭勉强同意</span>
            <span style={{ fontSize: 22, fontWeight: 900, color: themeV65.colors.gold }}>赢家成就感拉满 ↑</span>
          </div>
          <div style={{ height: 12, borderRadius: 999, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${barB}%`, borderRadius: 999, background: `linear-gradient(90deg, ${themeV65.colors.goldDeep}, ${themeV65.colors.goldLight})` }} />
          </div>
        </div>
      </div>

      <div style={{ fontSize: 18, color: themeV65.colors.textDim }}>
        同样让钱，给买家的心理感受天差地别
      </div>
    </div>
  );
};

/** M14: 3阶梯心理气泡 + 心理满足感 */
const M14BuyerPsychology: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < B.M14_START || frame >= B.M15_START) return null;

  const ex = interpolate(frame, [B.M15_START - 6, B.M15_START], [1, 0], {
    easing: themeV65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bubbles = [
    { f: B.M14_B1, text: "✓  我砍赢了", indent: 0 },
    { f: B.M14_B2, text: "✓  我占到便宜了", indent: 26 },
    { f: B.M14_B3, text: "✓  我拿到最低价了", indent: 52 },
  ];
  const satP = spring({ frame: frame - B.M14_SAT, fps, config: themeV65.spring.stamp });

  return (
    <div
      style={{
        position: "absolute",
        left: themeV65.grid.left,
        width: themeV65.grid.width,
        bottom: 356,
        opacity: ex,
        display: "flex",
        flexDirection: "column",
        gap: 14,
        fontFamily: themeV65.fonts.sans,
        pointerEvents: "none",
        zIndex: 13,
      }}
    >
      <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: "0.20em", color: themeV65.colors.goldLight, textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>
        BUYER PSYCHOLOGY // 买家真正想要的
      </div>

      {bubbles.map((b, i) => {
        if (frame < b.f) return null;
        const p = spring({ frame: frame - b.f, fps, config: themeV65.spring.snappy });
        return (
          <div
            key={i}
            style={{
              marginLeft: b.indent,
              alignSelf: "flex-start",
              padding: "16px 28px",
              borderRadius: 16,
              background: "rgba(11,13,19,0.92)",
              border: `1.2px solid ${themeV65.colors.goldBorder}`,
              boxShadow: "0 16px 38px rgba(0,0,0,0.60)",
              opacity: p,
              transform: `translateX(${interpolate(p, [0, 1], [-36, 0])}px)`,
              fontFamily: themeV65.fonts.serif,
              fontSize: 44,
              fontWeight: 900,
              color: themeV65.colors.text,
            }}
          >
            {b.text}
          </div>
        );
      })}

      {frame >= B.M14_SAT && (
        <div
          style={{
            marginTop: 6,
            padding: "20px 30px",
            borderRadius: 18,
            background: `linear-gradient(135deg, ${themeV65.colors.goldLight}, ${themeV65.colors.gold})`,
            boxShadow: `0 0 38px ${themeV65.colors.goldGlow}, 0 14px 32px rgba(0,0,0,0.65)`,
            opacity: satP,
            transform: `scale(${interpolate(satP, [0, 1], [1.22, 1])})`,
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
            alignSelf: "flex-start",
          }}
        >
          <span style={{ fontSize: 20, fontWeight: 800, color: themeV65.colors.inkDark, letterSpacing: "0.14em" }}>
            核心本质
          </span>
          <span style={{ fontFamily: themeV65.fonts.serif, fontSize: 52, fontWeight: 900, color: themeV65.colors.inkDark }}>
            心理满足感
          </span>
        </div>
      )}
    </div>
  );
};

/**
 * M15 + M16 SHOWSTOPPER: 20K Double-Script Negotiation Theater Simulator with 3D Flip!
 * Positioned below Top-Left PIP (top: 548, height: 992) so it commands the screen & hides note glances.
 */
const M15M16DoubleScriptTheater: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < B.M15_START) return null;

  const enter = spring({ frame: frame - B.M15_START, fps, config: themeV65.spring.smooth });

  // True 3D flip right at M16_START!
  const flipDeg = interpolate(frame, [B.M16_START - 7, B.M16_START, B.M16_START + 8], [0, 90, 180], {
    easing: themeV65.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flipScale = interpolate(frame, [B.M16_START - 7, B.M16_START, B.M16_START + 8], [1, 0.88, 1], {
    easing: themeV65.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isBack = flipDeg >= 90;

  // Compact gracefully when M16_WIN transitions upper speaker to split-screen!
  const splitP = spring({ frame: frame - B.M16_WIN, fps, config: themeV65.spring.smooth });
  const stageTop = interpolate(splitP, [0, 1], [548, themeV65.grid.splitStageTop]);
  const stageH = interpolate(splitP, [0, 1], [992, themeV65.grid.splitStageHeight]);

  // Case A beats
  const msg1P = spring({ frame: frame - B.M15_MSG1, fps, config: themeV65.spring.snappy });
  const msg2P = spring({ frame: frame - B.M15_MSG2, fps, config: themeV65.spring.snappy });
  const osP = spring({ frame: frame - B.M15_OS, fps, config: themeV65.spring.snappy });
  const excP = spring({ frame: frame - B.M15_EXCUSE, fps, config: themeV65.spring.snappy });
  const lostP = spring({ frame: frame - B.M15_LOST, fps, config: themeV65.spring.stamp });

  // Case B beats
  const act1P = spring({ frame: frame - B.M16_ACT1, fps, config: themeV65.spring.snappy });
  const act2P = spring({ frame: frame - B.M16_ACT2, fps, config: themeV65.spring.snappy });
  const act3P = spring({ frame: frame - B.M16_ACT3, fps, config: themeV65.spring.snappy });
  const rateP = spring({ frame: frame - B.M16_RATE, fps, config: themeV65.spring.smooth });
  const rateVal = Math.round(interpolate(rateP, [0, 1], [32, 88]));

  // Gold blade slash across flip
  const slashProg = interpolate(frame, [B.M16_START - 6, B.M16_START - 1], [0, 1], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slashFade = interpolate(frame, [B.M16_START - 2, B.M16_START + 5], [1, 0], {
    easing: themeV65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: themeV65.grid.left,
        top: stageTop,
        width: themeV65.grid.width,
        height: stageH,
        perspective: 2400,
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [44, 0])}px)`,
        fontFamily: themeV65.fonts.sans,
        pointerEvents: "none",
        zIndex: 9,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          transform: `scale(${flipScale}) rotateY(${flipDeg}deg)`,
        }}
      >
        {/* ================= FRONT: CASE A (爽快让 2 万 -> 交易黄掉) ================= */}
        {!isBack && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 28,
              padding: "30px 32px",
              background: "linear-gradient(160deg, rgba(18,16,21,0.95) 0%, rgba(10,10,14,0.97) 100%)",
              border: `1.5px solid ${frame >= B.M15_OS ? "rgba(214,90,82,0.58)" : themeV65.colors.hairline}`,
              boxShadow: "0 30px 76px rgba(0,0,0,0.68)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              overflow: "hidden",
            }}
          >
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 16, borderBottom: "1px solid rgba(255,255,255,0.10)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ padding: "6px 14px", borderRadius: 999, background: themeV65.colors.probeRedSoft, border: `1px solid ${themeV65.colors.probeRed}`, fontSize: 18, fontWeight: 900, color: themeV65.colors.probeRed }}>
                  CASE A
                </span>
                <span style={{ fontSize: 30, fontWeight: 800, color: themeV65.colors.text }}>
                  反面剧本 · 爽快让 2 万
                </span>
              </div>
              <span style={{ fontSize: 22, fontWeight: 900, color: themeV65.colors.probeRed, fontVariantNumeric: "tabular-nums" }}>
                -¥20,000
              </span>
            </div>

            {/* Dialogue Theater */}
            <div style={{ display: "flex", flexDirection: "column", gap: 18, flex: 1, marginTop: 18 }}>
              {frame >= B.M15_MSG1 && (
                <div
                  style={{
                    alignSelf: "flex-start",
                    maxWidth: "86%",
                    padding: "20px 24px",
                    borderRadius: "20px 20px 20px 4px",
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.14)",
                    opacity: msg1P,
                    transform: `translateX(${interpolate(msg1P, [0, 1], [-28, 0])}px)`,
                  }}
                >
                  <div style={{ fontSize: 16, fontWeight: 700, color: themeV65.colors.textDim, marginBottom: 6 }}>
                    买家试探
                  </div>
                  <div style={{ fontSize: 34, fontWeight: 800, color: themeV65.colors.text }}>
                    「再降 2 万，今天马上给你签！」
                  </div>
                </div>
              )}

              {frame >= B.M15_MSG2 && (
                <div
                  style={{
                    alignSelf: "flex-end",
                    maxWidth: "86%",
                    padding: "20px 24px",
                    borderRadius: "20px 20px 4px 20px",
                    background: "rgba(232,227,217,0.12)",
                    border: `1px solid ${themeV65.colors.platinumBorder}`,
                    opacity: msg2P,
                    transform: `translateX(${interpolate(msg2P, [0, 1], [28, 0])}px)`,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, fontWeight: 700, color: themeV65.colors.platinumMuted, marginBottom: 6 }}>
                    <span>房东反应</span>
                    <span style={{ color: themeV65.colors.probeRed }}>⚡ 0.5s 痛快秒答</span>
                  </div>
                  <div style={{ fontSize: 34, fontWeight: 800, color: themeV65.colors.platinum }}>
                    「行吧…虽然价格确实有点低」
                  </div>
                </div>
              )}

              {frame >= B.M15_OS && (
                <div
                  style={{
                    padding: "20px 24px",
                    borderRadius: 18,
                    background: "rgba(214,90,82,0.14)",
                    border: `1.5px solid ${themeV65.colors.probeRed}`,
                    opacity: osP,
                    transform: `scale(${interpolate(osP, [0, 1], [0.94, 1])})`,
                  }}
                >
                  <div style={{ fontSize: 17, fontWeight: 800, color: themeV65.colors.probeRed, letterSpacing: "0.10em", marginBottom: 6 }}>
                    ⚠ 买家内心 OS · 瞬间反悔
                  </div>
                  <div style={{ fontFamily: themeV65.fonts.serif, fontSize: 44, fontWeight: 900, color: themeV65.colors.text }}>
                    「这么痛快？是不是还能再压一压！」
                  </div>
                </div>
              )}

              {frame >= B.M15_EXCUSE && (
                <div style={{ display: "flex", gap: 14, opacity: excP }}>
                  {["借口 01：家里人不同意", "借口 02：还要再看看"].map((exText, idx) => (
                    <div
                      key={idx}
                      style={{
                        flex: 1,
                        padding: "14px 18px",
                        borderRadius: 14,
                        background: "rgba(255,255,255,0.05)",
                        border: "1px dashed rgba(214,90,82,0.45)",
                        fontSize: 23,
                        fontWeight: 700,
                        color: themeV65.colors.textSub,
                        textAlign: "center",
                      }}
                    >
                      {exText}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Heavy Crimson DEAL LOST Stamp */}
            {frame >= B.M15_LOST && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(8,6,8,0.58)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    padding: "24px 48px",
                    borderRadius: 18,
                    border: `4px solid ${themeV65.colors.probeRed}`,
                    background: "rgba(18,10,12,0.95)",
                    boxShadow: "0 0 56px rgba(214,90,82,0.45)",
                    transform: `rotate(-6deg) scale(${interpolate(lostP, [0, 1], [1.65, 1])})`,
                    opacity: lostP,
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: 20, fontWeight: 900, letterSpacing: "0.26em", color: themeV65.colors.probeRed }}>
                    DEAL LOST
                  </div>
                  <div style={{ fontFamily: themeV65.fonts.serif, fontSize: 78, fontWeight: 900, color: themeV65.colors.probeRed, lineHeight: 1.05 }}>
                    交易直接黄掉
                  </div>
                </div>
              </div>
            )}

            <div style={{ fontSize: 18, color: themeV65.colors.textDim }}>
              痛快让价 = 亲手摧毁买家的“成交安全感”
            </div>
          </div>
        )}

        {/* ================= BACK: CASE B (艰难让 2 万 -> 签约概率飙升 88%) ================= */}
        {isBack && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 28,
              transform: "rotateY(180deg)",
              padding: "26px 32px",
              background: "linear-gradient(160deg, rgba(16,18,24,0.96) 0%, rgba(8,10,15,0.98) 100%)",
              border: `1.5px solid ${themeV65.colors.gold}`,
              boxShadow: "0 30px 76px rgba(0,0,0,0.72)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              overflow: "hidden",
            }}
          >
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 14, borderBottom: `1px solid ${themeV65.colors.goldBorder}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ padding: "6px 14px", borderRadius: 999, background: themeV65.colors.gold, fontSize: 18, fontWeight: 900, color: themeV65.colors.inkDark }}>
                  CASE B
                </span>
                <span style={{ fontSize: 29, fontWeight: 800, color: themeV65.colors.goldLight }}>
                  高手剧本 · 艰难让 2 万
                </span>
              </div>
              <span style={{ fontSize: 22, fontWeight: 900, color: themeV65.colors.gold, fontVariantNumeric: "tabular-nums" }}>
                同样 -¥20,000
              </span>
            </div>

            {/* 3-Act Acting Timeline (compacts smoothly when M16_WIN hits) */}
            {frame < B.M16_WIN ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 18, flex: 1, marginTop: 18 }}>
                {/* Act 1 */}
                <div
                  style={{
                    padding: "20px 24px",
                    borderRadius: 18,
                    background: "rgba(229,184,91,0.08)",
                    border: `1px solid ${themeV65.colors.goldBorder}`,
                    opacity: act1P,
                    transform: `translateY(${interpolate(act1P, [0, 1], [24, 0])}px)`,
                  }}
                >
                  <div style={{ fontSize: 16, fontWeight: 800, color: themeV65.colors.gold, letterSpacing: "0.14em", marginBottom: 6 }}>
                    幕 01 // 表现极度艰难
                  </div>
                  <div style={{ fontSize: 30, fontWeight: 800, color: themeV65.colors.text }}>
                    「真不行！刚才那 2 万我都跟家人解释了好久…」
                  </div>
                </div>

                {/* Act 2: Phone Call Simulation */}
                {frame >= B.M16_ACT2 && (
                  <div
                    style={{
                      padding: "20px 24px",
                      borderRadius: 18,
                      background: "rgba(229,184,91,0.12)",
                      border: `1.5px solid ${themeV65.colors.gold}`,
                      opacity: act2P,
                      transform: `translateY(${interpolate(act2P, [0, 1], [24, 0])}px)`,
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 800, color: themeV65.colors.goldLight, letterSpacing: "0.14em", marginBottom: 6 }}>
                        幕 02 // 离席致电缓冲
                      </div>
                      <div style={{ fontSize: 30, fontWeight: 800, color: themeV65.colors.text }}>
                        假装出去跟家人打个电话商量
                      </div>
                    </div>
                    {/* Animated phone pulse badge */}
                    <div style={{ padding: "10px 18px", borderRadius: 12, background: "rgba(9,11,16,0.85)", border: `1px solid ${themeV65.colors.gold}`, display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 10, height: 10, borderRadius: "50%", background: themeV65.colors.gold, opacity: 0.4 + 0.6 * Math.abs(Math.sin(frame / 5)) }} />
                      <span style={{ fontSize: 18, fontWeight: 800, color: themeV65.colors.goldLight, fontVariantNumeric: "tabular-nums" }}>
                        CALLING...
                      </span>
                    </div>
                  </div>
                )}

                {/* Act 3: Reluctant Concession */}
                {frame >= B.M16_ACT3 && (
                  <div
                    style={{
                      padding: "22px 24px",
                      borderRadius: 18,
                      background: "rgba(229,184,91,0.18)",
                      border: `1.5px solid ${themeV65.colors.goldLight}`,
                      opacity: act3P,
                      transform: `translateY(${interpolate(act3P, [0, 1], [24, 0])}px)`,
                    }}
                  >
                    <div style={{ fontSize: 16, fontWeight: 800, color: themeV65.colors.goldLight, letterSpacing: "0.14em", marginBottom: 6 }}>
                      幕 03 // 勉强表态 · 制造稀缺感
                    </div>
                    <div style={{ fontFamily: themeV65.fonts.serif, fontSize: 36, fontWeight: 900, color: themeV65.colors.goldLight }}>
                      「家里不同意，看你诚意我自己倒贴 2 万！」
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* Finale Split-Screen Outcome: Closing Rate 32% -> 88% + WIN-WIN Stamp */
              <div style={{ display: "flex", flexDirection: "column", gap: 22, flex: 1, justifyContent: "center" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: themeV65.colors.textSub, letterSpacing: "0.10em" }}>
                    买家内心真实感受
                  </div>
                  <div style={{ fontFamily: themeV65.fonts.serif, fontSize: 48, fontWeight: 900, color: themeV65.colors.gold, lineHeight: 1.15 }}>
                    好不容易从你嘴里抠出来的！
                  </div>
                </div>

                <div style={{ padding: "24px 28px", borderRadius: 20, background: "rgba(229,184,91,0.12)", border: `1.5px solid ${themeV65.colors.gold}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
                    <span style={{ fontSize: 26, fontWeight: 800, color: themeV65.colors.text }}>现场签约概率</span>
                    <span
                      style={{
                        fontFamily: themeV65.fonts.serif,
                        fontSize: 68,
                        fontWeight: 900,
                        color: themeV65.colors.gold,
                        fontVariantNumeric: "tabular-nums",
                        textShadow: `0 0 36px ${themeV65.colors.goldGlow}`,
                      }}
                    >
                      {rateVal}% ↑
                    </span>
                  </div>
                  <div style={{ height: 14, borderRadius: 999, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${rateVal}%`, borderRadius: 999, background: `linear-gradient(90deg, ${themeV65.colors.goldDeep}, ${themeV65.colors.goldLight})` }} />
                  </div>
                </div>

                {frame >= B.M16_RATE && (
                  <div
                    style={{
                      alignSelf: "flex-start",
                      padding: "14px 28px",
                      borderRadius: 14,
                      background: `linear-gradient(135deg, ${themeV65.colors.goldLight}, ${themeV65.colors.gold})`,
                      color: themeV65.colors.inkDark,
                      fontSize: 28,
                      fontWeight: 900,
                      letterSpacing: "0.10em",
                      boxShadow: `0 0 36px ${themeV65.colors.goldGlow}`,
                    }}
                  >
                    ✓ 他赢了面子 · 你赢了里子
                  </div>
                )}
              </div>
            )}

            <div style={{ fontSize: 18, color: themeV65.colors.goldLight, opacity: 0.85 }}>
              同样让步 2 万，演技决定成交率
            </div>
          </div>
        )}
      </div>

      {/* Gold Blade Slash across Case A -> Case B 3D Flip */}
      {frame >= B.M16_START - 6 && slashFade > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: -200,
            top: "50%",
            width: 1320,
            height: 8,
            borderRadius: 999,
            transform: `translateY(-50%) rotate(-18deg) scaleX(${slashProg})`,
            transformOrigin: "0% 50%",
            background: "linear-gradient(90deg, rgba(229,184,91,0) 0%, #E5B85B 26%, #FFF9E8 74%, rgba(246,221,160,0) 100%)",
            opacity: slashFade,
          }}
        />
      )}
    </div>
  );
};

export const FullPart1B: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const cameraCues: CameraCue[] = [
    { fromFrame: 0, mode: "splitGold", tag: "LOGIC 03 · 让步演戏法", scaleFrom: 1.04, scaleTo: 1.09 },
    { fromFrame: B.M14_START, mode: "fullClose", hardCut: true, scaleFrom: 1.12, scaleTo: 1.18 },
    { fromFrame: B.M15_START, mode: "pip", scaleFrom: 1.42, scaleTo: 1.46 },
    { fromFrame: B.M16_WIN, mode: "splitGold", tag: "CASE B · 签约率飙升", scaleFrom: 1.04, scaleTo: 1.10 },
  ];

  const captions: SimpleCaptionCue[] = [
    {
      startFrame: B.M14_START,
      endFrame: B.M14_B1 - 2,
      text: "买家想要的从来不是一个很低的价格",
      highlight: "很低的价格",
      bottomPx: 390,
    },
  ];

  const sfx = [
    { file: "v65/sfx/syn_chapter_gong.wav", fromFrame: 0, volume: 0.36 },
    { file: "v65/sfx/syn_lux_tick.wav", fromFrame: B.M13_DIFF - 2, volume: 0.28 },
    { file: "v65/sfx/syn_lux_tick.wav", fromFrame: B.M14_B1 - 2, volume: 0.28 },
    { file: "v65/sfx/syn_lux_tick.wav", fromFrame: B.M14_B2 - 2, volume: 0.30 },
    { file: "v65/sfx/syn_lux_tick.wav", fromFrame: B.M14_B3 - 2, volume: 0.32 },
    { file: "v65/sfx/syn_gold_shimmer.wav", fromFrame: B.M14_SAT - 2, volume: 0.24 },
    { file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3", fromFrame: B.M15_START - 4, volume: 0.24 },
    { file: "sfx/fs_878254_UI-Toast-Notification.mp3", fromFrame: B.M15_MSG1 - 2, volume: 0.26 },
    { file: "sfx/fs_878254_UI-Toast-Notification.mp3", fromFrame: B.M15_MSG2 - 2, volume: 0.26 },
    { file: "v65/sfx/syn_deal_lost.wav", fromFrame: B.M15_OS - 2, volume: 0.28 },
    { file: "v65/sfx/fs_470710_traditional-stamp-wav.mp3", fromFrame: B.M15_LOST - 15, volume: 0.48 },
    { file: "v65/sfx/syn_deal_lost.wav", fromFrame: B.M15_LOST - 2, volume: 0.36 },
    { file: "v65/sfx/fs_84322_flipCard-wav.mp3", fromFrame: B.M16_START - 15, volume: 0.40 },
    { file: "v65/sfx/fs_420674_Deep-Cut-Slash-Gash.mp3", fromFrame: B.M16_START - 5, volume: 0.34 },
    { file: "v65/sfx/syn_phone_pulse.wav", fromFrame: B.M16_ACT2 + 8, volume: 0.24 },
    { file: "v65/sfx/syn_lux_tick.wav", fromFrame: B.M16_ACT3 - 2, volume: 0.30 },
    { file: "v65/sfx/syn_win_chime.wav", fromFrame: B.M16_RATE - 2, volume: 0.34 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: themeV65.colors.bgPure, overflow: "hidden" }}>
      <FontLoader />
      <FastObsidianBackdrop watermark="演" globalFrame={B.globalStart + frame} />

      <FlexibleSpeakerWindow
        videoFile="v65/full/part1b_speaker.mp4"
        startFrame={B.lead}
        durationFrames={B.speakerFrames}
        cues={cameraCues}
        voiceEnv={FULL_VOICE_ENV.part1b}
      />

      <M13HardConcessionCard />
      <M14BuyerPsychology />
      <M15M16DoubleScriptTheater />
      <FastFramelessCaptions cues={captions} />

      <FullRightRuler globalStartFrame={B.globalStart} totalFullFrames={FULL_BEATS.TOTAL_FULL_FRAMES} />
      <FullChapterHeader activeChapter={1} sheenAtFrame={2} />
      <FastFloatingDust intensity={0.72} globalFrame={B.globalStart + frame} />
      <FastFilmPolish globalFrame={B.globalStart + frame} />

      {/* 2 loops of 45s editorial ambient bed */}
      {[0, 1350].map((fromF) => (
        <Sequence key={fromF} from={fromF} durationInFrames={Math.min(1350, durationInFrames - fromF)}>
          <Audio
            src={staticFile("v65/sfx/syn_editorial_bed_45s.wav")}
            volume={(f) => {
              const gF = fromF + f;
              const fi = interpolate(gF, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              const fo = interpolate(gF, [durationInFrames - 20, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              return 0.14 * fi * fo;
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
