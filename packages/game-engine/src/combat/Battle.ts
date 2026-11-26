import type { Combatant } from "./Combatant.js";
import { BattleStatus, type PlayPreview } from "./types.js";
import { Player } from "./Player.js";
import { Enemy } from "./Enemy.js";

import type { CombinationEvaluator } from "../combinations/CombinationEvaluator.js";
import type { ScoreCalculator } from "../scoring/ScoreCalculator.js";
import type { ScoreResult } from "../scoring/types.js";

import { TurnManager } from "../turns/TurnManager.js";
import { EnemyActionType, type EnemyContext } from "../ai/types.js";

import { GameError, GameErrorCode } from "../errors/GameError.js";

export class Battle {
  private battleStatus = BattleStatus.InProgress;
  private battleWinner: Combatant | undefined;

  private readonly turnManager: TurnManager;

  constructor(
    public readonly first: Combatant,
    public readonly second: Combatant,
    private readonly evaluator: CombinationEvaluator,
    private readonly calculator: ScoreCalculator,
  ) {
    if (first === second) {
      throw new Error("Combatants must be different");
    }

    this.turnManager = new TurnManager([first, second]);

    this.checkBattleEnd();

    if (this.status === BattleStatus.InProgress) {
      this.startTurn();
    }
  }

  get status(): BattleStatus {
    return this.battleStatus;
  }

  get winner(): Combatant | undefined {
    return this.battleWinner;
  }

  get round(): number {
    return this.turnManager.round;
  }

  get currentParticipant(): Combatant {
    return this.turnManager.currentParticipant;
  }

  playCards(player: Player, cardIds: readonly string[]): ScoreResult {
    const opponent = this.validatePlayerAction(player);

    if (!player.turnResources.canPlay) {
      throw new GameError(GameErrorCode.NoPlaysRemaining, "No remaining plays");
    }

    const { score } = this.calculatePlay(player, cardIds);

    player.turnResources.consumePlay();

    const removedCards = player.hand.removeMany(cardIds);

    player.discardPile.addMany(removedCards);

    this.attack(player, opponent, score.totalScore);

    if (this.status === BattleStatus.InProgress) {
      player.drawCards(player.hand.availableSpace);
    }

    return score;
  }

  discardCards(player: Player, cardIds: readonly string[]): void {
    this.validatePlayerAction(player);

    if (!player.turnResources.canDiscard) {
      throw new GameError(
        GameErrorCode.NoDiscardsRemaining,
        "No remaining discards",
      );
    }

    this.validateCardCount(cardIds);

    player.hand.getCardsByIds(cardIds);

    player.turnResources.consumeDiscard();

    const removedCards = player.hand.removeMany(cardIds);

    player.discardPile.addMany(removedCards);

    player.drawCards(player.hand.availableSpace);
  }

  // Управление ходами

  endTurn(participant: Combatant): void {
    if (this.status === BattleStatus.Finished) {
      throw new GameError(
        GameErrorCode.BattleFinished,
        "Battle is already finished",
      );
    }

    if (!this.turnManager.isCurrentTurn(participant)) {
      throw new GameError(
        GameErrorCode.NotYourTurn,
        "It is not this participant's turn",
      );
    }

    this.turnManager.nextTurn();
    this.startTurn();
  }

  private startTurn(): void {
    const participant = this.turnManager.currentParticipant;

    participant.block.reset();

    if (participant instanceof Player) {
      // Восстанавливаем ресурсы хода
      participant.turnResources.reset();

      participant.drawCards(participant.hand.availableSpace);
    }
  }

  private attack(attacker: Combatant, target: Combatant, damage: number): void {
    // Внутренние проверки движка.
    // Нарушение этих условий означает ошибку реализации,
    // поскольку публичные методы уже проверили состояние.

    if (this.status === BattleStatus.Finished) {
      throw new Error("Cannot attack in a finished battle");
    }

    if (this.getOpponent(attacker) !== target) {
      throw new Error("Invalid attack target");
    }

    if (!attacker.health.isAlive || !target.health.isAlive) {
      throw new Error("Both combatants must be alive");
    }

    if (!this.turnManager.isCurrentTurn(attacker)) {
      throw new Error("It is not the attacker's turn");
    }

    target.takeDamage(damage);

    this.checkBattleEnd();
  }

