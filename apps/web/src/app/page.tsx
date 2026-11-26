"use client";

import { useRouter } from "next/navigation";

import { useCreateBattle } from "@/features/battle/hooks/use-create-battle";

export default function HomePage() {
  const router = useRouter();
  const createBattle = useCreateBattle();

  const handleStart = () => {
    createBattle.mutate(undefined, {
      onSuccess: (battle) => {
        router.push(`/battle/${battle.id}`);
      },
    });
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6">
      <h1 className="text-4xl font-bold">Card Game</h1>

      <button
        onClick={handleStart}
        disabled={createBattle.isPending}
        className="rounded-lg bg-blue-600 px-8 py-3 text-white disabled:opacity-50"
      >
        {createBattle.isPending ? "Creating battle..." : "Start battle"}
      </button>

      {createBattle.isError && (
        <p className="text-red-500">{createBattle.error.message}</p>
      )}
    </main>
  );
}
