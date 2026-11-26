import type { CombinationRule } from "../CombinationRule.js";
import type { CombinationContext } from "../CombinationContext.js";
import { CombinationType, type CombinationResult } from "../types.js";

export class FourOfAKindRule implements CombinationRule {
  readonly type = CombinationType.FourOfAKind;

  evaluate(context: CombinationContext): CombinationResult | undefined {
    for (const cards of context.cardsByRank.values()) {
      if (cards.length === 4) {
        return { type: this.type, cards };
      }
    }

    return undefined;
  }
}
