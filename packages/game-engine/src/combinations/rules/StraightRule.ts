import type { CombinationRule } from "../CombinationRule.js";
import type { CombinationContext } from "../CombinationContext.js";
import { CombinationType, type CombinationResult } from "../types.js";

export class StraightRule implements CombinationRule {
  readonly type = CombinationType.Straight;

  evaluate(context: CombinationContext): CombinationResult | undefined {
    const cards = context.sortedCards;

    if (cards.length !== 5) {
      return undefined;
    }

    for (let i = 1; i < cards.length; i++) {
      const current = cards[i].rank;
      const previous = cards[i - 1].rank;

      if (current - previous !== 1) {
        return undefined;
      }
    }

    return { type: this.type, cards };
  }
}
