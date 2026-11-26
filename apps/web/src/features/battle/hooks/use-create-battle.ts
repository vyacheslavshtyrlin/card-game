import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { battleApi } from '../api/battle.api';
import { battleKeys } from '../api/battle.keys';

export function useCreateBattle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => battleApi.create(),

    onSuccess: (battle) => {
      queryClient.setQueryData(
        battleKeys.detail(battle.id),
        battle,
      );
    },
  });
}