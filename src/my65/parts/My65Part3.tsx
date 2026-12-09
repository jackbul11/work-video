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

const B = MY65_BEATS.part3;

/** M20: STEP 02 Boundary Header — 只谈合作 | 绝不交心 */
const M20BoundaryIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const show = frame >= B.M20_START && frame < B.M21_START;
  const lineH = interpolate(frame, [B.M20_START + 4, B.M20_START + 22], [0, 210], {
    easing: themeMy65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const mini: MiniCaptionCue[] = [
    { startFrame: B.M20_START + 2, endFrame: B.M20_START + 86, text: "第二，和中介只谈合作，不交心", highlight: "只谈合作，不交心" },
    { startFrame: B.M20_START + 86, endFrame: B.M21_START - 1, text: "市场冷了这么久，越要守住边界", highlight: "守住边界" },
  ];

  return (
    <L3StageBox visible={show} enterFrame={B.M20_START} exitFrame={B.M21_START}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ padding: "5px 14px", borderRadius: 999, backgroundColor: themeMy65.colors.gold, color: themeMy65.colors.inkDark, fontSize: 16, fontWeight: 900, letterSpacing: "0.14em" }}>
          STEP 02 · 职业边界
        </span>
        <span style={{ fontSize: 15, color: themeMy65.colors.textDim, letterSpacing: "0.16em" }}>
          BOUNDARY PROTOCOL
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 26, flex: 1 }}>
        <div style={{ flex: 1, padding: "46px 24px", borderRadius: 22, background: "linear-gradient(145deg, rgba(229,184,91,0.18), rgba(14,17,24,0.92))", border: `1.6px solid ${themeMy65.colors.gold}`, textAlign: "center" }}>
          <div style={{ fontSize: 18, fontWeight: 800, color: themeMy65.colors.goldLight, marginBottom: 10 }}>✓ 保留</div>
          <div style={{ fontFamily: themeMy65.fonts.serif, fontSize: 64, fontWeight: 900, color: themeMy65.colors.gold }}>
            只谈合作
          </div>
          <div style={{ marginTop: 10, fontSize: 17, color: themeMy65.colors.textSub }}>目标一致 · 专业对接</div>
        </div>

        {/* Laser vertical boundary line */}
        <div style={{ width: 4, height: lineH, borderRadius: 999, background: `linear-gradient(180deg, transparent, ${themeMy65.colors.goldLight}, transparent)`, boxShadow: `0 0 18px ${themeMy65.colors.goldGlow}` }} />

        <div style={{ flex: 1, padding: "46px 24px", borderRadius: 22, backgroundColor: "rgba(255,255,255,0.045)", border: `1.2px solid ${themeMy65.colors.crimsonBorder}`, textAlign: "center" }}>
          <div style={{ fontSize: 18, fontWeight: 800, color: themeMy65.colors.crimsonLight, marginBottom: 10 }}>✕ 严防</div>
          <div style={{ fontFamily: themeMy65.fonts.serif, fontSize: 64, fontWeight: 900, color: themeMy65.colors.text }}>
            绝不交心
          </div>
          <div style={{ marginTop: 10, fontSize: 17, color: themeMy65.colors.textDim }}>防止情绪破防泄底</div>
        </div>
      </div>

      <SplitMiniCaptionBar cues={mini} fallbackNote="市场越冷，越要警惕“情绪破防”带来的泄底风险" />
    </L3StageBox>
  );
};

/**
 * M21: L4 Upgrade! Left 492x656 pure portrait + RIGHT 364x656 Emotional Defense Shield meter +
 * LOWER 3 glass WeChat notification alerts (hiding NG-04 & 250s pen action seamlessly!).
 */
