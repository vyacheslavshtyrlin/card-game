import { Suit, Rank } from "./types.js";
export class Card {
  constructor(
    public readonly suit: Suit,
    public readonly rank: Rank,
    public readonly id: string = crypto.randomUUID(),
  ) {}
}
