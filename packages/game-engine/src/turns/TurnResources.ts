export class TurnResources {
  private remainingPlays: number;
  private remainingDiscards: number;

  constructor(
    private readonly maxPlays: number = 3,
    private readonly maxDiscards: number = 2,
  ) {
    this.remainingPlays = maxPlays;
    this.remainingDiscards = maxDiscards;
  }

  get plays(): number {
    return this.remainingPlays;
  }

  get discards(): number {
    return this.remainingDiscards;
  }

  get canPlay(): boolean {
    if (this.remainingPlays > 0) {
      return true;
    }
    return false;
  }

  get canDiscard(): boolean {
    if (this.remainingDiscards > 0) {
      return true;
    }
    return false;
  }

  consumePlay(): boolean {
    if (this.remainingPlays > 0) {
      this.remainingPlays--;
      return true;
    }
    return false;
  }

  consumeDiscard(): boolean {
    if (this.remainingDiscards > 0) {
      this.remainingDiscards--;
      return true;
    }
    return false;
  }

  reset(): void {
    this.remainingPlays = this.maxPlays;
    this.remainingDiscards = this.maxDiscards;
  }
}
