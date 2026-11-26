import type { EnemyStrategy } from "../EnemyStrategy.js";
import {
  EnemyActionType,
  type EnemyAction,
  type EnemyContext,
} from "../types.js";

export class BasicAttackStrategy implements EnemyStrategy {
  decide(context: EnemyContext): EnemyAction {
    // Вернуть действие типа Attack
    // Взять значение урона из context
    return {
      type: EnemyActionType.Attack,
      damage: context.attackDamage,
    };
  }
}
