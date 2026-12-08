import React from "react";
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FontLoader } from "../../components/FontLoader";
import { BEATS, V65_SFX_CUES } from "../data/v65Data";
import { themeV65 } from "../themeV65";
import { ColdOpenV65 } from "../components/ColdOpenV65";
import { CinemaLetterboxV65, FullscreenScrimV65 } from "../components/NoirFilmStack";
import {
  M01ClapperHook,
  M02TigerBackdrop,
  M02TigerForeground,
  M03DualFlipStage,
} from "../components/MgScenesV65";
import { CinemaCaptionsV65 } from "../components/CinemaCaptionsV65";
import {
  FastFilmPolish,
  FastFloatingDust,
  FastFramelessCaptions,
  FastObsidianBackdrop,
  FullChapterHeader,
  FullRightRuler,
  SimpleCaptionCue,
} from "./FastNoirChrome";
import { FULL_BEATS, FULL_VOICE_ENV } from "./fullTiming";

const P0 = FULL_BEATS.part0;

/**
 * M04/M05 Interactive 3-Card Deck (f414..f634):
 * - f414..f490: 3 encrypted "?" cards fan in during "那到底这场戏该怎么演呢？"
 * - f491..f571: Staggered 3D 180-deg flip revealing all 3 steps ("拆成三步")!
 * - f572..f634: Cards elegantly glide aside as "↑ 预期溢价" badge gleams ("卖个好的价格").
 */
