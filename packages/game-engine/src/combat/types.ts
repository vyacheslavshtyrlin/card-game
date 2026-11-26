import type { CombinationResult } from "../combinations/types.js";
import type { ScoreResult } from "../scoring/types.js";

export enum BattleStatus {
  InProgress = "in_progress",
  Finished = "finished",
}

export interface PlayPreview {
  readonly combination: CombinationResult;
  readonly score: ScoreResult;
}