const M21NotificationTrapL4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < B.M21_START || frame >= B.M22_START) return null;

  const enter = spring({ frame: frame - B.M21_START, fps, config: themeMy65.spring.smooth });
  const ex = interpolate(frame, [B.M22_START - 6, B.M22_START], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const held = frame >= B.M21_HOLD;
  const softRisk = frame >= B.M21_SOFT && !held;
  const shieldVal = Math.round(
    interpolate(
      frame,
      [B.M21_START, B.M21_N1, B.M21_N2, B.M21_SOFT + 18, B.M21_HOLD, B.M21_HOLD + 14],
      [92, 78, 62, 34, 42, 100],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    )
  );

  const notifs = [
    { f: B.M21_START + 6, time: "10:15", tag: "带看报备", msg: "姐，今天给您约了 2 组高意向客户看房！" },
    { f: B.M21_N1, time: "16:40", tag: "实时反馈", msg: "刚带看结束，客户对客厅采光和户型很满意" },
    { f: B.M21_N2, time: "20:05", tag: "进展汇报", msg: "正在全力帮您对比小区房源，随时向您汇报" },
  ];

  const mini: MiniCaptionCue[] = [
    { startFrame: B.M21_START + 2, endFrame: B.M21_N1 - 1, text: "好不容易遇到一个非常积极的中介", highlight: "积极的中介" },
    { startFrame: B.M21_N1, endFrame: B.M21_SOFT - 1, text: "天天给你报备带看情况、汇报进展", highlight: "报备、汇报进展" },
    { startFrame: B.M21_SOFT, endFrame: B.M21_HOLD - 1, text: "你很容易就心软了、掏真心话了", highlight: "心软掏真心话" },
    { startFrame: B.M21_HOLD, endFrame: B.M22_START - 2, text: "越是这种时候，越要稳住！", highlight: "越要稳住" },
  ];

  return (
    <>
      <TelemetrySidebarBox
        side="right"
        enterFrame={B.M21_START}
        exitFrame={B.M22_START}
        borderColor={softRisk ? themeMy65.colors.crimson : themeMy65.colors.gold}
      >
        <div>
          <span style={{ fontSize: 13, fontWeight: 800, letterSpacing: "0.18em", color: softRisk ? themeMy65.colors.crimsonLight : themeMy65.colors.goldLight }}>
            EMOTIONAL GUARD
          </span>
          <div style={{ marginTop: 8, fontFamily: themeMy65.fonts.serif, fontSize: 34, fontWeight: 900, color: themeMy65.colors.text, lineHeight: 1.15 }}>
            理性防线监测
          </div>
        </div>

        {/* Shield SVG */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <svg width="144" height="156" viewBox="0 0 120 132">
            <path
              d="M60 8 L108 26 V64 C108 96 86 116 60 124 C34 116 12 96 12 64 V26 Z"
              fill={held ? "rgba(229,184,91,0.22)" : softRisk ? "rgba(216,92,84,0.20)" : "rgba(255,255,255,0.05)"}
              stroke={held ? "#F7DFA5" : softRisk ? "#D85C54" : "#E5B85B"}
              strokeWidth="3.5"
            />
            <text
              x="60"
              y="72"
              textAnchor="middle"
              fill={held ? "#F7DFA5" : softRisk ? "#F08B84" : "#E5B85B"}
              fontSize="30"
              fontWeight="900"
            >
              {shieldVal}%
            </text>
            <text x="60" y="96" textAnchor="middle" fill="#CCC6BA" fontSize="11" fontWeight="700" letterSpacing="1.5">
              {held ? "LOCKED" : softRisk ? "WARNING" : "ACTIVE"}
            </text>
          </svg>
          <span
            style={{
              padding: "6px 14px",
              borderRadius: 999,
              backgroundColor: held ? themeMy65.colors.gold : softRisk ? themeMy65.colors.crimsonSoft : themeMy65.colors.goldSoft,
              color: held ? themeMy65.colors.inkDark : softRisk ? themeMy65.colors.crimsonLight : themeMy65.colors.goldLight,
              fontSize: 15,
              fontWeight: 900,
              letterSpacing: "0.08em",
            }}
          >
            {held ? "✓ 防线已稳固" : softRisk ? "⚠ 心软泄底风险" : "理性观察中"}
          </span>
        </div>

        {/* Status milestones */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 15 }}>
          <div style={{ display: "flex", justifyContent: "space-between", color: themeMy65.colors.textSub }}>
            <span>收到高频报备</span>
            <span style={{ color: themeMy65.colors.goldLight, fontWeight: 800 }}>
              {(frame >= B.M21_START + 6 ? 1 : 0) + (frame >= B.M21_N1 ? 1 : 0) + (frame >= B.M21_N2 ? 1 : 0)} 条
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", color: themeMy65.colors.textSub }}>
            <span>正确应对</span>
            <span style={{ color: themeMy65.colors.gold, fontWeight: 800 }}>礼貌感谢 · 不交底</span>
          </div>
        </div>
      </TelemetrySidebarBox>

      {/* LOWER L4 Notification Stage */}
      <div
        style={{
          position: "absolute",
          left: themeMy65.grid.left,
          top: themeMy65.grid.l4StageTop,
          width: themeMy65.grid.width,
          height: themeMy65.grid.l4StageH,
          borderRadius: 26,
          padding: "22px 28px 18px",
          background: "linear-gradient(160deg, rgba(16,19,28,0.96) 0%, rgba(8,10,15,0.98) 100%)",
          border: `1.5px solid ${held ? themeMy65.colors.gold : themeMy65.colors.goldBorder}`,
          boxShadow: "0 26px 66px rgba(0,0,0,0.72)",
          opacity: enter * ex,
          transform: `translateY(${interpolate(enter, [0, 1], [30, 0])}px)`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          fontFamily: themeMy65.fonts.sans,
          pointerEvents: "none",
          zIndex: 9,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 19, fontWeight: 800, letterSpacing: "0.20em", color: themeMy65.colors.goldLight }}>
            EMOTIONAL TRAP // 积极型中介的“心软陷阱”
          </span>
          <span style={{ fontSize: 14, color: themeMy65.colors.textDim, fontWeight: 700 }}>高频消息轰炸</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {notifs.map((n, i) => {
            const on = frame >= n.f;
            const p = on ? spring({ frame: frame - n.f, fps, config: themeMy65.spring.snappy }) : 1;
            const op = !on ? 0.34 : held ? 0.42 : 1;
            return (
              <div
                key={i}
                style={{
                  padding: "18px 24px",
                  borderRadius: 18,
                  background: "linear-gradient(155deg, rgba(24,28,38,0.94), rgba(12,14,20,0.96))",
                  border: `1.3px solid ${on ? themeMy65.colors.goldBorder : themeMy65.colors.hairlineSoft}`,
                  opacity: op,
                  transform: `translateY(${on ? interpolate(p, [0, 1], [18, 0]) : 0}px)`,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <span style={{ padding: "3px 10px", borderRadius: 6, backgroundColor: themeMy65.colors.goldSoft, color: themeMy65.colors.goldLight, fontSize: 15, fontWeight: 800 }}>
                    中介 · {n.tag}
                  </span>
                  <span style={{ fontSize: 15, color: themeMy65.colors.textDim, fontVariantNumeric: "tabular-nums" }}>
                    {n.time}
                  </span>
                </div>
                <div style={{ fontSize: 27, fontWeight: 700, color: themeMy65.colors.text }}>
                  {n.msg}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Hold Banner */}
        <div
          style={{
            padding: "14px 24px",
            borderRadius: 16,
            background: held
              ? "linear-gradient(135deg, rgba(229,184,91,0.28), rgba(12,14,20,0.96))"
              : softRisk
                ? "rgba(216,92,84,0.16)"
                : "rgba(255,255,255,0.03)",
            border: `1.6px solid ${held ? themeMy65.colors.gold : softRisk ? themeMy65.colors.crimson : themeMy65.colors.hairline}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontFamily: themeMy65.fonts.serif, fontSize: 38, fontWeight: 900, color: held ? themeMy65.colors.goldLight : softRisk ? themeMy65.colors.crimsonLight : themeMy65.colors.textDim }}>
            {held ? "稳住 · 绝不掏心窝" : softRisk ? "⚠ 容易心软 · 掏出真心话" : "持续跟进中…"}
          </span>
          {held && <NoirStampSeal hitFrame={B.M21_HOLD} text="HOLD" sub="守住底牌" tone="gold" rotateDeg={-2} />}
        </div>

        <SplitMiniCaptionBar cues={mini} />
      </div>
    </>
  );
};

/** M22: NEW AI STILL chess_boundary.jpg (Titanium vs Gold Twin Kings!) behind Interest Matrix! */
const M22InterestMatrix: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const show = frame >= B.M22_START;
  const agentOn = frame >= B.M22_AGENT;
  const ownerOn = frame >= B.M22_OWNER;
  const partnerOn = frame >= B.M22_PARTNER;
  const pPartner = partnerOn ? spring({ frame: frame - B.M22_PARTNER, fps, config: themeMy65.spring.snappy }) : 1;
  const kb = interpolate(frame, [B.M22_START, B.duration], [1.02, 1.10], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const mini: MiniCaptionCue[] = [
    { startFrame: B.M22_START + 2, endFrame: B.M22_AGENT - 1, text: "中介不是坏人，但天然存在利益差异", highlight: "利益差异" },
    { startFrame: B.M22_AGENT, endFrame: B.M22_OWNER - 1, text: "他想快速地成交拿佣金", highlight: "快速成交拿佣金" },
    { startFrame: B.M22_OWNER, endFrame: B.M22_PARTNER - 1, text: "你想守住更好的价格", highlight: "守住更好的价格" },
    { startFrame: B.M22_PARTNER, endFrame: B.duration - 2, text: "当成合作伙伴，不要处成朋友，更好推进", highlight: "合作伙伴" },
  ];

  return (
    <L3StageBox visible={show} enterFrame={B.M22_START} exitFrame={B.duration + 10} padding="0">
      {/* Bespoke AI generated black-gold chessboard twin-king still! */}
      <Img
        src={staticFile("my65/chess_boundary.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 44%",
          transform: `scale(${kb.toFixed(4)})`,
          filter: "brightness(0.78) contrast(1.10)",
        }}
      />
      <AbsoluteFill
        style={{
          background: "linear-gradient(180deg, rgba(8,10,15,0.52) 0%, rgba(8,10,15,0.18) 48%, rgba(8,10,15,0.78) 100%)",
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
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 19, fontWeight: 800, letterSpacing: "0.18em", color: themeMy65.colors.goldLight }}>
            INTEREST ALIGNMENT // 天然利益差异
          </span>
          <span style={{ fontSize: 15, color: themeMy65.colors.platinumMuted, fontWeight: 700 }}>
            不是坏人 · 只是立场不同
          </span>
        </div>

        {/* Twin-column symmetric matrix aligned right over the twin chess kings! */}
        <div style={{ display: "flex", gap: 22, flex: 1, margin: "18px 0" }}>
          <div
            style={{
              flex: 1,
              padding: "28px 24px",
              borderRadius: 22,
              backgroundColor: agentOn ? "rgba(14,17,24,0.50)" : "rgba(14,17,24,0.36)",
              border: `1.5px solid ${agentOn ? themeMy65.colors.platinumBorder : "rgba(255,255,255,0.16)"}`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              opacity: agentOn ? 1 : 0.62,
            }}
          >
            <div style={{ fontSize: 16, fontWeight: 800, color: themeMy65.colors.platinum, letterSpacing: "0.14em" }}>
              ♔ 中介立场 · SPEED
            </div>
            <div style={{ fontFamily: themeMy65.fonts.serif, fontSize: 54, fontWeight: 900, color: themeMy65.colors.text, lineHeight: 1.2 }}>
              快速成交
              <br />
              早拿佣金
            </div>
            <div style={{ fontSize: 16, color: themeMy65.colors.platinumMuted }}>
              时间效率优先 · 追求确定性
            </div>
          </div>

          <div
            style={{
              flex: 1,
              padding: "28px 24px",
              borderRadius: 22,
              backgroundColor: ownerOn ? "rgba(32,24,10,0.48)" : "rgba(14,17,24,0.36)",
              border: `1.8px solid ${ownerOn ? themeMy65.colors.gold : "rgba(229,184,91,0.28)"}`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              opacity: ownerOn ? 1 : 0.62,
            }}
          >
            <div style={{ fontSize: 16, fontWeight: 800, color: themeMy65.colors.goldLight, letterSpacing: "0.14em" }}>
              ♚ 房东立场 · VALUE
            </div>
            <div style={{ fontFamily: themeMy65.fonts.serif, fontSize: 54, fontWeight: 900, color: themeMy65.colors.gold, lineHeight: 1.2, textShadow: ownerOn ? `0 0 26px ${themeMy65.colors.goldGlow}` : "none" }}>
              守住高价
              <br />
              保护资产
            </div>
            <div style={{ fontSize: 16, color: themeMy65.colors.goldLight }}>
              资产净值优先 · 拒绝贱卖
            </div>
          </div>
        </div>

        {/* Bottom Conclusion Switch */}
        <div
          style={{
            display: "flex",
            gap: 18,
            marginBottom: 12,
            transform: `scale(${partnerOn ? interpolate(pPartner, [0, 1], [0.96, 1]) : 1})`,
          }}
        >
          <div
            style={{
              flex: 1,
              padding: "14px 20px",
              borderRadius: 14,
              background: partnerOn
                ? `linear-gradient(135deg, ${themeMy65.colors.goldLight}, ${themeMy65.colors.gold})`
                : "rgba(229,184,91,0.14)",
              color: partnerOn ? themeMy65.colors.inkDark : themeMy65.colors.goldLight,
              fontSize: 27,
              fontWeight: 900,
              textAlign: "center",
              boxShadow: partnerOn ? `0 0 28px ${themeMy65.colors.goldGlowSoft}` : "none",
            }}
          >
            ✓ 当成合作伙伴
          </div>
          <div
            style={{
              flex: 1,
              padding: "14px 20px",
              borderRadius: 14,
              backgroundColor: "rgba(18,20,26,0.88)",
              border: `1px solid ${themeMy65.colors.hairline}`,
              color: themeMy65.colors.textDim,
              fontSize: 25,
              fontWeight: 700,
              textAlign: "center",
              textDecoration: partnerOn ? "line-through" : "none",
              textDecorationColor: themeMy65.colors.crimson,
              textDecorationThickness: "3px",
            }}
          >
            ✕ 不要处成朋友
          </div>
        </div>

        <SplitMiniCaptionBar cues={mini} />
      </div>
    </L3StageBox>
  );
};

export const My65Part3: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const env = MY65_VOICE_ENV.part3;

  const cameraCues: My65CameraCue[] = [
    { fromFrame: 0, mode: "splitGold", tag: "STEP 02 · 只谈合作", scaleFrom: 1.00, scaleTo: 1.05 },
    { fromFrame: B.M21_START, mode: "portraitLeft", tag: "LIVE · 稳住防线", scaleFrom: 1.06, scaleTo: 1.10 },
    { fromFrame: B.M22_START, mode: "splitGold", tag: "BOUNDARY · 利益差异", scaleFrom: 1.00, scaleTo: 1.06 },
  ];

  const sfx = [
    { file: "v65/sfx/syn_chapter_gong.wav", from: 0, vol: 0.42 },
    { file: "v65/sfx/fs_441666_sword-slash-wav.mp3", from: B.M20_START + 2, vol: 0.24 },
    { file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3", from: B.M21_START - 4, vol: 0.24 },
    { file: "sfx/fs_878254_UI-Toast-Notification.mp3", from: B.M21_START + 5, vol: 0.24 },
    { file: "sfx/fs_878254_UI-Toast-Notification.mp3", from: B.M21_N1 - 2, vol: 0.25 },
    { file: "sfx/fs_878254_UI-Toast-Notification.mp3", from: B.M21_N2 - 2, vol: 0.26 },
    { file: "v65/sfx/syn_sub_drop.wav", from: B.M21_HOLD - 2, vol: 0.36 },
    { file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3", from: B.M22_START - 3, vol: 0.22 },
    { file: "v65/sfx/fs_546121_Board-Start-mp3.mp3", from: B.M22_AGENT - 3, vol: 0.32 },
    { file: "v65/sfx/fs_546121_Board-Start-mp3.mp3", from: B.M22_OWNER - 3, vol: 0.34 },
    { file: "v65/sfx/syn_gold_shimmer.wav", from: B.M22_PARTNER - 2, vol: 0.24 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: themeMy65.colors.bgPure, overflow: "hidden" }}>
      <FontLoader />
      <IsolatedObsidianBackdrop watermark="界" globalFrame={B.globalStart + frame} />

      <PureSpeakerWindow
        videoFile="my65/full/part3_speaker.mp4"
        startFrame={B.lead}
        durationFrames={B.speakerFrames}
        cues={cameraCues}
        voiceEnv={env}
      />

      <M20BoundaryIntro />
      <M21NotificationTrapL4 />
      <M22InterestMatrix />

      <My65ChapterCurtain
        durationFrames={B.lead}
        brollFile="my65/broll/ch3_palmsprings.mp4"
        eyebrow="STEP 02 // BOUNDARY"
        bigNum="03"
        title="合作不交心"
        subtitle="把中介当合作伙伴 · 不要处成私人朋友"
      />

      <My65ChapterHeader activeChapter={3} sheenAtFrame={4} />
      <My65RightRuler globalStartFrame={B.globalStart} totalFullFrames={MY65_BEATS.TOTAL_FULL_FRAMES} />

      <Audio
        src={staticFile("my65/audio/bgm_part3.mp3")}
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
