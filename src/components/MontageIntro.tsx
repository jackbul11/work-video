import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { MONTAGE_CLIPS, MONTAGE_SEC } from "../data/sample30sV2";
import { theme } from "../theme";

/**
 * 5-Second Pure Visual High-Energy Luxury Aerial Montage (0.0s - 5.0s)
 * ZERO text, ZERO titles, ZERO tags, ZERO progress bars — pure cinematic visual impact!
 * 6 punchy beat-synced vertical aerial cuts with speed-zoom motion & flash-cut energy.
 */
export const MontageIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalFrames = Math.round(MONTAGE_SEC * fps);

  if (frame >= totalFrames) return null;

  // Dramatic dark-gold flash / lens impact on the final 8 frames into M01
  const dropFlash = interpolate(
    frame,
    [totalFrames - 8, totalFrames - 2, totalFrames],
    [0, 0.36, 0.1],
    {
      easing: theme.ease.inOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg, overflow: "hidden" }}>
      {MONTAGE_CLIPS.map((clip, idx) => {
        const fromF = Math.round(clip.startSec * fps);
        const durF = Math.max(1, Math.round((clip.endSec - clip.startSec) * fps));
        const localF = frame - fromF;
        if (localF < 0 || localF >= durF) return null;

        // Punchy eased scale curve: fast entry surge + dynamic sweep
        const scale = interpolate(localF, [0, durF], [clip.zoomFrom, clip.zoomTo], {
          easing: theme.ease.out,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        // Subtle horizontal camera drift alternating direction for kinetic energy
        const panX = interpolate(
          localF,
          [0, durF],
          [idx % 2 === 0 ? -14 : 14, idx % 2 === 0 ? 14 : -14],
          {
            easing: theme.ease.inOut,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        );

        // Crisp 4-frame luminous cut impact on beat
        const beatFlash = interpolate(localF, [0, 5], [0.28, 0], {
          easing: theme.ease.out,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <Sequence key={idx} from={fromF} durationInFrames={durF}>
            <AbsoluteFill style={{ overflow: "hidden" }}>
              <OffthreadVideo
                src={staticFile(clip.file)}
                muted
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: `scale(${scale}) translateX(${panX}px)`,
                  filter: "contrast(1.12) saturate(1.06) brightness(0.95)",
                }}
              />
              {/* Crisp beat flash */}
              <AbsoluteFill
                style={{
                  backgroundColor: theme.colors.heroLight,
                  opacity: beatFlash,
                  pointerEvents: "none",
                }}
              />
            </AbsoluteFill>
          </Sequence>
        );
      })}

      {/* Pure Cinematic Edge Contrast (NO text, NO overlays, NO UI) */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, transparent 52%, rgba(8,10,14,0.42) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Transition Surge into M01 at 5.0s */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(245,217,148,0.75), rgba(13,15,19,0.25))",
          opacity: dropFlash,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
