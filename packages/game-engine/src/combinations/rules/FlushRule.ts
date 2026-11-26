import type { CombinationRule } from "../CombinationRule.js";
import type { CombinationContext } from "../CombinationContext.js";
import { CombinationType, type CombinationResult } from "../types.js";

export class FlushRule implements CombinationRule {
  readonly type = CombinationType.Flush;

  evaluate(context: CombinationContext): CombinationResult | undefined {
    const counts = [...context.suitCounts.values()];

    if (!counts.includes(5)) {
      return undefined;
    }

    return { type: this.type, cards: context.cards };
  }
}
