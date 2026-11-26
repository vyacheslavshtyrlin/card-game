import { z } from "zod";
import type { BattleView } from "./battle.js";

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

export const discardCardsSchema = playCardsSchema;

export type DiscardCardsRequest = z.infer<typeof discardCardsSchema>;

export const previewCardsSchema = playCardsSchema;

export type PreviewCardsRequest = z.infer<typeof previewCardsSchema>;

export type CombinationTypeView =
  | "high-card"
  | "pair"
  | "two-pair"
  | "three-of-a-kind"
  | "straight"
  | "flush"
  | "full-house"
  | "four-of-a-kind"
  | "straight-flush";

export interface PreviewCardsResponse {
  readonly combination: CombinationTypeView;
  readonly scoringCardIds: readonly string[];
  readonly score: ScoreView;
}
