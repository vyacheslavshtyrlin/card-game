import type { ConsoleCommand } from "./types.js";

export class CommandParser {
  static parse(input: string): ConsoleCommand {
    const [command, ...args] = input.trim().toLowerCase().split(/\s+/);

    switch (command) {
      case "play": {
        if (args.length === 0) {
          throw new Error("Select at least one card");
        }

        if (args.length > 5) {
          throw new Error("Select no more than five cards");
        }

        // Преобразуем номера карт в индексы массива
        const indexes = args.map((arg) => {
          const number = Number(arg);

          if (
            !/^\d+$/.test(arg) ||
            !Number.isSafeInteger(number) ||
            number < 1
          ) {
            throw new Error(`Invalid card number: ${arg}`);
          }

          return number - 1;
        });

        // Проверяем отсутствие дубликатов
        if (new Set(indexes).size !== indexes.length) {
          throw new Error("Duplicate card numbers");
        }

        return {
          type: "play",
          indexes,
        };
      }

      case "end": {
        if (args.length > 0) {
          throw new Error("End command does not accept arguments");
        }

        return { type: "end" };
      }

      case "quit": {
        if (args.length > 0) {
          throw new Error("Quit command does not accept arguments");
        }

        return { type: "quit" };
      }

      default:
        throw new Error("Unknown command");
    }
  }
}
