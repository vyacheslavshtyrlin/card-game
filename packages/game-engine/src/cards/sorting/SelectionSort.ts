import type { Card } from "../Card.js";
import type { SortingStrategy } from "./SortingStrategy.js";

export class SelectionSort implements SortingStrategy {
  sort(cards: Card[], compare: (a: Card, b: Card) => number): void {
    for (let i = 0; i < cards.length - 1; i++) {
      let minIndex = i;

      for (let j = i + 1; j < cards.length; j++) {
        if (compare(cards[j], cards[minIndex]) < 0) {
          minIndex = j;
        }
      }

      if (minIndex !== i) {
        [cards[i], cards[minIndex]] = [cards[minIndex], cards[i]];
      }
    }
  }
}
