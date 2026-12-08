export interface CaptionItem {
  id: number;
  startSec: number;
  endSec: number;
  text: string;
  highlight?: string;
}

export interface ChapterItem {
  id: string;
  num: string;
  label: string;
  startSec: number;
}

export interface SfxCue {
  file: string;
  startSec: number;
  volume: number;
}

export const SAMPLE_DURATION_SEC = 33.2;

export const CHAPTERS: ChapterItem[] = [
  { id: "myth", num: "01", label: "破误区", startSec: 17.35 },
  { id: "offline", num: "02", label: "线下谈", startSec: 50.0 },
  { id: "online", num: "03", label: "线上竞", startSec: 98.0 },
  { id: "ali", num: "04", label: "阿里商拍", startSec: 129.0 },
];

export const SAMPLE_CAPTIONS: CaptionItem[] = [
  {
    id: 1,
    startSec: 0.2,
    endSec: 3.1,
    text: "手里有高价值房源的业主",
    highlight: "高价值房源",
  },
  {
    id: 2,
    startSec: 3.1,
    endSec: 5.65,
    text: "到底应该是线下去慢慢谈呢",
    highlight: "线下慢慢谈",
  },
  {
    id: 3,
    startSec: 5.65,
    endSec: 7.8,
    text: "还是放到线上去竞价",
    highlight: "线上去竞价",
  },
  {
    id: 4,
    startSec: 7.8,
    endSec: 11.05,
    text: "很多业主一听线上竞价就非常担心",
    highlight: "非常担心",
  },
  {
    id: 5,
    startSec: 11.05,
    endSec: 12.95,
    text: "我的房子不就全部公开了吗",
    highlight: "全部公开",
  },
  {
    id: 6,
    startSec: 12.95,
    endSec: 14.35,
    text: "那我还有没有隐私啦",
    highlight: "还有没有隐私",
  },
  {
    id: 7,
    startSec: 14.35,
    endSec: 17.35,
    text: "今天冰冰一个视频给大家讲清楚",
    highlight: "讲清楚",
  },
  {
    id: 8,
    startSec: 17.35,
    endSec: 19.35,
    text: "先把这个误区掰开",
    highlight: "误区掰开",
  },
  {
    id: 9,
    startSec: 19.35,
    endSec: 22.8,
    text: "线上竞价 是竞价过程公开",
    highlight: "竞价过程公开",
  },
  {
    id: 10,
    startSec: 22.8,
    endSec: 25.4,
    text: "但不等于你的隐私被暴露了",
    highlight: "隐私被暴露",
  },
  {
    id: 11,
    startSec: 25.45,
    endSec: 28.95,
    text: "平台公示的是房源和产权的信息",
    highlight: "房源和产权",
  },
  {
    id: 12,
    startSec: 28.95,
    endSec: 30.95,
    text: "业主的身份 家庭情况",
    highlight: "业主的身份",
  },
  {
    id: 13,
    startSec: 30.95,
    endSec: 32.95,
    text: "通通都不会往外放",
    highlight: "通通都不会往外放",
  },
];

// SFX triggered ~2-3 frames (0.08s) BEFORE visual lands for crisp perceived sync
export const SAMPLE_SFX_CUES: SfxCue[] = [
  { file: "sfx/fs_336495_LowHit_01-wav.mp3", startSec: 0.2, volume: 0.36 },
  { file: "sfx/fs_220208_Click-Pop-two-part.mp3", startSec: 5.55, volume: 0.3 },
  { file: "sfx/fs_686542_bop-sound-effect-button.mp3", startSec: 10.95, volume: 0.3 },
  { file: "sfx/fs_686542_bop-sound-effect-button.mp3", startSec: 12.85, volume: 0.3 },
  { file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3", startSec: 17.25, volume: 0.24 },
  { file: "sfx/fs_336495_LowHit_01-wav.mp3", startSec: 22.7, volume: 0.42 },
  { file: "sfx/fs_878254_UI-Toast-Notification.mp3", startSec: 25.4, volume: 0.22 },
  { file: "sfx/fs_878254_UI-Toast-Notification.mp3", startSec: 28.85, volume: 0.25 },
  { file: "sfx/fs_220208_Click-Pop-two-part.mp3", startSec: 30.95, volume: 0.32 },
];
