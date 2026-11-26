import {
  DeckFactory,
  Player,
  Enemy,
  Battle,
  BasicAttackStrategy,
  InsertionSort,
  CombinationEvaluator,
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

import { ConsoleGame } from "./ConsoleGame.js";

const deck = DeckFactory.createStandardDeck();

deck.shuffle();

const player = new Player("Player", 100, deck);

const enemy = new Enemy("Skeleton", 500, 20, 30, new BasicAttackStrategy());

const evaluator = new CombinationEvaluator(new InsertionSort(), [
  new StraightFlushRule(),
  new FourOfAKindRule(),
  new FullHouseRule(),
  new FlushRule(),
  new StraightRule(),
  new ThreeOfAKindRule(),
  new TwoPairRule(),
  new PairRule(),
]);

const calculator = new ScoreCalculator();

const battle = new Battle(player, enemy, evaluator, calculator);

const game = new ConsoleGame(battle, player, enemy);

await game.run();
