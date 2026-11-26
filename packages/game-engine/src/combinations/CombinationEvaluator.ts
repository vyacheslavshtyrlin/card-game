import type { Card } from "../cards/Card.js";
import type { SortingStrategy } from "../cards/sorting/SortingStrategy.js";
import type { CombinationRule } from "./CombinationRule.js";
import { CombinationContext } from "./CombinationContext.js";
import { CombinationType, type CombinationResult } from "./types.js";

export class CombinationEvaluator {
  constructor(
    private readonly sortingStrategy: SortingStrategy,
    private readonly rules: readonly CombinationRule[],
  ) {}

  evaluate(cards: readonly Card[]): CombinationResult {
    if (cards.length === 0 || cards.length > 5) {
      throw new Error("Invalid number of cards");
    }

    const context = new CombinationContext(cards, this.sortingStrategy);

    for (const rule of this.rules) {
      const result = rule.evaluate(context);

      if (result) {
        return result;
      }
    }

    return {
      type: CombinationType.HighCard,
      cards: context.sortedCards.slice(-1),
    };
  }
}
