import { Injectable } from "@nestjs/common";

import {
  Battle,
  Player,
  Enemy,
  DeckFactory,
  BasicAttackStrategy,
  CombinationEvaluator,
  InsertionSort,
  StraightFlushRule,
  FourOfAKindRule,
  FullHouseRule,
  FlushRule,
  StraightRule,
  ThreeOfAKindRule,
  TwoPairRule,
  PairRule,
  ScoreCalculator,
} from "@game/engine";

@Injectable()
export class BattleFactory {
  create() {
    const deck = DeckFactory.createStandardDeck();

    deck.shuffle();

    const player = new Player("Player", 100, deck);

    const enemy = new Enemy(
      "Skeleton",
      500,
      20,
      30,
      new BasicAttackStrategy(),
    );

    const evaluator = new CombinationEvaluator(
      new InsertionSort(),
      [
        new StraightFlushRule(),
        new FourOfAKindRule(),
        new FullHouseRule(),
        new FlushRule(),
        new StraightRule(),
        new ThreeOfAKindRule(),
        new TwoPairRule(),
        new PairRule(),
      ],
    );

    const calculator = new ScoreCalculator();

    const battle = new Battle(
      player,
      enemy,
      evaluator,
      calculator,
    );

    return {
      battle,
      player,
      enemy,
    };
  }
}