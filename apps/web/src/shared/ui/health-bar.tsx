interface HealthBarProps {
  current: number;
  max: number;
}

export function HealthBar({ current, max }: HealthBarProps) {
  const percentage =
    max > 0 ? Math.max(0, Math.min(100, (current / max) * 100)) : 0;

  return (
    <div className="flex w-full flex-col gap-1">
      <div className="text-center text-sm font-medium">
        {current} / {max} HP
      </div>

      <div className="h-3 overflow-hidden rounded-full bg-zinc-700">
        <div
          className="h-full rounded-full bg-red-600 transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
