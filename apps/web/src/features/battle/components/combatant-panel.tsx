import type { CombatantView } from "@game/protocol";

import { HealthBar } from "@/shared/ui/health-bar";

interface CombatantPanelProps {
  combatant: CombatantView;
}

export function CombatantPanel({ combatant }: CombatantPanelProps) {
  return (
    <div className="flex w-64 flex-col gap-3 rounded-xl bg-zinc-800 p-4 text-white">
      <h2 className="text-center text-xl font-semibold">{combatant.name}</h2>

      <HealthBar current={combatant.health} max={combatant.maxHealth} />

      <div className="text-center text-sm text-blue-400">
        Block: {combatant.block}
      </div>
    </div>
  );
}
