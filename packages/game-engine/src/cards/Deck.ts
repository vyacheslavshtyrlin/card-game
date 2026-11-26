import { Card } from "./Card.js";

export class Deck {
  constructor(private readonly cards: Card[]) {
    this.cards = [...cards];
  }

  get size() {
    return this.cards.length;
  }

  draw(): Card | undefined {
    return this.cards.pop();
  }

  shuffle(): void {
    for (let i = this.cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
    }
  }

  addMany(cards: readonly Card[]): void {
    this.cards.push(...cards);
  }

  

  drawMany(count: number): Card[] {
    const amount = Math.min(count, this.size);

    return Array.from({ length: amount }, () => this.draw()).filter(
      (card): card is Card => card !== undefined,
    );
  }
}
