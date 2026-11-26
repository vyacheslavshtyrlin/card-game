export class Health {
  private currentHealth: number;

  constructor(private readonly maxHealth: number) {
    if (!Number.isFinite(maxHealth) || maxHealth <= 0) {
      throw new Error("Invalid max health");
    }

    this.currentHealth = maxHealth;
  }

  get current(): number {
    return this.currentHealth;
  }

  get max(): number {
    return this.maxHealth;
  }

  get isAlive(): boolean {
    return this.currentHealth > 0;
  }

  private validateAmount(amount: number): void {
    if (!Number.isFinite(amount) || amount < 0) {
      throw new Error("Invalid health amount");
    }
  }

  takeDamage(amount: number): void {
    this.validateAmount(amount);

    this.currentHealth = Math.max(0, this.currentHealth - amount);
  }

  heal(amount: number): void {
    this.validateAmount(amount);

    this.currentHealth = Math.min(this.maxHealth, this.currentHealth + amount);
  }
}
