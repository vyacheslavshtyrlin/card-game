export class Block {
  private value: number = 0;

  get current(): number {
    return this.value;
  }

  private validateAmount(amount: number): void {
    if (!Number.isFinite(amount) || amount < 0) {
      throw new Error("Invalid amount");
    }
  }

  add(amount: number): void {
    this.validateAmount(amount);

    const nextValue = this.value + amount;
    this.validateAmount(nextValue);

    this.value = nextValue;
  }

  absorb(damage: number): number {
    this.validateAmount(damage);

    const absorbed = Math.min(this.value, damage);

    this.value -= absorbed;

    return damage - absorbed;
  }

  reset(): void {
    this.value = 0;
  }
}