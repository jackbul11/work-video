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

const B = FULL_BEATS.part4;

/** M23: STEP 03 Vault Seal over gold_vault.jpg — 底价烂在肚子里 · 闲话左耳进右耳出 */
const M23StepThreeVault: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < B.M23_START || frame >= B.M24_START) return null;

  const p = spring({ frame: frame - B.M23_START, fps, config: themeV65.spring.snappy });
  const ex = interpolate(frame, [B.M24_START - 6, B.M24_START], [1, 0], {
    easing: themeV65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const kb = interpolate(frame, [B.M23_START, B.M24_START], [1.04, 1.12], {
    easing: themeV65.ease.out,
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
        border: `1.5px solid ${themeV65.colors.gold}`,
        boxShadow: "0 28px 72px rgba(0,0,0,0.70)",
        opacity: p * ex,
        transform: `translateY(${interpolate(p, [0, 1], [34, 0])}px)`,
        fontFamily: themeV65.fonts.sans,
        pointerEvents: "none",
        zIndex: 9,
      }}
    >
      <Img
        src={staticFile("v65/gold_vault.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 38%",
          transform: `scale(${kb})`,
          filter: "brightness(0.42) contrast(1.22)",
        }}
      />
      <AbsoluteFill
        style={{
          background: "linear-gradient(180deg, rgba(8,10,15,0.62) 0%, rgba(8,10,15,0.88) 100%)",
        }}
      />
      <div
        style={{
          position: "relative",
          height: "100%",
          padding: "32px 36px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <span style={{ padding: "6px 14px", alignSelf: "flex-start", borderRadius: 999, background: themeV65.colors.gold, color: themeV65.colors.inkDark, fontSize: 18, fontWeight: 900, letterSpacing: "0.16em" }}>
          STEP 03 · 终极铁律
        </span>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontFamily: themeV65.fonts.serif, fontSize: 78, fontWeight: 900, color: themeV65.colors.gold, textShadow: `0 0 38px ${themeV65.colors.goldGlow}`, lineHeight: 1.06 }}>
            底价烂在肚子里
          </div>
          <div style={{ height: 2, width: 420, background: `linear-gradient(90deg, ${themeV65.colors.goldLight}, rgba(229,184,91,0))` }} />
          <div style={{ fontSize: 38, fontWeight: 800, color: themeV65.colors.platinum, letterSpacing: "0.06em" }}>
            闲话：左耳进 → 右耳出
          </div>
        </div>

        <div style={{ fontSize: 19, color: themeV65.colors.textSub }}>
          屏蔽一切制造焦虑的杂音，死守心中唯一数字
        </div>
      </div>
    </div>
  );
};

