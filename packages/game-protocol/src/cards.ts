export type CardSuit = "hearts" | "diamonds" | "clubs" | "spades";

export type CardRank =
  | 2 | 3 | 4 | 5 | 6 | 7 | 8
  | 9 | 10 | 11 | 12 | 13 | 14;

export interface CardView {
  readonly id: string;
  readonly suit: CardSuit;
  readonly rank: CardRank;
}