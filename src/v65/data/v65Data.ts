export interface ColdCutItem {
  file: string;
  fromFrame: number;
  durationInFrames: number;
  zoomFrom: number;
  zoomTo: number;
  panFromX: number;
  panToX: number;
  label: string;
}

export interface ChapterItemV65 {
  id: string;
  num: string;
  label: string;
}

export interface CaptionWord {
  text: string;
  startFrame: number;
  highlight?: boolean;
}

export interface CinemaCaptionLine {
  id: string;
  startFrame: number;
  endFrame: number;
  eyebrow?: string;
  words: CaptionWord[];
  bottomPx: number;
}

export interface SfxCueV65 {
  file: string;
  fromFrame: number;
  volume: number;
  durationInFrames?: number;
  fadeOutFrames?: number;
  note: string;
}

/**
 * Exact frame milestones (@ 30fps, total 450 frames = 15.00s)
 * Locked to frame-exact slice boundaries of public/v65/speaker_master.mp4 (placed at frame 16).
 */
export const BEATS = {
  // S00: Pure dark-gold aerial 3-cut
  COLD_END: 16, // 0.533s -> speaker_master.mp4 starts here (Slice A, 98f)
  // S01: J-Cut visual merge into Bingbing
  JCUT_BLEND_START: 31, // 1.033s
  JCUT_BLEND_END: 39, // 1.300s
  // M01: Clapperboard hit right on "演戏" ("演" onset at f88)
  M01_CLAP_SHOW: 78, // 2.600s clapper enters open
  M01_CLAP_SNAP: 88, // 2.933s clapperboard SLAMS shut on "演"
  // M02: Slice B starts f114 (3.800s, 42f) -> "扮猪吃老虎"
  M02_START: 114,
  M02_SLASH: 132, // 4.400s diagonal gold kintsugi blade slash
  M02_TIGER_HIT: 134, // 4.467s "吃老虎" onset -> 128px gold serif slam
  M02_HOLD_START: 147, // 4.900s complete stillness hold
  // M03-A: Slice C starts f156 (5.200s, 49f) + Slice D starts f205 (6.833s, 57f)
  M03A_START: 156,
  M03A_ROW1: 159, // "表面上呢很好说话"
  M03A_ROW2: 205, // "看着呀像不懂行一样" (also subtle speaker punch-in)
  // Slash + 3D 180-deg flip transition centered at Slice E boundary f262
  M03_SLASH_START: 256,
  M03_FLIP_MID: 262, // 8.733s exact Slice E boundary!
  // M03-B: Slice E f262 (73f) + Slice F f335 (47f)
  M03B_START: 262,
  M03B_BOUNCE_1: 279, // Buyer lowball probe #1 rebounds off gold floor
  M03B_BOUNCE_2: 299, // Buyer lowball probe #2 rebounds
  M03B_BOUNCE_3: 319, // Buyer lowball probe #3 rebounds
  M03B_VAULT_START: 335, // 11.167s exact Slice F boundary ("攥在了自己的手里")
  M03B_LOCK_SNAP: 361, // 12.033s heavy steel vault bolt SLAM + LOCKED stamp
  M03B_HOLD_START: 371, // 12.367s expensive stillness hold (11 frames)
  // M04: Slice G starts f382 (12.733s, 68f) -> "那到底这场戏该怎么演呢？"
  M04_START: 382,
  M04_SHEEN: 386,
  M04_CARDS_START: 414, // 13.800s 3 encrypted STEP cards fan up
  TOTAL: 450,
} as const;

// 4 dark Chongqing night aerial cuts (graded to obsidian + champagne gold in ColdOpenV65)
export const COLD_CUTS: ColdCutItem[] = [
  {
    file: "v65/cut1_wudu.mp4",
    fromFrame: 0,
    durationInFrames: 6,
    zoomFrom: 1.06,
    zoomTo: 1.18,
    panFromX: -12,
    panToX: 10,
    label: "CQ // 01",
  },
  {
    file: "v65/cut2_raffles.mp4",
    fromFrame: 6,
    durationInFrames: 6,
    zoomFrom: 1.17,
    zoomTo: 1.05,
    panFromX: 12,
    panToX: -10,
    label: "CQ // 02",
  },
  {
    file: "v65/cut3_chaotianmen.mp4",
    fromFrame: 12,
    durationInFrames: 5,
    zoomFrom: 1.05,
    zoomTo: 1.19,
    panFromX: -8,
    panToX: 14,
    label: "CQ // 03",
  },
  {
    file: "v65/cut4_jcut.mp4",
    fromFrame: 16,
    durationInFrames: 24, // f16..f40, blends cleanly into speaker f31..f39
    zoomFrom: 1.04,
    zoomTo: 1.38,
    panFromX: 0,
    panToX: -18,
    label: "ACT I",
  },
];

// Verified 4 real chapters of 65.mp4 (5m39s full masterclass)
export const V65_CHAPTERS: ChapterItemV65[] = [
  { id: "logic", num: "01", label: "底层逻辑" },
  { id: "step1", num: "02", label: "配合不松口" },
  { id: "step2", num: "03", label: "合作不交心" },
  { id: "step3", num: "04", label: "死守底价" },
];

