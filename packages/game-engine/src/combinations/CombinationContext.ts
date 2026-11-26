import type { Card } from "../cards/Card.js";
import type { Rank, Suit } from "../cards/types.js";
import type { SortingStrategy } from "../cards/sorting/SortingStrategy.js";

export class CombinationContext {
  public readonly cards: readonly Card[];
  public readonly rankCounts: ReadonlyMap<Rank, number>;
  public readonly suitCounts: ReadonlyMap<Suit, number>;
  public readonly sortedCards: readonly Card[];
  public readonly cardsByRank: ReadonlyMap<Rank, Card[]>;

  constructor(cards: readonly Card[], sortingStrategy: SortingStrategy) {
    this.cards = [...cards];

    const rankCounts = new Map<Rank, number>();
    const suitCounts = new Map<Suit, number>();
    const cardsByRank = new Map<Rank, Card[]>();

    for (const card of this.cards) {
      const rankCount = rankCounts.get(card.rank) ?? 0;
      rankCounts.set(card.rank, rankCount + 1);

      const suitCount = suitCounts.get(card.suit) ?? 0;
      suitCounts.set(card.suit, suitCount + 1);

      const cards = cardsByRank.get(card.rank) ?? [];
      cards.push(card);
      cardsByRank.set(card.rank, cards);
    }

    this.rankCounts = rankCounts;
    this.suitCounts = suitCounts;
    this.cardsByRank = cardsByRank;

    const sortedCards = [...this.cards];
    sortingStrategy.sort(sortedCards, (a, b) => a.rank - b.rank);
    this.sortedCards = sortedCards;
  }
}
