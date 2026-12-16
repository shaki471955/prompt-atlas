import { PROMPTS_PART_1 } from './promptsPart1';
import { PROMPTS_PART_2 } from './promptsPart2';
import { PROMPTS_PART_3 } from './promptsPart3';
import { PROMPTS_PART_4 } from './promptsPart4';
import { PROMPTS_PART_5 } from './promptsPart5';
import { PROMPTS_PART_6 } from './promptsPart6';
import { PROMPTS_PART_7 } from './promptsPart7';
import { PROMPTS_PART_8 } from './promptsPart8';
import { PROMPTS_PART_9 } from './promptsPart9';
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
];
