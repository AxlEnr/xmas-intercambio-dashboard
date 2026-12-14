import { santa } from './santa';
import { ginger } from './ginger';
import { reindeer } from './reindeer';
import { snowman } from './snowman';
import { elf } from './elf';
import { judy } from './judy';
import { nick } from './nick';
import { spider } from './spider';
import { goku } from './goku';
import { vegeta } from './vegeta';
import { sloth } from './sloth';
import { nutcracker } from './nutcracker';
import { grinch } from './grinch';
import { polar } from './polar';
import type { CharacterId, PuppetFactory } from '../types';

export const CHARACTERS: Record<CharacterId, PuppetFactory> = {
  santa,
  ginger,
  reindeer,
  snowman,
  elf,
  judy,
  nick,
  spider,
  goku,
  vegeta,
  sloth,
  nutcracker,
  grinch,
  polar,
};
