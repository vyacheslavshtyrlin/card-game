export enum CombinationType {
  HighCard = 1,
  Pair,
  TwoPair,
  ThreeOfAKind,
  Straight,
  Flush,
  FullHouse,
  FourOfAKind,
  StraightFlush,
}

import type { Card } from "../cards/Card.js";


export interface CombinationResult {
  readonly type: CombinationType;
  readonly cards: readonly Card[];
}