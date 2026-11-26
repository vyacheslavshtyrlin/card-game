import { useState, useMemo } from "react";

import type { CardView } from "@game/protocol";


import { PlayingCard } from "./playing-card";
import { CardSortMode, sortCards } from "../lib/sort-card";

interface HandProps {
  cards: readonly CardView[];
  selectedIds: readonly string[];
  scoringIds: readonly string[];
  disabled: boolean;
  onSelect: (id: string) => void;
}

const SORT_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "rank", label: "Rank" },
  { value: "suit", label: "Suit" },
] as const;

export function Hand({
  cards,
  selectedIds,
  scoringIds,
  disabled,
  onSelect,
}: HandProps) {
  const [sortMode, setSortMode] = useState<CardSortMode>("default");

  const sortedCards = useMemo(
    () => sortCards(cards, sortMode),
    [cards, sortMode],
  );

  return (
    <div className="flex w-full flex-col items-center gap-2">
      {/* Панель сортировки */}
      <div className="flex items-center gap-2">
        <span className="mr-2 text-sm text-zinc-400">Sort by:</span>

        {SORT_OPTIONS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={sortMode === value}
            onClick={() => setSortMode(value)}
            className={`
              rounded-md px-4 py-1.5 text-sm transition-colors
              ${
                sortMode === value
                  ? "bg-zinc-600 text-white"
                  : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
              }
            `}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Карты */}
      <div className="flex max-w-full gap-3 overflow-x-auto px-4 pb-2 pt-6">
        {sortedCards.map((card) => (
          <PlayingCard
            key={card.id}
            card={card}
            selected={selectedIds.includes(card.id)}
            scoring={scoringIds.includes(card.id)}
            disabled={disabled}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
}
