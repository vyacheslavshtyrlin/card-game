import { Deck } from "./Deck.js";
import { Card } from "./Card.js";
import { SUITS, RANKS } from "./types.js";

export class DeckFactory {
  static createStandardDeck(): Deck {
    const cards = [];
    for (const suit of SUITS) {
      for (const rank of RANKS) {
        const newCard = new Card(suit, rank);
        cards.push(newCard);
      }
    }
    return new Deck(cards);
  }


}
