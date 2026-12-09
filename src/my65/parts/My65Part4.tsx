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
import { L3StageBox, NoirStampSeal } from "../components/TelemetryWidgets";
import { MY65_BEATS, MY65_VOICE_ENV } from "../data/my65Timing";
import { themeMy65 } from "../themeMy65";

const B = MY65_BEATS.part4;

/** M23: STEP 03 Vault Seal + SVG Noise Filter Deflection ("左耳进 · 右耳出") */
const M23VaultFilter: React.FC = () => {
  const frame = useCurrentFrame();
  const show = frame >= B.M23_START && frame < B.M24_START;
  const kb = interpolate(frame, [B.M23_START, B.M24_START], [1.03, 1.11], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const noiseTags = ["市场太冷", "隔壁降价了", "再不卖跌更多"];
  const mini: MiniCaptionCue[] = [
    { startFrame: B.M23_START + 2, endFrame: B.M24_START - 2, text: "第三：底价烂在肚子里，闲话左耳进右耳出", highlight: "底价烂在肚子里" },
  ];

  return (
    <L3StageBox visible={show} enterFrame={B.M23_START} exitFrame={B.M24_START} borderColor={themeMy65.colors.gold} padding="0">
      <Img
        src={staticFile("v65/gold_vault.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 40%",
          transform: `scale(${kb.toFixed(4)})`,
          filter: "brightness(0.56) contrast(1.16)",
        }}
      />
      <AbsoluteFill
        style={{ background: "linear-gradient(180deg, rgba(8,10,15,0.52) 0%, rgba(8,10,15,0.82) 100%)" }}
      />
      <div
        style={{
          position: "relative",
          height: "100%",
          padding: "26px 32px 20px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ padding: "5px 14px", borderRadius: 999, backgroundColor: themeMy65.colors.gold, color: themeMy65.colors.inkDark, fontSize: 16, fontWeight: 900, letterSpacing: "0.14em" }}>
            STEP 03 · 终极铁律
          </span>
          <span style={{ fontSize: 14, fontWeight: 700, color: themeMy65.colors.goldLight, letterSpacing: "0.18em" }}>
            ECHOES OPENING VAULT
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontFamily: themeMy65.fonts.serif, fontSize: 78, fontWeight: 900, color: themeMy65.colors.gold, lineHeight: 1.06, textShadow: `0 0 36px ${themeMy65.colors.goldGlow}` }}>
            底价烂在肚子里
          </div>
          <div style={{ width: 420, height: 2.5, background: `linear-gradient(90deg, ${themeMy65.colors.goldLight}, transparent)` }} />
          <div style={{ fontSize: 34, fontWeight: 800, color: themeMy65.colors.platinum, letterSpacing: "0.06em" }}>
            闲话：左耳进 → 过滤 → 右耳出
          </div>
        </div>

        {/* SVG Live Noise-Deflection Filter Mesh */}
        <div style={{ padding: "12px 18px", borderRadius: 16, backgroundColor: "rgba(9,11,16,0.78)", border: `1px solid ${themeMy65.colors.goldBorder}` }}>
          <svg width="780" height="84" viewBox="0 0 780 84">
            {/* Golden filter shield center */}
            <line x1="390" y1="6" x2="390" y2="78" stroke="#E5B85B" strokeWidth="3.5" strokeDasharray="6 4" />
            <text x="390" y="47" textAnchor="middle" fill="#120F09" fontSize="11" fontWeight="900">
              FILTER
            </text>
            <rect x="352" y="29" width="76" height="24" rx="12" fill="#E5B85B" />
            <text x="390" y="45" textAnchor="middle" fill="#120F09" fontSize="12" fontWeight="900">
              🛡 屏蔽网
            </text>

            {/* Incoming anxiety noise particles bouncing away */}
            {noiseTags.map((tag, i) => {
              const t = ((frame * 0.032 + i * 0.33) % 1);
              const x = interpolate(t, [0, 0.55, 1], [30, 290, 220]);
              const y = i === 0 ? 18 : i === 1 ? 44 : 68;
              const yOff = t > 0.55 ? (i === 0 ? -12 : 12) * ((t - 0.55) / 0.45) : 0;
              const op = interpolate(t, [0, 0.15, 0.55, 1], [0, 0.9, 0.9, 0]);
              return (
                <g key={i} opacity={op}>
                  <rect x={x} y={y - 12 + yOff} width="108" height="22" rx="6" fill="rgba(216,92,84,0.22)" stroke="#D85C54" strokeWidth="1" />
                  <text x={x + 54} y={y + 3 + yOff} textAnchor="middle" fill="#F08B84" fontSize="12" fontWeight="700">
                    {tag}
                  </text>
                </g>
              );
            })}

            {/* Right calm core */}
            <rect x="525" y="20" width="210" height="44" rx="12" fill="rgba(229,184,91,0.16)" stroke="#E5B85B" strokeWidth="1.5" />
            <text x="630" y="48" textAnchor="middle" fill="#F7DFA5" fontSize="18" fontWeight="900">
              心理底价 · 稳如磐石
            </text>
          </svg>
        </div>

        <SplitMiniCaptionBar cues={mini} />
      </div>
    </L3StageBox>
  );
};

/** M24: 话术 X 光透视 + 阶梯下跌压价起点图 (底价出口 = 压价起点) */
const M24XRayStaircase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const show = frame >= B.M24_START && frame < B.M25_START;

  const xrayOn = frame >= B.M24_XRAY;
  const scanX = interpolate(frame, [B.M24_XRAY - 5, B.M24_XRAY + 16], [-100, 860], {
    easing: themeMy65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dropOn = frame >= B.M24_DROP;
  const dropP = dropOn ? spring({ frame: frame - B.M24_DROP, fps, config: themeMy65.spring.stamp }) : 0;
  const stepDraw = interpolate(frame, [B.M24_DROP, B.M24_DROP + 30], [0, 1], {
    easing: themeMy65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const mini: MiniCaptionCue[] = [
    { startFrame: B.M24_START + 2, endFrame: B.M24_XRAY - 1, text: "「给我个实在的底价，我帮你去谈」听着贴心", highlight: "实在的底价" },
    { startFrame: B.M24_XRAY, endFrame: B.M24_DROP - 1, text: "本质是拿走你的底牌，用来和买家去谈判", highlight: "拿走你的底牌" },
    { startFrame: B.M24_DROP, endFrame: B.M25_START - 2, text: "底价一旦说出口，马上变成压价的起点！", highlight: "压价的起点" },
  ];

  return (
    <L3StageBox
      visible={show}
      enterFrame={B.M24_START}
      exitFrame={B.M25_START}
      borderColor={dropOn ? themeMy65.colors.crimson : themeMy65.colors.goldBorder}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 19, fontWeight: 800, letterSpacing: "0.18em", color: themeMy65.colors.goldLight }}>
          X-RAY DECODER // 拆穿“贴心话术”
        </span>
        <span style={{ fontSize: 15, fontWeight: 900, color: xrayOn ? themeMy65.colors.crimsonLight : themeMy65.colors.textDim }}>
          {xrayOn ? "⚠ TRAP DETECTED" : "SCANNING..."}
        </span>
      </div>

      {/* Surface Quote -> Laser X-Ray Truth */}
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          padding: "18px 24px",
          borderRadius: 18,
          backgroundColor: xrayOn ? "rgba(216,92,84,0.14)" : "rgba(255,255,255,0.05)",
          border: `1.5px solid ${xrayOn ? themeMy65.colors.crimson : themeMy65.colors.hairline}`,
        }}
      >
        {frame >= B.M24_XRAY - 5 && frame <= B.M24_XRAY + 18 && (
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: scanX,
              width: 86,
              background: "linear-gradient(90deg, transparent, rgba(247,223,165,0.65), transparent)",
              transform: "skewX(-18deg)",
            }}
          />
        )}
        <div style={{ fontSize: 14, fontWeight: 800, color: xrayOn ? themeMy65.colors.crimsonLight : themeMy65.colors.textDim, letterSpacing: "0.14em", marginBottom: 4 }}>
          {xrayOn ? "X-RAY 底层真相" : "表层贴心话术"}
        </div>
        {!xrayOn ? (
          <div style={{ fontSize: 30, fontWeight: 800, color: themeMy65.colors.text }}>
            「你给我个实在的底价，我帮你去谈！」
          </div>
        ) : (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 22, color: themeMy65.colors.textDim, textDecoration: "line-through" }}>
              「我帮你去谈」
            </span>
            <span style={{ fontSize: 34, fontWeight: 900, color: "#FFD6D2" }}>
              → 拿走你的底牌去谈！
            </span>
          </div>
        )}
      </div>

      {/* Dynamic 3-Step Staircase Price Drop SVG */}
      <div
        style={{
          padding: "16px 22px",
          borderRadius: 18,
          backgroundColor: "rgba(9,11,16,0.82)",
          border: `1.4px solid ${dropOn ? themeMy65.colors.crimsonBorder : themeMy65.colors.hairline}`,
        }}
      >
        <svg width="772" height="170" viewBox="0 0 772 170">
          {/* Reference floor line where owner leaked bottom price */}
          <line x1="28" y1="36" x2="744" y2="36" stroke="#E5B85B" strokeWidth="2" strokeDasharray="6 6" opacity="0.7" />
          <rect x="28" y="10" width="174" height="24" rx="6" fill="#E5B85B" />
          <text x="115" y="26" textAnchor="middle" fill="#120F09" fontSize="13" fontWeight="900">
            0m 起点：说出的底价
          </text>

          {/* 3-Step downward slash staircase */}
          <path
            d="M 190 36 L 330 36 L 330 74 L 490 74 L 490 112 L 650 112 L 650 148 L 732 148"
            fill="none"
            stroke="#D85C54"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={100}
            strokeDashoffset={(1 - (dropOn ? stepDraw : 0.12)) * 100}
          />
          {dropOn && stepDraw > 0.3 && (
            <text x="342" y="64" fill="#F08B84" fontSize="16" fontWeight="800">
              第 1 刀 -5 万
            </text>
          )}
          {dropOn && stepDraw > 0.62 && (
            <text x="502" y="102" fill="#F08B84" fontSize="16" fontWeight="800">
              第 2 刀 -10 万
            </text>
          )}
          {dropOn && stepDraw > 0.9 && (
            <text x="660" y="138" fill="#FFACA6" fontSize="17" fontWeight="900">
              第 3 刀继续砍 ↓
            </text>
          )}
          <circle cx="190" cy="36" r="7" fill="#F7DFA5" />
        </svg>
      </div>

      {/* Hero Punchline */}
      <div
        style={{
          padding: "14px 24px",
          borderRadius: 16,
          background: dropOn
            ? "linear-gradient(135deg, rgba(216,92,84,0.28), rgba(14,10,12,0.96))"
            : "rgba(255,255,255,0.03)",
          border: `1.8px solid ${dropOn ? themeMy65.colors.crimson : themeMy65.colors.hairline}`,
          textAlign: "center",
          transform: `scale(${dropOn ? interpolate(dropP, [0, 1], [1.14, 1]) : 1})`,
        }}
      >
        <span style={{ fontFamily: themeMy65.fonts.serif, fontSize: 54, fontWeight: 900, color: dropOn ? themeMy65.colors.goldLight : themeMy65.colors.textDim, letterSpacing: "0.06em" }}>
          底价出口 <span style={{ color: themeMy65.colors.crimsonLight }}>=</span> 压价起点
        </span>
      </div>

      <SplitMiniCaptionBar cues={mini} accent={dropOn ? "crimson" : "gold"} />
    </L3StageBox>
  );
};

