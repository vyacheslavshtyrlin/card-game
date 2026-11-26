export type ConsoleCommand =
  | { type: "play"; indexes: number[] }
  | { type: "end" }
  | { type: "quit" };