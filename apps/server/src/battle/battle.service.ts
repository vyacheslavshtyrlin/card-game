import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

import { BattleFactory } from './battle.factory.js';
import type { BattleSession } from './battle-session.js';
import { BattleStatus, PlayPreview, type ScoreResult } from '@game/engine';

@Injectable()
export class BattleService {
  private readonly sessions = new Map<string, BattleSession>();

  constructor(private readonly battleFactory: BattleFactory) {}

  create(): BattleSession {
    const { battle, player, enemy } = this.battleFactory.create();
    const id = randomUUID();
    const session: BattleSession = { id, battle, player, enemy };

    this.sessions.set(id, session);

    return session;
  }

  findById(id: string): BattleSession {
    const session = this.sessions.get(id);
    if (!session) {
      throw new NotFoundException('Battle session not found');
    }
    return session;
  }

  remove(id: string): void {
    if (!this.sessions.delete(id)) {
      throw new NotFoundException('Battle session not found');
    }
  }

  playCards(id: string, cardIds: readonly string[]): ScoreResult {
    const { battle, player } = this.findById(id);

    return battle.playCards(player, cardIds);
  }

  endTurn(id: string): void {
    const { battle, player } = this.findById(id);

    battle.endTurn(player);

    if (battle.status === BattleStatus.InProgress) {
      battle.executeEnemyTurn();
    }
  }

  discardCards(id: string, cardIds: readonly string[]): void {
    const { battle, player } = this.findById(id);

    battle.discardCards(player, cardIds);
  }

  previewCards(id: string, cardIds: readonly string[]): PlayPreview {
    const { battle, player } = this.findById(id);

    return battle.previewCards(player, cardIds);
  }
}
