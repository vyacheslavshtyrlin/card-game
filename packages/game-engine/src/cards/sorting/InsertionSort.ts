import type { Card } from "../Card.js";
import type { SortingStrategy } from "./SortingStrategy.js";

export class InsertionSort implements SortingStrategy {
  sort(cards: Card[], compare: (a: Card, b: Card) => number): void {
    for (let i = 1; i < cards.length; i++) {
      const key = cards[i];
      let j = i - 1;

      while (j >= 0 && compare(cards[j], key) > 0) {
        cards[j + 1] = cards[j];
        j--;
      }
      cards[j + 1] = key;
    }
  }
}
