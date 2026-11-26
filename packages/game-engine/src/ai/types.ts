export enum EnemyActionType {
  Attack = "attack",
  Defend = "defend",
}

export interface AttackAction {
  readonly type: EnemyActionType.Attack;
  readonly damage: number;
}

export interface DefendAction {
  readonly type: EnemyActionType.Defend;
  readonly block: number;
}

export type EnemyAction = AttackAction | DefendAction;

export interface EnemyContext {
  readonly round: number;

  // Собственное состояние
  readonly health: number;
  readonly maxHealth: number;
  readonly block: number;

  // Боевые характеристики
  readonly attackDamage: number;
  readonly defenseAmount: number;

  // Состояние противника
  readonly opponentHealth: number;
  readonly opponentMaxHealth: number;
  readonly opponentBlock: number;
}