import type { ScoreModifier } from "./ScoreModifier.js";

export class ModifierCollection {
  private readonly modifiers: ScoreModifier[] = [];

  constructor(private readonly maxSize: number = 5) {}

  get size(): number {
    return this.modifiers.length;
  }

  add(modifier: ScoreModifier): boolean {
    if (this.modifiers.length < this.maxSize) {
      this.modifiers.push(modifier);
      return true;
    }
    return false;
  }

  remove(index: number): ScoreModifier | undefined {
    if (index >= 0 && index < this.modifiers.length) {
      return this.modifiers.splice(index, 1)[0];
    }
    return undefined;
  }

  move(fromIndex: number, toIndex: number): boolean {
    if (
      fromIndex >= 0 &&
      fromIndex < this.modifiers.length &&
      toIndex >= 0 &&
      toIndex < this.modifiers.length
    ) {
      const modifier = this.modifiers.splice(fromIndex, 1)[0];
      this.modifiers.splice(toIndex, 0, modifier);
      return true;
    }
    return false;
  }

  getModifiers(): readonly ScoreModifier[] {
    return [...this.modifiers];
  }
}