/** M25: 黄金三角「三赢闭环」SVG + 嘉陵江暖金落日微透底纹 */
const M25GoldenTriangle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const show = frame >= B.M25_KEEP && frame < B.M26_START;
  const t1 = frame >= B.M25_TRI1;
  const t2 = frame >= B.M25_TRI2;
  const t3 = frame >= B.M25_TRI3;
  const sealP = t3 ? spring({ frame: frame - (B.M25_TRI3 + 10), fps, config: themeMy65.spring.stamp }) : 0;

  const mini: MiniCaptionCue[] = [
    { startFrame: B.M25_KEEP, endFrame: B.M25_TRI1 - 1, text: "嘴上可以随和，价格底线一定要捏紧", highlight: "底线一定要捏紧" },
    { startFrame: B.M25_TRI1, endFrame: B.M25_TRI2 - 1, text: "这样中介愿意卖力地推广", highlight: "卖力推广" },
    { startFrame: B.M25_TRI2, endFrame: B.M25_TRI3 - 1, text: "买家呢也有赢的成就感", highlight: "成就感" },
    { startFrame: B.M25_TRI3, endFrame: B.M26_START - 2, text: "房子才有机会按你预期的价格成交", highlight: "预期价格成交" },
  ];

  return (
    <L3StageBox visible={show} enterFrame={B.M25_KEEP} exitFrame={B.M26_START} borderColor={themeMy65.colors.gold} padding="0">
      {/* Subtle warm golden dusk Chongqing river footage strictly inside MG stage (zero fullscreen blur!) */}
      <Sequence from={B.M25_KEEP} durationInFrames={Math.max(1, B.M26_START - B.M25_KEEP)}>
        <OffthreadVideo
          src={staticFile("my65/broll/m25_sunset.mp4")}
          muted
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "sepia(0.35) contrast(1.18) brightness(0.28)",
          }}
        />
      </Sequence>
      <AbsoluteFill
        style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(28,22,12,0.52) 0%, rgba(8,10,15,0.92) 82%)" }}
      />

      <div
        style={{
          position: "relative",
          height: "100%",
          padding: "22px 30px 18px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 19, fontWeight: 800, letterSpacing: "0.20em", color: themeMy65.colors.goldLight }}>
            GOLDEN TRIANGLE // 三赢闭环
          </span>
          <span style={{ fontSize: 15, color: themeMy65.colors.gold, fontWeight: 800 }}>
            嘴上随和 · 底线捏紧
          </span>
        </div>

        <svg width="820" height="450" viewBox="0 0 820 450" style={{ alignSelf: "center" }}>
          {/* Outer orbit circle */}
          <circle cx="410" cy="242" r="168" fill="none" stroke="rgba(229,184,91,0.16)" strokeWidth="1.5" strokeDasharray="4 8" />

          {/* Connecting equilateral edges */}
          <line x1="410" y1="78" x2="188" y2="352" stroke={t2 ? "#E5B85B" : "rgba(255,255,255,0.14)"} strokeWidth={t2 ? "3.5" : "2"} />
          <line x1="188" y1="352" x2="632" y2="352" stroke={t3 ? "#E5B85B" : "rgba(255,255,255,0.14)"} strokeWidth={t3 ? "3.5" : "2"} />
          <line x1="632" y1="352" x2="410" y2="78" stroke={t3 ? "#F7DFA5" : "rgba(255,255,255,0.14)"} strokeWidth={t3 ? "3.5" : "2"} />

          {/* Center seal: 全局掌控 (opaque dark-gold core so orbit/lines never show through) */}
          <g transform={`translate(410, 254) scale(${t3 ? interpolate(sealP, [0, 1], [1.28, 1]) : 0.9})`} opacity={t3 ? 1 : 0.45}>
            <circle r="64" fill="#1E180D" stroke="#E5B85B" strokeWidth="2.6" />
            <circle r="56" fill="rgba(229,184,91,0.18)" />
            <text y="8" textAnchor="middle" fill="#F7DFA5" fontSize="24" fontWeight="900">
              全局掌控
            </text>
          </g>

          {/* Vertex 1 Top: 中介 (solid opaque base prevents triangle edge bleed-through behind text) */}
          <g transform="translate(410, 78)" opacity={t1 ? 1 : 0.52}>
            <rect x="-126" y="-44" width="252" height="84" rx="18" fill={t1 ? "#241D10" : "#12151E"} stroke={t1 ? "#E5B85B" : "rgba(255,255,255,0.24)"} strokeWidth="2.2" />
            <text y="-6" textAnchor="middle" fill="#F7DFA5" fontSize="26" fontWeight="900">
              01 · 中介
            </text>
            <text y="24" textAnchor="middle" fill="#F8F5EE" fontSize="20" fontWeight="700">
              愿意卖力推广
            </text>
          </g>

          {/* Vertex 2 Left: 买家 */}
          <g transform="translate(188, 356)" opacity={t2 ? 1 : 0.52}>
            <rect x="-132" y="-44" width="264" height="84" rx="18" fill={t2 ? "#1F222A" : "#12151E"} stroke={t2 ? "#E8E3D9" : "rgba(255,255,255,0.24)"} strokeWidth="2.2" />
            <text y="-6" textAnchor="middle" fill="#E8E3D9" fontSize="26" fontWeight="900">
              02 · 买家
            </text>
            <text y="24" textAnchor="middle" fill="#F8F5EE" fontSize="20" fontWeight="700">
              拥有赢的成就感
            </text>
          </g>

          {/* Vertex 3 Right: 房东 */}
          <g transform="translate(632, 356)" opacity={t3 ? 1 : 0.52}>
            <rect x="-138" y="-44" width="276" height="84" rx="18" fill={t3 ? "#E5B85B" : "#12151E"} stroke={t3 ? "#FFF5DA" : "rgba(255,255,255,0.24)"} strokeWidth="2.2" />
            <text y="-6" textAnchor="middle" fill={t3 ? "#120F09" : "#E5B85B"} fontSize="26" fontWeight="900">
              03 · 房东
            </text>
            <text y="24" textAnchor="middle" fill={t3 ? "#120F09" : "#CCC6BA"} fontSize="20" fontWeight="900">
              预期高价成交 ★
            </text>
          </g>
        </svg>

        <SplitMiniCaptionBar cues={mini} />
      </div>
    </L3StageBox>
  );
};

