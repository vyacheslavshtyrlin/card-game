import type { EnemyStrategy } from "../EnemyStrategy.js";
import {
  EnemyActionType,
  type EnemyAction,
  type EnemyContext,
} from "../types.js";

export class DefensiveStrategy implements EnemyStrategy {
  decide(context: EnemyContext): EnemyAction {
    const healthRatio = context.health / context.maxHealth;

    if (healthRatio <= 0.3) {
      return {
        type: EnemyActionType.Defend,
        block: context.defenseAmount,
      };
    }

    return {
      type: EnemyActionType.Attack,
      damage: context.attackDamage,
    };
  }
}
