import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FontLoader } from "../components/FontLoader";
import { BEATS, V65_SFX_CUES } from "./data/v65Data";
import { themeV65 } from "./themeV65";
import {
  CinemaLetterboxV65,
  FloatingGoldDust,
  FullscreenScrimV65,
  NoirGradeStackV65,
  ObsidianBackdropV65,
  RightEditorialRuler,
} from "./components/NoirFilmStack";
import { ColdOpenV65 } from "./components/ColdOpenV65";
import { ChapterHeaderV65 } from "./components/ChapterHeaderV65";
import { SpeakerStageV65 } from "./components/SpeakerStageV65";
import {
  M01ClapperHook,
  M02TigerBackdrop,
  M02TigerForeground,
  M03DualFlipStage,
  M04CliffhangerCards,
} from "./components/MgScenesV65";
import { CinemaCaptionsV65 } from "./components/CinemaCaptionsV65";

/**
 * 15.00s (450f @ 30fps) Dark-Gold Noir Editorial Sample for 65.mp4
 * "真正厉害的房东啊，卖房都在演戏，扮猪吃老虎..."
 *
 * 5-Layer Cinema Stack:
 *  1. Dynamic Obsidian / Platinum Volumetric Mesh + Watermark Backdrop
 *  2. Assets: Un-mirrored 65.mp4 tight-cut speaker + AI Noir Stills + Chongqing Night Aerials
 *  3. Graphics & Type: Clapperboard SVG, Kintsugi Slash, 3D Dual Flip Stage, Price Chart, Vault Dial, Encrypted Cards
 *  4. Unified Warm-Gold / Platinum Color Grade
 *  5. Animated Procedural Film Grain + Dynamic Vignette + Letterbox Bars
 *
 * 4-Track Audio Mix:
 *  - Broadcast-mastered speaker VO (inside speaker_master.mp4)
 *  - CC0 High-Tension Pulsing Suspense Drone (sidechain ducked under VO, breathing per scene)
 *  - Whisper-soft Calming Piano layer strictly during Side A ("温和示弱") for tonal contrast
 *  - 26 frame-calibrated CC0 Freesound & synthesized studio Foley SFX hits (1–3 frames early)
 */