/** M26: Restrained Private-Banking Bio Card & Single Glowing CTA "评论区扣 666" */
const M26BioAndCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < B.M26_START || frame >= B.END_START) return null;

  const painP = spring({ frame: frame - (B.M26_START + 24), fps, config: themeMy65.spring.snappy });
  const bioP = spring({ frame: frame - B.M26_BIO, fps, config: themeMy65.spring.smooth });
  const ctaP = spring({ frame: frame - B.M26_CTA, fps, config: themeMy65.spring.snappy });
  const ctaPulse = 1 + Math.sin(frame / 9) * 0.025;
  const ex = interpolate(frame, [B.END_START - 8, B.END_START], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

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
        gap: 14,
        fontFamily: themeMy65.fonts.sans,
        pointerEvents: "none",
        zIndex: 18,
      }}
    >
      {/* Pain-point tags before bio */}
      {frame >= B.M26_START + 24 && frame < B.M26_BIO && (
        <div style={{ display: "flex", gap: 12, marginBottom: 148, opacity: painP, transform: `translateY(${interpolate(painP, [0, 1], [16, 0])}px)` }}>
          <span style={{ padding: "8px 18px", borderRadius: 999, backgroundColor: "rgba(11,13,19,0.88)", border: `1.2px solid ${themeMy65.colors.goldBorder}`, fontSize: 22, fontWeight: 800, color: themeMy65.colors.goldLight }}>
            · 卡在价格
          </span>
          <span style={{ padding: "8px 18px", borderRadius: 999, backgroundColor: "rgba(11,13,19,0.88)", border: `1.2px solid ${themeMy65.colors.goldBorder}`, fontSize: 22, fontWeight: 800, color: themeMy65.colors.goldLight }}>
            · 卡在卖不动
          </span>
        </div>
      )}

      {/* Minimalist luxury bio nameplate */}
      {frame >= B.M26_BIO && (
        <div
          style={{
            padding: "20px 28px",
            borderRadius: 20,
            background: "linear-gradient(145deg, rgba(11,13,19,0.92), rgba(7,9,14,0.96))",
            border: `1.5px solid ${themeMy65.colors.goldBorder}`,
            boxShadow: "0 20px 48px rgba(0,0,0,0.68)",
            opacity: bioP,
            transform: `translateY(${interpolate(bioP, [0, 1], [24, 0])}px)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 5, height: 58, borderRadius: 4, background: `linear-gradient(180deg, ${themeMy65.colors.goldLight}, ${themeMy65.colors.goldDeep})` }} />
            <div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                <span style={{ fontFamily: themeMy65.fonts.serif, fontSize: 44, fontWeight: 900, color: themeMy65.colors.text }}>
                  冰冰
                </span>
                <span style={{ fontSize: 16, fontWeight: 800, color: themeMy65.colors.goldLight, letterSpacing: "0.18em" }}>
                  CHONGQING · LUXURY ADVISOR
                </span>
              </div>
              <div style={{ marginTop: 4, fontSize: 22, fontWeight: 700, color: themeMy65.colors.platinum }}>
                专注豪宅稀缺资产的单边代理
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Single glowing champagne-gold CTA */}
      {frame >= B.M26_CTA && (
        <div
          style={{
            alignSelf: "flex-start",
            padding: "16px 34px",
            borderRadius: 16,
            background: `linear-gradient(135deg, ${themeMy65.colors.goldLight}, ${themeMy65.colors.gold})`,
            color: themeMy65.colors.inkDark,
            boxShadow: `0 0 42px ${themeMy65.colors.goldGlow}, 0 18px 42px rgba(0,0,0,0.68)`,
            opacity: ctaP,
            transform: `scale(${(interpolate(ctaP, [0, 1], [0.9, 1]) * ctaPulse).toFixed(3)})`,
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <span style={{ fontSize: 30, fontWeight: 900, letterSpacing: "0.06em" }}>
            评论区扣 666
          </span>
          <span style={{ width: 1.5, height: 24, backgroundColor: "rgba(18,15,9,0.3)" }} />
          <span style={{ fontSize: 21, fontWeight: 800 }}>帮你解决卖房难题 →</span>
        </div>
      )}
    </div>
  );
};

/** END: 1.80s Closing Brand Card over native 1080P vertical Chongqing night bridge */
const EndBrandCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  if (frame < B.END_START) return null;

  const rel = frame - B.END_START;
  const total = durationInFrames - B.END_START;
  const enter = spring({ frame: rel, fps, config: themeMy65.spring.smooth });
  const bgScale = interpolate(rel, [0, total], [1.03, 1.12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const barH = interpolate(rel, [0, 18], [0, 128], { easing: themeMy65.ease.out, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(rel, [total - 10, total], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <Sequence from={B.END_START} durationInFrames={total}>
      <AbsoluteFill style={{ zIndex: 28, backgroundColor: "#050609", opacity: enter * fadeOut }}>
        <OffthreadVideo
          src={staticFile("my65/broll/end_night.mp4")}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${bgScale.toFixed(4)})`,
            filter: "grayscale(0.55) sepia(0.32) contrast(1.22) brightness(0.42)",
          }}
        />
        <AbsoluteFill
          style={{ background: "radial-gradient(ellipse at 50% 48%, rgba(10,12,18,0.28) 0%, rgba(5,6,9,0.92) 78%)" }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 22,
            padding: "0 48px",
            textAlign: "center",
            fontFamily: themeMy65.fonts.sans,
          }}
        >
          <span style={{ fontSize: 19, fontWeight: 800, letterSpacing: "0.32em", color: themeMy65.colors.goldLight }}>
            THE ART OF REAL ESTATE NEGOTIATION
          </span>
          <div style={{ fontFamily: themeMy65.fonts.serif, fontSize: 80, fontWeight: 900, color: themeMy65.colors.gold, letterSpacing: "0.08em", textShadow: `0 0 44px ${themeMy65.colors.goldGlow}` }}>
            藏好底牌 · 稳赢成交
          </div>
          <div style={{ width: 220, height: 2, background: `linear-gradient(90deg, transparent, ${themeMy65.colors.goldLight}, transparent)` }} />
          <span style={{ fontSize: 24, fontWeight: 600, color: themeMy65.colors.textSub, letterSpacing: "0.14em" }}>
            点赞 · 收藏 · 转发给正在卖房的朋友
          </span>
          <span style={{ marginTop: 8, fontSize: 18, fontWeight: 700, color: themeMy65.colors.goldLight, opacity: 0.85, letterSpacing: "0.18em" }}>
            冰冰 · 豪宅稀缺资产单边代理
          </span>
        </div>

        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: barH, backgroundColor: "#050609" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: barH, backgroundColor: "#050609" }} />
      </AbsoluteFill>
    </Sequence>
  );
};

