import type { CardView, CardSuit } from "@game/protocol";

export type CardSortMode = "default" | "rank" | "suit";

const SUIT_ORDER: Record<CardSuit, number> = {
  spades: 0,
  hearts: 1,
  clubs: 2,
  diamonds: 3,
};

export function sortCards(
  cards: readonly CardView[],
  mode: CardSortMode,
): CardView[] {
  // Не мутируем данные из кеша TanStack Query
  const result = [...cards];

  switch (mode) {
    case "rank":
      return result.sort((a, b) => b.rank - a.rank);

    case "suit":
      return result.sort(
        (a, b) => SUIT_ORDER[a.suit] - SUIT_ORDER[b.suit] || b.rank - a.rank,
      );

    default:
      return result;
  }
}
