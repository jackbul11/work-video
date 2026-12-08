import React from "react";
import { staticFile } from "remotion";

export const FontLoader: React.FC = () => {
  const notoUrl = staticFile("fonts/NotoSansSC-VF.ttf");
  const songUrl = staticFile("fonts/STSONG.TTF");

  return (
    <style>{`
      @font-face {
        font-family: 'NotoSansSCCustom';
        src: url('${notoUrl}') format('truetype');
        font-weight: 100 900;
        font-style: normal;
        font-display: block;
      }
      @font-face {
        font-family: 'STSongCustom';
        src: url('${songUrl}') format('truetype');
        font-weight: 400 700;
        font-style: normal;
        font-display: block;
      }
    `}</style>
  );
};
