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

const B = FULL_BEATS.part2;

/** M17: STEP 01 Definition — 嘴上配合 × 价格绝不松动 */
const M17StepOneDef: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < B.M17_DEF || frame >= B.M18_START) return null;

  const p = spring({ frame: frame - B.M17_DEF, fps, config: themeV65.spring.snappy });
  const ex = interpolate(frame, [B.M18_START - 6, B.M18_START], [1, 0], {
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
        padding: "30px 32px",
        background: "linear-gradient(160deg, rgba(16,19,27,0.95) 0%, rgba(9,11,16,0.97) 100%)",
        border: `1.5px solid ${themeV65.colors.goldBorder}`,
        boxShadow: "0 28px 70px rgba(0,0,0,0.65)",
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
        <span style={{ padding: "6px 14px", borderRadius: 999, background: themeV65.colors.gold, color: themeV65.colors.inkDark, fontSize: 18, fontWeight: 900, letterSpacing: "0.14em" }}>
          STEP 01 · 第一步
        </span>
        <span style={{ fontSize: 17, color: themeV65.colors.textDim, letterSpacing: "0.16em" }}>
          COOPERATE · HOLD LINE
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <div style={{ padding: "26px 28px", borderRadius: 20, background: "rgba(232,227,217,0.08)", border: `1px solid ${themeV65.colors.platinumBorder}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: themeV65.fonts.serif, fontSize: 64, fontWeight: 900, color: themeV65.colors.platinum }}>
            嘴上配合
          </span>
          <span style={{ fontSize: 22, color: themeV65.colors.platinumMuted, fontWeight: 700 }}>
            态度拉满
          </span>
        </div>

        <div style={{ textAlign: "center", fontSize: 34, fontWeight: 900, color: themeV65.colors.gold }}>×</div>

        <div style={{ padding: "26px 28px", borderRadius: 20, background: "rgba(229,184,91,0.16)", border: `1.5px solid ${themeV65.colors.gold}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: themeV65.fonts.serif, fontSize: 62, fontWeight: 900, color: themeV65.colors.gold, textShadow: `0 0 32px ${themeV65.colors.goldGlow}` }}>
            价格绝不松动
          </span>
          <span style={{ fontSize: 22, color: themeV65.colors.goldLight, fontWeight: 800 }}>
            寸步不让
          </span>
        </div>
      </div>

      <div style={{ fontSize: 18, color: themeV65.colors.textSub }}>
        配合是情绪价值，价格是核心利益，绝不混为一谈
      </div>
    </div>
  );
};

