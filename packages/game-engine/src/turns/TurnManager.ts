import type { Combatant } from "../combat/Combatant.js";

export class TurnManager {
  private roundNumber: number = 1;
  private currentIndex: number = 0;

  private readonly participants: readonly Combatant[];

  constructor(participants: readonly Combatant[]) {
    if (participants.length < 2) {
      throw new Error("At least two participants required");
    }

    this.participants = [...participants];
  }

  get round(): number {
    return this.roundNumber;
  }

  get currentParticipant(): Combatant {
    return this.participants[this.currentIndex];
  }

  isCurrentTurn(participant: Combatant): boolean {
    return this.currentParticipant === participant;
  }

  nextTurn(): void {
    this.currentIndex = (this.currentIndex + 1) % this.participants.length;

    if (this.currentIndex === 0) {
      this.roundNumber++;
    }
  }
}
