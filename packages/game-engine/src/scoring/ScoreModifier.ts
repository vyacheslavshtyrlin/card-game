import type { ScoreContext } from "./types.js";

export interface ScoreModifier {
  apply(context: ScoreContext): void;
}