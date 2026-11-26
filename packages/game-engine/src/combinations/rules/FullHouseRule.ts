import type { CombinationRule } from "../CombinationRule.js";
import type { CombinationContext } from "../CombinationContext.js";
import { CombinationType, type CombinationResult } from "../types.js";

export class FullHouseRule implements CombinationRule {
  readonly type = CombinationType.FullHouse;

  evaluate(context: CombinationContext): CombinationResult | undefined {
    const groups = [...context.cardsByRank.values()];

    const threeOfAKind = groups.find((cards) => cards.length === 3);

    const pair = groups.find((cards) => cards.length === 2);

    if (!threeOfAKind || !pair) {
      return undefined;
    }

    return { type: this.type, cards: [...threeOfAKind, ...pair] };
  }
}