export const My65Part4: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const env = MY65_VOICE_ENV.part4;
  const dangerMood = frame >= B.M24_DROP && frame < B.M25_START ? 1 : 0;

  const cameraCues: My65CameraCue[] = [
    { fromFrame: 0, mode: "splitGold", tag: "STEP 03 · 死守底价", scaleFrom: 1.00, scaleTo: 1.05 },
    { fromFrame: B.M24_START, mode: "splitDanger", tag: "DECODER · 识破话术", scaleFrom: 1.01, scaleTo: 1.07 },
    { fromFrame: B.M25_START, mode: "full", hardCut: true, scaleFrom: 1.01, scaleTo: 1.06 },
    { fromFrame: B.M25_KEEP, mode: "splitGold", tag: "MASTERPLAY · 三赢闭环", scaleFrom: 1.00, scaleTo: 1.05 },
    { fromFrame: B.M26_START, mode: "full", hardCut: true, scaleFrom: 1.01, scaleTo: 1.06 },
  ];

  // Fixes the old orphan single-char "行" wrap from 65_黑金完整版.mp4!
  const m25Mid = Math.round((B.M25_START + B.M25_KEEP) * 0.52);
  const fullCaptions: FullCaptionCue[] = [
    {
      startFrame: B.M25_START,
      endFrame: m25Mid - 1,
      eyebrow: "THE ESSENCE // 精髓总结",
      lines: [
        [{ text: "这场戏的精髓呢，" }],
        [{ text: "不是" }, { text: "真的装傻", highlight: true }],
      ],
    },
    {
      startFrame: m25Mid,
      endFrame: B.M25_KEEP - 2,
      eyebrow: "THE ESSENCE // 精髓总结",
      lines: [
        [{ text: "也不是" }, { text: "真的不懂行", highlight: true }],
        [{ text: "而是把" }, { text: "底价藏好", highlight: true }],
      ],
    },
    {
      startFrame: B.M26_START,
      endFrame: B.M26_BIO - 2,
      eyebrow: "CONSULTATION // 卖房咨询",
      bottomPx: 396,
      lines: [
        [{ text: "如果您手上也有房子" }],
        [{ text: "正卡在" }, { text: "价格卖不动", highlight: true }],
      ],
    },
  ];

  const sfx = [
    { file: "v65/sfx/syn_chapter_gong.wav", from: 0, vol: 0.42 },
    { file: "v65/sfx/syn_gold_shimmer.wav", from: B.M24_XRAY - 3, vol: 0.24 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M24_DROP + 8, vol: 0.28 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M24_DROP + 18, vol: 0.30 },
    { file: "v65/sfx/syn_sub_drop.wav", from: B.M24_DROP - 2, vol: 0.44 },
    { file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3", from: B.M25_START - 4, vol: 0.22 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M25_TRI1 - 2, vol: 0.30 },
    { file: "v65/sfx/syn_lux_tick.wav", from: B.M25_TRI2 - 2, vol: 0.32 },
    { file: "v65/sfx/syn_win_chime.wav", from: B.M25_TRI3 - 2, vol: 0.36 },
    { file: "v65/sfx/syn_gold_shimmer.wav", from: B.M26_CTA - 2, vol: 0.26 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: themeMy65.colors.bgPure, overflow: "hidden" }}>
      <FontLoader />
      <IsolatedObsidianBackdrop dangerMood={dangerMood} watermark="守" globalFrame={B.globalStart + frame} />

      <PureSpeakerWindow
        videoFile="my65/full/part4_speaker.mp4"
        startFrame={B.lead}
        durationFrames={B.speakerFrames}
        cues={cameraCues}
        voiceEnv={env}
        fadeOutTailFrames={8}
      />

      <M23VaultFilter />
      <M24XRayStaircase />
      <M25GoldenTriangle />
      <M26BioAndCta />
      <FullscreenWordCaptions cues={fullCaptions} />

      <My65ChapterCurtain
        durationFrames={B.lead}
        brollFile="my65/broll/ch4_manor.mp4"
        eyebrow="STEP 03 // FINAL RULE"
        bigNum="04"
        title="死守底价"
        subtitle="底价烂在肚子里 · 闲话左耳进右耳出"
      />

      <EndBrandCard />

      {frame < B.END_START && (
        <>
          <My65ChapterHeader activeChapter={4} sheenAtFrame={4} />
          <My65RightRuler globalStartFrame={B.globalStart} totalFullFrames={MY65_BEATS.TOTAL_FULL_FRAMES} />
        </>
      )}

      {/* Seamless pre-mixed Act 4 BGM (rising tension -> grand warm synth-piano finale build!) */}
      <Audio
        src={staticFile("my65/audio/bgm_part4.mp3")}
        volume={(f) => {
          const fi = interpolate(f, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const fo = interpolate(f, [durationInFrames - 18, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const isEnd = f >= B.END_START;
          const base = isEnd ? 0.25 : 0.165;
          const duck = isEnd ? 1 : sidechainDuck(env, f, 0.34);
          return base * duck * fi * fo;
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
