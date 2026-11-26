import { Rank, Suit, type Card } from "@game/engine";

const SUIT_SYMBOLS: Record<Suit, string> = {
  [Suit.Hearts]: "♥",
  [Suit.Diamonds]: "♦",
  [Suit.Clubs]: "♣",
  [Suit.Spades]: "♠",
};

const RANK_SYMBOLS: Partial<Record<Rank, string>> = {
  [Rank.Jack]: "J",
  [Rank.Queen]: "Q",
  [Rank.King]: "K",
  [Rank.Ace]: "A",
};

export class CardFormatter {
  static format(card: Card): string {
    const rank = RANK_SYMBOLS[card.rank] ?? String(card.rank);
    const suit = SUIT_SYMBOLS[card.suit];

    return `${rank}${suit}`;
  }
}
