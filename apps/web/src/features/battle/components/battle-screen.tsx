"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

import type { ScoreView } from "@game/protocol";

import { CombatantPanel } from "./combatant-panel";
import { BattleControls } from "./battle-controls";
import { useBattle } from "@/features/battle/hooks/use-battle";
import { usePlayCards } from "@/features/battle/hooks/use-play-cards";
import { useEndTurn } from "@/features/battle/hooks/use-end-turn";
import { Hand } from "./hand";
import { useDiscardCards } from "@/features/battle/hooks/use-discard-card";
import { usePreviewCards } from "@/features/battle/hooks/use-perview-cards";
import { CombinationPreview } from "./combination-preview";

interface BattleScreenProps {
  battleId: string;
}

export function BattleScreen({ battleId }: BattleScreenProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [lastScore, setLastScore] = useState<ScoreView | null>(null);

  const discardCards = useDiscardCards(battleId);
  const battleQuery = useBattle(battleId);
  const playCards = usePlayCards(battleId);
  const endTurn = useEndTurn(battleId);

  const battle = battleQuery.data;

  const isBusy =
    playCards.isPending || discardCards.isPending || endTurn.isPending;

  const activeSelectedIds = useMemo(
    () =>
      selectedIds.filter((id) =>
        battle?.player.hand.some((card) => card.id === id),
      ),
    [selectedIds, battle],
  );

  const previewQuery = usePreviewCards(
    battleId,
    activeSelectedIds,
    Boolean(
      battle &&
      battle.status === "in-progress" &&
      battle.currentParticipantId === battle.player.id &&
      !isBusy &&
      !battleQuery.isError,
    ),
  );

  const preview = previewQuery.preview;

  const isPreviewLoading = previewQuery.isDebouncing || previewQuery.isFetching;

  const handleSelect = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }

      if (prev.length >= 5) {
        return prev;
      }

      return [...prev, id];
    });
  };

  const handlePlay = () => {
    if (isBusy || activeSelectedIds.length === 0) return;

    endTurn.reset();

    playCards.mutate(
      { cardIds: activeSelectedIds },
      {
        onSuccess: ({ score }) => {
          setSelectedIds([]);
          setLastScore(score);
        },
        onError: () => {
          setSelectedIds([]);
        },
      },
    );
  };

  const handleEndTurn = () => {
    if (isBusy) return;

    playCards.reset();

    endTurn.mutate(undefined, {
      onSuccess: () => {
        setSelectedIds([]);
        setLastScore(null);
      },
    });
  };

  const handleDiscard = () => {
    if (
      isBusy ||
      !battle ||
      battle.status === "finished" ||
      battle.currentParticipantId !== battle.player.id ||
      battle.player.remainingDiscards === 0 ||
      activeSelectedIds.length === 0
    ) {
      return;
    }

    playCards.reset();
    endTurn.reset();

    discardCards.mutate(
      { cardIds: activeSelectedIds },
      {
        onSuccess: () => {
          setSelectedIds([]);
          setLastScore(null);
        },
        onError: () => {
          setSelectedIds([]);
        },
      },
    );
  };

  if (battleQuery.isPending) {
    return <div className="p-8">Loading battle...</div>;
  }

  if (!battle) {
    return (
      <div className="flex flex-col gap-4 p-8">
        <p className="text-red-500">
          {battleQuery.error?.message ?? "Battle not found"}
        </p>

        <Link href="/">Back to menu</Link>
      </div>
    );
  }

  const { player, enemy } = battle;

  const isFinished = battle.status === "finished";

  const isPlayerTurn = battle.currentParticipantId === player.id;

  const isDisabled =
    isBusy || isFinished || !isPlayerTurn || battleQuery.isError;

  const error =
    playCards.error ??
    discardCards.error ??
    endTurn.error ??
    battleQuery.error ??
    (activeSelectedIds.length > 0 && !previewQuery.isDebouncing
      ? previewQuery.error
      : null);

  return (
    <main className="flex h-dvh flex-col overflow-hidden bg-zinc-950 p-4 text-white">
      {/* Верхняя панель */}
      <header className="flex shrink-0 items-center justify-between">
        <Link href="/" className="text-zinc-400">
          Back to menu
        </Link>

        <h1 className="text-2xl font-bold">Round {battle.round}</h1>

        <span className="text-sm text-zinc-400">
          {isFinished
            ? "Battle finished"
            : isPlayerTurn
              ? "Your turn"
              : "Enemy turn"}
        </span>
      </header>

      {/* Противник */}
      <section className="flex shrink-0 justify-center py-4">
        <CombatantPanel combatant={enemy} />
      </section>

      {/* Центральная область занимает свободное пространство */}
      <section className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4">
        {isFinished ? (
          <h2 className="text-4xl font-bold text-amber-400">
            {battle.winnerId === player.id
              ? "Victory!"
              : battle.winnerId === null
                ? "Draw"
                : "Defeat"}
          </h2>
        ) : activeSelectedIds.length > 0 ? (
          <CombinationPreview preview={preview} isLoading={isPreviewLoading} />
        ) : lastScore ? (
          <div className="text-center">
            <p className="text-2xl font-bold">
              ({lastScore.baseScore} + {lastScore.cardScore}){" × "}
              {lastScore.multiplier}
            </p>

            <p className="mt-2 text-4xl font-bold text-red-500">
              {lastScore.totalScore} Score
            </p>
          </div>
        ) : (
          <CombinationPreview isLoading={false} />
        )}
      </section>

      {/* Нижняя игровая панель */}
      <section className="flex shrink-0 flex-col gap-4">
        {/* Игрок и ресурсы */}
        <div className="flex flex-wrap items-center justify-center gap-8">
          <CombatantPanel combatant={player} />

          <div className="flex flex-col gap-2 text-sm">
            <span>Plays: {player.remainingPlays}</span>
            <span>Discards: {player.remainingDiscards}</span>
          </div>

          <div className="flex flex-col gap-2 text-sm">
            <span>Deck: {player.deckSize}</span>
            <span>Discard pile: {player.discardPileSize}</span>
          </div>
        </div>

        <Hand
          cards={player.hand}
          selectedIds={activeSelectedIds}
          scoringIds={preview?.scoringCardIds ?? []}
          disabled={isDisabled}
          onSelect={handleSelect}
        />

        <BattleControls
          selectedCount={activeSelectedIds.length}
          remainingPlays={player.remainingPlays}
          remainingDiscards={player.remainingDiscards}
          disabled={isDisabled}
          onPlay={handlePlay}
          onDiscard={handleDiscard}
          onEndTurn={handleEndTurn}
          onClear={() => setSelectedIds([])}
        />

        {error && <p className="text-center text-red-400">{error.message}</p>}
      </section>
    </main>
  );
}
