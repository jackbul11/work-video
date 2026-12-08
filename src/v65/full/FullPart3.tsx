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
  FastObsidianBackdrop,
  FullChapterHeader,
  FullRightRuler,
} from "./FastNoirChrome";
import { CameraCue, FlexibleSpeakerWindow } from "./FlexibleSpeakerWindow";
import { FULL_BEATS, FULL_VOICE_ENV } from "./fullTiming";

const B = FULL_BEATS.part3;

/** M20: STEP 02 Boundary Header — 只谈合作 | 不交心 */
const M20StepTwoIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < B.M20_START || frame >= B.M21_START) return null;

  const p = spring({ frame: frame - B.M20_START, fps, config: themeV65.spring.snappy });
  const ex = interpolate(frame, [B.M21_START - 6, B.M21_START], [1, 0], {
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
        padding: "32px 34px",
        background: "linear-gradient(160deg, rgba(16,19,27,0.95) 0%, rgba(9,11,16,0.97) 100%)",
        border: `1.5px solid ${themeV65.colors.goldBorder}`,
        boxShadow: "0 28px 70px rgba(0,0,0,0.65)",
        opacity: p * ex,
        transform: `translateY(${interpolate(p, [0, 1], [34, 0])}px)`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        fontFamily: themeV65.fonts.sans,
        pointerEvents: "none",
        zIndex: 9,
      }}
    >
      <span style={{ fontSize: 20, fontWeight: 800, letterSpacing: "0.22em", color: themeV65.colors.goldLight }}>
        STEP 02 // 职业边界
      </span>

      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
        <div style={{ flex: 1, padding: "36px 24px", borderRadius: 22, background: "rgba(229,184,91,0.14)", border: `1.5px solid ${themeV65.colors.gold}`, textAlign: "center" }}>
          <div style={{ fontSize: 18, color: themeV65.colors.goldLight, fontWeight: 700, marginBottom: 10 }}>✓ 保留</div>
          <div style={{ fontFamily: themeV65.fonts.serif, fontSize: 64, fontWeight: 900, color: themeV65.colors.gold }}>
            只谈合作
          </div>
        </div>

        <div style={{ width: 3, height: 180, background: `linear-gradient(180deg, rgba(229,184,91,0), ${themeV65.colors.goldLight}, rgba(229,184,91,0))` }} />

        <div style={{ flex: 1, padding: "36px 24px", borderRadius: 22, background: "rgba(255,255,255,0.04)", border: `1px solid ${themeV65.colors.hairline}`, textAlign: "center" }}>
          <div style={{ fontSize: 18, color: themeV65.colors.probeRed, fontWeight: 700, marginBottom: 10 }}>✕ 严防</div>
          <div style={{ fontFamily: themeV65.fonts.serif, fontSize: 64, fontWeight: 900, color: themeV65.colors.text }}>
            绝不交心
          </div>
        </div>
      </div>

      <div style={{ fontSize: 19, color: themeV65.colors.textSub }}>
        市场越冷，越要警惕“情绪破防”带来的泄底风险
      </div>
    </div>
  );
};

