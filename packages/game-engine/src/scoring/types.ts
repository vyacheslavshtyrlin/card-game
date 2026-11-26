import type { CombinationResult } from "../combinations/types.js";

export interface CombinationScore {
  readonly baseScore: number;
  readonly multiplier: number;
}

export interface ScoreResult {
  readonly baseScore: number;
  readonly cardScore: number;
  readonly multiplier: number;
  readonly totalScore: number;
}

export interface ScoreContext {
  readonly combination: CombinationResult;

  baseScore: number;
  cardScore: number;
  multiplier: number;
}
