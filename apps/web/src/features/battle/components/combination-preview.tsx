import type { CombinationTypeView, PreviewCardsResponse } from "@game/protocol";

const COMBINATION_NAMES: Record<CombinationTypeView, string> = {
  "high-card": "High Card",
  pair: "Pair",
  "two-pair": "Two Pair",
  "three-of-a-kind": "Three of a Kind",
  straight: "Straight",
  flush: "Flush",
  "full-house": "Full House",
  "four-of-a-kind": "Four of a Kind",
  "straight-flush": "Straight Flush",
};

interface CombinationPreviewProps {
  preview?: PreviewCardsResponse;
  isLoading: boolean;
}

export function CombinationPreview({
  preview,
  isLoading,
}: CombinationPreviewProps) {
  if (isLoading) {
    return <div className="text-sm text-zinc-400">Calculating...</div>;
  }

  if (!preview) {
    return (
      <div className="text-sm text-zinc-500">
        Select cards to preview combination
      </div>
    );
  }

  const { combination, score } = preview;

  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-3xl font-bold text-amber-400">
        {COMBINATION_NAMES[combination]}
      </h2>

      <div className="flex items-center gap-4">
        <div className="flex min-w-24 flex-col items-center rounded-xl bg-blue-700 p-4">
          <span className="text-3xl font-bold">
            {score.baseScore + score.cardScore}
          </span>

          <span className="text-sm text-blue-200">Score</span>
        </div>

        <span className="text-3xl font-bold">×</span>

        <div className="flex min-w-24 flex-col items-center rounded-xl bg-red-700 p-4">
          <span className="text-3xl font-bold">{score.multiplier}</span>

          <span className="text-sm text-red-200">Mult</span>
        </div>

        <span className="text-3xl font-bold">=</span>

        <div className="flex flex-col items-center">
          <span className="text-4xl font-bold text-amber-400">
            {score.totalScore}
          </span>

          <span className="text-sm text-zinc-400">Total</span>
        </div>
      </div>

      <p className="text-sm text-zinc-400">
        Base: {score.baseScore} · Cards: {score.cardScore}
      </p>
    </div>
  );
}