/** M24: 话术X光透视 + 阶梯下跌压价起点图 (底价出口 = 压价起点) */
const M24XRayAndStaircaseTrap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < B.M24_START || frame >= B.M25_START) return null;

  const p = spring({ frame: frame - B.M24_START, fps, config: themeV65.spring.smooth });
  const ex = interpolate(frame, [B.M25_START - 6, B.M25_START], [1, 0], {
    easing: themeV65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const xrayP = spring({ frame: frame - B.M24_XRAY, fps, config: themeV65.spring.snappy });
  const scanX = interpolate(frame, [B.M24_XRAY - 4, B.M24_XRAY + 16], [-120, 860], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dropP = spring({ frame: frame - B.M24_DROP, fps, config: themeV65.spring.stamp });
  const stepDraw = interpolate(frame, [B.M24_DROP + 4, B.M24_DROP + 32], [0, 1], {
    easing: themeV65.ease.out,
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
        padding: "26px 32px",
        background: "linear-gradient(160deg, rgba(16,15,21,0.96) 0%, rgba(8,10,15,0.98) 100%)",
        border: `1.5px solid ${frame >= B.M24_DROP ? themeV65.colors.probeRed : themeV65.colors.goldBorder}`,
        boxShadow: "0 28px 72px rgba(0,0,0,0.70)",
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
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 20, fontWeight: 800, letterSpacing: "0.20em", color: themeV65.colors.goldLight }}>
          X-RAY DECODER // 拆穿“贴心话术”
        </span>
        <span style={{ fontSize: 16, fontWeight: 800, color: frame >= B.M24_XRAY ? themeV65.colors.probeRed : themeV65.colors.textDim }}>
          {frame >= B.M24_XRAY ? "⚠ TRAP DETECTED" : "SCANNING..."}
        </span>
      </div>

      {/* Surface Quote -> X-Ray Truth */}
      <div style={{ position: "relative", overflow: "hidden", padding: "20px 24px", borderRadius: 18, background: "rgba(255,255,255,0.04)", border: `1px solid ${frame >= B.M24_XRAY ? "rgba(214,90,82,0.55)" : themeV65.colors.hairline}` }}>
        {frame >= B.M24_XRAY - 4 && frame <= B.M24_XRAY + 18 && (
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: scanX,
              width: 90,
              background: "linear-gradient(90deg, rgba(229,184,91,0), rgba(246,221,160,0.45), rgba(229,184,91,0))",
            }}
          />
        )}
        <div style={{ fontSize: 26, fontWeight: 700, color: themeV65.colors.platinumMuted, marginBottom: 8 }}>
          表面话术：「给我个实在底价，我帮你去谈…」
        </div>
        {frame >= B.M24_XRAY && (
          <div style={{ fontSize: 32, fontWeight: 900, color: themeV65.colors.probeRed, opacity: xrayP, transform: `translateY(${interpolate(xrayP, [0, 1], [14, 0])}px)` }}>
            ⚠ 真实本质：拿走你的底牌，去帮买家谈判！
          </div>
        )}
      </div>

      {/* Staircase Price-Drop Chart */}
      <div style={{ padding: "18px 22px", borderRadius: 18, background: "rgba(9,11,16,0.80)", border: "1px solid rgba(255,255,255,0.08)" }}>
        <svg width="772" height="175" viewBox="0 0 772 175" fill="none">
          {/* Disclosed Floor Line at TOP (y=36) becoming the 0m starting point! */}
          <line x1="20" y1="36" x2="752" y2="36" stroke={themeV65.colors.gold} strokeWidth="2.5" strokeDasharray="8 6" />
          <text x="24" y="24" fill={themeV65.colors.goldLight} fontSize="15" fontWeight="800" letterSpacing="1.5">
            你的底价（一旦说出口 = 压价 0m 起点）
          </text>
          {/* Crimson Downward Staircase */}
          <defs>
            <clipPath id="stairClip">
              <rect x="0" y="0" width={772 * stepDraw} height="175" />
            </clipPath>
          </defs>
          <g clipPath="url(#stairClip)">
            <path
              d="M 80,36 L 230,36 L 230,82 L 420,82 L 420,126 L 610,126 L 610,162 L 730,162"
              stroke={themeV65.colors.probeRed}
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polygon points="738,162 720,152 720,172" fill={themeV65.colors.probeRed} />
            <text x="244" y="72" fill={themeV65.colors.probeRed} fontSize="15" fontWeight="800">首轮试探 -5万</text>
            <text x="434" y="116" fill={themeV65.colors.probeRed} fontSize="15" fontWeight="800">二次压价 -10万</text>
            <text x="622" y="152" fill={themeV65.colors.probeRed} fontSize="15" fontWeight="800">逼近失血成交</text>
          </g>
        </svg>
      </div>

      {/* Verdict Stamp */}
      {frame >= B.M24_DROP && (
        <div
          style={{
            padding: "16px 26px",
            borderRadius: 16,
            background: "rgba(214,90,82,0.18)",
            border: `2px solid ${themeV65.colors.probeRed}`,
            textAlign: "center",
            opacity: dropP,
            transform: `scale(${interpolate(dropP, [0, 1], [1.22, 1])})`,
          }}
        >
          <span style={{ fontFamily: themeV65.fonts.serif, fontSize: 52, fontWeight: 900, color: themeV65.colors.gold }}>
            底价出口 = 对方压价的起点
          </span>
        </div>
      )}
    </div>
  );
};

