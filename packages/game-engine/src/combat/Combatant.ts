import { Block } from "./Block.js";
import { Health } from "./Health.js";

export class Combatant {
  public readonly id = crypto.randomUUID();
  public readonly health: Health;
  public readonly block: Block;

  constructor(
    public readonly name: string,
    maxHealth: number,
  ) {
    // Создать экземпляр Health
    this.health = new Health(maxHealth);
    this.block = new Block();
  }

  takeDamage(amount: number): void {
    const remainingDamage = this.block.absorb(amount);
    this.health.takeDamage(remainingDamage);
  }
}