/** M21: 3条暗金玻璃中介报备弹窗 + 稳住毛玻璃盾牌 (PIP模式下完美避开NG-04与拿笔动作) */
const M21NotificationTrap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < B.M21_START || frame >= B.M22_START) return null;

  const ex = interpolate(frame, [B.M22_START - 6, B.M22_START], [1, 0], {
    easing: themeV65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const notifs = [
    { f: B.M21_START + 8, time: "10:15", tag: "带看报备", msg: "姐，今天给您约了 2 组高意向客户看房！" },
    { f: B.M21_N1, time: "16:40", tag: "实时反馈", msg: "刚才带看结束，客户对客厅采光和户型很满意" },
    { f: B.M21_N2, time: "20:05", tag: "进展汇报", msg: "正在全力帮您对比小区房源，随时给您汇报" },
  ];

  const holdP = spring({ frame: frame - B.M21_HOLD, fps, config: themeV65.spring.stamp });

  return (
    <div
      style={{
        position: "absolute",
        left: themeV65.grid.left,
        top: 560,
        width: themeV65.grid.width,
        height: 980,
        opacity: ex,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        fontFamily: themeV65.fonts.sans,
        pointerEvents: "none",
        zIndex: 9,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: "0.22em", color: themeV65.colors.goldLight }}>
          EMOTIONAL TRAP // 积极型中介的“心软陷阱”
        </div>

        {notifs.map((n, i) => {
          if (frame < n.f) return null;
          const p = spring({ frame: frame - n.f, fps, config: themeV65.spring.snappy });
          const dimmed = frame >= B.M21_HOLD ? 0.36 : 1;
          return (
            <div
              key={i}
              style={{
                padding: "24px 28px",
                borderRadius: 22,
                background: "linear-gradient(155deg, rgba(22,25,34,0.94) 0%, rgba(12,14,20,0.96) 100%)",
                border: `1.2px solid ${themeV65.colors.goldBorder}`,
                boxShadow: "0 20px 48px rgba(0,0,0,0.58)",
                opacity: p * dimmed,
                transform: `translateY(${interpolate(p, [0, 1], [30, 0])}px)`,
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ padding: "4px 12px", borderRadius: 8, background: themeV65.colors.goldSoft, color: themeV65.colors.goldLight, fontSize: 16, fontWeight: 800 }}>
                  中介 · {n.tag}
                </span>
                <span style={{ fontSize: 16, color: themeV65.colors.textDim, fontVariantNumeric: "tabular-nums" }}>
                  {n.time}
                </span>
              </div>
              <div style={{ fontSize: 30, fontWeight: 700, color: themeV65.colors.text, lineHeight: 1.35 }}>
                {n.msg}
              </div>
            </div>
          );
        })}
      </div>

      {/* Golden Hold Shield */}
      {frame >= B.M21_HOLD && (
        <div
          style={{
            padding: "30px 34px",
            borderRadius: 24,
            background: "linear-gradient(135deg, rgba(229,184,91,0.22) 0%, rgba(10,12,18,0.96) 72%)",
            border: `2px solid ${themeV65.colors.gold}`,
            boxShadow: `0 0 46px ${themeV65.colors.goldGlow}, 0 24px 56px rgba(0,0,0,0.72)`,
            opacity: holdP,
            transform: `scale(${interpolate(holdP, [0, 1], [1.22, 1])})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: "0.20em", color: themeV65.colors.goldLight, marginBottom: 6 }}>
              HOLD YOUR GUARD
            </div>
            <div style={{ fontFamily: themeV65.fonts.serif, fontSize: 62, fontWeight: 900, color: themeV65.colors.gold }}>
              越积极 · 越要稳住
            </div>
          </div>
          <span style={{ fontSize: 22, fontWeight: 800, color: themeV65.colors.text, padding: "10px 18px", borderRadius: 12, border: `1px solid ${themeV65.colors.goldBorder}` }}>
            别掏真心话
          </span>
        </div>
      )}
    </div>
  );
};

/** M22: 双列利益错位矩阵 + SVG 黑金棋盘对峙边界 */
const M22InterestMatrix: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < B.M22_START) return null;

  const p = spring({ frame: frame - B.M22_START, fps, config: themeV65.spring.smooth });
  const aP = spring({ frame: frame - B.M22_AGENT, fps, config: themeV65.spring.snappy });
  const oP = spring({ frame: frame - B.M22_OWNER, fps, config: themeV65.spring.snappy });
  const partP = spring({ frame: frame - B.M22_PARTNER, fps, config: themeV65.spring.stamp });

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
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [34, 0])}px)`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        fontFamily: themeV65.fonts.sans,
        pointerEvents: "none",
        zIndex: 9,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 20, fontWeight: 800, letterSpacing: "0.20em", color: themeV65.colors.goldLight }}>
          INTEREST ALIGNMENT // 天然利益差异
        </span>
        <span style={{ fontSize: 16, color: themeV65.colors.textDim }}>中介不是坏人 · 只是立场不同</span>
      </div>

      {/* Symmetrical Dual Columns with Chess Boundary Line */}
      <div style={{ display: "flex", gap: 20, alignItems: "stretch", flex: 1, marginTop: 18, marginBottom: 18 }}>
        {/* Left: Agent */}
        <div
          style={{
            flex: 1,
            padding: "26px 24px",
            borderRadius: 22,
            background: "rgba(255,255,255,0.04)",
            border: `1px solid ${themeV65.colors.platinumBorder}`,
            opacity: Math.max(0.25, aP),
            transform: `translateX(${interpolate(aP, [0, 1], [-22, 0])}px)`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontSize: 18, fontWeight: 800, color: themeV65.colors.platinumMuted, letterSpacing: "0.14em" }}>
            中介立场 · SPEED
          </span>
          <div style={{ fontFamily: themeV65.fonts.serif, fontSize: 48, fontWeight: 900, color: themeV65.colors.text, lineHeight: 1.18 }}>
            快速成交<br />早拿佣金
          </div>
          <span style={{ fontSize: 19, color: themeV65.colors.textDim }}>追求时间效率与成交确定性</span>
        </div>

        {/* Center Laser Gold Boundary Line */}
        <div style={{ width: 2, background: `linear-gradient(180deg, rgba(229,184,91,0), ${themeV65.colors.gold}, rgba(229,184,91,0))` }} />

        {/* Right: Owner */}
        <div
          style={{
            flex: 1,
            padding: "26px 24px",
            borderRadius: 22,
            background: "rgba(229,184,91,0.14)",
            border: `1.5px solid ${themeV65.colors.gold}`,
            opacity: Math.max(0.25, oP),
            transform: `translateX(${interpolate(oP, [0, 1], [22, 0])}px)`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontSize: 18, fontWeight: 800, color: themeV65.colors.goldLight, letterSpacing: "0.14em" }}>
            房东立场 · VALUE
          </span>
          <div style={{ fontFamily: themeV65.fonts.serif, fontSize: 48, fontWeight: 900, color: themeV65.colors.gold, lineHeight: 1.18 }}>
            守住高价<br />保护资产
          </div>
          <span style={{ fontSize: 19, color: themeV65.colors.textSub }}>追求卖房净值最大化</span>
        </div>
      </div>

      {/* Bottom Verdict Toggle */}
      <div
        style={{
          display: "flex",
          gap: 16,
          opacity: partP,
          transform: `translateY(${interpolate(partP, [0, 1], [18, 0])}px)`,
        }}
      >
        <div
          style={{
            flex: 1.3,
            padding: "16px 22px",
            borderRadius: 14,
            background: `linear-gradient(135deg, ${themeV65.colors.goldLight}, ${themeV65.colors.gold})`,
            color: themeV65.colors.inkDark,
            fontSize: 28,
            fontWeight: 900,
            textAlign: "center",
            boxShadow: `0 0 28px ${themeV65.colors.goldGlow}`,
          }}
        >
          ✓ 当成合作伙伴
        </div>
        <div
          style={{
            flex: 1,
            padding: "16px 22px",
            borderRadius: 14,
            background: "rgba(255,255,255,0.05)",
            border: `1px solid ${themeV65.colors.hairline}`,
            color: themeV65.colors.textDim,
            fontSize: 26,
            fontWeight: 700,
            textAlign: "center",
            textDecoration: "line-through",
          }}
        >
          ✕ 不要处成朋友
        </div>
      </div>
    </div>
  );
};

export const FullPart3: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const cameraCues: CameraCue[] = [
    { fromFrame: 0, mode: "splitGold", tag: "STEP 02 · 合作不交心", scaleFrom: 1.03, scaleTo: 1.07 },
    { fromFrame: B.M21_START, mode: "pip", scaleFrom: 1.42, scaleTo: 1.46 },
    { fromFrame: B.M22_START, mode: "splitGold", tag: "BOUNDARY · 利益差异", scaleFrom: 1.04, scaleTo: 1.10 },
  ];

  const sfx = [
    { file: "v65/sfx/syn_chapter_gong.wav", fromFrame: 0, volume: 0.44 },
    { file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3", fromFrame: B.M21_START - 4, volume: 0.24 },
    { file: "sfx/fs_878254_UI-Toast-Notification.mp3", fromFrame: B.M21_START + 6, volume: 0.26 },
    { file: "sfx/fs_878254_UI-Toast-Notification.mp3", fromFrame: B.M21_N1 - 2, volume: 0.26 },
    { file: "sfx/fs_878254_UI-Toast-Notification.mp3", fromFrame: B.M21_N2 - 2, volume: 0.28 },
    { file: "v65/sfx/syn_sub_drop.wav", fromFrame: B.M21_HOLD - 2, volume: 0.36 },
    { file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3", fromFrame: B.M22_START - 4, volume: 0.22 },
    { file: "v65/sfx/fs_546121_Board-Start-mp3.mp3", fromFrame: B.M22_AGENT - 4, volume: 0.32 },
    { file: "v65/sfx/syn_lux_tick.wav", fromFrame: B.M22_OWNER - 2, volume: 0.30 },
    { file: "v65/sfx/syn_gold_shimmer.wav", fromFrame: B.M22_PARTNER - 2, volume: 0.24 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: themeV65.colors.bgPure, overflow: "hidden" }}>
      <FontLoader />
      <FastObsidianBackdrop watermark="界" globalFrame={B.globalStart + frame} />

      <FlexibleSpeakerWindow
        videoFile="v65/full/part3_speaker.mp4"
        startFrame={B.lead}
        durationFrames={B.speakerFrames}
        cues={cameraCues}
        voiceEnv={FULL_VOICE_ENV.part3}
      />

      <M20StepTwoIntro />
      <M21NotificationTrap />
      <M22InterestMatrix />

      <ChapterTitleCurtain
        durationFrames={B.lead}
        brollFile="v65/broll_qiyuan.mp4"
        eyebrow="STEP 02 // UNLOCKED"
        bigNum="03"
        title="合作不交心"
        subtitle="划清职业边界 · 守住信息优势"
      />

      <FullRightRuler globalStartFrame={B.globalStart} totalFullFrames={FULL_BEATS.TOTAL_FULL_FRAMES} />
      <FullChapterHeader activeChapter={3} sheenAtFrame={4} />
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