/**
 * STRICTLY ZERO-REDUNDANCY frameless cinema captions:
 * - Shown ONLY when no hero MG board repeats the exact text.
 * - M01 line 2 cuts out at f84 as M01ClapperHook takes over with "卖房 = 演戏".
 * - M02 ("扮猪吃老虎"), M03-A ("很好说话 / 像不懂行"), M03-B ("底价锁死") hide bottom subtitles.
 */
export const V65_CAPTIONS: CinemaCaptionLine[] = [
  {
    id: "m01_a",
    startFrame: 18,
    endFrame: 65,
    eyebrow: "HIGH-STAKES NEGOTIATION",
    bottomPx: 390,
    words: [
      { text: "真正", startFrame: 18 },
      { text: "厉害的", startFrame: 26, highlight: true },
      { text: "房东啊", startFrame: 42 },
    ],
  },
  {
    id: "m01_b_lead",
    startFrame: 66,
    endFrame: 86,
    bottomPx: 390,
    words: [
      { text: "卖房", startFrame: 66 },
      { text: "都在", startFrame: 75 },
    ],
  },
  // [f86..f114] Hidden: M01ClapperHook displays "卖房 = 演戏"
  // [f114..f156] Hidden: M02TigerMetaphor displays "扮猪 / 吃老虎"
  // [f156..f262] Hidden: M03-A Side A displays "01 很好说话 / 02 像不懂行"
  // [f262..f382] Hidden: M03-B Side B displays price-floor chart & "底价锁死 · LOCKED"
  {
    id: "m04_hook",
    startFrame: 383,
    endFrame: 449,
    eyebrow: "NEXT // 三步实操拆解",
    bottomPx: 548,
    words: [
      { text: "那到底", startFrame: 383 },
      { text: "这场戏", startFrame: 396 },
      { text: "该怎么演", startFrame: 408, highlight: true },
      { text: "呢？", startFrame: 426 },
    ],
  },
];

/**
 * Exact frame-calibrated Foley & Impact SFX cues (CC0 Freesound + synthesized studio WAVs).
 * Onset/peak measured in Python so every physical transient hits 1–3 frames EARLY (feels locked!).
 */
