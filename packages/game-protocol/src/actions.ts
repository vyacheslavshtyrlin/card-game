import { z } from 'zod';
import type { BattleView } from './battle.js';

export const playCardsSchema = z.object({
  cardIds: z.array(z.uuid()).min(1).max(5),
});

export type PlayCardsRequest = z.infer<typeof playCardsSchema>;

export interface ScoreView {
  readonly baseScore: number;
  readonly cardScore: number;
  readonly multiplier: number;
  readonly totalScore: number;
}

export interface PlayCardsResponse {
  readonly battle: BattleView;
  readonly score: ScoreView;
}