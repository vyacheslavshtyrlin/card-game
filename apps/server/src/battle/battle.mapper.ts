import type {
  BattleView,
  CardView,
  CombatantView,
  PlayerView,
  EnemyView,
} from '@game/protocol';

import { type Card, type Combatant, type Player, type Enemy, BattleStatus } from '@game/engine';

import type { BattleSession } from './battle-session.js';

export class BattleMapper {
  static toCardView(card: Card): CardView {
    return {
      id: card.id,
      suit: card.suit,
      rank: card.rank,
    };
  }

  static toCombatantView(combatant: Combatant): CombatantView {
    return {
      id: combatant.id,
      name: combatant.name,
      health: combatant.health.current,
      maxHealth: combatant.health.max,
      block: combatant.block.current,
    };
  }

  static toPlayerView(player: Player): PlayerView {
    return {
      ...this.toCombatantView(player),
      hand: player.hand.getCards().map((card) => this.toCardView(card)),
      deckSize: player.deck.size,
      discardPileSize: player.discardPile.size,
      remainingPlays: player.turnResources.plays,
      remainingDiscards: player.turnResources.discards,
    };
  }

  static toEnemyView(enemy: Enemy): EnemyView {
    return this.toCombatantView(enemy);
  }

  static toBattleView(battleSession: BattleSession): BattleView {
    const { id, battle, player, enemy } = battleSession;

    return {
      id,
      round: battle.round,

      status:
        battle.status === BattleStatus.InProgress ? 'in-progress' : 'finished',

      currentParticipantId: battle.currentParticipant.id,
      winnerId: battle.winner?.id ?? null,
      player: this.toPlayerView(player),
      enemy: this.toEnemyView(enemy),
    };
  }
}