export const V65_SFX_CUES: SfxCueV65[] = [
  // --- S00 Cold Open 3-Cut ---
  {
    file: "v65/sfx/syn_sub_drop.wav",
    fromFrame: 0,
    volume: 0.48,
    durationInFrames: 26,
    fadeOutFrames: 10,
    note: "Opening deep sub-boom on frame 0",
  },
  {
    file: "v65/sfx/fs_175517_camera-shutter-wav.mp3",
    fromFrame: 4, // peak at +0.04s (~1f) -> hits f5/f6 Cut 2
    volume: 0.34,
    note: "Analog Zenit-E shutter snap on Cut 2",
  },
  {
    file: "v65/sfx/fs_175517_camera-shutter-wav.mp3",
    fromFrame: 10, // hits f11/f12 Cut 3
    volume: 0.38,
    note: "Analog shutter snap on Cut 3",
  },
  {
    file: "sfx/fs_336495_LowHit_01-wav.mp3",
    fromFrame: 15, // hits f16 J-Cut launch
    volume: 0.34,
    note: "Low impact entering J-Cut",
  },

  // --- S01 J-Cut scale-through into Bingbing ---
  {
    file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3",
    fromFrame: 27,
    volume: 0.24,
    durationInFrames: 20,
    fadeOutFrames: 8,
    note: "Stereo whoosh hiding radial zoom into speaker",
  },

  // --- M01 Clapperboard SLAM on "演戏" (f88) ---
  {
    // fs_484323 peak is at 0.14s (4.2 frames) -> start at f82 hits f86 (2f early!)
    file: "v65/sfx/fs_484323_JM_MOVIE_Clapperboard-wav.mp3",
    fromFrame: 82,
    volume: 0.56,
    note: "Real movie clapperboard snap on '演戏'",
  },
  {
    file: "sfx/fs_336495_LowHit_01-wav.mp3",
    fromFrame: 86,
    volume: 0.26,
    note: "Subtle low weight beneath clapperboard snap",
  },

  // --- M02 "扮猪 ⚡ 吃老虎" (f114 / slash f132 / hit f134) ---
  {
    file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3",
    fromFrame: 110,
    volume: 0.26,
    durationInFrames: 18,
    fadeOutFrames: 6,
    note: "Whip into Top-Left PIP + porcelain mask",
  },
  {
    // fs_441666 sword slash onset 0.04s, peak 0.12s (3.6f) -> start f128 peaks f132!
    file: "v65/sfx/fs_441666_sword-slash-wav.mp3",
    fromFrame: 128,
    volume: 0.36,
    durationInFrames: 24,
    fadeOutFrames: 10,
    note: "Kintsugi golden blade slash",
  },
  {
    file: "v65/sfx/syn_gold_shimmer.wav",
    fromFrame: 131,
    volume: 0.22,
    note: "Warm metallic shimmer on '吃老虎' reveal",
  },
  {
    file: "v65/sfx/syn_sub_drop.wav",
    fromFrame: 132,
    volume: 0.54,
    durationInFrames: 28,
    fadeOutFrames: 10,
    note: "Heavy cinematic sub-drop slamming '吃老虎'",
  },

  // --- M03-A Side A "表面示弱" (f156) ---
  {
    file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3",
    fromFrame: 153,
    volume: 0.22,
    durationInFrames: 16,
    fadeOutFrames: 6,
    note: "Smooth morph into Asymmetric Split-Screen",
  },
  {
    file: "v65/sfx/syn_lux_tick.wav",
    fromFrame: 158,
    volume: 0.30,
    note: "Luxury subtle tick for Row 01 '很好说话'",
  },
  {
    file: "v65/sfx/syn_lux_tick.wav",
    fromFrame: 204,
    volume: 0.32,
    note: "Luxury subtle tick for Row 02 '像不懂行'",
  },

  // --- ⚡ 18-deg Gold Blade Slash + 3D 180-deg Card Flip (f262) ---
  {
    // fs_84322 card flip peak at 0.50s (15f) -> start f246 peaks f261!
    file: "v65/sfx/fs_84322_flipCard-wav.mp3",
    fromFrame: 246,
    volume: 0.42,
    note: "Real card flip leading into 3D rotation",
  },
  {
    // fs_420674 deep cut peak at 0.10s (3f) -> start f257 peaks f260!
    file: "v65/sfx/fs_420674_Deep-Cut-Slash-Gash.mp3",
    fromFrame: 257,
    volume: 0.38,
    note: "Crisp blade tear splitting Side A -> Side B",
  },
  {
    file: "sfx/fs_336495_LowHit_01-wav.mp3",
    fromFrame: 260,
    volume: 0.36,
    note: "Weighty bass hit locking Side B dark-gold mood",
  },

  // --- M03-B Buyer lowball probe bounces off gold floor ---
  {
    file: "v65/sfx/syn_floor_bounce.wav",
    fromFrame: 277,
    volume: 0.24,
    note: "Buyer probe #1 rejected by floor line",
  },
  {
    file: "v65/sfx/syn_floor_bounce.wav",
    fromFrame: 297,
    volume: 0.26,
    note: "Buyer probe #2 rejected by floor line",
  },
  {
    file: "v65/sfx/syn_floor_bounce.wav",
    fromFrame: 317,
    volume: 0.28,
    note: "Buyer probe #3 rejected by floor line",
  },

  // --- M03-B Vault Combination Dial Spin + Mechanical SLAM (f361) ---
  {
    // fs_678254 dial clicks start at 0.34s (+10f), heavy steel lock SLAM at 0.88s (+26.4f)
    // Start at f333 -> clicks tick f343..f358, bolt slams at f359 (2f before f361)!
    file: "v65/sfx/fs_678254_Bank-Vault-Combination-Lock-Sound-V6.mp3",
    fromFrame: 333,
    volume: 0.56,
    durationInFrames: 50,
    fadeOutFrames: 10,
    note: "Real bank vault dial ticks + heavy steel bolt slam",
  },
  {
    file: "v65/sfx/syn_sub_drop.wav",
    fromFrame: 359,
    volume: 0.44,
    durationInFrames: 24,
    fadeOutFrames: 10,
    note: "Sub punch beneath '底价锁死 · LOCKED' stamp",
  },
  {
    file: "v65/sfx/syn_gold_shimmer.wav",
    fromFrame: 360,
    volume: 0.16,
    note: "Subtle gold flash accent on lock",
  },

  // --- M04 Cliffhanger + 3 Encrypted Step Cards (f382..f450) ---
  {
    file: "sfx/fs_701104_Whoosh-stereo-light-transition.mp3",
    fromFrame: 379,
    volume: 0.22,
    durationInFrames: 16,
    fadeOutFrames: 6,
    note: "Clean breath release cutting back to fullscreen smile",
  },
  {
    file: "v65/sfx/syn_lux_tick.wav",
    fromFrame: 413,
    volume: 0.26,
    note: "Step 01 encrypted card fan-in",
  },
  {
    file: "v65/sfx/syn_lux_tick.wav",
    fromFrame: 418,
    volume: 0.28,
    note: "Step 02 encrypted card fan-in",
  },
  {
    file: "v65/sfx/syn_lux_tick.wav",
    fromFrame: 423,
    volume: 0.30,
    note: "Step 03 encrypted card fan-in",
  },
  {
    file: "v65/sfx/syn_cliff_riser.wav",
    fromFrame: 416, // 1.1s (33f) swells cleanly right to f449!
    volume: 0.28,
    durationInFrames: 34,
    fadeOutFrames: 4,
    note: "Suspense cliffhanger riser into end frame",
  },
];