const M04M05ThreeCardUnlock: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < BEATS.M04_CARDS_START) return null;

  const cards = [
    { code: "STEP 01", frontHint: "态度 × 底线", title: "配合不松口", sub: "嘴上随和 · 绝不泄底" },
    { code: "STEP 02", frontHint: "合作 × 边界", title: "合作不交心", sub: "伙伴关系 · 不处朋友" },
    { code: "STEP 03", frontHint: "藏牌 × 控局", title: "底价烂肚里", sub: "守死底牌 · 稳拿溢价" },
  ];

  const deckExit = interpolate(frame, [P0.M05_PRICE - 6, P0.M05_PRICE + 4], [1, 0], {
    easing: themeV65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const priceP = spring({
    frame: frame - P0.M05_PRICE,
    fps,
    config: themeV65.spring.snappy,
  });

  return (
    <>
      {deckExit > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: themeV65.grid.left,
            width: themeV65.grid.width,
            bottom: 356,
            display: "flex",
            gap: 18,
            opacity: deckExit,
            pointerEvents: "none",
            zIndex: 12,
            fontFamily: themeV65.fonts.sans,
          }}
        >
          {cards.map((c, idx) => {
            const enterDelay = BEATS.M04_CARDS_START + idx * 5;
            const pIn = spring({
              frame: frame - enterDelay,
              fps,
              config: themeV65.spring.snappy,
            });
            const flipStart = P0.M05_STEP3 + idx * 7;
            const flipDeg = interpolate(frame, [flipStart, flipStart + 12], [0, 180], {
              easing: themeV65.ease.inOut,
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const isBack = flipDeg >= 90;

            return (
              <div
                key={c.code}
                style={{
                  flex: 1,
                  height: 174,
                  perspective: 1200,
                  opacity: pIn,
                  transform: `translateY(${interpolate(pIn, [0, 1], [36, 0])}px) scale(${interpolate(pIn, [0, 1], [0.92, 1])})`,
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    transformStyle: "preserve-3d",
                    transform: `rotateY(${flipDeg}deg)`,
                  }}
                >
                  {!isBack ? (
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: 20,
                        padding: "18px 16px",
                        background:
                          "linear-gradient(155deg, rgba(16,19,27,0.92) 0%, rgba(9,11,16,0.95) 100%)",
                        border: `1.2px solid ${themeV65.colors.goldBorder}`,
                        boxShadow: "0 18px 40px rgba(0,0,0,0.56)",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 15,
                          fontWeight: 800,
                          letterSpacing: "0.20em",
                          color: themeV65.colors.goldLight,
                        }}
                      >
                        {c.code}
                      </span>
                      <div
                        style={{
                          width: 46,
                          height: 46,
                          borderRadius: 12,
                          background: "rgba(229,184,91,0.12)",
                          border: `1px solid ${themeV65.colors.goldBorder}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: themeV65.fonts.serif,
                          fontSize: 28,
                          fontWeight: 900,
                          color: themeV65.colors.gold,
                        }}
                      >
                        ?
                      </div>
                      <span style={{ fontSize: 17, fontWeight: 600, color: themeV65.colors.textSub }}>
                        {c.frontHint}
                      </span>
                    </div>
                  ) : (
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: 20,
                        padding: "18px 16px",
                        transform: "rotateY(180deg)",
                        background:
                          "linear-gradient(155deg, rgba(229,184,91,0.22) 0%, rgba(12,14,20,0.95) 75%)",
                        border: `1.5px solid ${themeV65.colors.gold}`,
                        boxShadow: `0 18px 42px rgba(0,0,0,0.62), 0 0 22px rgba(229,184,91,0.22)`,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 14,
                          fontWeight: 800,
                          letterSpacing: "0.18em",
                          color: themeV65.colors.goldLight,
                        }}
                      >
                        {c.code} · 解锁
                      </span>
                      <span
                        style={{
                          fontFamily: themeV65.fonts.serif,
                          fontSize: 32,
                          fontWeight: 900,
                          color: themeV65.colors.gold,
                          letterSpacing: "0.04em",
                        }}
                      >
                        {c.title}
                      </span>
                      <span style={{ fontSize: 16, fontWeight: 600, color: themeV65.colors.text }}>
                        {c.sub}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* M05 Price Uplift Badge ("房子更容易卖个好的价格") */}
      {frame >= P0.M05_PRICE && (
        <div
          style={{
            position: "absolute",
            left: themeV65.grid.left,
            bottom: 510,
            opacity: priceP,
            transform: `translateY(${interpolate(priceP, [0, 1], [24, 0])}px) scale(${interpolate(priceP, [0, 1], [0.92, 1])})`,
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            padding: "12px 24px",
            borderRadius: 14,
            background: "rgba(10,12,18,0.90)",
            border: `1.5px solid ${themeV65.colors.gold}`,
            boxShadow: `0 16px 38px rgba(0,0,0,0.58), 0 0 26px ${themeV65.colors.goldGlowSoft}`,
            fontFamily: themeV65.fonts.sans,
            zIndex: 13,
          }}
        >
          <svg width="30" height="24" viewBox="0 0 30 24" fill="none">
            <path
              d="M2 20L10 13L16 16L27 4"
              stroke={themeV65.colors.gold}
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M20 4H27V11"
              stroke={themeV65.colors.goldLight}
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span
            style={{
              fontSize: 26,
              fontWeight: 800,
              color: themeV65.colors.goldLight,
              letterSpacing: "0.08em",
            }}
          >
            预期溢价成交 · 三步控盘法
          </span>
        </div>
      )}
    </>
  );
};

/**
 * Full Part 0 (序·破局, frames 0..634 = 21.13s):
 * Seamlessly extends our 15s Sample15sV65 hook through M05 ("拆成三步，更容易卖个好的价格").
 */
export const FullPart0: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const voiceEnv = FULL_VOICE_ENV.part0;
  const voiceLevel = voiceEnv[Math.min(Math.max(frame, 0), voiceEnv.length - 1)] ?? 0;

  const sideAIn = interpolate(frame, [BEATS.M03A_START, BEATS.M03A_START + 10], [0, 1], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sideAOut = interpolate(frame, [BEATS.M03_FLIP_MID - 4, BEATS.M03_FLIP_MID + 2], [1, 0], {
    easing: themeV65.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sideAMood =
    frame >= BEATS.M03A_START && frame <= BEATS.M03_FLIP_MID + 4 ? sideAIn * sideAOut : 0;

  const scrimStrength =
    frame < BEATS.M02_START
      ? interpolate(frame, [BEATS.JCUT_BLEND_START, BEATS.JCUT_BLEND_END], [0.55, 1], {
          easing: themeV65.ease.out,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : frame >= BEATS.M04_START
        ? 1
        : 0;

  // Persistent Speaker geometry matching Sample15sV65 through M04 + gentle push on M05
  const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
  const FULL_M01 = { l: 0, t: 0, w: 1080, h: 1920, r: 0, ba: 0, s: interpolate(frame, [BEATS.JCUT_BLEND_START, BEATS.M01_CLAP_SNAP, BEATS.M02_START], [1.06, 1.12, 1.19], { easing: themeV65.ease.inOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" }), ox: 48, oy: 32, orgX: 43, orgY: 36 };
  const PIP_M02 = { l: 52, t: 184, w: 256, h: 332, r: 24, ba: 0.88, s: 1.44, ox: 43, oy: 33, orgX: 43, orgY: 38 };
  const SPLIT_A = { l: 52, t: 174, w: 880, h: 642, r: 26, ba: 0.56, s: frame < BEATS.M03A_ROW2 ? 1.02 : 1.07, ox: 50, oy: 28, orgX: 44, orgY: 40 };
  const SPLIT_B = { l: 52, t: 174, w: 880, h: 642, r: 26, ba: 0.78, s: frame < BEATS.M03B_VAULT_START ? 1.09 : 1.14, ox: 50, oy: 28, orgX: 43, orgY: 42 };
  const FULL_M04 = { l: 0, t: 0, w: 1080, h: 1920, r: 0, ba: 0, s: interpolate(frame, [BEATS.M04_START, durationInFrames], [1.05, 1.13], { easing: themeV65.ease.out, extrapolateLeft: "clamp", extrapolateRight: "clamp" }), ox: 48, oy: 32, orgX: 43, orgY: 36 };

  const lerpR = (a: typeof FULL_M01, b: typeof FULL_M01, p: number) => ({
    l: lerp(a.l, b.l, p), t: lerp(a.t, b.t, p), w: lerp(a.w, b.w, p), h: lerp(a.h, b.h, p),
    r: lerp(a.r, b.r, p), ba: lerp(a.ba, b.ba, p), s: lerp(a.s, b.s, p),
    ox: lerp(a.ox, b.ox, p), oy: lerp(a.oy, b.oy, p), orgX: lerp(a.orgX, b.orgX, p), orgY: lerp(a.orgY, b.orgY, p),
  });

  let box = FULL_M01;
  let isPip = false;
  let isSplit = false;
  if (frame < BEATS.M02_START) {
    box = FULL_M01;
  } else if (frame < BEATS.M03A_START) {
    const p = spring({ frame: frame - BEATS.M02_START, fps, config: themeV65.spring.snappy });
    box = lerpR(FULL_M01, PIP_M02, p);
    isPip = p > 0.45;
  } else if (frame < BEATS.M03B_START) {
    const p = spring({ frame: frame - BEATS.M03A_START, fps, config: themeV65.spring.smooth });
    box = lerpR(PIP_M02, SPLIT_A, p);
    isSplit = p > 0.55;
  } else if (frame < BEATS.M04_START) {
    box = SPLIT_B;
    isSplit = true;
  } else {
    box = FULL_M04;
  }

  // Subtle camera impact shake
  const shakeAt = (hf: number, amp: number) => {
    const dt = frame - hf;
    if (dt < 0 || dt > 6) return { x: 0, y: 0 };
    const dec = Math.exp(-dt * 0.72);
    return { x: Math.sin(dt * 2.9) * amp * dec, y: Math.cos(dt * 3.7) * amp * dec };
  };
  const sh = [
    shakeAt(BEATS.M01_CLAP_SNAP, 4.5),
    shakeAt(BEATS.M02_TIGER_HIT, 8.0),
    shakeAt(BEATS.M03_FLIP_MID, 5.5),
    shakeAt(BEATS.M03B_LOCK_SNAP, 7.0),
  ].reduce((acc, s) => ({ x: acc.x + s.x, y: acc.y + s.y }), { x: 0, y: 0 });

  const m05Captions: SimpleCaptionCue[] = [
    {
      startFrame: P0.M05_START,
      endFrame: P0.M05_FOLLOW,
      eyebrow: "ROADMAP // 三步实战法",
      text: "今天我就把这套方法拆成三步",
      highlight: "拆成三步",
      bottomPx: 548,
    },
    {
      startFrame: P0.M05_FOLLOW,
      endFrame: P0.duration - 2,
      text: "你照着做，房子更容易卖个好的价格",
      highlight: "好的价格",
      bottomPx: 380,
    },
  ];

  // Filter out sample15s ending cliff riser (f416) since Part0 flows right into M05 + Chapter 01!
  const part0Sfx = [
    ...V65_SFX_CUES.filter((c) => !c.file.includes("syn_cliff_riser")),
    { file: "v65/sfx/fs_84322_flipCard-wav.mp3", fromFrame: P0.M05_STEP3 - 14, volume: 0.34, note: "Unlock flip 1" },
    { file: "v65/sfx/syn_lux_tick.wav", fromFrame: P0.M05_STEP3 + 7, volume: 0.28, note: "Unlock flip 2" },
    { file: "v65/sfx/syn_lux_tick.wav", fromFrame: P0.M05_STEP3 + 14, volume: 0.30, note: "Unlock flip 3" },
    { file: "v65/sfx/syn_gold_shimmer.wav", fromFrame: P0.M05_PRICE - 2, volume: 0.22, note: "Price uplift shimmer" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: themeV65.colors.bgPure, overflow: "hidden" }}>
      <FontLoader />
      <AbsoluteFill
        style={{
          transform:
            Math.abs(sh.x) + Math.abs(sh.y) > 0.08
              ? `translate(${sh.x.toFixed(2)}px, ${sh.y.toFixed(2)}px) scale(1.012)`
              : "none",
        }}
      >
        <FastObsidianBackdrop sideAMood={sideAMood} watermark={sideAMood > 0.5 ? "表" : "局"} />
        <M02TigerBackdrop />

        {/* Persistent Speaker Video (part0_speaker.mp4: 618f from f16 -> f634) */}
        <Sequence from={P0.lead} durationInFrames={P0.speakerFrames}>
          <AbsoluteFill style={{ pointerEvents: "none", zIndex: isSplit ? 10 : 6 }}>
            <div
              style={{
                position: "absolute",
                left: box.l,
                top: box.t,
                width: box.w,
                height: box.h,
                borderRadius: box.r,
                overflow: "hidden",
                border:
                  box.ba > 0.02
                    ? `1.5px solid ${sideAMood > 0.5 ? `rgba(232,227,217,${box.ba})` : `rgba(229,184,91,${box.ba})`}`
                    : "none",
                boxShadow: isPip
                  ? `0 22px 54px rgba(0,0,0,0.78), 0 0 ${18 + voiceLevel * 20}px rgba(229,184,91,${0.18 + voiceLevel * 0.22})`
                  : box.ba > 0.02
                    ? "0 24px 60px rgba(0,0,0,0.62)"
                    : "none",
              }}
            >
              <OffthreadVideo
                src={staticFile("v65/full/part0_speaker.mp4")}
                volume={1}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: `${box.ox}% ${box.oy}%`,
                  transformOrigin: `${box.orgX}% ${box.orgY}%`,
                  transform: `scale(${box.s})`,
                  filter:
                    sideAMood > 0.5
                      ? "contrast(1.03) saturate(0.80) brightness(1.01)"
                      : "contrast(1.10) saturate(0.86) brightness(0.96) sepia(0.08)",
                }}
              />
              <AbsoluteFill
                style={{
                  background:
                    "linear-gradient(90deg, rgba(9,11,16,0.10) 0%, transparent 32%, transparent 62%, rgba(9,11,16,0.44) 100%)",
                }}
              />
              {isSplit && (
                <>
                  <AbsoluteFill
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(9,11,16,0.26) 0%, transparent 22%, transparent 74%, rgba(9,11,16,0.68) 100%)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      left: 22,
                      bottom: 18,
                      padding: "6px 14px",
                      borderRadius: 999,
                      background: "rgba(9,11,16,0.86)",
                      border: `1px solid ${sideAMood > 0.5 ? themeV65.colors.platinumBorder : themeV65.colors.goldBorder}`,
                      fontFamily: themeV65.fonts.sans,
                      fontSize: 16,
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      color: sideAMood > 0.5 ? themeV65.colors.platinum : themeV65.colors.goldLight,
                    }}
                  >
                    {sideAMood > 0.5 ? "● SURFACE · 温和示弱" : "● REALITY · 掌控底价"}
                  </div>
                </>
              )}
              {isPip && (
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: 0,
                    padding: "24px 14px 12px",
                    background: "linear-gradient(180deg, transparent, rgba(5,6,9,0.88))",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontFamily: themeV65.fonts.sans,
                  }}
                >
                  <span style={{ fontSize: 14, fontWeight: 700, letterSpacing: "0.14em", color: themeV65.colors.goldLight }}>
                    LIVE
                  </span>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 14 }}>
                    {[0.6, 1.0, 0.75, 0.9].map((w, i) => (
                      <div
                        key={i}
                        style={{
                          width: 3,
                          height: Math.max(3, Math.min(14, voiceLevel * w * 14)),
                          borderRadius: 2,
                          backgroundColor: themeV65.colors.gold,
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </AbsoluteFill>
        </Sequence>

        <FullscreenScrimV65 strength={scrimStrength} />
        <ColdOpenV65 />

        <M01ClapperHook />
        <M02TigerForeground />
        <M03DualFlipStage />
        <M04M05ThreeCardUnlock />

        {/* M01 & M04 captions through f441, then M05 captions f442..f634 */}
        {frame < P0.M05_START ? <CinemaCaptionsV65 /> : <FastFramelessCaptions cues={m05Captions} />}

        <FullRightRuler
          globalStartFrame={P0.globalStart}
          totalFullFrames={FULL_BEATS.TOTAL_FULL_FRAMES}
          fadeInFromFrame={34}
        />
        <FullChapterHeader activeChapter={0} enterFromFrame={26} sheenAtFrame={BEATS.M04_SHEEN} />
        <FastFloatingDust intensity={sideAMood > 0.5 ? 0.35 : 0.85} tintPlatinum={sideAMood} />
        <CinemaLetterboxV65 />
        <FastFilmPolish sideAMood={sideAMood} />
      </AbsoluteFill>

      {/* Track 2: High-tension suspense drone (fades gently at end of Part 0 into Chapter 01 gong) */}
      <Sequence from={0} durationInFrames={durationInFrames}>
        <Audio
          src={staticFile("v65/sfx/fs_845551_High-Tension-Pulsing-Drone-Suspense-Soun.mp3")}
          volume={(f) => {
            const fo = interpolate(f, [durationInFrames - 18, durationInFrames], [1, 0], {
              easing: themeV65.ease.in,
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            if (f < 16) return 0.30 * fo;
            if (f < BEATS.M02_START) return 0.135 * fo;
            if (f < BEATS.M03A_START) return 0.185 * fo;
            if (f < BEATS.M03_FLIP_MID) return 0.065 * fo;
            if (f < BEATS.M04_START) return 0.145 * fo;
            return 0.125 * fo;
          }}
        />
      </Sequence>

      {/* Track 3: Soft piano whisper strictly on Side A */}
      <Sequence from={BEATS.M03A_START} durationInFrames={BEATS.M03_FLIP_MID - BEATS.M03A_START + 4}>
        <Audio
          src={staticFile("sfx/fs_679738_Calming-Piano-Loop-60bpm.mp3")}
          volume={(f) => {
            const len = BEATS.M03_FLIP_MID - BEATS.M03A_START + 4;
            return (
              interpolate(f, [0, 12], [0, 0.11], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
              interpolate(f, [len - 6, len], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
            );
          }}
        />
      </Sequence>

      {/* Track 4: Calibrated Foley SFX */}
      {part0Sfx.map((cue, idx) => (
        <Sequence key={idx} from={Math.max(0, cue.fromFrame)} durationInFrames={cue.durationInFrames}>
          <Audio
            src={staticFile(cue.file)}
            volume={(f) => {
              if (!cue.durationInFrames || !cue.fadeOutFrames) return cue.volume;
              return (
                cue.volume *
                interpolate(f, [cue.durationInFrames - cue.fadeOutFrames, cue.durationInFrames], [1, 0], {
                  easing: themeV65.ease.in,
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })
              );
            }}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
