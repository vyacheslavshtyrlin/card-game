interface BattleControlsProps {
  selectedCount: number;
  remainingPlays: number;
  remainingDiscards: number;
  disabled: boolean;
  onPlay: () => void;
  onDiscard: () => void;
  onEndTurn: () => void;
  onClear: () => void;
}

export function BattleControls({
  selectedCount,
  remainingPlays,
  remainingDiscards,
  disabled,
  onPlay,
  onDiscard,
  onEndTurn,
  onClear,
}: BattleControlsProps) {
  const hasSelection = selectedCount > 0;

  const canPlay = !disabled && hasSelection && remainingPlays > 0;

  const canDiscard = !disabled && hasSelection && remainingDiscards > 0;

  const buttonClass =
    "rounded-lg px-6 py-3 font-medium transition disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <div className="flex flex-wrap justify-center gap-3">
      <button
        disabled={!canPlay}
        onClick={onPlay}
        className={`${buttonClass} bg-blue-600 text-white`}
      >
        Play ({remainingPlays})
      </button>

      <button
        disabled={!canDiscard}
        onClick={onDiscard}
        className={`${buttonClass} bg-red-600 text-white`}
      >
        Discard ({remainingDiscards})
      </button>

      <button
        disabled={disabled || !hasSelection}
        onClick={onClear}
        className={`${buttonClass} bg-zinc-700 text-white`}
      >
        Clear
      </button>

      <button
        disabled={disabled}
        onClick={onEndTurn}
        className={`${buttonClass} bg-amber-600 text-white`}
      >
        End turn
      </button>
    </div>
  );
}
