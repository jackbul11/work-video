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
import {
  MONTAGE_SEC,
  V2_SFX_CUES,
  VO_DURATION_SEC,
} from "./data/sample30sV2";
import { FontLoader } from "./components/FontLoader";
import {
  BottomScrim,
  ColorGrade,
  FilmGrain,
  LuxuryVignette,
} from "./components/FilmOverlays";
import { MontageIntro } from "./components/MontageIntro";
import { DynamicSpeakerFrame } from "./components/DynamicSpeakerFrame";
import { DynamicMgStage } from "./components/DynamicMgStage";
import { ChapterBarV2 } from "./components/ChapterBarV2";
import { CaptionBarV2 } from "./components/CaptionBarV2";
import { theme } from "./theme";

export const Sample30sV2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const montageFrames = Math.round(MONTAGE_SEC * fps); // 150 frames (5.0s)
  const voFrames = Math.round(VO_DURATION_SEC * fps); // 996 frames (33.2s)

  const masterFadeIn = interpolate(frame, [0, 5], [0, 1], {
    easing: theme.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const masterFadeOut = interpolate(
    frame,
    [durationInFrames - 12, durationInFrames],
    [1, 0],
    {
      easing: theme.ease.in,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <FontLoader />

      <AbsoluteFill style={{ opacity: masterFadeIn * masterFadeOut }}>
        {/* PART 1 (0.0s - 5.0s): Pure 6-Cut High-Energy Luxury Aerial Montage (ZERO text/UI) */}
        <Sequence from={0} durationInFrames={montageFrames}>
          <MontageIntro />
        </Sequence>

        {/* PART 2 (5.0s - 38.2s): Dynamic M01-M06 Talking-Head Choreography (Zero-Redundancy Subtitles) */}
        <Sequence from={montageFrames} durationInFrames={voFrames}>
          <DynamicSpeakerFrame voDurationFrames={voFrames} />
          <BottomScrim />
          <ChapterBarV2 />
          <DynamicMgStage />
          <CaptionBarV2 />
        </Sequence>

        {/* Global Luxury Film Polish Stack */}
        <ColorGrade />
        <FilmGrain />
        <LuxuryVignette />
      </AbsoluteFill>

      {/* AUDIO 1A (0.0s - 5.35s): High-Energy Electronic Cinematic Montage BGM (CC0 fs:579825 @ 16s climax) */}
      <Sequence from={0} durationInFrames={Math.round(5.4 * fps)}>
        <Audio
          src={staticFile("sfx/montage_epic_5s.mp3")}
          volume={(f) =>
            interpolate(f, [Math.round(4.75 * fps), Math.round(5.3 * fps)], [0.85, 0], {
              easing: theme.ease.in,
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* AUDIO 1B (0.0s - 5.0s): Layered Trailer Percussion Drums (CC0 fs:564935) for extra punch */}
      <Sequence from={0} durationInFrames={Math.round(5.1 * fps)}>
        <Audio
          src={staticFile("sfx/fs_564935_Percussion-Drum-Loop.mp3")}
          volume={(f) =>
            interpolate(f, [Math.round(4.65 * fps), Math.round(5.05 * fps)], [0.36, 0], {
              easing: theme.ease.in,
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* AUDIO 1C (2.9s - 5.0s): Cinematic Riser building into the 5.0s drop */}
      <Sequence from={Math.round(2.9 * fps)}>
        <Audio src={staticFile("sfx/riser_cc0.mp3")} volume={0.42} />
      </Sequence>

      {/* AUDIO 2 (5.0s - 38.2s): Calm Luxury Piano Bed gently fading in underneath speaker VO */}
      <Sequence from={montageFrames} durationInFrames={voFrames}>
        <Audio
          src={staticFile("sfx/fs_679738_Calming-Piano-Loop-60bpm.mp3")}
          volume={(f) => {
            const fadeIn = interpolate(f, [0, 30], [0, 0.13], {
              easing: theme.ease.out,
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const fadeOut = interpolate(f, [voFrames - 36, voFrames], [1, 0], {
              easing: theme.ease.in,
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return fadeIn * fadeOut;
          }}
        />
      </Sequence>

      {/* AUDIO 3: Beat-Synced Montage & VO SFX */}
      {V2_SFX_CUES.map((cue, idx) => (
        <Sequence key={idx} from={Math.max(0, Math.round(cue.startSec * fps))}>
          <Audio src={staticFile(cue.file)} volume={cue.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