/** M25: 黄金三角“三赢闭环” SVG 动效 */
const M25GoldenTriangle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < B.M25_KEEP || frame >= B.M26_START) return null;

  const p = spring({ frame: frame - B.M25_KEEP, fps, config: themeV65.spring.smooth });
  const ex = interpolate(frame, [B.M26_START - 6, B.M26_START], [1, 0], {
    easing: themeV65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const v1 = spring({ frame: frame - B.M25_TRI1, fps, config: themeV65.spring.snappy });
  const v2 = spring({ frame: frame - B.M25_TRI2, fps, config: themeV65.spring.snappy });
  const v3 = spring({ frame: frame - B.M25_TRI3, fps, config: themeV65.spring.stamp });

  return (
    <div
      style={{
        position: "absolute",
        left: themeV65.grid.left,
        top: themeV65.grid.splitStageTop,
        width: themeV65.grid.width,
        height: themeV65.grid.splitStageHeight,
        borderRadius: 28,
        padding: "26px 32px",
        background: "linear-gradient(160deg, rgba(16,19,27,0.95) 0%, rgba(9,11,16,0.97) 100%)",
        border: `1.5px solid ${themeV65.colors.gold}`,
        boxShadow: "0 28px 72px rgba(0,0,0,0.68)",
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
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 20, fontWeight: 800, letterSpacing: "0.20em", color: themeV65.colors.goldLight }}>
          MASTERPLAY // 三赢成交闭环
        </span>
        <span style={{ fontSize: 16, fontWeight: 700, color: themeV65.colors.gold }}>
          嘴上随和 · 底线捏紧
        </span>
      </div>

      {/* Golden Triangle SVG Diagram */}
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", flex: 1 }}>
        <svg width="780" height="440" viewBox="0 0 780 440" fill="none">
          {/* Connecting Golden Beams (rendered underneath opaque node cards so ZERO lines bleed through text!) */}
          <line x1="390" y1="106" x2="172" y2="314" stroke={themeV65.colors.gold} strokeWidth="3" opacity={v2 * 0.85} />
          <line x1="320" y1="358" x2="460" y2="358" stroke={themeV65.colors.gold} strokeWidth="3" opacity={v3 * 0.85} />
          <line x1="608" y1="314" x2="390" y2="106" stroke={themeV65.colors.gold} strokeWidth="3" opacity={v3 * 0.85} />
          <polygon points="390,106 172,314 608,314" fill="rgba(229,184,91,0.06)" opacity={v3} />

          {/* Center Seal */}
          <g opacity={v3}>
            <circle cx="390" cy="242" r="64" fill="#12151E" stroke={themeV65.colors.gold} strokeWidth="2.5" />
            <text x="390" y="236" textAnchor="middle" fill={themeV65.colors.goldLight} fontSize="26" fontWeight="900">
              全局掌控
            </text>
            <text x="390" y="262" textAnchor="middle" fill={themeV65.colors.textSub} fontSize="14" fontWeight="700" letterSpacing="2">
              WIN-WIN
            </text>
          </g>

          {/* Vertex 1: Top - Agent */}
          <g opacity={Math.max(0.2, v1)}>
            <rect x="245" y="22" width="290" height="84" rx="18" fill="#141822" stroke={themeV65.colors.gold} strokeWidth="2" />
            <text x="390" y="56" textAnchor="middle" fill={themeV65.colors.goldLight} fontSize="22" fontWeight="800">
              中介 · 动力拉满
            </text>
            <text x="390" y="86" textAnchor="middle" fill={themeV65.colors.text} fontSize="24" fontWeight="900">
              愿意卖力推广
            </text>
          </g>

          {/* Vertex 2: Bottom-Left - Buyer */}
          <g opacity={Math.max(0.2, v2)}>
            <rect x="24" y="314" width="296" height="88" rx="18" fill="#141822" stroke={themeV65.colors.platinum} strokeWidth="2" />
            <text x="172" y="348" textAnchor="middle" fill={themeV65.colors.platinumMuted} fontSize="20" fontWeight="800">
              买家 · 心理满足
            </text>
            <text x="172" y="380" textAnchor="middle" fill={themeV65.colors.text} fontSize="25" fontWeight="900">
              有“赢”的成就感
            </text>
          </g>

          {/* Vertex 3: Bottom-Right - Owner (Opaque Dark-Gold Fill -> zero line bleed!) */}
          <g opacity={Math.max(0.2, v3)}>
            <rect x="460" y="314" width="296" height="88" rx="18" fill="#2A2213" stroke={themeV65.colors.goldLight} strokeWidth="2.5" />
            <text x="608" y="348" textAnchor="middle" fill={themeV65.colors.goldLight} fontSize="20" fontWeight="800">
              房东 · 终极目标
            </text>
            <text x="608" y="380" textAnchor="middle" fill={themeV65.colors.gold} fontSize="26" fontWeight="900">
              预期高价成交 ✓
            </text>
          </g>
        </svg>
      </div>

      <div style={{ fontSize: 18, color: themeV65.colors.textSub, textAlign: "center" }}>
        不是真装傻不懂行，而是把底牌藏到最后一刻
      </div>
    </div>
  );
};

/** M26: 结尾品牌名片条 + 唯一发光香槟金 CTA 扣666 */
const M26BioAndCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < B.M26_START || frame >= B.END_START) return null;

  const painP = spring({ frame: frame - (B.M26_START + 20), fps, config: themeV65.spring.snappy });
  const bioP = spring({ frame: frame - B.M26_BIO, fps, config: themeV65.spring.smooth });
  const ctaP = spring({ frame: frame - B.M26_CTA, fps, config: themeV65.spring.stamp });
  const ctaBreath = 1 + Math.sin(frame / 10) * 0.02;

  return (
    <div
      style={{
        position: "absolute",
        left: themeV65.grid.left,
        width: themeV65.grid.width,
        bottom: 356,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 16,
        fontFamily: themeV65.fonts.sans,
        pointerEvents: "none",
        zIndex: 13,
      }}
    >
      {/* Pain-point tags before bio */}
      {frame >= B.M26_START + 20 && frame < B.M26_BIO && (
        <div style={{ display: "flex", gap: 14, opacity: painP, transform: `translateY(${interpolate(painP, [0, 1], [18, 0])}px)` }}>
          {["卡在价格谈不拢", "挂牌许久卖不动"].map((txt, i) => (
            <div
              key={i}
              style={{
                padding: "10px 22px",
                borderRadius: 999,
                background: "rgba(12,14,20,0.88)",
                border: `1px solid ${themeV65.colors.goldBorder}`,
                fontSize: 24,
                fontWeight: 700,
                color: themeV65.colors.goldLight,
              }}
            >
              ● {txt}
            </div>
          ))}
        </div>
      )}

      {/* Refined Luxury Agent Bio Bar */}
      {frame >= B.M26_BIO && (
        <div
          style={{
            width: "100%",
            padding: "22px 28px",
            borderRadius: 22,
            background: "linear-gradient(155deg, rgba(16,19,27,0.94) 0%, rgba(9,11,16,0.96) 100%)",
            border: `1.5px solid ${themeV65.colors.goldBorder}`,
            boxShadow: "0 22px 54px rgba(0,0,0,0.68)",
            opacity: bioP,
            transform: `translateY(${interpolate(bioP, [0, 1], [26, 0])}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
            <span style={{ fontFamily: themeV65.fonts.serif, fontSize: 52, fontWeight: 900, color: themeV65.colors.gold }}>
              冰冰
            </span>
            <span style={{ fontSize: 22, fontWeight: 700, color: themeV65.colors.goldLight, letterSpacing: "0.10em" }}>
              SINGLE-SIDE LUXURY AGENT
            </span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: themeV65.colors.text }}>
            专注豪宅 · 稀缺资产单边代理
          </div>
        </div>
      )}

      {/* Single Glowing Hero CTA Pill: 评论区扣 666 */}
      {frame >= B.M26_CTA && (
        <div
          style={{
            padding: "18px 34px",
            borderRadius: 18,
            background: `linear-gradient(135deg, ${themeV65.colors.goldLight} 0%, ${themeV65.colors.gold} 60%, ${themeV65.colors.goldDeep} 100%)`,
            boxShadow: `0 0 44px ${themeV65.colors.goldGlow}, 0 14px 32px rgba(0,0,0,0.68)`,
            opacity: ctaP,
            transform: `scale(${interpolate(ctaP, [0, 1], [1.22, 1]) * ctaBreath})`,
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <span style={{ fontSize: 30, fontWeight: 900, color: themeV65.colors.inkDark, letterSpacing: "0.06em" }}>
            评论区扣
          </span>
          <span
            style={{
              padding: "4px 16px",
              borderRadius: 10,
              background: themeV65.colors.inkDark,
              color: themeV65.colors.goldLight,
              fontSize: 38,
              fontWeight: 900,
              fontVariantNumeric: "tabular-nums",
              letterSpacing: "0.08em",
            }}
          >
            666
          </span>
          <span style={{ fontSize: 24, fontWeight: 800, color: themeV65.colors.inkDark }}>
            帮你解决卖房难题
          </span>
        </div>
      )}
    </div>
  );
};

/** END (1.6s): Brand Outro over Chongqing Night Skyline + Letterbox close */
const EndBrandCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  if (frame < B.END_START - 6) return null;

  const localF = frame - B.END_START;
  const fi = interpolate(frame, [B.END_START - 6, B.END_START + 6], [0, 1], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fo = interpolate(frame, [durationInFrames - 10, durationInFrames], [1, 0], {
    easing: themeV65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textP = spring({ frame: localF, fps, config: themeV65.spring.smooth });
  const barH = interpolate(frame, [B.END_START, durationInFrames], [40, 130], {
    easing: themeV65.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: themeV65.colors.bgPure, opacity: fi * fo, zIndex: 20 }}>
      <Sequence from={Math.max(0, B.END_START - 6)} durationInFrames={durationInFrames - B.END_START + 8}>
        <OffthreadVideo
          src={staticFile("v65/broll_end_night.mp4")}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${interpolate(localF, [0, 48], [1.04, 1.14], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
            filter: "grayscale(0.55) sepia(0.38) contrast(1.22) brightness(0.45)",
          }}
        />
      </Sequence>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 48%, rgba(10,12,18,0.28) 0%, rgba(5,6,9,0.88) 78%)" }} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 20,
          opacity: textP,
          transform: `translateY(${interpolate(textP, [0, 1], [24, 0])}px)`,
          fontFamily: themeV65.fonts.sans,
        }}
      >
        <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: "0.30em", color: themeV65.colors.goldLight }}>
          BINGBING · LUXURY REAL ESTATE
        </span>
        <div
          style={{
            fontFamily: themeV65.fonts.serif,
            fontSize: 82,
            fontWeight: 900,
            color: themeV65.colors.gold,
            letterSpacing: "0.10em",
            textShadow: `0 0 46px ${themeV65.colors.goldGlow}`,
          }}
        >
          藏好底牌 · 稳赢成交
        </div>
        <span style={{ fontSize: 24, fontWeight: 600, color: themeV65.colors.textSub, letterSpacing: "0.14em" }}>
          点赞 · 收藏 · 转发给正在卖房的朋友
        </span>
      </div>

      {/* Graceful closing cinema letterbox */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: barH, backgroundColor: themeV65.colors.bgPure }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: barH, backgroundColor: themeV65.colors.bgPure }} />
    </AbsoluteFill>
  );
};

export const FullPart4: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const cameraCues: CameraCue[] = [
    { fromFrame: 0, mode: "splitGold", tag: "STEP 03 · 死守底价", scaleFrom: 1.03, scaleTo: 1.07 },
    { fromFrame: B.M24_START, mode: "splitDanger", tag: "DECODER · 识破话术", scaleFrom: 1.05, scaleTo: 1.11 },
    { fromFrame: B.M25_START, mode: "full", hardCut: true, scaleFrom: 1.05, scaleTo: 1.10 },
    { fromFrame: B.M25_KEEP, mode: "splitGold", tag: "MASTERPLAY · 三赢闭环", scaleFrom: 1.03, scaleTo: 1.08 },
    { fromFrame: B.M26_START, mode: "full", hardCut: true, scaleFrom: 1.05, scaleTo: 1.11 },
  ];

  const captions: SimpleCaptionCue[] = [
    {
      startFrame: B.M25_START,
      endFrame: B.M25_KEEP - 2,
      eyebrow: "THE ESSENCE // 精髓总结",
      text: "这场戏的精髓不是真装傻、真不懂行",
      highlight: "不是真装傻",
    },
    {
      startFrame: B.M26_START,
      endFrame: B.M26_BIO - 2,
      text: "如果你手上也有房子正在出售，卡在价格卖不动",
      highlight: "卡在价格卖不动",
      bottomPx: 455,
    },
  ];

  const sfx = [
    { file: "v65/sfx/syn_chapter_gong.wav", fromFrame: 0, volume: 0.44 },
    { file: "v65/sfx/syn_gold_shimmer.wav", fromFrame: B.M24_XRAY - 3, volume: 0.24 },
    { file: "v65/sfx/syn_sub_drop.wav", fromFrame: B.M24_DROP - 2, volume: 0.44 },
    { file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3", fromFrame: B.M25_START - 4, volume: 0.22 },
    { file: "v65/sfx/syn_lux_tick.wav", fromFrame: B.M25_TRI1 - 2, volume: 0.30 },
    { file: "v65/sfx/syn_lux_tick.wav", fromFrame: B.M25_TRI2 - 2, volume: 0.32 },
    { file: "v65/sfx/syn_win_chime.wav", fromFrame: B.M25_TRI3 - 2, volume: 0.36 },
    { file: "v65/sfx/syn_gold_shimmer.wav", fromFrame: B.M26_CTA - 2, volume: 0.26 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: themeV65.colors.bgPure, overflow: "hidden" }}>
      <FontLoader />
      <FastObsidianBackdrop watermark="守" globalFrame={B.globalStart + frame} />

      <FlexibleSpeakerWindow
        videoFile="v65/full/part4_speaker.mp4"
        startFrame={B.lead}
        durationFrames={B.speakerFrames}
        cues={cameraCues}
        voiceEnv={FULL_VOICE_ENV.part4}
        fadeOutTailFrames={10}
      />

      <M23StepThreeVault />
      <M24XRayAndStaircaseTrap />
      <M25GoldenTriangle />
      <M26BioAndCta />
      <FastFramelessCaptions cues={captions} />

      <ChapterTitleCurtain
        durationFrames={B.lead}
        brollFile="v65/broll_end_night.mp4"
        eyebrow="STEP 03 // FINAL RULE"
        bigNum="04"
        title="死守底价"
        subtitle="底价烂在肚子里 · 闲话左耳进右耳出"
      />

      <EndBrandCard />

      {frame < B.END_START && (
        <>
          <FullRightRuler globalStartFrame={B.globalStart} totalFullFrames={FULL_BEATS.TOTAL_FULL_FRAMES} />
          <FullChapterHeader activeChapter={4} sheenAtFrame={4} />
        </>
      )}
      <FastFloatingDust intensity={0.78} globalFrame={B.globalStart + frame} />
      <FastFilmPolish globalFrame={B.globalStart + frame} />

      {/* Act 4A (f0..M25_START): Steady editorial pulse */}
      <Sequence from={0} durationInFrames={B.M25_START + 20}>
        <Audio
          src={staticFile("v65/sfx/syn_editorial_bed_45s.wav")}
          volume={(f) =>
            0.135 *
            interpolate(f, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
            interpolate(f, [B.M25_START - 12, B.M25_START + 20], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
          }
        />
      </Sequence>

      {/* Act 4B (M25_START..END): Warm cinematic synth-piano finale build-up (CC0 fs:833487) */}
      <Sequence from={B.M25_START - 10} durationInFrames={durationInFrames - B.M25_START + 10}>
        <Audio
          src={staticFile("v65/sfx/fs_833487_Warm-synth-piano-build-up.mp3")}
          volume={(f) => {
            const len = durationInFrames - B.M25_START + 10;
            const fi = interpolate(f, [0, 28], [0, 0.16], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const outroBoost = interpolate(f, [B.END_START - B.M25_START, len - 14, len], [1, 1.45, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return fi * outroBoost;
          }}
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
