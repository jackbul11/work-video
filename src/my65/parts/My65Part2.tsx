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
import { L3StageBox } from "../components/TelemetryWidgets";
import { MY65_BEATS, MY65_VOICE_ENV } from "../data/my65Timing";
import { themeMy65 } from "../themeMy65";

const B = MY65_BEATS.part2;

/** M17: STEP 01 Definition — 嘴上配合 × 价格绝不松动 */
const M17StepOneDef: React.FC = () => {
  const frame = useCurrentFrame();
  const show = frame >= B.M17_DEF && frame < B.M18_START;

  const mini: MiniCaptionCue[] = [
    { startFrame: B.M17_DEF, endFrame: B.M18_START - 2, text: "第一个：嘴上配合，但是价格绝不松动", highlight: "价格绝不松动" },
  ];

  return (
    <L3StageBox visible={show} enterFrame={B.M17_DEF} exitFrame={B.M18_START}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ padding: "5px 14px", borderRadius: 999, backgroundColor: themeMy65.colors.gold, color: themeMy65.colors.inkDark, fontSize: 16, fontWeight: 900, letterSpacing: "0.14em" }}>
          STEP 01 · 底牌解锁
        </span>
        <span style={{ fontSize: 15, fontWeight: 700, color: themeMy65.colors.textDim, letterSpacing: "0.16em" }}>
          COOPERATE · HOLD LINE
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ padding: "26px 28px", borderRadius: 20, backgroundColor: "rgba(232,227,217,0.09)", border: `1.2px solid ${themeMy65.colors.platinumBorder}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: themeMy65.fonts.serif, fontSize: 64, fontWeight: 900, color: themeMy65.colors.platinum }}>
            嘴上配合
          </span>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: themeMy65.colors.platinum }}>态度拉满</div>
            <div style={{ fontSize: 14, color: themeMy65.colors.platinumMuted }}>提供情绪价值</div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 18 }}>
          <div style={{ height: 1.5, width: 160, background: `linear-gradient(90deg, transparent, ${themeMy65.colors.gold})` }} />
          <span style={{ fontSize: 34, fontWeight: 900, color: themeMy65.colors.gold }}>×</span>
          <div style={{ height: 1.5, width: 160, background: `linear-gradient(90deg, ${themeMy65.colors.gold}, transparent)` }} />
        </div>

        <div style={{ padding: "26px 28px", borderRadius: 20, background: "linear-gradient(135deg, rgba(229,184,91,0.22), rgba(16,19,27,0.94))", border: `1.8px solid ${themeMy65.colors.gold}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: themeMy65.fonts.serif, fontSize: 62, fontWeight: 900, color: themeMy65.colors.gold, textShadow: `0 0 30px ${themeMy65.colors.goldGlow}` }}>
            价格绝不松动
          </span>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 20, fontWeight: 900, color: themeMy65.colors.goldLight }}>寸步不让</div>
            <div style={{ fontSize: 14, color: themeMy65.colors.textSub }}>守死核心利益</div>
          </div>
        </div>
      </div>

      <SplitMiniCaptionBar cues={mini} fallbackNote="配合是情绪价值，价格是核心利益，绝不混为一谈" />
    </L3StageBox>
  );
};

