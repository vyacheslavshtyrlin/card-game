import { CombinationType } from "../combinations/types.js";
import type { CombinationScore } from "./types.js";

export const COMBINATION_SCORES: Record<CombinationType, CombinationScore> = {
  [CombinationType.HighCard]: {
    baseScore: 5,
    multiplier: 1,
  },
  [CombinationType.Pair]: {
    baseScore: 10,
    multiplier: 2,
  },
  [CombinationType.TwoPair]: {
    baseScore: 20,
    multiplier: 2,
  },
  [CombinationType.ThreeOfAKind]: {
    baseScore: 30,
    multiplier: 3,
  },
  [CombinationType.Straight]: {
    baseScore: 30,
    multiplier: 4,
  },
  [CombinationType.Flush]: {
    baseScore: 35,
    multiplier: 4,
  },
  [CombinationType.FullHouse]: {
    baseScore: 40,
    multiplier: 4,
  },
  [CombinationType.FourOfAKind]: {
    baseScore: 60,
    multiplier: 7,
  },
  [CombinationType.StraightFlush]: {
    baseScore: 100,
    multiplier: 8,
  },
};