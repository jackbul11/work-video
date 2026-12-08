import React from "react";
import { Composition } from "remotion";
import { Sample30s } from "./Sample30s";
import { Sample30sV2 } from "./Sample30sV2";
import { SAMPLE_DURATION_SEC } from "./data/sample30s";
import { TOTAL_V2_SEC } from "./data/sample30sV2";
import { theme } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Sample30s"
        component={Sample30s}
        durationInFrames={Math.round(SAMPLE_DURATION_SEC * theme.fps)}
        fps={theme.fps}
        width={theme.width}
        height={theme.height}
      />
      <Composition
        id="Sample30sV2"
        component={Sample30sV2}
        durationInFrames={Math.round(TOTAL_V2_SEC * theme.fps)}
        fps={theme.fps}
        width={theme.width}
        height={theme.height}
      />
    </>
  );
};
