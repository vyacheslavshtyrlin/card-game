import type { CardView, CardSuit } from "@game/protocol";

const SUIT_SYMBOLS: Record<CardSuit, string> = {
  hearts: "♥",
  diamonds: "♦",
  clubs: "♣",
  spades: "♠",
};

const RANK_SYMBOLS: Record<number, string> = {
  11: "J",
  12: "Q",
  13: "K",
  14: "A",
};

interface PlayingCardProps {
  card: CardView;
  selected?: boolean;
  disabled?: boolean;
  onSelect: (id: string) => void;
  scoring?: boolean;
}

export function PlayingCard({
  card,
  selected = false,
  disabled = false,
  scoring = false,
  onSelect,
}: PlayingCardProps) {
  const suit = SUIT_SYMBOLS[card.suit];
  const rank = RANK_SYMBOLS[card.rank] ?? card.rank;

  const isRed = card.suit === "hearts" || card.suit === "diamonds";

  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={selected}
      aria-label={`${rank}${suit}`}
      onClick={() => onSelect(card.id)}
      className={`
        relative flex aspect-[2/3] w-16 sm:w-20 md:w-24 lg:w-28 shrink-0 flex-col
        rounded-lg border-2 bg-white p-3 shadow-lg
        transition-all duration-150
        disabled:cursor-not-allowed disabled:opacity-50
        ${isRed ? "text-red-600" : "text-zinc-900"}
        ${
          selected
            ? "-translate-y-4 border-yellow-400"
            : "border-zinc-300 enabled:hover:-translate-y-2"
        }
        ${
          scoring
            ? "-translate-y-4 border-green-500 ring-2 ring-green-500/30"
            : selected
              ? "-translate-y-4 border-yellow-400"
              : "border-zinc-300 enabled:hover:-translate-y-2"
        }
      `}
    >
      <div className="flex flex-col items-start leading-none">
        <span className="text-xl font-bold">{rank}</span>
        <span>{suit}</span>
      </div>

      <span className="flex flex-1 items-center justify-center text-5xl">
        {suit}
      </span>

      <div className="rotate-180 self-end leading-none">
        <span className="block text-xl font-bold">{rank}</span>
        <span>{suit}</span>
      </div>
    </button>
  );
}
