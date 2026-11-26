import type { Card } from "./Card.js";

export class DiscardPile {
  private readonly cards: Card[] = [];

  get size(): number {
    return this.cards.length;
  }

  add(card: Card): void {
    this.cards.push(card);
  }

  addMany(cards: readonly Card[]): void {
    this.cards.push(...cards);
  }

  takeAll(): Card[] {
    return this.cards.splice(0);
  }

  getCards(): readonly Card[] {
    return [...this.cards];
  }
}
