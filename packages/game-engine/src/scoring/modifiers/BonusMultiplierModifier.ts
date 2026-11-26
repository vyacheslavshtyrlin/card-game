import type { ScoreModifier } from "../ScoreModifier.js";
import type { ScoreContext } from "../types.js";

export class BonusMultiplierModifier implements ScoreModifier {
  constructor(private readonly bonus: number) {}

  apply(context: ScoreContext): void {
    context.multiplier += this.bonus;
  }
}
