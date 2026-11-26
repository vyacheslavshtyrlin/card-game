export enum GameErrorCode {
  BattleFinished = 'BATTLE_FINISHED',
  NotYourTurn = 'NOT_YOUR_TURN',
  NoPlaysRemaining = 'NO_PLAYS_REMAINING',
  InvalidCardCount = 'INVALID_CARD_COUNT',
  CardNotFound = 'CARD_NOT_FOUND',
  DuplicateCards = 'DUPLICATE_CARDS',
  CombatantDead = 'COMBATANT_DEAD',
}

export class GameError extends Error {
  constructor(
    public readonly code: GameErrorCode,
    message: string,
  ) {
    super(message);

    this.name = 'GameError';
  }
}