import type { Card } from "../Card.js";

export interface SortingStrategy {
  sort(
    cards: Card[],
    compare: (a: Card, b: Card) => number,
  ): void;
}