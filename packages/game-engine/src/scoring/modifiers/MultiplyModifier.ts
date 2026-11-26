import type { ScoreModifier } from "../ScoreModifier.js";
import type { ScoreContext } from "../types.js";

export class MultiplyModifier implements ScoreModifier {
  constructor(private readonly factor: number) {}

  apply(context: ScoreContext): void {
    context.multiplier *= this.factor;
  }
}