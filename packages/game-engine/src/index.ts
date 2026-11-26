// Cards
export { Card } from "./cards/Card.js";
export { Deck } from "./cards/Deck.js";
export { DeckFactory } from "./cards/DeckFactory.js";
export { Hand } from "./cards/Hand.js";
export { DiscardPile } from "./cards/DiscardPile.js";
export { Rank, Suit } from "./cards/types.js";

// Sorting
export type { SortingStrategy } from "./cards/sorting/SortingStrategy.js";
export { BubbleSort } from "./cards/sorting/BubbleSort.js";
export { SelectionSort } from "./cards/sorting/SelectionSort.js";
export { InsertionSort } from "./cards/sorting/InsertionSort.js";

// Combinations
export { CombinationEvaluator } from "./combinations/CombinationEvaluator.js";
export { CombinationContext } from "./combinations/CombinationContext.js";
export type { CombinationRule } from "./combinations/CombinationRule.js";
export { CombinationType } from "./combinations/types.js";
export type { CombinationResult } from "./combinations/types.js";

// Combination rules
export { PairRule } from "./combinations/rules/PairRule.js";
export { TwoPairRule } from "./combinations/rules/TwoPairRule.js";
export { ThreeOfAKindRule } from "./combinations/rules/ThreeOfAKindRule.js";
export { StraightRule } from "./combinations/rules/StraightRule.js";
export { FlushRule } from "./combinations/rules/FlushRule.js";
export { FullHouseRule } from "./combinations/rules/FullHouseRule.js";
export { FourOfAKindRule } from "./combinations/rules/FourOfAKindRule.js";
export { StraightFlushRule } from "./combinations/rules/StraightFlushRule.js";

// Scoring
export { ScoreCalculator } from "./scoring/ScoreCalculator.js";
export { ModifierCollection } from "./scoring/ModifierCollection.js";
export type { ScoreModifier } from "./scoring/ScoreModifier.js";

export type {
  ScoreResult,
  ScoreContext,
  CombinationScore,
} from "./scoring/types.js";

// Score modifiers
export { BonusScoreModifier } from "./scoring/modifiers/BonusScoreModifier.js";
export { BonusMultiplierModifier } from "./scoring/modifiers/BonusMultiplierModifier.js";
export { CombinationBonusModifier } from "./scoring/modifiers/CombinationBonusModifier.js";
export { SuitBonusModifier } from "./scoring/modifiers/SuitBonusModifier.js";
export { MultiplyModifier } from "./scoring/modifiers/MultiplyModifier.js";

// Combat
export { Battle } from "./combat/Battle.js";
export { Combatant } from "./combat/Combatant.js";
export { Player } from "./combat/Player.js";
export { Enemy } from "./combat/Enemy.js";
export { Health } from "./combat/Health.js";
export { Block } from "./combat/Block.js";
export { BattleStatus } from "./combat/types.js";

// Turns
export { TurnManager } from "./turns/TurnManager.js";
export { TurnResources } from "./turns/TurnResources.js";

// AI
export { EnemyActionType } from "./ai/types.js";

export type {
  EnemyAction,
  EnemyContext,
  AttackAction,
  DefendAction,
} from "./ai/types.js";

export type { EnemyStrategy } from "./ai/EnemyStrategy.js";
export { BasicAttackStrategy } from "./ai/strategies/BasicAttackStrategy.js";
export { DefensiveStrategy } from "./ai/strategies/DefensiveStrategy.js";
export { RandomStrategy } from "./ai/strategies/RandomStrategy.js";
export { GameError, GameErrorCode } from './errors/GameError.js';
export type { PlayPreview } from "./combat/types.js";