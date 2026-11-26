import type { CardView } from "./cards.js";

export type BattleStatusView = "in-progress" | "finished";

export interface CombatantView {
  readonly id: string;
  readonly name: string;
  readonly health: number;
  readonly maxHealth: number;
  readonly block: number;
}

export interface PlayerView extends CombatantView {
  readonly hand: readonly CardView[];
  readonly deckSize: number;
  readonly discardPileSize: number;
  readonly remainingPlays: number;
  readonly remainingDiscards: number;
}

export interface EnemyView extends CombatantView {}

export interface BattleView {
  readonly id: string;
  readonly round: number;
  readonly status: BattleStatusView;
  readonly currentParticipantId: string;
  readonly winnerId: string | null;
  readonly player: PlayerView;
  readonly enemy: EnemyView;
}