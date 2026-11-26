import type { CombinationRule } from "../CombinationRule.js";
import type { CombinationContext } from "../CombinationContext.js";
import { CombinationType, type CombinationResult } from "../types.js";
import { FlushRule } from "./FlushRule.js";
import { StraightRule } from "./StraightRule.js";

export class StraightFlushRule implements CombinationRule {
  readonly type = CombinationType.StraightFlush;

  private readonly straightRule = new StraightRule();
  private readonly flushRule = new FlushRule();

  evaluate(context: CombinationContext): CombinationResult | undefined {
    const straightResult = this.straightRule.evaluate(context);

    if (!straightResult) {
      return undefined;
    }

    const flushResult = this.flushRule.evaluate(context);

    if (!flushResult) {
      return undefined;
    }

    return { type: this.type, cards: context.cards };
  }
}
