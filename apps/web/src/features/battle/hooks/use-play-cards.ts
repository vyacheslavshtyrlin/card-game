import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { PlayCardsRequest } from "@game/protocol";

import { battleApi } from "../api/battle.api";
import { battleKeys } from "../api/battle.keys";

export function usePlayCards(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: PlayCardsRequest) => battleApi.playCards(id, data),

    onSuccess: ({ battle }) => {
      queryClient.setQueryData(battleKeys.detail(id), battle);
    },

    onError: () => {
      return queryClient.invalidateQueries({
        queryKey: battleKeys.detail(id),
      });
    },
  });
}
