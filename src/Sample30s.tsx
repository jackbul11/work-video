import React from "react";
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SAMPLE_SFX_CUES } from "./data/sample30s";
import { FontLoader } from "./components/FontLoader";
import {
  BottomScrim,
  ColorGrade,
  FilmGrain,
  LuxuryVignette,
} from "./components/FilmOverlays";
import { ChapterBar } from "./components/ChapterBar";
import { CaptionBar } from "./components/CaptionBar";
import {
  DoubtCards,
  HookPkCard,
  MythFormulaCard,
  PrivacyCompareCard,
} from "./components/MgCards";
import { theme } from "./theme";

/**
 * Smooth bezier-eased breathing camera scale curve (zero linear interpolation)
 * Breaks 3-minute static talking-head fatigue while keeping speaker eyes centered.
 */
const useCameraScale = (t: number): number => {
  if (t < 0.6) {
    return interpolate(t, [0, 0.6], [1.08, 1.06], {
      easing: theme.ease.out,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }
  if (t < 7.8) {
    return interpolate(t, [0.6, 7.8], [1.06, 1.01], {
      easing: theme.ease.inOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }
  if (t < 14.35) {
    return interpolate(t, [7.8, 14.35], [1.01, 1.09], {
      easing: theme.ease.inOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }
  if (t < 17.35) {
    // Crisp editorial reset at 14.35s for clean breathing hold
    return interpolate(t, [14.35, 17.35], [1.0, 1.02], {
      easing: theme.ease.out,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }
  if (t < 25.4) {
    return interpolate(t, [17.35, 25.4], [1.06, 1.02], {
      easing: theme.ease.inOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }
  return interpolate(t, [25.4, 33.2], [1.05, 1.01], {
    easing: theme.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};

export const Sample30s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  const camScale = useCameraScale(t);

  // Subtle fade-in (first 6 frames) and smooth ending fade-out (last 12 frames)
  const masterFadeIn = interpolate(frame, [0, 6], [0, 1], {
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
  const masterOpacity = masterFadeIn * masterFadeOut;

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <FontLoader />

      <AbsoluteFill style={{ opacity: masterOpacity }}>
        {/* Layer 1 & 2: Source Talking-Head Footage with Smooth Editorial Camera Zoom */}
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <OffthreadVideo
            src={staticFile("clip35.mp4")}
            volume={(f) =>
              interpolate(
                f,
                [durationInFrames - 12, durationInFrames],
                [1, 0],
                {
                  easing: theme.ease.in,
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }
              )
            }
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transformOrigin: "50% 30%",
              transform: `scale(${camScale})`,
              filter: "contrast(1.04) saturate(1.03)",
            }}
          />
        </AbsoluteFill>

        {/* Layer 3: Subtle Top/Bottom Readability Scrim */}
        <BottomScrim />

        {/* Layer 4: Motion Graphics & Synced Captions (NO speaker lower-third card per user instruction #2) */}
        <ChapterBar />
        <HookPkCard />
        <DoubtCards />
        <MythFormulaCard />
        <PrivacyCompareCard />
        <CaptionBar />

        {/* Layer 5: Color Grade + Procedural Film Grain + Luxury Vignette */}
        <ColorGrade />
        <FilmGrain />
        <LuxuryVignette />
      </AbsoluteFill>

      {/* Audio Track 1: Calm Luxury Piano BGM (CC0, ducked cleanly underneath VO) */}
      <Audio
        src={staticFile("sfx/fs_679738_Calming-Piano-Loop-60bpm.mp3")}
        volume={(f) => {
          const fadeIn = interpolate(f, [0, 36], [0, 0.13], {
            easing: theme.ease.out,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const fadeOut = interpolate(
            f,
            [durationInFrames - 36, durationInFrames],
            [1, 0],
            {
              easing: theme.ease.in,
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );
          return fadeIn * fadeOut;
        }}
      />

      {/* Audio Track 2: Synced UI / Impact / Whoosh SFX (triggered 2-3 frames before visual hits) */}
      {SAMPLE_SFX_CUES.map((cue, idx) => (
        <Sequence key={idx} from={Math.max(0, Math.round(cue.startSec * fps))}>
          <Audio src={staticFile(cue.file)} volume={cue.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
