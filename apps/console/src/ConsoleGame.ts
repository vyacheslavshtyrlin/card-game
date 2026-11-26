import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

import {
  BattleStatus,
  type Battle,
  type Player,
  type Enemy,
} from "@game/engine";

import { ConsoleRenderer } from "./ConsoleRenderer.js";
import { CommandParser } from "./CommandParser.js";

export class ConsoleGame {
  private readonly renderer = new ConsoleRenderer();

  constructor(
    private readonly battle: Battle,
    private readonly player: Player,
    private readonly enemy: Enemy,
  ) {}

  async run(): Promise<void> {
    const rl = createInterface({
      input: stdin,
      output: stdout,
    });

    try {
      while (this.battle.status === BattleStatus.InProgress) {
        this.renderer.render(this.battle, this.player, this.enemy);

        const input = await rl.question("Command: ");

        try {
          const command = CommandParser.parse(input);

          switch (command.type) {
            case "quit":
              return;

            case "end": {
              this.battle.endTurn(this.player);
              this.battle.executeEnemyTurn();

              break;
            }

            case "play": {
              const cards = this.player.hand.getCards();

              // Преобразуем индексы карт в идентификаторы
              const cardIds = command.indexes.map((index) => {
                const card = cards[index];

                if (!card) {
                  throw new Error(`Invalid card number: ${index + 1}`);
                }

                return card.id;
              });

              // Разыгрываем выбранные карты
              const result = this.battle.playCards(this.player, cardIds);

              // Отображаем результат расчёта
              console.log(`\nBase score: ${result.baseScore}`);
              console.log(`Card score: ${result.cardScore}`);
              console.log(`Multiplier: x${result.multiplier}`);
              console.log(`Attack score: ${result.totalScore}`);

              await rl.question("\nPress Enter to continue...");

              break;
            }
          }
        } catch (error) {
          console.log(error instanceof Error ? error.message : "Unknown error");

          await rl.question("Press Enter to continue...");
        }
      }

      // Отображаем финальное состояние
      this.renderer.render(this.battle, this.player, this.enemy);

      console.log("\n========== BATTLE FINISHED ==========\n");

      if (this.battle.winner === this.player) {
        console.log("VICTORY!");
      } else if (this.battle.winner === this.enemy) {
        console.log("DEFEAT!");
      } else {
        console.log("DRAW!");
      }
    } finally {
      rl.close();
    }
  }
}
