import type { Battle, Player, Enemy } from "@game/engine";

import { CardFormatter } from "./CardFormatter.js";

export class ConsoleRenderer {
  render(battle: Battle, player: Player, enemy: Enemy): void {
    console.clear();

    console.log(`========== ROUND ${battle.round} ==========\n`);

    // Состояние противника
    console.log(enemy.name);
    console.log(`HP: ${enemy.health.current}/${enemy.health.max}`);
    console.log(`Block: ${enemy.block.current}`);

    console.log("--------------------------------");

    // Состояние игрока
    console.log(player.name);
    console.log(`HP: ${player.health.current}/${player.health.max}`);
    console.log(`Block: ${player.block.current}`);
    console.log(`Plays: ${player.turnResources.plays}`);

    console.log(
      `Deck: ${player.deck.size} | Discard: ${player.discardPile.size}`,
    );

    console.log("--------------------------------");

    // Карты в руке
    console.log("YOUR HAND\n");

    const hand = player.hand
      .getCards()
      .map((card, index) => {
        return `[${index + 1}] ${CardFormatter.format(card)}`;
      })
      .join("  ");

    console.log(hand);

    console.log("\n--------------------------------");

    // Доступные команды
    console.log("play 1 2 3 — Play selected cards");
    console.log("end        — End turn");
    console.log("quit       — Exit game");
    console.log();
  }
}
