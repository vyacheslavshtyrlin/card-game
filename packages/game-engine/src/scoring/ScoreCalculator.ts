import type { CombinationResult } from "../combinations/types.js";
import type { ScoreContext, ScoreResult } from "./types.js";
import type { ScoreModifier } from "./ScoreModifier.js";
import { COMBINATION_SCORES } from "./CombinationScores.js";

export class ScoreCalculator {
  calculate(
    combination: CombinationResult,
    modifiers: readonly ScoreModifier[] = [],
  ): ScoreResult {
    const config = COMBINATION_SCORES[combination.type];

    const cardScore = combination.cards.reduce(
      (sum, card) => sum + card.rank,
      0,
    );

    const context: ScoreContext = {
      combination,
      baseScore: config.baseScore,
      cardScore,
      multiplier: config.multiplier,
    };

    for (const modifier of modifiers) {
      modifier.apply(context);
    }

    const totalScore =
      (context.baseScore + context.cardScore) * context.multiplier;

    return {
      baseScore: context.baseScore,
      cardScore: context.cardScore,
      multiplier: context.multiplier,
      totalScore,
    };
  }
}
