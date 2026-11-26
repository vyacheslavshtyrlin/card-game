import type { Card } from "../Card.js";
import type { SortingStrategy } from "./SortingStrategy.js";

export class BubbleSort implements SortingStrategy {
  sort(cards: Card[], compare: (a: Card, b: Card) => number): void {
    for (let i = 0; i < cards.length - 1; i++) {
      let swapped = false;

      for (let j = 0; j < cards.length - i - 1; j++) {
        if (compare(cards[j], cards[j + 1]) > 0) {
          [cards[j], cards[j + 1]] = [cards[j + 1], cards[j]];
          swapped = true;
        }
      }
      if (!swapped) {
        break;
      }
    }
  }
}
