import type { CombinationRule } from "../CombinationRule.js";
import type { CombinationContext } from "../CombinationContext.js";
import { CombinationType, type CombinationResult } from "../types.js";

export class TwoPairRule implements CombinationRule {
  readonly type = CombinationType.TwoPair;

  evaluate(context: CombinationContext): CombinationResult | undefined {
    const groups = [...context.cardsByRank.values()];

    const pairs = groups.filter((g) => g.length === 2);

    if (pairs.length < 2) {
      return undefined;
    }

    const cards = pairs.flat();

    return { type: this.type, cards };
  }
}
