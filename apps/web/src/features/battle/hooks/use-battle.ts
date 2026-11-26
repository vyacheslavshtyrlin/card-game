import { useQuery } from '@tanstack/react-query';

import { battleApi } from '../api/battle.api';
import { battleKeys } from '../api/battle.keys';

export function useBattle(id: string) {
  return useQuery({
    queryKey: battleKeys.detail(id),
    queryFn: () => battleApi.findById(id),
    enabled: Boolean(id),
    staleTime: Infinity,
  });
}