import type { EnemyStrategy } from "../EnemyStrategy.js";
import {
  EnemyActionType,
  type EnemyAction,
  type EnemyContext,
} from "../types.js";

export class RandomStrategy implements EnemyStrategy {
  decide(context: EnemyContext): EnemyAction {
    const random = Math.random();

    if (random < 0.5) {
      return {
        type: EnemyActionType.Attack,
        damage: context.attackDamage,
      };
    }

    return {
      type: EnemyActionType.Defend,
      block: context.defenseAmount,
    };
  }
}