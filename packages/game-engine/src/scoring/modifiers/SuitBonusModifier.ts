import type { ScoreModifier } from "../ScoreModifier.js";
import type { ScoreContext } from "../types.js";
import type { Suit } from "../../cards/types.js";

export class SuitBonusModifier implements ScoreModifier {
  constructor(
    private readonly targetSuit: Suit,
    private readonly bonus: number,
  ) {}

  apply(context: ScoreContext): void {
    // 1. Получить карты из context.combination.cards
    context.combination.cards.forEach((card) => {
      if (card.suit === this.targetSuit) {
        context.cardScore += this.bonus;
      }
    });
  }
}
