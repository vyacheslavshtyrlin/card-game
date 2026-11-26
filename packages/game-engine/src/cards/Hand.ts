import type { Card } from "./Card.js";
import type { SortingStrategy } from "./sorting/SortingStrategy.js";

import { GameError, GameErrorCode } from "../errors/GameError.js";

export class Hand {
  private readonly cards: Card[] = [];

  constructor(private readonly maxSize: number = 5) {}

  get size() {
    return this.cards.length;
  }

  getCards(): readonly Card[] {
    return [...this.cards];
  }

  add(card: Card): boolean {
    if (this.size < this.maxSize) {
      this.cards.push(card);
      return true;
    }

    return false;
  }

  addMany(cards: Card[]): void {
    for (const card of cards) {
      if (!this.add(card)) {
        break;
      }
    }
  }

  remove(id: string): Card | undefined {
    const index = this.cards.findIndex((c) => c.id === id);

    if (index !== -1) {
      return this.cards.splice(index, 1)[0];
    }

    return undefined;
  }

  find(id: string): Card | undefined {
    return this.cards.find((c) => c.id === id);
  }

  sort(strategy: SortingStrategy, compare: (a: Card, b: Card) => number): void {
    strategy.sort(this.cards, compare);
  }

  get availableSpace(): number {
    return this.maxSize - this.size;
  }

  getCardsByIds(ids: readonly string[]): Card[] {
    if (new Set(ids).size !== ids.length) {
      throw new GameError(GameErrorCode.DuplicateCards, "Duplicate IDs found");
    }

    const foundCards: Card[] = [];

    for (const id of ids) {
      const card = this.find(id);

      if (!card) {
        throw new GameError(
          GameErrorCode.CardNotFound,
          `Card with ID ${id} not found in hand`,
        );
      }

      foundCards.push(card);
    }

    return foundCards;
  }

  removeMany(ids: readonly string[]): Card[] {
    const cardsToRemove = this.getCardsByIds(ids);

    for (const card of cardsToRemove) {
      this.remove(card.id);
    }

    return cardsToRemove;
  }
}
