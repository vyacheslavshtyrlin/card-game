import type { ScoreModifier } from "../ScoreModifier.js";
import type { ScoreContext } from "../types.js";
import type { CombinationType } from "../../combinations/types.js";

export class CombinationBonusModifier implements ScoreModifier {
  constructor(
    private readonly targetType: CombinationType,
    private readonly bonus: number,
  ) {}

  apply(context: ScoreContext): void {
    if (context.combination.type === this.targetType) {
      context.baseScore += this.bonus;
    }
  }
}
