import type { CombinationContext } from "./CombinationContext.js";
import type { CombinationResult, CombinationType } from "./types.js";

export interface CombinationRule {
  readonly type: CombinationType;

  evaluate(context: CombinationContext): CombinationResult | undefined;
}