  private getOpponent(participant: Combatant): Combatant {
    if (participant === this.first) {
      return this.second;
    }

    if (participant === this.second) {
      return this.first;
    }

    throw new Error("Participant is not part of this battle");
  }

  private checkBattleEnd(): void {
    const firstAlive = this.first.health.isAlive;
    const secondAlive = this.second.health.isAlive;

    if (firstAlive && secondAlive) {
      return;
    }

    this.battleStatus = BattleStatus.Finished;

    if (firstAlive) {
      this.battleWinner = this.first;
    } else if (secondAlive) {
      this.battleWinner = this.second;
    } else {
      this.battleWinner = undefined;
    }
  }

  executeEnemyTurn(): void {
    if (this.status === BattleStatus.Finished) {
      throw new GameError(
        GameErrorCode.BattleFinished,
        "Cannot execute turn in a finished battle",
      );
    }

    const participant = this.currentParticipant;

    if (!(participant instanceof Enemy)) {
      throw new GameError(
        GameErrorCode.NotYourTurn,
        "Current participant is not an Enemy",
      );
    }

    const opponent = this.getOpponent(participant);

    if (!participant.health.isAlive || !opponent.health.isAlive) {
      throw new GameError(
        GameErrorCode.CombatantDead,
        "Both combatants must be alive",
      );
    }

    const context = this.createEnemyContext(participant);

    const action = participant.decide(context);

    switch (action.type) {
      case EnemyActionType.Attack:
        this.attack(participant, opponent, action.damage);
        break;

      case EnemyActionType.Defend:
        participant.block.add(action.block);
        break;

      default:
        // Ошибка реализации стратегии противника
        throw new Error("Unknown action type");
    }

    if (this.status === BattleStatus.InProgress) {
      this.endTurn(participant);
    }
  }

  previewCards(player: Player, cardIds: readonly string[]): PlayPreview {
    this.validatePlayerAction(player);

    return this.calculatePlay(player, cardIds);
  }

  private validatePlayerAction(player: Player): Combatant {
    if (this.status === BattleStatus.Finished) {
      throw new GameError(GameErrorCode.BattleFinished, "Battle is finished");
    }

    const opponent = this.getOpponent(player);

    if (!player.health.isAlive || !opponent.health.isAlive) {
      throw new GameError(
        GameErrorCode.CombatantDead,
        "Both combatants must be alive",
      );
    }

    if (!this.turnManager.isCurrentTurn(player)) {
      throw new GameError(GameErrorCode.NotYourTurn, "It is not your turn");
    }

    return opponent;
  }

  private validateCardCount(cardIds: readonly string[]): void {
    if (cardIds.length === 0 || cardIds.length > 5) {
      throw new GameError(
        GameErrorCode.InvalidCardCount,
        "Invalid number of cards",
      );
    }
  }

  private calculatePlay(
    player: Player,
    cardIds: readonly string[],
  ): PlayPreview {
    this.validateCardCount(cardIds);

    const cards = player.hand.getCardsByIds(cardIds);

    const combination = this.evaluator.evaluate(cards);

    const score = this.calculator.calculate(
      combination,
      player.modifiers.getModifiers(),
    );

    if (!Number.isFinite(score.totalScore) || score.totalScore < 0) {
      throw new Error("Invalid damage");
    }

    return {
      combination,
      score,
    };
  }

  private createEnemyContext(enemy: Enemy): EnemyContext {
    const opponent = this.getOpponent(enemy);

    return {
      round: this.round,
      health: enemy.health.current,
      maxHealth: enemy.health.max,
      block: enemy.block.current,
      attackDamage: enemy.attackDamage,
      defenseAmount: enemy.defenseAmount,
      opponentHealth: opponent.health.current,
      opponentMaxHealth: opponent.health.max,
      opponentBlock: opponent.block.current,
    };
  }
}
