import type { CombinationRule } from "../CombinationRule.js";
import type { CombinationContext } from "../CombinationContext.js";
import { CombinationType, type CombinationResult } from "../types.js";

export class ThreeOfAKindRule implements CombinationRule {
  readonly type = CombinationType.ThreeOfAKind;
  evaluate(context: CombinationContext): CombinationResult | undefined {
    for (const cards of context.cardsByRank.values()) {
      if (cards.length === 3) {
        return { type: this.type, cards };
      }
    }

    return undefined;
  }
}
