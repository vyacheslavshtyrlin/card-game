import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { DiscardCardsRequest } from "@game/protocol";

import { battleApi } from "../api/battle.api";
import { battleKeys } from "../api/battle.keys";

export function useDiscardCards(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: DiscardCardsRequest) => battleApi.discardCards(id, data),

    onSuccess: (battle) => {
      queryClient.setQueryData(battleKeys.detail(id), battle);
    },

    onError: () => {
      return queryClient.invalidateQueries({
        queryKey: battleKeys.detail(id),
        exact: true,
      });
    },
  });
}
