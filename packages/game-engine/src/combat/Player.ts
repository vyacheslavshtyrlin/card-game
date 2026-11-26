import { Combatant } from "./Combatant.js";
import type { Deck } from "../cards/Deck.js";
import { Hand } from "../cards/Hand.js";
import { ModifierCollection } from "../scoring/ModifierCollection.js";
import { TurnResources } from "../turns/TurnResources.js";
import { DiscardPile } from "../cards/DiscardPile.js";

export class Player extends Combatant {
  public readonly deck: Deck;
  public readonly hand: Hand;
  public readonly modifiers: ModifierCollection;
  public readonly turnResources: TurnResources;
  public readonly discardPile = new DiscardPile();

  constructor(name: string, maxHealth: number, deck: Deck) {
    super(name, maxHealth);

    this.deck = deck;
    this.hand = new Hand(8);
    this.modifiers = new ModifierCollection(5);
    this.turnResources = new TurnResources(3, 2);
  }

  drawCards(count: number): void {
    if (!Number.isInteger(count) || count < 0) {
      throw new Error("Invalid draw count");
    }

    const cardsToDraw = Math.min(count, this.hand.availableSpace);

    for (let i = 0; i < cardsToDraw; i++) {
      if (this.deck.size === 0) {
        const discardedCards = this.discardPile.takeAll();

        if (discardedCards.length === 0) {
          break;
        }

        this.deck.addMany(discardedCards);
        this.deck.shuffle();
      }

      const card = this.deck.draw();

      if (!card) {
        break;
      }

      this.hand.add(card);
    }
  }
}