export const Sample15sV65: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Smooth master envelope (crisp 3f open, gentle 8f tail polish)
  const masterFadeIn = interpolate(frame, [0, 3], [0, 1], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const masterFadeOut = interpolate(
    frame,
    [durationInFrames - 6, durationInFrames],
    [1, 0.92],
    {
      easing: themeV65.ease.in,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Side A ("表面示弱") platinum silk mood intensity (0 = obsidian gold, 1 = soft platinum)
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
    frame >= BEATS.M03A_START && frame <= BEATS.M03_FLIP_MID + 4
      ? sideAIn * sideAOut
      : 0;

  // Bottom scrim only active on fullscreen talking-head scenes (M01 & M04)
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

  // Subtle physical camera micro-shake ONLY on 3 key impact frames (2–5 frames decay)
  const shakeAt = (hitFrame: number, amp: number) => {
    const dt = frame - hitFrame;
    if (dt < 0 || dt > 6) return { x: 0, y: 0 };
    const decay = Math.exp(-dt * 0.72);
    return {
      x: Math.sin(dt * 2.9) * amp * decay,
      y: Math.cos(dt * 3.7) * amp * decay,
    };
  };
  const s1 = shakeAt(BEATS.M01_CLAP_SNAP, 4.5);
  const s2 = shakeAt(BEATS.M02_TIGER_HIT, 8.5);
  const s3 = shakeAt(BEATS.M03_FLIP_MID, 6.0);
  const s4 = shakeAt(BEATS.M03B_LOCK_SNAP, 7.5);
  const shakeX = s1.x + s2.x + s3.x + s4.x;
  const shakeY = s1.y + s2.y + s3.y + s4.y;

  // Dynamic dust intensity (richer during M02/M03-B noir moments, whisper-soft during Side A)
  const dustIntensity = sideAMood > 0.5 ? 0.35 : frame >= BEATS.M02_START && frame < BEATS.M03A_START ? 1.15 : 0.78;

  return (
    <AbsoluteFill style={{ backgroundColor: themeV65.colors.bgPure, overflow: "hidden" }}>
      <FontLoader />

      {/* Camera Shake Stage */}
      <AbsoluteFill
        style={{
          opacity: masterFadeIn * masterFadeOut,
          transform:
            Math.abs(shakeX) + Math.abs(shakeY) > 0.08
              ? `translate(${shakeX.toFixed(2)}px, ${shakeY.toFixed(2)}px) scale(1.014)`
              : "none",
        }}
      >
        {/* LAYER 1: Ambient Obsidian / Platinum Volumetric Mesh + Watermark */}
        <ObsidianBackdropV65 sideAMood={sideAMood} />

        {/* LAYER 2A: M02 AI Noir Tiger-Mask Backdrop (sits behind Top-Left Speaker PIP) */}
        <M02TigerBackdrop />

        {/* LAYER 2B: Persistent Un-Mirrored Speaker Video Window */}
        <SpeakerStageV65 sideAMood={sideAMood} />

        {/* LAYER 2C: Localized Scrim for Fullscreen Talking-Head Readability */}
        <FullscreenScrimV65 strength={scrimStrength} />

        {/* LAYER 2D: S00/S01 Dark-Gold Aerial 3-Cut + J-Cut Scale-Through Overlay */}
        <ColdOpenV65 />

        {/* LAYER 3: Editorial Graphics, 3D Flip Stage, SVGs & Word-Synced Captions */}
        <M01ClapperHook />
        <M02TigerForeground />
        <M03DualFlipStage />
        <M04CliffhangerCards />
        <CinemaCaptionsV65 />
        <RightEditorialRuler />
        <ChapterHeaderV65 />

        {/* Subtle Volumetric Floating Gold Dust */}
        <FloatingGoldDust intensity={dustIntensity} tintPlatinum={sideAMood} />

        {/* Theatrical Letterbox Bars */}
        <CinemaLetterboxV65 />

        {/* LAYER 4 & 5: Unified Color Grade + Animated Film Grain + Luxury Vignette */}
        <NoirGradeStackV65 sideAMood={sideAMood} />
      </AbsoluteFill>

      {/* ==================== 4-TRACK CINEMA AUDIO MIX ==================== */}

      {/* TRACK 2: Dark High-Tension Pulsing Suspense Drone (CC0 fs:845551) with scene-aware ducking */}
      <Sequence from={0} durationInFrames={durationInFrames}>
        <Audio
          src={staticFile("v65/sfx/fs_845551_High-Tension-Pulsing-Drone-Suspense-Soun.mp3")}
          volume={(f) => {
            const fadeOut = interpolate(f, [durationInFrames - 10, durationInFrames], [1, 0], {
              easing: themeV65.ease.in,
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            // Swell strong during 0.5s cold open -> duck smoothly under VO -> whisper on Side A -> swell on Side B vault
            if (f < 16) return 0.30 * fadeOut;
            if (f < 28)
              return (
                interpolate(f, [16, 28], [0.30, 0.14], {
                  easing: themeV65.ease.out,
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }) * fadeOut
              );
            if (f < BEATS.M02_START) return 0.14 * fadeOut;
            if (f < BEATS.M03A_START) return 0.19 * fadeOut; // Tiger metaphor swell
            if (f < BEATS.M03_FLIP_MID)
              return (
                interpolate(f, [BEATS.M03A_START, BEATS.M03A_START + 12], [0.18, 0.065], {
                  easing: themeV65.ease.out,
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }) * fadeOut
              );
            if (f < BEATS.M04_START) return 0.148 * fadeOut; // Side B vault tension (keeps VO crystal-clear)
            return 0.145 * fadeOut;
          }}
        />
      </Sequence>

      {/* TRACK 3: Soft Calming Piano Whisper ONLY during Side A ("表面很好说话") for emotional contrast */}
      <Sequence from={BEATS.M03A_START} durationInFrames={BEATS.M03_FLIP_MID - BEATS.M03A_START + 4}>
        <Audio
          src={staticFile("sfx/fs_679738_Calming-Piano-Loop-60bpm.mp3")}
          volume={(f) => {
            const len = BEATS.M03_FLIP_MID - BEATS.M03A_START + 4;
            const fi = interpolate(f, [0, 12], [0, 0.11], {
              easing: themeV65.ease.out,
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const fo = interpolate(f, [len - 6, len], [1, 0], {
              easing: themeV65.ease.in,
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return fi * fo;
          }}
        />
      </Sequence>

      {/* TRACK 4: Frame-Calibrated CC0 Freesound & Synthesized Studio Foley SFX */}
      {V65_SFX_CUES.map((cue, idx) => (
        <Sequence
          key={idx}
          from={Math.max(0, cue.fromFrame)}
          durationInFrames={cue.durationInFrames}
        >
          <Audio
            src={staticFile(cue.file)}
            volume={(f) => {
              if (!cue.durationInFrames || !cue.fadeOutFrames) return cue.volume;
              const fo = interpolate(
                f,
                [cue.durationInFrames - cue.fadeOutFrames, cue.durationInFrames],
                [1, 0],
                {
                  easing: themeV65.ease.in,
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }
              );
              return cue.volume * fo;
            }}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
