import { useMutation, useQueryClient } from "@tanstack/react-query";

import { battleApi } from "../api/battle.api";
import { battleKeys } from "../api/battle.keys";

export function useRemoveBattle(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => battleApi.remove(id),

    onSuccess: () => {
      queryClient.removeQueries({
        queryKey: battleKeys.detail(id),
        exact: true,
      });
    },
  });
}