/** M18: 三枚黄金信号发射卡 */
const M18ThreeGoldSignals: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < B.M18_START || frame >= B.M19_START) return null;

  const enter = spring({ frame: frame - B.M18_START, fps, config: themeV65.spring.smooth });
  const ex = interpolate(frame, [B.M19_START - 6, B.M19_START], [1, 0], {
    easing: themeV65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const signals = [
    { num: "01", f: B.M18_S1, title: "房子有性价比", sub: "给中介主推的硬理由" },
    { num: "02", f: B.M18_S2, title: "价格可以谈", sub: "给买家留出谈判想象空间" },
    { num: "03", f: B.M18_S3, title: "成交有对应回报", sub: "牢牢绑定中介的推房动力" },
  ];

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
        background: "linear-gradient(160deg, rgba(16,19,27,0.95) 0%, rgba(9,11,16,0.97) 100%)",
        border: `1.5px solid ${themeV65.colors.goldBorder}`,
        boxShadow: "0 28px 70px rgba(0,0,0,0.65)",
        opacity: enter * ex,
        transform: `translateY(${interpolate(enter, [0, 1], [34, 0])}px)`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        fontFamily: themeV65.fonts.sans,
        pointerEvents: "none",
        zIndex: 9,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: "0.18em", color: themeV65.colors.goldLight }}>
          SIGNAL PROTOCOL // 必传三件事
        </span>
        <span style={{ fontSize: 16, color: themeV65.colors.textDim }}>不是全盘交代</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16, flex: 1, justifyContent: "center" }}>
        {signals.map((s) => {
          const sp = frame >= s.f ? spring({ frame: frame - s.f, fps, config: themeV65.spring.snappy }) : 0.18;
          const active = frame >= s.f;
          return (
            <div
              key={s.num}
              style={{
                padding: "22px 26px",
                borderRadius: 20,
                background: active ? "rgba(229,184,91,0.14)" : "rgba(255,255,255,0.03)",
                border: `1.5px solid ${active ? themeV65.colors.gold : themeV65.colors.hairline}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                opacity: sp,
                transform: `translateX(${active ? interpolate(sp, [0, 1], [-26, 0]) : 0}px)`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: active ? themeV65.colors.gold : "rgba(255,255,255,0.08)",
                    color: active ? themeV65.colors.inkDark : themeV65.colors.textDim,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 22,
                    fontWeight: 900,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {s.num}
                </div>
                <div>
                  <div style={{ fontFamily: themeV65.fonts.serif, fontSize: 42, fontWeight: 900, color: active ? themeV65.colors.text : themeV65.colors.textDim }}>
                    {s.title}
                  </div>
                  <div style={{ fontSize: 19, color: active ? themeV65.colors.goldLight : themeV65.colors.textDim, marginTop: 2 }}>
                    {s.sub}
                  </div>
                </div>
              </div>
              {active && (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke={themeV65.colors.gold} strokeWidth="2" />
                  <path d="M8 12.2L10.8 15L16.2 9.4" stroke={themeV65.colors.goldLight} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ fontSize: 18, color: themeV65.colors.textDim }}>
        只释放正向合作信号，绝不泄露心理底牌
      </div>
    </div>
  );
};

/** M19: 高压红线 DO NOT SAY 封条卡 */
const M19RedLineTape: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < B.M19_START) return null;

  const p1 = spring({ frame: frame - B.M19_START, fps, config: themeV65.spring.stamp });
  const p2 = spring({ frame: frame - B.M19_NO2, fps, config: themeV65.spring.snappy });
  const p3 = spring({ frame: frame - B.M19_WEAK, fps, config: themeV65.spring.stamp });

  return (
    <div
      style={{
        position: "absolute",
        left: themeV65.grid.left,
        width: themeV65.grid.width,
        bottom: 356,
        display: "flex",
        flexDirection: "column",
        gap: 16,
        fontFamily: themeV65.fonts.sans,
        pointerEvents: "none",
        zIndex: 13,
      }}
    >
      {/* Main Crimson Alert Card */}
      <div
        style={{
          padding: "26px 30px",
          borderRadius: 24,
          background: "rgba(16, 10, 12, 0.94)",
          border: `2px solid ${themeV65.colors.probeRed}`,
          boxShadow: "0 24px 60px rgba(0,0,0,0.72)",
          opacity: p1,
          transform: `scale(${interpolate(p1, [0, 1], [1.14, 1])})`,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 20, fontWeight: 900, letterSpacing: "0.22em", color: themeV65.colors.probeRed }}>
            ⚠ HIGH-VOLTAGE RED LINE // 绝对禁忌
          </span>
          <span style={{ padding: "4px 12px", borderRadius: 6, background: themeV65.colors.probeRed, color: "#140909", fontSize: 16, fontWeight: 900 }}>
            DO NOT SAY
          </span>
        </div>

        <div style={{ fontFamily: themeV65.fonts.serif, fontSize: 64, fontWeight: 900, color: themeV65.colors.text }}>
          ✕ 重点记住：<span style={{ color: themeV65.colors.probeRed }}>不要报底价！</span>
        </div>

        {frame >= B.M19_NO2 && (
          <div style={{ display: "flex", gap: 12, opacity: p2, transform: `translateY(${interpolate(p2, [0, 1], [18, 0])}px)` }}>
            {["✕ 不要诉苦", "✕ 不说市场不好", "✕ 不说房子没人看"].map((txt, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  padding: "12px 14px",
                  borderRadius: 12,
                  background: themeV65.colors.probeRedSoft,
                  border: `1px solid rgba(214,90,82,0.55)`,
                  textAlign: "center",
                  fontSize: 22,
                  fontWeight: 800,
                  color: themeV65.colors.text,
                }}
              >
                {txt}
              </div>
            ))}
          </div>
        )}

        {frame >= B.M19_WEAK && (
          <div
            style={{
              padding: "14px 20px",
              borderRadius: 12,
              background: "rgba(214,90,82,0.22)",
              opacity: p3,
              fontSize: 26,
              fontWeight: 900,
              color: themeV65.colors.goldLight,
              letterSpacing: "0.06em",
              textAlign: "center",
            }}
          >
            说得越多 → 对方越能摸到你的软肋
          </div>
        )}
      </div>
    </div>
  );
};

export const FullPart2: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const cameraCues: CameraCue[] = [
    { fromFrame: 0, mode: "full", scaleFrom: 1.05, scaleTo: 1.11 },
    { fromFrame: B.M17_DEF, mode: "splitGold", tag: "STEP 01 · 配合不松口", scaleFrom: 1.03, scaleTo: 1.08 },
    { fromFrame: B.M18_START, mode: "splitGold", tag: "SIGNALS · 传递三件事", scaleFrom: 1.05, scaleTo: 1.12 },
    { fromFrame: B.M19_START, mode: "fullClose", hardCut: true, scaleFrom: 1.13, scaleTo: 1.19 },
  ];

  const captions: SimpleCaptionCue[] = [
    {
      startFrame: B.M17_START,
      endFrame: B.M17_DEF - 2,
      eyebrow: "ACTION PLAN // 三步实操开始",
      text: "道理讲完了，接下来这三步怎么演一定要记住",
      highlight: "这三步怎么演",
    },
  ];

  const sfx = [
    { file: "v65/sfx/syn_chapter_gong.wav", fromFrame: 0, volume: 0.44 },
    { file: "v65/sfx/syn_lux_tick.wav", fromFrame: B.M17_DEF - 2, volume: 0.30 },
    { file: "v65/sfx/syn_lux_tick.wav", fromFrame: B.M18_S1 - 2, volume: 0.30 },
    { file: "v65/sfx/syn_lux_tick.wav", fromFrame: B.M18_S2 - 2, volume: 0.32 },
    { file: "v65/sfx/syn_lux_tick.wav", fromFrame: B.M18_S3 - 2, volume: 0.34 },
    { file: "v65/sfx/fs_470710_traditional-stamp-wav.mp3", fromFrame: B.M19_START - 15, volume: 0.46 },
    { file: "v65/sfx/syn_deal_lost.wav", fromFrame: B.M19_WEAK - 2, volume: 0.34 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: themeV65.colors.bgPure, overflow: "hidden" }}>
      <FontLoader />
      <FastObsidianBackdrop watermark="配" globalFrame={B.globalStart + frame} />

      <FlexibleSpeakerWindow
        videoFile="v65/full/part2_speaker.mp4"
        startFrame={B.lead}
        durationFrames={B.speakerFrames}
        cues={cameraCues}
        voiceEnv={FULL_VOICE_ENV.part2}
      />

      <M17StepOneDef />
      <M18ThreeGoldSignals />
      <M19RedLineTape />
      <FastFramelessCaptions cues={captions} />

      <ChapterTitleCurtain
        durationFrames={B.lead}
        brollFile="v65/broll_tianju.mp4"
        eyebrow="STEP 01 // UNLOCKED"
        bigNum="02"
        title="配合不松口"
        subtitle="嘴上配合 · 价格绝不松动"
      />

      <FullRightRuler globalStartFrame={B.globalStart} totalFullFrames={FULL_BEATS.TOTAL_FULL_FRAMES} />
      <FullChapterHeader activeChapter={2} sheenAtFrame={4} />
      <FastFloatingDust intensity={0.72} globalFrame={B.globalStart + frame} />
      <FastFilmPolish globalFrame={B.globalStart + frame} />

      <Sequence from={0} durationInFrames={durationInFrames}>
        <Audio
          src={staticFile("v65/sfx/syn_editorial_bed_45s.wav")}
          volume={(f) =>
            0.14 *
            interpolate(f, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
            interpolate(f, [durationInFrames - 18, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
          }
        />
      </Sequence>

      {sfx.map((c, i) => (
        <Sequence key={i} from={Math.max(0, c.fromFrame)}>
          <Audio src={staticFile(c.file)} volume={c.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
