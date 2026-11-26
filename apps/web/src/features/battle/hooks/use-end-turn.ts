import { useMutation, useQueryClient } from "@tanstack/react-query";

import { battleApi } from "../api/battle.api";
import { battleKeys } from "../api/battle.keys";

export function useEndTurn(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => battleApi.endTurn(id),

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