/** M18: 三枚黄金信号发射卡 — 提升未激活态可读性至 0.44 + 动态雷达波纹 SVG！ */
const M18ThreeSignals: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const show = frame >= B.M18_START && frame < B.M19_START;

  const signals = [
    { num: "01", f: B.M18_S1, title: "房子有性价比", sub: "给中介主动推房的硬理由" },
    { num: "02", f: B.M18_S2, title: "价格可以谈", sub: "给买家留出谈判想象空间" },
    { num: "03", f: B.M18_S3, title: "成交有对应回报", sub: "牢牢绑定中介的推房动力" },
  ];

  const mini: MiniCaptionCue[] = [
    { startFrame: B.M18_START + 2, endFrame: B.M18_START + 115, text: "配合不是中介问什么你就全盘交代", highlight: "不是全盘交代" },
    { startFrame: B.M18_START + 115, endFrame: B.M18_S1 - 2, text: "而是态度上的配合，传递三件事情", highlight: "传递三件事情" },
    { startFrame: B.M18_S1, endFrame: B.M18_S2 - 1, text: "01 房子有性价比", highlight: "有性价比" },
    { startFrame: B.M18_S2, endFrame: B.M18_S3 - 1, text: "02 价格呢可以谈", highlight: "可以谈" },
    { startFrame: B.M18_S3, endFrame: B.M19_START - 2, text: "03 成交后给到中介对应的回报", highlight: "对应的回报" },
  ];

  return (
    <L3StageBox visible={show} enterFrame={B.M18_START} exitFrame={B.M19_START}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <svg width="26" height="26" viewBox="0 0 26 26">
            <circle cx="13" cy="13" r={5 + ((frame * 0.35) % 7)} fill="none" stroke="#E5B85B" strokeWidth="1.5" opacity="0.6" />
            <circle cx="13" cy="13" r="4" fill="#E5B85B" />
          </svg>
          <span style={{ fontSize: 19, fontWeight: 800, letterSpacing: "0.18em", color: themeMy65.colors.goldLight }}>
            SIGNAL PROTOCOL // 必传三件事
          </span>
        </div>
        <span style={{ fontSize: 15, fontWeight: 700, color: themeMy65.colors.textSub }}>
          不是全盘交代
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 15, flex: 1, justifyContent: "center" }}>
        {signals.map((s) => {
          const on = frame >= s.f;
          const sp = on ? spring({ frame: frame - s.f, fps, config: themeMy65.spring.snappy }) : 1;
          return (
            <div
              key={s.num}
              style={{
                padding: "20px 26px",
                borderRadius: 19,
                background: on
                  ? "linear-gradient(135deg, rgba(229,184,91,0.18), rgba(16,19,27,0.92))"
                  : "rgba(255,255,255,0.045)",
                border: `1.6px solid ${on ? themeMy65.colors.gold : "rgba(255,255,255,0.16)"}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                // Crisp readable preview state (0.46) -> eliminates old dark ghost boxes!
                opacity: on ? 1 : 0.46,
                transform: `translateX(${on ? interpolate(sp, [0, 1], [-18, 0]) : 0}px)`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <div
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: 14,
                    backgroundColor: on ? themeMy65.colors.gold : "rgba(255,255,255,0.11)",
                    color: on ? themeMy65.colors.inkDark : themeMy65.colors.textSub,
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
                  <div style={{ fontFamily: themeMy65.fonts.serif, fontSize: 42, fontWeight: 900, color: on ? themeMy65.colors.goldLight : themeMy65.colors.text, lineHeight: 1.1 }}>
                    {s.title}
                  </div>
                  <div style={{ marginTop: 4, fontSize: 18, color: on ? themeMy65.colors.textSub : themeMy65.colors.textDim }}>
                    {s.sub}
                  </div>
                </div>
              </div>

              <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke={on ? "#E5B85B" : "rgba(255,255,255,0.28)"} strokeWidth="1.8" />
                {on ? (
                  <path d="M7.5 12.2L10.6 15.2L16.8 9" stroke="#F7DFA5" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                ) : (
                  <circle cx="12" cy="12" r="2.2" fill="rgba(255,255,255,0.35)" />
                )}
              </svg>
            </div>
          );
        })}
      </div>

      <SplitMiniCaptionBar cues={mini} />
    </L3StageBox>
  );
};

/** M19: 高压红线封条卡 DO NOT SAY + 切全屏金红警戒条 "说得越多 = 暴露软肋" */
const M19RedLines: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const showSplit = frame >= B.M19_START && frame < B.M19_WEAK;
  const weakP = spring({ frame: frame - B.M19_WEAK, fps, config: themeMy65.spring.stamp });

  const bans = [
    { f: B.M19_START + 8, title: "✕  不要报底价", sub: "守住心中唯一数字，绝不先亮底牌", tilt: -1.1 },
    { f: B.M19_NO2, title: "✕  千万不要去诉苦", sub: "急用钱、置换紧都是别人砍价的筹码", tilt: 0.9 },
    { f: B.M19_NO2 + 44, title: "✕  不说市场差 / 没人看", sub: "不要亲手降低自己资产的稀缺预期", tilt: -0.7 },
  ];

  const mini: MiniCaptionCue[] = [
    { startFrame: B.M19_START + 2, endFrame: B.M19_NO2 - 1, text: "重点记住：不要报底价！", highlight: "不要报底价" },
    { startFrame: B.M19_NO2, endFrame: B.M19_NO2 + 43, text: "千万不要去诉苦！", highlight: "不要去诉苦" },
    { startFrame: B.M19_NO2 + 44, endFrame: B.M19_WEAK - 1, text: "也不要说市场不好、房子没人看", highlight: "市场不好" },
  ];

  return (
    <>
      <L3StageBox visible={showSplit} enterFrame={B.M19_START} exitFrame={B.M19_WEAK} borderColor={themeMy65.colors.crimson}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ padding: "5px 14px", borderRadius: 8, backgroundColor: themeMy65.colors.crimson, color: "#FFF5F4", fontSize: 16, fontWeight: 900, letterSpacing: "0.16em" }}>
            DO NOT SAY // 三大红线禁忌
          </span>
          <span style={{ fontSize: 15, fontWeight: 800, color: themeMy65.colors.crimsonLight }}>
            ⚠ 严禁脱口而出
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, flex: 1, justifyContent: "center" }}>
          {bans.map((b, i) => {
            const on = frame >= b.f;
            const sp = on ? spring({ frame: frame - b.f, fps, config: themeMy65.spring.snappy }) : 1;
            return (
              <div
                key={i}
                style={{
                  padding: "22px 26px",
                  borderRadius: 18,
                  background: on
                    ? "linear-gradient(135deg, rgba(216,92,84,0.26), rgba(20,12,14,0.95))"
                    : "rgba(255,255,255,0.035)",
                  border: `1.8px solid ${on ? themeMy65.colors.crimson : "rgba(216,92,84,0.22)"}`,
                  opacity: on ? 1 : 0.42,
                  transform: `rotate(${on ? b.tilt : 0}deg) translateX(${on ? interpolate(sp, [0, 1], [-42, 0]) : 0}px)`,
                }}
              >
                <div style={{ fontFamily: themeMy65.fonts.serif, fontSize: 44, fontWeight: 900, color: on ? "#FFE1DE" : themeMy65.colors.textSub }}>
                  {b.title}
                </div>
                <div style={{ marginTop: 4, fontSize: 18, color: on ? "#EAB4AE" : themeMy65.colors.textDim }}>
                  {b.sub}
                </div>
              </div>
            );
          })}
        </div>

        <SplitMiniCaptionBar cues={mini} accent="crimson" />
      </L3StageBox>

      {/* Fullscreen bottom warning tape when entering M19_WEAK */}
      {frame >= B.M19_WEAK && (
        <div
          style={{
            position: "absolute",
            left: themeMy65.grid.left,
            width: themeMy65.grid.width,
            bottom: 540,
            padding: "16px 26px",
            borderRadius: 14,
            background: "linear-gradient(135deg, rgba(164,44,38,0.94), rgba(24,10,12,0.96))",
            border: `1.8px solid ${themeMy65.colors.crimsonLight}`,
            boxShadow: "0 18px 44px rgba(0,0,0,0.72), 0 0 28px rgba(216,92,84,0.40)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: weakP,
            transform: `scale(${interpolate(weakP, [0, 1], [1.14, 1]).toFixed(3)})`,
            fontFamily: themeMy65.fonts.sans,
            zIndex: 18,
            pointerEvents: "none",
          }}
        >
          <span style={{ fontFamily: themeMy65.fonts.serif, fontSize: 40, fontWeight: 900, color: "#FFF2F0", letterSpacing: "0.06em" }}>
            ⚠ 说得越多 = 暴露软肋
          </span>
          <span style={{ fontSize: 15, fontWeight: 800, color: "#FFD2CE", letterSpacing: "0.14em" }}>
            HOLD YOUR CARDS
          </span>
        </div>
      )}
    </>
  );
};

export const My65Part2: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const env = MY65_VOICE_ENV.part2;
  const dangerMood = frame >= B.M19_START ? 1 : 0;

  const cameraCues: My65CameraCue[] = [
    { fromFrame: 0, mode: "full", scaleFrom: 1.01, scaleTo: 1.06 },
    { fromFrame: B.M17_DEF, mode: "splitGold", tag: "STEP 01 · 配合不松口", scaleFrom: 1.00, scaleTo: 1.05 },
    { fromFrame: B.M18_START, mode: "splitGold", tag: "SIGNALS · 传递三件事", scaleFrom: 1.00, scaleTo: 1.06 },
    { fromFrame: B.M19_START, mode: "splitDanger", tag: "DO NOT SAY · 红线禁忌", scaleFrom: 1.01, scaleTo: 1.06 },
    { fromFrame: B.M19_WEAK, mode: "fullClose", hardCut: true, scaleFrom: 1.07, scaleTo: 1.12 },
  ];

  const fullCaptions: FullCaptionCue[] = [
    {
      startFrame: B.M17_START,
      endFrame: B.M17_DEF - 2,
      eyebrow: "ACTION PLAN // 实战三步",
      lines: [
        [{ text: "道理讲完了，这三步" }],
        [{ text: "怎么演" }, { text: "一定要记住", highlight: true }],
      ],
    },
    {
      startFrame: B.M19_WEAK,
      endFrame: durationInFrames - 2,
      lines: [
        [{ text: "因为你说得越多，" }],
        [{ text: "别人越能摸到你的" }, { text: "软肋", highlight: true }],
      ],
    },
  ];

  const sfx = [
    { file: "v65/sfx/syn_chapter_gong.wav", from: 0, vol: 0.42 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M17_DEF - 2, vol: 0.30 },
    { file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3", from: B.M18_START - 3, vol: 0.22 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M18_S1 - 2, vol: 0.28 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M18_S2 - 2, vol: 0.30 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M18_S3 - 2, vol: 0.34 },
    { file: "sfx/fs_336495_LowHit_01-wav.mp3", from: B.M19_START + 6, vol: 0.34 },
    { file: "sfx/fs_336495_LowHit_01-wav.mp3", from: B.M19_NO2 - 2, vol: 0.34 },
    { file: "sfx/fs_336495_LowHit_01-wav.mp3", from: B.M19_NO2 + 42, vol: 0.36 },
    { file: "v65/sfx/syn_sub_drop.wav", from: B.M19_WEAK - 2, vol: 0.40 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: themeMy65.colors.bgPure, overflow: "hidden" }}>
      <FontLoader />
      <IsolatedObsidianBackdrop dangerMood={dangerMood} watermark="配" globalFrame={B.globalStart + frame} />

      <PureSpeakerWindow
        videoFile="my65/full/part2_speaker.mp4"
        startFrame={B.lead}
        durationFrames={B.speakerFrames}
        cues={cameraCues}
        voiceEnv={env}
      />

      <M17StepOneDef />
      <M18ThreeSignals />
      <M19RedLines />
      <FullscreenWordCaptions cues={fullCaptions} />

      <My65ChapterCurtain
        durationFrames={B.lead}
        brollFile="my65/broll/ch2_golf.mp4"
        eyebrow="STEP 01 // FIRST MOVE"
        bigNum="02"
        title="配合不松口"
        subtitle="嘴上随和配合 · 价格绝不松动"
      />

      <My65ChapterHeader activeChapter={2} sheenAtFrame={4} />
      <My65RightRuler globalStartFrame={B.globalStart} totalFullFrames={MY65_BEATS.TOTAL_FULL_FRAMES} />

      {/* Sleek modern rhythmic drive Act 2 BGM with sidechain ducking */}
      <Audio
        src={staticFile("my65/audio/bgm_part2.mp3")}
        volume={(f) => {
          const fi = interpolate(f, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const fo = interpolate(f, [durationInFrames - 16, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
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
