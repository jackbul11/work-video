import { CaptionItem, ChapterItem, SfxCue } from "./sample30s";

export const MONTAGE_SEC = 5.0;
export const VO_DURATION_SEC = 33.2;
export const TOTAL_V2_SEC = MONTAGE_SEC + VO_DURATION_SEC; // 38.2s

export interface MontageClip {
  file: string;
  startSec: number;
  endSec: number;
  zoomFrom: number;
  zoomTo: number;
}

// 6 high-energy aerial cuts locked to the EXACT detected drum transients of montage_epic_5s.mp3:
// 0.00s -> 1.15s -> 2.10s -> 3.05s -> 3.65s -> 4.25s -> 5.00s
export const MONTAGE_CLIPS: MontageClip[] = [
  {
    file: "broll/m1_skyline.mp4",
    startSec: 0.0,
    endSec: 1.15,
    zoomFrom: 1.03,
    zoomTo: 1.14,
  },
  {
    file: "broll/m2_manor.mp4",
    startSec: 1.15,
    endSec: 2.1,
    zoomFrom: 1.13,
    zoomTo: 1.03,
  },
  {
    file: "broll/m3_facade.mp4",
    startSec: 2.1,
    endSec: 3.05,
    zoomFrom: 1.03,
    zoomTo: 1.14,
  },
  {
    file: "broll/m4_lakevilla.mp4",
    startSec: 3.05,
    endSec: 3.65,
    zoomFrom: 1.12,
    zoomTo: 1.04,
  },
  {
    file: "broll/m5_golfvilla.mp4",
    startSec: 3.65,
    endSec: 4.25,
    zoomFrom: 1.04,
    zoomTo: 1.14,
  },
  {
    file: "broll/bg_bridge.mp4",
    startSec: 4.25,
    endSec: 5.0,
    zoomFrom: 1.05,
    zoomTo: 1.18,
  },
];

// VO-relative chapter activation times
export const V2_CHAPTERS: ChapterItem[] = [
  { id: "myth", num: "01", label: "破误区", startSec: 17.35 },
  { id: "offline", num: "02", label: "线下谈", startSec: 50.0 },
  { id: "online", num: "03", label: "线上竞", startSec: 98.0 },
  { id: "ali", num: "04", label: "阿里商拍", startSec: 129.0 },
];

// STRICTLY DEDUPLICATED VO-relative captions:
// Whenever an on-screen MG card already displays the clause text (M02 PK, M03 doubts, M05 formula, M06 privacy table),
// the bottom subtitle is REMOVED so there is zero text redundancy!
export const V2_CAPTIONS: CaptionItem[] = [
  { id: 1, startSec: 0.2, endSec: 3.1, text: "手里有高价值房源的业主", highlight: "高价值房源" },
  { id: 2, startSec: 3.1, endSec: 5.6, text: "到底应该是线下去慢慢谈呢", highlight: "线下慢慢谈" },
  // [5.60 - 7.80] REMOVED: M02 PK stage displays "线下慢慢谈 VS 线上去竞价"
  { id: 4, startSec: 7.8, endSec: 10.8, text: "很多业主一听线上竞价就非常担心", highlight: "非常担心" },
  // [10.80 - 14.35] REMOVED: M03 Doubt Cards display "房子全部公开？" / "还有没有隐私？"
  { id: 7, startSec: 14.35, endSec: 17.35, text: "今天冰冰一个视频给大家讲清楚", highlight: "讲清楚" },
  { id: 8, startSec: 17.35, endSec: 19.3, text: "先把这个误区掰开", highlight: "误区掰开" },
  // [19.30 - 25.40] REMOVED: M05 Myth Formula displays "竞价过程公开 ≠ 你的隐私被暴露"
  // [25.45 - 33.20] REMOVED: M06 Two-Column Card displays "平台公示 / 严格保密 / 通通不对外公开"
];

// Global timeline SFX cues (Montage 0..5s + VO 5..38.2s)
export const V2_SFX_CUES: SfxCue[] = [
  // Epic Montage Beat Hits & Cinematic Drop
  { file: "sfx/fs_268084_Bass-Boom.mp3", startSec: 0.0, volume: 0.45 },
  { file: "sfx/fs_336495_LowHit_01-wav.mp3", startSec: 1.12, volume: 0.45 },
  { file: "sfx/fs_336495_LowHit_01-wav.mp3", startSec: 2.07, volume: 0.4 },
  { file: "sfx/fs_336495_LowHit_01-wav.mp3", startSec: 3.02, volume: 0.48 },
  { file: "sfx/fs_220208_Click-Pop-two-part.mp3", startSec: 3.62, volume: 0.36 },
  { file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3", startSec: 4.35, volume: 0.38 },
  // Massive 4.90s Boom/Drop cleanly transitioning into M01 at 5.0s
  { file: "sfx/fs_268084_Bass-Boom.mp3", startSec: 4.88, volume: 0.52 },
  // M02 split-screen morph
  { file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3", startSec: 10.45, volume: 0.24 },
  { file: "sfx/fs_220208_Click-Pop-two-part.mp3", startSec: 10.65, volume: 0.3 },
  // M03 doubt cards
  { file: "sfx/fs_686542_bop-sound-effect-button.mp3", startSec: 15.95, volume: 0.3 },
  { file: "sfx/fs_686542_bop-sound-effect-button.mp3", startSec: 17.85, volume: 0.3 },
  // M05 PIP morph + chapter 01 + myth stamp
  { file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3", startSec: 22.25, volume: 0.26 },
  { file: "sfx/fs_336495_LowHit_01-wav.mp3", startSec: 27.7, volume: 0.44 },
  // M06 split-screen privacy columns + gold stamp
  { file: "sfx/fs_878254_UI-Toast-Notification.mp3", startSec: 30.4, volume: 0.24 },
  { file: "sfx/fs_878254_UI-Toast-Notification.mp3", startSec: 33.85, volume: 0.26 },
  { file: "sfx/fs_220208_Click-Pop-two-part.mp3", startSec: 35.95, volume: 0.34 },
];
