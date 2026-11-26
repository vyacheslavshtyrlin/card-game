import type { Battle, Player, Enemy } from "@game/engine";

export interface BattleSession {
  readonly id: string;
  readonly battle: Battle;
  readonly player: Player;
  readonly enemy: Enemy;
}