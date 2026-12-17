import { PROMPTS_PART_1 } from './promptsPart1';
import { PROMPTS_PART_2 } from './promptsPart2';
import { PROMPTS_PART_3 } from './promptsPart3';
import { PROMPTS_PART_4 } from './promptsPart4';
import { PROMPTS_PART_5 } from './promptsPart5';
import { PROMPTS_PART_6 } from './promptsPart6';
import { PROMPTS_PART_7 } from './promptsPart7';
import { PROMPTS_PART_8 } from './promptsPart8';
import { PROMPTS_PART_9 } from './promptsPart9';
import { ENGINEERING_PACK } from './packs/engineeringPack';
import { GRAPHICS_PACK } from './packs/graphicsPack';
import { PRODUCT_BUSINESS_PACK } from './packs/productBusinessPack';
import { WRITING_CONTENT_PACK } from './packs/writingContentPack';
import { RESEARCH_DATA_PACK } from './packs/researchDataPack';
import { AI_AGENTS_PACK } from './packs/aiAgentsPack';
import { OFFICE_SLIDES_PACK } from './packs/officeSlidesPack';
import { LEARNING_CAREER_PACK } from './packs/learningCareerPack';
import { GAME_DEV_PACK } from './packs/gameDevPack';
import { ART_BLENDER_ASSET_PACK } from './packs/artBlenderAssetPack';
import { GRAPHIC_DESIGN_PACK } from './packs/graphicDesignPack';
import { GAME_ASSET_AI_FREE_PACK } from './packs/gameAssetAiFreePack';
import { GAME_VIBES_STYLES_PACK } from './packs/gameVibesStylesPack';
import { GAME_VFX_ANIM_CHAR_PACK } from './packs/gameVfxAnimCharPack';
import { GAME_CLOUD_DUAL_TRACK_PACK } from './packs/gameCloudDualTrackPack';
import type { PromptItem } from '../types/prompt';

export const SEED_PROMPTS: PromptItem[] = [
  ...PROMPTS_PART_1,
  ...PROMPTS_PART_2,
  ...PROMPTS_PART_3,
  ...PROMPTS_PART_4,
  ...PROMPTS_PART_5,
  ...PROMPTS_PART_6,
  ...PROMPTS_PART_7,
  ...PROMPTS_PART_8,
  ...PROMPTS_PART_9,
  ...ENGINEERING_PACK,
  ...GRAPHICS_PACK,
  ...PRODUCT_BUSINESS_PACK,
  ...WRITING_CONTENT_PACK,
  ...RESEARCH_DATA_PACK,
  ...AI_AGENTS_PACK,
  ...OFFICE_SLIDES_PACK,
  ...LEARNING_CAREER_PACK,
  ...GAME_DEV_PACK,
  ...ART_BLENDER_ASSET_PACK,
  ...GRAPHIC_DESIGN_PACK,
  ...GAME_ASSET_AI_FREE_PACK,
  ...GAME_VIBES_STYLES_PACK,
  ...GAME_VFX_ANIM_CHAR_PACK,
  ...GAME_CLOUD_DUAL_TRACK_PACK,
];
