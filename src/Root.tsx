import React from "react";
import { Composition } from "remotion";
import { Sample30s } from "./Sample30s";
import { Sample30sV2 } from "./Sample30sV2";
import { Sample15sV65 } from "./v65/Sample15sV65";
import { FullPart0 } from "./v65/full/FullPart0";
import { FullPart1A } from "./v65/full/FullPart1A";
import { FullPart1B } from "./v65/full/FullPart1B";
import { FullPart2 } from "./v65/full/FullPart2";
import { FullPart3 } from "./v65/full/FullPart3";
import { FullPart4 } from "./v65/full/FullPart4";
import { FULL_BEATS } from "./v65/full/fullTiming";
import { My65Part0 } from "./my65/parts/My65Part0";
import { My65Part1A } from "./my65/parts/My65Part1A";
import { My65Part1B } from "./my65/parts/My65Part1B";
import { My65Part2 } from "./my65/parts/My65Part2";
import { My65Part3 } from "./my65/parts/My65Part3";
import { My65Part4 } from "./my65/parts/My65Part4";
import { MY65_BEATS } from "./my65/data/my65Timing";
import { themeMy65 } from "./my65/themeMy65";
import { SAMPLE_DURATION_SEC } from "./data/sample30s";
import { TOTAL_V2_SEC } from "./data/sample30sV2";
import { theme } from "./theme";
import { themeV65 } from "./v65/themeV65";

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
      <Composition
        id="Sample15sV65"
        component={Sample15sV65}
        durationInFrames={themeV65.durationInFrames}
        fps={themeV65.fps}
        width={themeV65.width}
        height={themeV65.height}
      />
      <Composition
        id="FullPart0"
        component={FullPart0}
        durationInFrames={FULL_BEATS.part0.duration}
        fps={themeV65.fps}
        width={themeV65.width}
        height={themeV65.height}
      />
      <Composition
        id="FullPart1A"
        component={FullPart1A}
        durationInFrames={FULL_BEATS.part1a.duration}
        fps={themeV65.fps}
        width={themeV65.width}
        height={themeV65.height}
      />
      <Composition
        id="FullPart1B"
        component={FullPart1B}
        durationInFrames={FULL_BEATS.part1b.duration}
        fps={themeV65.fps}
        width={themeV65.width}
        height={themeV65.height}
      />
      <Composition
        id="FullPart2"
        component={FullPart2}
        durationInFrames={FULL_BEATS.part2.duration}
        fps={themeV65.fps}
        width={themeV65.width}
        height={themeV65.height}
      />
      <Composition
        id="FullPart3"
        component={FullPart3}
        durationInFrames={FULL_BEATS.part3.duration}
        fps={themeV65.fps}
        width={themeV65.width}
        height={themeV65.height}
      />
      <Composition
        id="FullPart4"
        component={FullPart4}
        durationInFrames={FULL_BEATS.part4.duration}
        fps={themeV65.fps}
        width={themeV65.width}
        height={themeV65.height}
      />
      <Composition
        id="My65Part0"
        component={My65Part0}
        durationInFrames={MY65_BEATS.part0.duration}
        fps={themeMy65.fps}
        width={themeMy65.width}
        height={themeMy65.height}
      />
      <Composition
        id="My65Part1A"
        component={My65Part1A}
        durationInFrames={MY65_BEATS.part1a.duration}
        fps={themeMy65.fps}
        width={themeMy65.width}
        height={themeMy65.height}
      />
      <Composition
        id="My65Part1B"
        component={My65Part1B}
        durationInFrames={MY65_BEATS.part1b.duration}
        fps={themeMy65.fps}
        width={themeMy65.width}
        height={themeMy65.height}
      />
      <Composition
        id="My65Part2"
        component={My65Part2}
        durationInFrames={MY65_BEATS.part2.duration}
        fps={themeMy65.fps}
        width={themeMy65.width}
        height={themeMy65.height}
      />
      <Composition
        id="My65Part3"
        component={My65Part3}
        durationInFrames={MY65_BEATS.part3.duration}
        fps={themeMy65.fps}
        width={themeMy65.width}
        height={themeMy65.height}
      />
      <Composition
        id="My65Part4"
        component={My65Part4}
        durationInFrames={MY65_BEATS.part4.duration}
        fps={themeMy65.fps}
        width={themeMy65.width}
        height={themeMy65.height}
      />
    </>
  );
};
