import type { EnemyAction, EnemyContext } from "./types.js";

export interface EnemyStrategy {
  decide(context: EnemyContext): EnemyAction;
}