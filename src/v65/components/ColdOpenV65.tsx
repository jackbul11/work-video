import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { BEATS, COLD_CUTS } from "../data/v65Data";
import { themeV65 } from "../themeV65";

/**
 * S00 + S01 (0.00s - 1.30s / frames 0..39):
 * High-impact dark-gold 3-cut Chongqing aerial barrage + seamless J-Cut
 * scale-through zoom transition while Bingbing's voice already leads at frame 16!
 * All cyan/magenta city lights are unified into deep obsidian + champagne gold.
 */
export const ColdOpenV65: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= BEATS.JCUT_BLEND_END + 2) return null;

  // Seamless zoom-blur dissolve out into speaker over f31..f39
  const exitProgress = interpolate(
    frame,
    [BEATS.JCUT_BLEND_START, BEATS.JCUT_BLEND_END],
    [0, 1],
    {
      easing: themeV65.ease.in,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const exitOpacity = 1 - exitProgress;
  const exitScale = interpolate(exitProgress, [0, 1], [1, 1.32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitBlur = exitProgress * 14;

  // Giant semi-transparent serif watermark "局" breathes in during the 3-cut blitz
  const watermarkOpacity = interpolate(frame, [0, 5, 22, 32], [0, 0.22, 0.16, 0], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const watermarkScale = interpolate(frame, [0, 32], [1.14, 0.96], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Minimal slate metadata line
  const slateOpacity = interpolate(frame, [1, 5, 24, 32], [0, 0.9, 0.85, 0], {
    easing: themeV65.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const activeCut =
    COLD_CUTS.find(
      (c) => frame >= c.fromFrame && frame < c.fromFrame + c.durationInFrames
    ) ?? COLD_CUTS[COLD_CUTS.length - 1];

  return (
    <AbsoluteFill
      style={{
        opacity: exitOpacity,
        transform: `scale(${exitScale})`,
        filter: exitBlur > 0.2 ? `blur(${exitBlur.toFixed(1)}px)` : "none",
        overflow: "hidden",
        zIndex: 11,
        pointerEvents: "none",
      }}
    >
      {COLD_CUTS.map((cut, idx) => {
        const localF = frame - cut.fromFrame;
        if (localF < 0 || localF >= cut.durationInFrames) return null;

        const scale = interpolate(
          localF,
          [0, cut.durationInFrames],
          [cut.zoomFrom, cut.zoomTo],
          {
            easing: idx === 3 ? themeV65.ease.inOut : themeV65.ease.out,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        );
        const panX = interpolate(
          localF,
          [0, cut.durationInFrames],
          [cut.panFromX, cut.panToX],
          {
            easing: themeV65.ease.inOut,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        );
        // Crisp 3-frame champagne-gold shutter flash on each beat cut
        const cutFlash = interpolate(localF, [0, 3], [idx === 0 ? 0.34 : 0.26, 0], {
          easing: themeV65.ease.out,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        // Subtle 2-frame impact blur mimicking fast mechanical shutter motion
        const impactBlur = interpolate(localF, [0, 2], [3.5, 0], {
          easing: themeV65.ease.out,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <Sequence
            key={idx}
            from={cut.fromFrame}
            durationInFrames={cut.durationInFrames}
          >
            <AbsoluteFill style={{ overflow: "hidden", backgroundColor: themeV65.colors.bgPure }}>
              <OffthreadVideo
                src={staticFile(cut.file)}
                muted
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: `scale(${scale}) translateX(${panX}px)`,
                  // Unified moody obsidian-gold noir grade (kills raw cyan/neon-red clashes!)
                  filter: `grayscale(0.62) sepia(0.38) contrast(1.28) brightness(0.68) saturate(1.18) blur(${impactBlur.toFixed(1)}px)`,
                }}
              />
              {/* Warm obsidian tint wash unifying highlights to champagne gold */}
              <AbsoluteFill
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 44%, rgba(229,184,91,0.16) 0%, rgba(9,11,16,0.58) 72%, rgba(5,6,9,0.88) 100%)",
                  mixBlendMode: "multiply",
                }}
              />
              {/* Shutter flash */}
              <AbsoluteFill
                style={{
                  backgroundColor: themeV65.colors.goldLight,
                  opacity: cutFlash,
                }}
              />
            </AbsoluteFill>
          </Sequence>
        );
      })}

      {/* Editorial Framing Crosshair Hairlines */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: themeV65.grid.left,
          right: themeV65.grid.left,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: slateOpacity,
          fontFamily: themeV65.fonts.sans,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: themeV65.colors.gold,
            }}
          />
          <span
            style={{
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.24em",
              color: themeV65.colors.goldLight,
            }}
          >
            SCENE 01 // HIGH-STAKES NEGOTIATION
          </span>
        </div>
        <span
          style={{
            fontSize: 17,
            fontWeight: 600,
            letterSpacing: "0.18em",
            color: themeV65.colors.textSub,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {activeCut.label}
        </span>
      </div>

      {/* Giant Subtle Architectural Watermark "局" */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: watermarkOpacity,
          transform: `scale(${watermarkScale})`,
        }}
      >
        <span
          style={{
            fontFamily: themeV65.fonts.serif,
            fontSize: 480,
            fontWeight: 700,
            color: "transparent",
            WebkitTextStroke: `2px ${themeV65.colors.goldLight}`,
            letterSpacing: "0.02em",
            textShadow: `0 0 80px ${themeV65.colors.goldGlowSoft}`,
          }}
        >
          局
        </span>
      </AbsoluteFill>

      {/* Subtle gold radial surge on J-Cut exit (f31..f39) */}
      {exitProgress > 0.02 && (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 46% 40%, rgba(246,221,160,0.45), transparent 64%)",
            opacity: Math.sin(exitProgress * Math.PI) * 0.65,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
