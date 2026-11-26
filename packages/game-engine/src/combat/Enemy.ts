import type { EnemyStrategy } from "../ai/EnemyStrategy.js";
import type { EnemyAction, EnemyContext } from "../ai/types.js";
import { Combatant } from "./Combatant.js";

export class Enemy extends Combatant {
  constructor(
    name: string,
    maxHealth: number,
    public readonly attackDamage: number,
    public readonly defenseAmount: number,
    private readonly strategy: EnemyStrategy,
  ) {
    super(name, maxHealth);

    if (!Number.isFinite(defenseAmount) || defenseAmount < 0) {
      throw new Error("Invalid defense amount");
    }

    if (!Number.isFinite(attackDamage) || attackDamage < 0) {
      throw new Error("Invalid attack damage");
    }
  }

  decide(context: EnemyContext): EnemyAction {
    return this.strategy.decide(context);
  }
}
